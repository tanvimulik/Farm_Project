const express = require('express');
const router = express.Router();
const Cluster = require('../models/Cluster');
const ClusterAssignment = require('../models/ClusterAssignment');
const Order = require('../models/Order');
const Crop = require('../models/Crop');
const Truck = require('../models/Truck');
const Hub = require('../models/Hub');
const Farmer = require('../models/Farmer');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

/**
 * POST /api/clusters/calculate
 * Create cluster and assign orders (Admin only)
 */
router.post('/calculate', authMiddleware, async (req, res) => {
  try {
    // Only admin can create clusters
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Only admin can create clusters' });
    }

    // Get all accepted orders
    const orders = await Order.find({ status: 'accepted' })
      .populate('farmerId', 'name village latitude longitude')
      .populate('cropId', 'cropType quantity')
      .populate('buyerId', 'name');

    if (orders.length === 0) {
      return res.status(400).json({ error: 'No accepted orders to cluster' });
    }

    // Group orders by region and delivery date
    const clusters = groupOrdersByRegionAndDate(orders);

    const createdClusters = [];

    for (const clusterData of clusters) {
      // Find nearest available truck
      const truck = await findNearestAvailableTruck(clusterData.orders);
      
      if (!truck) {
        console.warn('No truck available for cluster');
        continue;
      }

      // Calculate total distance and cost
      let totalDistance = 0;
      let pickupSequence = 0;

      // Get hub (default or first order's region hub)
      const hub = await Hub.findOne({ region: clusterData.region });

      if (!hub) {
        console.warn('No hub found for region:', clusterData.region);
        continue;
      }

      // Create cluster
      const cluster = await Cluster.create({
        region: clusterData.region,
        deliveryDate: clusterData.deliveryDate,
        truckId: truck._id,
        hubId: hub._id,
        status: 'created',
        totalCost: 0,
        createdAt: new Date()
      });

      // Create cluster assignments
      for (const order of clusterData.orders) {
        const distance = calculateDistance(
          hub.latitude,
          hub.longitude,
          order.farmerId.latitude,
          order.farmerId.longitude
        );

        totalDistance += distance;

        const assignment = await ClusterAssignment.create({
          clusterId: cluster._id,
          orderId: order._id,
          farmerId: order.farmerId._id,
          cropId: order.cropId._id,
          scheduledPickupDate: clusterData.deliveryDate,
          pickupSequence: pickupSequence++,
          estimatedDistance: distance,
          status: 'assigned'
        });

        // Update crop status
        await Crop.findByIdAndUpdate(
          order.cropId._id,
          { 
            status: 'picked',
            clusterAssignment: assignment._id
          }
        );

        // Update order status
        await Order.findByIdAndUpdate(
          order._id,
          { status: 'in_transit' }
        );
      }

      // Calculate transport cost (distance × rate per km)
      const transportCostPerKm = 2; // From env or default
      const perFarmerTransportCost = (totalDistance * transportCostPerKm) / clusterData.orders.length;

      // Update cluster
      cluster.totalCost = totalDistance * transportCostPerKm;
      cluster.totalDistance = totalDistance;
      cluster.perFarmerCost = perFarmerTransportCost;
      await cluster.save();

      // Update truck status
      await Truck.findByIdAndUpdate(
        truck._id,
        { status: 'in_transit' }
      );

      createdClusters.push({
        clusterId: cluster._id,
        region: cluster.region,
        deliveryDate: cluster.deliveryDate,
        truckNumber: truck.truckNumber,
        totalDistance: totalDistance.toFixed(2),
        totalCost: cluster.totalCost.toFixed(2),
        perFarmerCost: perFarmerTransportCost.toFixed(2),
        farmersInCluster: clusterData.orders.length
      });

      // Notify farmers
      const io = req.app.get('io');
      for (const order of clusterData.orders) {
        io.to(`user-${order.farmerId._id}`).emit('cluster-assigned', {
          clusterId: cluster._id,
          truckNumber: truck.truckNumber,
          estimatedPickupTime: clusterData.deliveryDate,
          regionHub: hub.name,
          transportCost: perFarmerTransportCost.toFixed(2)
        });
      }
    }

    res.json({
      message: 'Clusters created successfully',
      clusters: createdClusters,
      totalClusters: createdClusters.length
    });

  } catch (error) {
    console.error('Calculate cluster error:', error);
    res.status(500).json({ error: 'Failed to calculate cluster' });
  }
});

/**
 * GET /api/clusters/:id
 * Get cluster details with cost breakdown
 */
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const cluster = await Cluster.findById(req.params.id)
      .populate('truckId', 'truckNumber truckType capacity')
      .populate('hubId', 'name latitude longitude');

    if (!cluster) {
      return res.status(404).json({ error: 'Cluster not found' });
    }

    // Get assignments
    const assignments = await ClusterAssignment.find({ clusterId: cluster._id })
      .populate('farmerId', 'name village latitude longitude')
      .populate('orderId', 'quantity status')
      .populate('cropId', 'cropType quantity')
      .sort('pickupSequence');

    res.json({
      cluster,
      assignments,
      costBreakdown: {
        totalCost: cluster.totalCost,
        totalDistance: cluster.totalDistance,
        perFarmerCost: cluster.perFarmerCost,
        farmersInCluster: assignments.length
      }
    });

  } catch (error) {
    console.error('Get cluster error:', error);
    res.status(500).json({ error: 'Failed to fetch cluster' });
  }
});

/**
 * PUT /api/clusters/:id/status
 * Update cluster delivery status
 */
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'logistics') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { status } = req.body;
    const cluster = await Cluster.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (status === 'completed') {
      // Update all orders and crops in cluster to delivered
      const assignments = await ClusterAssignment.find({ clusterId: cluster._id });

      for (const assignment of assignments) {
        await Order.findByIdAndUpdate(
          assignment.orderId,
          { status: 'delivered' }
        );

        await Crop.findByIdAndUpdate(
          assignment.cropId,
          { status: 'delivered' }
        );
      }

      // Release truck
      await Truck.findByIdAndUpdate(
        cluster.truckId,
        { status: 'available' }
      );
    }

    res.json({ message: 'Cluster status updated', cluster });

  } catch (error) {
    console.error('Update cluster error:', error);
    res.status(500).json({ error: 'Failed to update cluster' });
  }
});

/**
 * Helper: Group orders by region and delivery date
 */
function groupOrdersByRegionAndDate(orders) {
  const grouped = {};

  orders.forEach(order => {
    // Get farmer's village as region identifier
    const region = order.farmerId.village || 'default';
    const deliveryDate = new Date(order.createdAt).toDateString();
    const key = `${region}-${deliveryDate}`;

    if (!grouped[key]) {
      grouped[key] = {
        region,
        deliveryDate,
        orders: []
      };
    }

    grouped[key].orders.push(order);
  });

  return Object.values(grouped);
}

/**
 * Helper: Find nearest available truck
 */
async function findNearestAvailableTruck(orders) {
  const trucks = await Truck.find({ status: 'available' });

  if (trucks.length === 0) return null;

  // For now, return first available truck
  // In production, calculate distance and find nearest
  return trucks[0];
}

/**
 * Helper: Calculate distance using Haversine formula
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

module.exports = router;
