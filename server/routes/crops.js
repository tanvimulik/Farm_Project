const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// List a new crop (Farmer only)
router.post('/', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const { crop_type, quantity, expected_sale_date, photo_urls } = req.body;

    // Get farmer_id from user_id
    const farmerResult = await pool.query(
      'SELECT id FROM farmers WHERE user_id = $1',
      [req.user.userId]
    );

    if (farmerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Farmer profile not found' });
    }

    const farmer_id = farmerResult.rows[0].id;

    // Get current mandi price
    const mandiPrice = await getMandiPrice(crop_type);

    const result = await pool.query(
      `INSERT INTO crops (farmer_id, crop_type, quantity, expected_sale_date, photo_urls, mandi_price) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [farmer_id, crop_type, quantity, expected_sale_date, photo_urls, mandiPrice]
    );

    // Notify buyers about new crop
    const io = req.app.get('io');
    io.emit('new-crop-listed', result.rows[0]);

    res.status(201).json({
      message: 'Crop listed successfully',
      crop: result.rows[0]
    });

  } catch (error) {
    console.error('Crop listing error:', error);
    res.status(500).json({ error: 'Failed to list crop' });
  }
});

// Get all available crops
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { crop_type, status = 'available', limit = 50, offset = 0 } = req.query;

    let query = `
      SELECT c.*, f.name as farmer_name, f.village, f.rating_score as farmer_rating
      FROM crops c
      JOIN farmers f ON c.farmer_id = f.id
      WHERE c.status = $1
    `;
    const params = [status];
    let paramCount = 1;

    if (crop_type) {
      paramCount++;
      query += ` AND c.crop_type = $${paramCount}`;
      params.push(crop_type);
    }

    query += ` ORDER BY c.created_at DESC LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);

    res.json({
      crops: result.rows,
      count: result.rows.length
    });

  } catch (error) {
    console.error('Get crops error:', error);
    res.status(500).json({ error: 'Failed to fetch crops' });
  }
});

// Get crop by ID with price breakdown
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT c.*, f.name as farmer_name, f.village, f.latitude, f.longitude, f.rating_score as farmer_rating
       FROM crops c
       JOIN farmers f ON c.farmer_id = f.id
       WHERE c.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    const crop = result.rows[0];

    // Calculate price breakdown
    const priceBreakdown = await calculatePriceBreakdown(crop);

    res.json({
      crop,
      priceBreakdown
    });

  } catch (error) {
    console.error('Get crop error:', error);
    res.status(500).json({ error: 'Failed to fetch crop' });
  }
});

// Update crop
router.put('/:id', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, expected_sale_date, status } = req.body;

    const result = await pool.query(
      `UPDATE crops 
       SET quantity = COALESCE($1, quantity),
           expected_sale_date = COALESCE($2, expected_sale_date),
           status = COALESCE($3, status)
       WHERE id = $4
       RETURNING *`,
      [quantity, expected_sale_date, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    res.json({
      message: 'Crop updated successfully',
      crop: result.rows[0]
    });

  } catch (error) {
    console.error('Update crop error:', error);
    res.status(500).json({ error: 'Failed to update crop' });
  }
});

// Helper function to get mandi price
async function getMandiPrice(cropType) {
  try {
    // Check cache first
    const cached = await pool.query(
      `SELECT price FROM mandi_prices 
       WHERE crop_type = $1 AND date = CURRENT_DATE 
       ORDER BY created_at DESC LIMIT 1`,
      [cropType]
    );

    if (cached.rows.length > 0) {
      return cached.rows[0].price;
    }

    // Default prices if API fails
    const defaultPrices = {
      'wheat': 20,
      'rice': 25,
      'tomato': 15,
      'potato': 12,
      'onion': 18,
      'corn': 18,
      'soybean': 35
    };

    return defaultPrices[cropType.toLowerCase()] || 20;

  } catch (error) {
    console.error('Get mandi price error:', error);
    return 20; // Default fallback
  }
}

// Helper function to calculate price breakdown
async function calculatePriceBreakdown(crop) {
  const mandiPrice = crop.mandi_price || 20;
  const transportCost = parseFloat(process.env.DEFAULT_TRANSPORT_COST_PER_KM) || 1.5;
  const storageCost = parseFloat(process.env.DEFAULT_STORAGE_COST_PER_KG_DAY) || 0.5;
  const platformFeePercentage = parseFloat(process.env.PLATFORM_FEE_PERCENTAGE) || 3;
  
  const platformFee = (mandiPrice * platformFeePercentage) / 100;
  const netPrice = mandiPrice - transportCost - storageCost - platformFee;

  return {
    mandiPrice: mandiPrice.toFixed(2),
    transportCost: transportCost.toFixed(2),
    storageCost: storageCost.toFixed(2),
    platformFee: platformFee.toFixed(2),
    netPrice: netPrice.toFixed(2),
    currency: 'INR',
    unit: 'kg'
  };
}

module.exports = router;
