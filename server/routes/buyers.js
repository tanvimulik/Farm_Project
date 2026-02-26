const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Get buyer profile
router.get('/profile', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.*, u.phone FROM buyers b
       JOIN users u ON b.user_id = u.id
       WHERE b.user_id = $1`,
      [req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Buyer profile not found' });
    }

    res.json({ buyer: result.rows[0] });
  } catch (error) {
    console.error('Get buyer profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Search crops
router.get('/search-crops', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  try {
    const { crop_type, min_quantity, max_price, location } = req.query;

    let query = `
      SELECT c.*, f.name as farmer_name, f.village, f.latitude, f.longitude, f.rating_score
      FROM crops c
      JOIN farmers f ON c.farmer_id = f.id
      WHERE c.status = 'available'
    `;
    const params = [];
    let paramCount = 0;

    if (crop_type) {
      paramCount++;
      query += ` AND c.crop_type = $${paramCount}`;
      params.push(crop_type);
    }

    if (min_quantity) {
      paramCount++;
      query += ` AND c.quantity >= $${paramCount}`;
      params.push(min_quantity);
    }

    query += ' ORDER BY c.created_at DESC LIMIT 50';

    const result = await pool.query(query, params);
    res.json({ crops: result.rows });

  } catch (error) {
    console.error('Search crops error:', error);
    res.status(500).json({ error: 'Failed to search crops' });
  }
});

// Get buyer's orders
router.get('/orders', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  try {
    const buyerResult = await pool.query(
      'SELECT id FROM buyers WHERE user_id = $1',
      [req.user.userId]
    );

    if (buyerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Buyer not found' });
    }

    const buyerId = buyerResult.rows[0].id;

    const result = await pool.query(
      `SELECT o.*, c.crop_type, c.quantity as crop_quantity,
              f.name as farmer_name, f.village,
              cl.estimated_pickup_time, t.truck_number, t.current_latitude, t.current_longitude
       FROM orders o
       JOIN crops c ON o.crop_id = c.id
       JOIN farmers f ON c.farmer_id = f.id
       LEFT JOIN cluster_assignments ca ON o.id = ca.order_id
       LEFT JOIN clusters cl ON ca.cluster_id = cl.id
       LEFT JOIN trucks t ON cl.truck_id = t.id
       WHERE o.buyer_id = $1
       ORDER BY o.created_at DESC`,
      [buyerId]
    );

    res.json({ orders: result.rows });

  } catch (error) {
    console.error('Get buyer orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;
