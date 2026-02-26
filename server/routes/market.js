const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const axios = require('axios');
const cron = require('node-cron');

// Get mandi price for a crop
router.get('/mandi-price/:cropType', async (req, res) => {
  try {
    const { cropType } = req.params;
    const { state, market } = req.query;

    // Check cache first
    const cached = await pool.query(
      `SELECT * FROM mandi_prices 
       WHERE crop_type = $1 AND date = CURRENT_DATE
       ORDER BY created_at DESC LIMIT 1`,
      [cropType]
    );

    if (cached.rows.length > 0) {
      return res.json({
        crop: cropType,
        price: cached.rows[0].price,
        unit: cached.rows[0].unit,
        market: cached.rows[0].market_name,
        state: cached.rows[0].state,
        date: cached.rows[0].date,
        source: 'cache'
      });
    }

    // Fetch from eNAM API
    try {
      const enamResponse = await fetchEnamPrice(cropType, state, market);
      
      if (enamResponse) {
        // Cache the price
        await pool.query(
          `INSERT INTO mandi_prices (crop_type, market_name, state, price, unit, date, source)
           VALUES ($1, $2, $3, $4, $5, CURRENT_DATE, 'eNAM')
           ON CONFLICT (crop_type, market_name, date) DO UPDATE
           SET price = $4, unit = $5`,
          [cropType, enamResponse.market, enamResponse.state, enamResponse.price, enamResponse.unit]
        );

        return res.json({
          crop: cropType,
          ...enamResponse,
          source: 'eNAM'
        });
      }
    } catch (apiError) {
      console.error('eNAM API error:', apiError);
    }

    // Fallback to default prices
    const defaultPrices = {
      'wheat': { price: 20, unit: 'kg' },
      'rice': { price: 25, unit: 'kg' },
      'tomato': { price: 15, unit: 'kg' },
      'potato': { price: 12, unit: 'kg' },
      'onion': { price: 18, unit: 'kg' },
      'corn': { price: 18, unit: 'kg' },
      'soybean': { price: 35, unit: 'kg' }
    };

    const fallbackPrice = defaultPrices[cropType.toLowerCase()] || { price: 20, unit: 'kg' };

    res.json({
      crop: cropType,
      price: fallbackPrice.price,
      unit: fallbackPrice.unit,
      source: 'default',
      note: 'Using default price. Real-time data unavailable.'
    });

  } catch (error) {
    console.error('Get mandi price error:', error);
    res.status(500).json({ error: 'Failed to fetch mandi price' });
  }
});

// Get price history
router.get('/price-history/:cropType', async (req, res) => {
  try {
    const { cropType } = req.params;
    const { days = 30 } = req.query;

    const result = await pool.query(
      `SELECT date, AVG(price) as avg_price, MIN(price) as min_price, MAX(price) as max_price
       FROM mandi_prices
       WHERE crop_type = $1 AND date >= CURRENT_DATE - INTERVAL '${days} days'
       GROUP BY date
       ORDER BY date DESC`,
      [cropType]
    );

    res.json({
      crop: cropType,
      history: result.rows
    });

  } catch (error) {
    console.error('Get price history error:', error);
    res.status(500).json({ error: 'Failed to fetch price history' });
  }
});

// Fetch from eNAM API
async function fetchEnamPrice(cropType, state, market) {
  try {
    const apiUrl = process.env.ENAM_API_URL;
    const apiKey = process.env.ENAM_API_KEY;

    if (!apiUrl || !apiKey) {
      console.log('eNAM API credentials not configured');
      return null;
    }

    // Map crop names to eNAM commodity codes
    const commodityMap = {
      'wheat': 'Wheat',
      'rice': 'Rice',
      'tomato': 'Tomato',
      'potato': 'Potato',
      'onion': 'Onion'
    };

    const commodity = commodityMap[cropType.toLowerCase()];
    
    if (!commodity) {
      return null;
    }

    const response = await axios.get(apiUrl, {
      params: {
        api_key: apiKey,
        format: 'json',
        filters: {
          commodity: commodity,
          state: state || 'Maharashtra'
        }
      },
      timeout: 5000
    });

    if (response.data && response.data.records && response.data.records.length > 0) {
      const record = response.data.records[0];
      return {
        price: parseFloat(record.modal_price) || parseFloat(record.max_price),
        unit: 'quintal',
        market: record.market,
        state: record.state,
        date: record.arrival_date
      };
    }

    return null;

  } catch (error) {
    console.error('eNAM API fetch error:', error.message);
    return null;
  }
}

// Cron job to update mandi prices daily at 6 AM
cron.schedule('0 6 * * *', async () => {
  console.log('Running daily mandi price update...');
  
  const crops = ['wheat', 'rice', 'tomato', 'potato', 'onion', 'corn', 'soybean'];
  
  for (const crop of crops) {
    try {
      const price = await fetchEnamPrice(crop);
      if (price) {
        await pool.query(
          `INSERT INTO mandi_prices (crop_type, market_name, state, price, unit, date, source)
           VALUES ($1, $2, $3, $4, $5, CURRENT_DATE, 'eNAM')
           ON CONFLICT (crop_type, market_name, date) DO UPDATE
           SET price = $4, unit = $5`,
          [crop, price.market, price.state, price.price, price.unit]
        );
        console.log(`Updated price for ${crop}: ₹${price.price}/${price.unit}`);
      }
    } catch (error) {
      console.error(`Failed to update price for ${crop}:`, error.message);
    }
  }
  
  console.log('Daily mandi price update completed');
});

module.exports = router;
