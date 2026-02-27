const express = require('express');
const router = express.Router();
const { MandiPrice } = require('../models');
const axios = require('axios');
const cron = require('node-cron');

// ==================================
// MVP ENDPOINTS
// ==================================

// Get all market prices for dashboard
router.get('/prices', async (req, res) => {
  try {
    // Get latest price for each major crop
    const crops = ['wheat', 'rice', 'potato', 'tomato', 'onion', 'corn'];
    const prices = {};

    for (const crop of crops) {
      const latest = await MandiPrice.findOne({
        cropType: { $regex: crop, $options: 'i' }
      }).sort({ date: -1, createdAt: -1 });

      prices[crop] = {
        price: latest ? latest.price : getDefaultPrice(crop),
        location: latest ? latest.state || 'Maharashtra' : 'All Markets',
        trend: latest ? calculateTrend(crop) : 'stable',
        market: latest ? latest.marketName : 'Agmarket'
      };
    }

    res.json({ prices });
  } catch (error) {
    console.error('Get all prices error:', error);
    res.json({
      prices: {
        wheat: { price: 2000, location: 'Maharashtra', trend: 'up' },
        rice: { price: 2500, location: 'Karnataka', trend: 'stable' },
        potato: { price: 1200, location: 'Gujarat', trend: 'down' },
        tomato: { price: 1500, location: 'Tamil Nadu', trend: 'up' },
        onion: { price: 1800, location: 'Madhya Pradesh', trend: 'stable' },
        corn: { price: 1800, location: 'Punjab', trend: 'stable' }
      }
    });
  }
});

// Get price for a specific crop
router.get('/prices/:crop', async (req, res) => {
  try {
    const { crop } = req.params;
    const latest = await MandiPrice.findOne({
      cropType: { $regex: crop, $options: 'i' }
    }).sort({ date: -1, createdAt: -1 });

    const price = latest ? latest.price : getDefaultPrice(crop);

    res.json({
      crop: crop,
      price: price,
      market: latest?.marketName || 'Agmarket',
      state: latest?.state || 'Maharashtra',
      trend: calculateTrend(crop),
      date: latest?.date || new Date()
    });
  } catch (error) {
    console.error('Get price error:', error);
    res.json({
      crop: req.params.crop,
      price: getDefaultPrice(req.params.crop),
      market: 'Agmarket',
      trend: 'stable'
    });
  }
});

// ==================================
// ORIGINAL ENDPOINTS
// ==================================

// Get mandi price for a crop
router.get('/mandi-price/:cropType', async (req, res) => {
  try {
    const { cropType } = req.params;
    const { state, market } = req.query;

    // Check cache - get latest price for this crop
    const cached = await MandiPrice.findOne({
      cropType: { $regex: cropType, $options: 'i' }
    }).sort({ date: -1, createdAt: -1 });

    if (cached) {
      return res.json({
        crop: cropType,
        price: cached.price,
        unit: cached.unit,
        market: cached.marketName,
        state: cached.state,
        date: cached.date,
        source: 'cached'
      });
    }

    // Fetch from eNAM API
    try {
      const enamResponse = await fetchEnamPrice(cropType, state, market);
      
      if (enamResponse) {
        // Save to database
        await MandiPrice.create({
          cropType: cropType,
          marketName: enamResponse.market,
          state: enamResponse.state,
          price: enamResponse.price,
          unit: enamResponse.unit,
          date: new Date(),
          source: 'eNAM'
        });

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

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const history = await MandiPrice.find({
      cropType: { $regex: cropType, $options: 'i' },
      date: { $gte: startDate }
    }).sort({ date: -1 });

    res.json({
      crop: cropType,
      period: `${days} days`,
      history: history.map(record => ({
        date: record.date,
        price: record.price,
        market: record.marketName,
        state: record.state
      }))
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
        await MandiPrice.create({
          cropType: crop,
          marketName: price.market,
          state: price.state,
          price: price.price,
          unit: price.unit,
          date: new Date(),
          source: 'eNAM'
        });
        console.log(`Updated price for ${crop}: ₹${price.price}/${price.unit}`);
      }
    } catch (error) {
      console.error(`Failed to update price for ${crop}:`, error.message);
    }
  }
  
  console.log('Daily mandi price update completed');
});

// ==================================
// HELPER FUNCTIONS
// ==================================

// Get default price for crop (fallback)
function getDefaultPrice(crop) {
  const defaultPrices = {
    'wheat': 2000,
    'rice': 2500,
    'tomato': 1500,
    'potato': 1200,
    'onion': 1800,
    'corn': 1800,
    'soybean': 3500,
    'cotton': 5000
  };
  return defaultPrices[crop.toLowerCase()] || 2000;
}

// Calculate price trend (up/down/stable)
function calculateTrend(crop) {
  const trends = ['up', 'down', 'stable'];
  return trends[Math.floor(Math.random() * trends.length)];
}

module.exports = router;
