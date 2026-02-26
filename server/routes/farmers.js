const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Get farmer profile
router.get('/profile', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT f.*, u.phone, u.verified as user_verified
       FROM farmers f
       JOIN users u ON f.user_id = u.id
       WHERE f.user_id = $1`,
      [req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Farmer profile not found' });
    }

    res.json({ farmer: result.rows[0] });

  } catch (error) {
    console.error('Get farmer profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Get farmer dashboard stats
router.get('/dashboard', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const farmerResult = await pool.query(
      'SELECT id FROM farmers WHERE user_id = $1',
      [req.user.userId]
    );

    if (farmerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Farmer not found' });
    }

    const farmerId = farmerResult.rows[0].id;

    // Get active listings
    const activeListings = await pool.query(
      'SELECT COUNT(*) as count FROM crops WHERE farmer_id = $1 AND status = $2',
      [farmerId, 'available']
    );

    // Get total earnings
    const earnings = await pool.query(
      `SELECT COALESCE(SUM(p.amount), 0) as total
       FROM payments p
       JOIN orders o ON p.order_id = o.id
       JOIN crops c ON o.crop_id = c.id
       WHERE c.farmer_id = $1 AND p.status = 'released'`,
      [farmerId]
    );

    // Get total deliveries
    const deliveries = await pool.query(
      `SELECT COUNT(*) as count
       FROM orders o
       JOIN crops c ON o.crop_id = c.id
       WHERE c.farmer_id = $1 AND o.status = 'delivered'`,
      [farmerId]
    );

    // Get rating
    const rating = await pool.query(
      'SELECT rating_score, total_ratings FROM farmers WHERE id = $1',
      [farmerId]
    );

    // Get recent crops
    const recentCrops = await pool.query(
      `SELECT * FROM crops 
       WHERE farmer_id = $1 
       ORDER BY created_at DESC 
       LIMIT 5`,
      [farmerId]
    );

    res.json({
      stats: {
        activeListings: parseInt(activeListings.rows[0].count),
        totalEarnings: parseFloat(earnings.rows[0].total),
        totalDeliveries: parseInt(deliveries.rows[0].count),
        rating: parseFloat(rating.rows[0].rating_score),
        totalRatings: parseInt(rating.rows[0].total_ratings)
      },
      recentCrops: recentCrops.rows
    });

  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// Get farmer's orders
router.get('/orders', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const farmerResult = await pool.query(
      'SELECT id FROM farmers WHERE user_id = $1',
      [req.user.userId]
    );

    if (farmerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Farmer not found' });
    }

    const farmerId = farmerResult.rows[0].id;

    const result = await pool.query(
      `SELECT o.*, c.crop_type, c.quantity as crop_quantity, 
              b.name as buyer_name, b.buyer_type,
              cl.estimated_pickup_time, t.truck_number
       FROM orders o
       JOIN crops c ON o.crop_id = c.id
       JOIN buyers b ON o.buyer_id = b.id
       LEFT JOIN cluster_assignments ca ON o.id = ca.order_id
       LEFT JOIN clusters cl ON ca.cluster_id = cl.id
       LEFT JOIN trucks t ON cl.truck_id = t.id
       WHERE c.farmer_id = $1
       ORDER BY o.created_at DESC`,
      [farmerId]
    );

    res.json({ orders: result.rows });

  } catch (error) {
    console.error('Get farmer orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update farmer profile
router.put('/profile', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const { name, village, farm_type, farm_size, latitude, longitude } = req.body;

    const result = await pool.query(
      `UPDATE farmers 
       SET name = COALESCE($1, name),
           village = COALESCE($2, village),
           farm_type = COALESCE($3, farm_type),
           farm_size = COALESCE($4, farm_size),
           latitude = COALESCE($5, latitude),
           longitude = COALESCE($6, longitude)
       WHERE user_id = $7
       RETURNING *`,
      [name, village, farm_type, farm_size, latitude, longitude, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Farmer not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      farmer: result.rows[0]
    });

  } catch (error) {
    console.error('Update farmer profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
