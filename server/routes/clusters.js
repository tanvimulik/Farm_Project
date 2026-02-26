const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

// Get cluster algorithm - groups nearby farmers
router.post('/calculate', authMiddleware, async (req, res) => {
  try {
    const { order_ids } = req.body;

    // Get orders with farmer locations
    const ordersResult = await pool.query(
      `SELECT o.id as order_id, o.quantity, c.farmer_id, c.crop_type,
              f.latitude, f.longitude, f.village
       FROM orders o
       JOIN crops c ON o.crop_id = c.id
       JOIN farmers f ON c.farmer_id = f.id
       WHERE o.id = ANY($1) AND o.status = 'accepted'`,
      [order_ids]
    );

    const orders = ordersResult.rows;

    if (orders.length === 0) {
      return res.status(404).json({ error: 'No accepted orders found' });
    }

    // Find nearest hub
    const avgLat = orders.reduce((sum, o) => sum + parseFloat(o.latitude), 0) / orders.length;
    const avgLon = orders.reduce((sum, o) => sum + parseFloat(o.longitude), 0) / orders.length;

    const hubResult = await pool.query(
      `SELECT *, 
       (6371 * acos(cos(radians($1)) * cos(radians(latitude)) * 
       cos(radians(longitude) - radians($2)) + sin(radians($1)) * 
       sin(radians(latitude)))) AS distance
       FROM hubs
       ORDER BY distance
       LIMIT 1`,
      [avgLat, avgLon]
    );

    if (hubResult.rows.length === 0) {
      return res.status(404).json({ error: 'No hub found' });
    }

    const hub = hubResult.rows[0];

    // Calculate total weight
    const totalWeight = orders.reduce((sum, o) => sum + parseFloat(o.quantity), 0);

    // Find available truck
    const truckResult = await pool.query(
      `SELECT * FROM trucks 
       WHERE status = 'available' AND capacity >= $1
       ORDER BY capacity ASC
       LIMIT 1`,
      [totalWeight]
    );

    if (truckResult.rows.length === 0) {
      return res.status(404).json({ error: 'No available truck with sufficient capacity' });
    }

    const truck = truckResult.rows[0];

    // Create cluster
    const clusterResult = await pool.query(
      `INSERT INTO clusters (truck_id, hub_id, total_weight, estimated_pickup_time, status)
       VALUES ($1, $2, $3, NOW() + INTERVAL '2 hours', 'assigned')
       RETURNING *`,
      [truck.id, hub.id, totalWeight]
    );

    const cluster = clusterResult.rows[0];

    // Assign orders to cluster
    for (let i = 0; i < orders.length; i++) {
      const order = orders[i];
      const distance = calculateDistance(
        order.latitude, order.longitude,
        hub.latitude, hub.longitude
      );

      await pool.query(
        `INSERT INTO cluster_assignments (cluster_id, farmer_id, crop_id, order_id, pickup_sequence, distance_from_hub)
         VALUES ($1, $2, (SELECT crop_id FROM orders WHERE id = $3), $3, $4, $5)`,
        [cluster.id, order.farmer_id, order.order_id, i + 1, distance]
      );

      // Update order with cluster
      await pool.query(
        'UPDATE orders SET cluster_truck_id = $1, status = $2 WHERE id = $3',
        [truck.id, 'in_transit', order.order_id]
      );
    }

    // Update truck status
    await pool.query(
      'UPDATE trucks SET status = $1 WHERE id = $2',
      ['assigned', truck.id]
    );

    // Notify all farmers in cluster
    const io = req.app.get('io');
    orders.forEach(order => {
      io.to(`user-${order.farmer_id}`).emit('cluster-assigned', {
        clusterId: cluster.id,
        truckNumber: truck.truck_number,
        estimatedPickupTime: cluster.estimated_pickup_time,
        hubLocation: { latitude: hub.latitude, longitude: hub.longitude }
      });
    });

    res.json({
      message: 'Cluster created successfully',
      cluster: {
        ...cluster,
        truck,
        hub,
        orders: orders.length
      }
    });

  } catch (error) {
    console.error('Calculate cluster error:', error);
    res.status(500).json({ error: 'Failed to calculate cluster' });
  }
});

// Get cluster details
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT cl.*, t.truck_number, t.truck_type, t.current_latitude, t.current_longitude,
              h.name as hub_name, h.latitude as hub_latitude, h.longitude as hub_longitude
       FROM clusters cl
       JOIN trucks t ON cl.truck_id = t.id
       JOIN hubs h ON cl.hub_id = h.id
       WHERE cl.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cluster not found' });
    }

    const cluster = result.rows[0];

    // Get assignments
    const assignmentsResult = await pool.query(
      `SELECT ca.*, f.name as farmer_name, f.village, o.quantity, c.crop_type
       FROM cluster_assignments ca
       JOIN farmers f ON ca.farmer_id = f.id
       JOIN orders o ON ca.order_id = o.id
       JOIN crops c ON ca.crop_id = c.id
       WHERE ca.cluster_id = $1
       ORDER BY ca.pickup_sequence`,
      [id]
    );

    res.json({
      cluster,
      assignments: assignmentsResult.rows
    });

  } catch (error) {
    console.error('Get cluster error:', error);
    res.status(500).json({ error: 'Failed to fetch cluster' });
  }
});

// Helper function to calculate distance
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

module.exports = router;
