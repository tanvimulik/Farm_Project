# 🚀 FarmConnect - Complete Implementation Roadmap

## 📋 Project Overview

This document provides a complete step-by-step guide to implement all features of the FarmConnect platform.

---

## ✅ Phase 1: Foundation (PRIORITY - Do This First)

### 1.1 Backend API Configuration
**Status:** ✅ Already Done
- MongoDB connection
- Mongoose models created
- Basic routes setup

### 1.2 Frontend-Backend Connection
**Status:** 🔄 IN PROGRESS
**Files to Update:**
- `script.js` - Add API configuration
- Add API base URL constant
- Add authentication token management
- Add API call functions

**Code Structure:**
```javascript
// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken && { 'Authorization': `Bearer ${authToken}` })
    }
  };
  
  if (data) options.body = JSON.stringify(data);
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  return response.json();
}
```

### 1.3 Authentication Flow
**Priority:** HIGH
**Files:** `script.js`

**Functions to Implement:**
1. `handleFarmerRegister()` - Connect to `/auth/register`
2. `handleBuyerRegister()` - Connect to `/auth/register`
3. `handleLogin()` - Connect to `/auth/login`
4. `loadUserProfile()` - Load user data after login
5. `checkAuth()` - Verify token on page load

### 1.4 Crop Listing Functionality
**Priority:** HIGH
**Files:** `script.js`, `server/routes/crops.js`

**Functions to Implement:**
1. `handleCropListing()` - Submit crop to backend
2. `loadFarmerCrops()` - Fetch farmer's crops
3. `displayCrops()` - Show crops on dashboard
4. `updateCropStatus()` - Update crop status
5. `deleteCrop()` - Withdraw listing

---

## ✅ Phase 2: Buyer Dashboard (CRITICAL)

### 2.1 Buyer Dashboard UI
**Files to Create:**
- Update `index.html` with buyer dashboard sections
- Add buyer-specific CSS in `styles.css`

**Sections Needed:**
1. Market Overview Panel
2. Quick Order Section
3. Available Supply Near You
4. Search Bar
5. My Orders Section
6. Notifications Panel

### 2.2 Crop Search System
**Priority:** HIGH
**Files:** `script.js`, `server/routes/crops.js`

**Features:**
1. Text search by crop name
2. Location-based filtering
3. Price range filtering
4. Quantity filtering
5. Sort by distance/price/delivery time

**Backend Route:**
```javascript
// GET /api/crops/search?q=onion&location=pune&radius=50
router.get('/search', async (req, res) => {
  const { q, location, radius, minPrice, maxPrice } = req.query;
  // Implement search logic with MongoDB text search
  // Use geospatial queries for location filtering
});
```

### 2.3 Order Placement System
**Priority:** HIGH
**Files:** `server/routes/orders.js`, `script.js`

**Flow:**
1. Buyer selects crop
2. Views price breakdown
3. Confirms order
4. Order created with status "pending"
5. Redirect to payment

---

## ✅ Phase 3: Real-Time Mandi Prices

### 3.1 Mandi Price API Integration
**Priority:** MEDIUM
**Files:** `server/routes/market.js`, `server/services/mandiPriceService.js`

**Options:**
1. **Government eNAM API** (Recommended)
   - URL: https://api.data.gov.in/
   - Requires API key
   - Free to use

2. **Agmarknet API**
   - URL: https://agmarknet.gov.in/
   - Scraping required

3. **Mock Data** (For Demo)
   - Create static price data
   - Update daily

**Implementation:**
```javascript
// server/services/mandiPriceService.js
const axios = require('axios');

async function fetchMandiPrice(cropType, market = 'pune') {
  try {
    const response = await axios.get(
      `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070`,
      {
        params: {
          'api-key': process.env.ENAM_API_KEY,
          'format': 'json',
          'filters[commodity]': cropType,
          'filters[market]': market
        }
      }
    );
    return response.data;
  } catch (error) {
    // Return default price if API fails
    return getDefaultPrice(cropType);
  }
}
```

### 3.2 Price Auto-Refresh
**Files:** `script.js`

**Implementation:**
```javascript
// Refresh prices every 5 minutes
setInterval(async () => {
  if (currentPage === 'farmer-dashboard' || currentPage === 'buyer-dashboard') {
    await refreshMandiPrices();
  }
}, 5 * 60 * 1000);
```

---

## ✅ Phase 4: FPO System

### 4.1 FPO Model
**File:** `server/models/FPO.js`

```javascript
const fpoSchema = new mongoose.Schema({
  name: String,
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number] // [longitude, latitude]
  },
  address: String,
  contactNumber: String,
  serviceAreas: [String],
  capacity: Number,
  currentStorage: Number,
  rating: Number,
  verified: Boolean,
  trucks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Truck' }]
});
```

### 4.2 Auto-Assign Nearest FPO
**File:** `server/services/fpoService.js`

```javascript
async function assignNearestFPO(farmerLocation) {
  const nearestFPO = await FPO.findOne({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: farmerLocation
        },
        $maxDistance: 50000 // 50km
      }
    },
    verified: true
  });
  return nearestFPO;
}
```

---

## ✅ Phase 5: Clustering Algorithm

### 5.1 Cluster Creation Logic
**File:** `server/services/clusterService.js`

**Algorithm:**
```javascript
async function createCluster(cropType, region) {
  // 1. Find all available crops of same type in region
  const crops = await Crop.find({
    cropType,
    status: 'available',
    // Within 50km radius
  }).populate('farmerId');
  
  // 2. Group by proximity (50km clusters)
  const clusters = groupByProximity(crops, 50);
  
  // 3. For each cluster, check if total quantity >= truck capacity
  for (const cluster of clusters) {
    const totalQuantity = cluster.reduce((sum, crop) => sum + crop.quantity, 0);
    
    if (totalQuantity >= TRUCK_MIN_CAPACITY) {
      // 4. Assign truck
      const truck = await findAvailableTruck(cluster[0].farmerId.location);
      
      // 5. Create cluster record
      await Cluster.create({
        crops: cluster.map(c => c._id),
        truckId: truck._id,
        totalQuantity,
        status: 'forming'
      });
    }
  }
}
```

### 5.2 Proximity Grouping
```javascript
function groupByProximity(crops, radiusKm) {
  const clusters = [];
  const used = new Set();
  
  for (const crop of crops) {
    if (used.has(crop._id)) continue;
    
    const cluster = [crop];
    used.add(crop._id);
    
    for (const otherCrop of crops) {
      if (used.has(otherCrop._id)) continue;
      
      const distance = calculateDistance(
        crop.farmerId.location.coordinates,
        otherCrop.farmerId.location.coordinates
      );
      
      if (distance <= radiusKm) {
        cluster.push(otherCrop);
        used.add(otherCrop._id);
      }
    }
    
    clusters.push(cluster);
  }
  
  return clusters;
}
```

---

## ✅ Phase 6: Live GPS Tracking

### 6.1 WebSocket Setup
**File:** `server/index.js` (Already has Socket.io)

**Events to Implement:**
```javascript
io.on('connection', (socket) => {
  // Driver updates location
  socket.on('update-location', async (data) => {
    const { truckId, latitude, longitude } = data;
    
    // Update truck location in DB
    await Truck.findByIdAndUpdate(truckId, {
      currentLatitude: latitude,
      currentLongitude: longitude
    });
    
    // Broadcast to all tracking this truck
    io.to(`truck-${truckId}`).emit('location-updated', {
      truckId,
      latitude,
      longitude,
      timestamp: new Date()
    });
  });
  
  // Buyer/Farmer tracks truck
  socket.on('track-truck', (truckId) => {
    socket.join(`truck-${truckId}`);
  });
});
```

### 6.2 Frontend Tracking
**File:** `script.js`

```javascript
function initTruckTracking(truckId) {
  const socket = io('http://localhost:5000');
  
  socket.emit('track-truck', truckId);
  
  socket.on('location-updated', (data) => {
    updateMapMarker(data.latitude, data.longitude);
    updateETA(data);
  });
}
```

---

## ✅ Phase 7: Escrow Payment System

### 7.1 Razorpay Integration
**File:** `server/routes/payments.js`

```javascript
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

router.post('/create-order', async (req, res) => {
  const { orderId, amount } = req.body;
  
  const options = {
    amount: amount * 100, // paise
    currency: 'INR',
    receipt: orderId,
    payment_capture: 0 // Manual capture (escrow)
  };
  
  const razorpayOrder = await razorpay.orders.create(options);
  
  res.json({ orderId: razorpayOrder.id });
});

router.post('/capture-payment', async (req, res) => {
  const { paymentId, amount } = req.body;
  
  // Capture payment after delivery confirmation
  await razorpay.payments.capture(paymentId, amount * 100);
  
  // Split payment
  await splitPayment(paymentId, amount);
});
```

### 7.2 Payment Splitting
```javascript
async function splitPayment(paymentId, totalAmount) {
  const order = await Order.findOne({ razorpayPaymentId: paymentId })
    .populate('cropId');
  
  const breakdown = {
    farmerShare: totalAmount * 0.85, // 85%
    fpoFee: totalAmount * 0.10,      // 10%
    platformFee: totalAmount * 0.05   // 5%
  };
  
  // Transfer to farmer
  await transferToFarmer(order.cropId.farmerId, breakdown.farmerShare);
  
  // Transfer to FPO
  await transferToFPO(order.fpoId, breakdown.fpoFee);
  
  // Platform keeps platformFee
}
```

---

## ✅ Phase 8: Voice Features

### 8.1 Voice Search
**File:** `script.js`

```javascript
function initVoiceSearch() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 
                     currentLanguage === 'mr' ? 'mr-IN' : 'en-US';
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    searchCrops(transcript);
  };
  
  document.getElementById('voice-search-btn').onclick = () => {
    recognition.start();
  };
}
```

### 8.2 Voice Narration
```javascript
function speakText(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 
                   currentLanguage === 'mr' ? 'mr-IN' : 'en-US';
  speechSynthesis.speak(utterance);
}
```

---

## ✅ Phase 9: Advanced Features

### 9.1 Price Analytics
**File:** `server/routes/analytics.js`

```javascript
router.get('/price-trends', async (req, res) => {
  const { cropType, days = 30 } = req.query;
  
  const trends = await MandiPrice.aggregate([
    {
      $match: {
        cropType,
        date: { $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) }
      }
    },
    {
      $group: {
        _id: '$date',
        avgPrice: { $avg: '$price' },
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' }
      }
    },
    { $sort: { _id: 1 } }
  ]);
  
  res.json({ trends });
});
```

### 9.2 Notifications System
**File:** `server/services/notificationService.js`

```javascript
async function sendNotification(userId, title, message, type) {
  await Notification.create({
    userId,
    title,
    message,
    type,
    read: false
  });
  
  // Send via Socket.io
  io.to(`user-${userId}`).emit('notification', {
    title,
    message,
    type
  });
  
  // Optional: Send SMS/Email
  if (type === 'critical') {
    await sendSMS(userId, message);
  }
}
```

---

## 📊 Implementation Priority

### Week 1: Core Functionality
1. ✅ Frontend-Backend Connection
2. ✅ Authentication Working
3. ✅ Crop Listing Working
4. ✅ Buyer Dashboard Basic
5. ✅ Search Functionality

### Week 2: FPO & Clustering
1. FPO Model & Assignment
2. Clustering Algorithm
3. Truck Assignment
4. Order Flow

### Week 3: Payments & Tracking
1. Razorpay Integration
2. Escrow System
3. GPS Tracking
4. Status Updates

### Week 4: Advanced Features
1. Voice Search
2. Price Analytics
3. Notifications
4. Multilingual Complete

---

## 🧪 Testing Checklist

### Farmer Flow
- [ ] Register as farmer
- [ ] Login
- [ ] List crop
- [ ] View dashboard with real data
- [ ] Update crop
- [ ] Withdraw listing
- [ ] View orders
- [ ] Track delivery

### Buyer Flow
- [ ] Register as buyer
- [ ] Login
- [ ] Search crops
- [ ] Filter results
- [ ] View crop details
- [ ] Place order
- [ ] Make payment
- [ ] Track delivery
- [ ] Confirm delivery

### System Flow
- [ ] FPO auto-assignment
- [ ] Cluster formation
- [ ] Truck assignment
- [ ] Price updates
- [ ] Notifications sent
- [ ] Payment splitting

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Setup MongoDB Atlas
# Add MONGODB_URI to .env

# Start backend
npm start

# Start frontend (new terminal)
npx http-server -p 8000

# Or use run-all
node run-all.js
```

---

## 📚 API Endpoints Reference

See `API_COMPLETE_TESTS.json` for full list.

**Key Endpoints:**
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login
- POST `/api/crops` - List crop
- GET `/api/crops/search` - Search crops
- POST `/api/orders` - Place order
- POST `/api/payments/create` - Create payment
- GET `/api/market/prices` - Get mandi prices

---

## 🎯 Success Metrics

Your platform is ready when:
- ✅ All buttons work
- ✅ Data flows frontend ↔ backend ↔ MongoDB
- ✅ Real-time prices display
- ✅ Orders can be placed
- ✅ Payments work (test mode)
- ✅ Tracking shows location
- ✅ Multilingual works
- ✅ Voice features work

---

**This roadmap will guide you through building the complete platform step by step!**
