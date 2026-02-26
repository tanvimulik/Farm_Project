const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Register truck
router.post('/trucks', authMiddleware, roleMiddleware('logistics'), async (req, res) => {
  try {
    const { truck_number, truck_type, capacity, cost_per_km } = req.body;

    const orgResult = await pool.query(
      'SELECT id FROM logistics_orgs WHERE user_id = $1',
      [req.user.userId]
    );

    if (orgResult.rows.length === 0) {
      return res.status(404).json({ error: 'Logistics organization not found' });
    }

    const logistics_org_id = orgResult.rows[0].id;

    const result = await pool.query(
      `INSERT INTO trucks (logistics_org_id, truck_number, truck_type, capacity, cost_per_km)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [logistics_org_id, truck_number, truck_type, capacity, cost_per_km]
    );

    res.status(201).json({
      message: 'Truck registered successfully',
      truck: result.rows[0]
    });

  } catch (error) {
    console.error('Register truck error:', error);
    res.status(500).json({ error: 'Failed to register truck' });
  }
});

// Get all trucks for logistics org
router.get('/trucks', authMiddleware, roleMiddleware('logistics'), async (req, res) => {
  try {
    const orgResult = await pool.query(
      'SELECT id FROM logistics_orgs WHERE user_id = $1',
      [req.user.userId]
    );

    if (orgResult.rows.length === 0) {
      return res.status(404).json({ error: 'Logistics organization not found' });
    }

    const logistics_org_id = orgResult.rows[0].id;

    const result = await pool.query(
      'SELECT * FROM trucks WHERE logistics_org_id = $1 ORDER BY created_at DESC',
      [logistics_org_id]
    );

    res.json({ trucks: result.rows });

  } catch (error) {
    console.error('Get trucks error:', error);
    res.status(500).json({ error: 'Failed to fetch trucks' });
  }
});

// Update truck location (GPS)
router.put('/trucks/:id/location', authMiddleware, roleMiddleware('logistics'), async (req, res) => {
  try {
    const { id } = req.params;
    const { latitude, longitude } = req.body;

    const result = await pool.query(
      `UPDATE trucks 
       SET current_latitude = $1, current_longitude = $2
       WHERE id = $3
       RETURNING *`,
      [latitude, longitude, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Truck not found' });
    }

    // Broadcast location update
    const io = req.app.get('io');
    io.to(`truck-${id}`).emit('truck-location-update', {
      truckId: id,
      latitude,
      longitude,
      timestamp: new Date()
    });

    res.json({
      message: 'Location updated',
      truck: result.rows[0]
    });

  } catch (error) {
    console.error('Update truck location error:', error);
    res.status(500).json({ error: 'Failed to update location' });
  }
});

// Get hubs
router.get('/hubs', authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude, radius = 50 } = req.query;

    let query = 'SELECT * FROM hubs';
    const params = [];

    // If location provided, find nearby hubs
    if (latitude && longitude) {
      query = `
        SELECT *, 
        (6371 * acos(cos(radians($1)) * cos(radians(latitude)) * 
        cos(radians(longitude) - radians($2)) + sin(radians($1)) * 
        sin(radians(latitude)))) AS distance
        FROM hubs
        HAVING distance < $3
        ORDER BY distance
      `;
      params.push(latitude, longitude, radius);
    }

    const result = await pool.query(query, params);
    res.json({ hubs: result.rows });

  } catch (error) {
    console.error('Get hubs error:', error);
    res.status(500).json({ error: 'Failed to fetch hubs' });
  }
});

module.exports = router;
