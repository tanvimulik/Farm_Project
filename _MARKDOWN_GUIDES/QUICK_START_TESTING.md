# 🚀 QUICK START GUIDE

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB (if using local)
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

### 3. Verify .env Configuration
File: `.env`
```env
MONGODB_URI=mongodb://localhost:27017/farmconnect
PORT=5000
JWT_SECRET=farm_connect_secret_key_2024_secure_token_xyz
PLATFORM_FEE_PERCENTAGE=3
```

### 4. Start Server
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

### 5. Health Check
```bash
curl http://localhost:5000/health
```
**Expected Response:**
```json
{ "status": "ok", "database": "connected" }
```

---

## 🧪 TESTING THE IMPLEMENTATION

### Test 1: User Registration

#### Register Farmer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "password": "password123",
    "role": "farmer",
    "name": "Raj Kumar",
    "village": "Nashik",
    "farmType": "cereal",
    "farmSize": "5",
    "latitude": "19.997",
    "longitude": "73.791"
  }'
```

#### Register Buyer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9123456780",
    "password": "password123",
    "role": "buyer",
    "name": "Amit Patel",
    "buyerType": "kirana",
    "businessName": "Patel Vegetables",
    "deliveryAddress": "Mumbai Central",
    "latitude": "19.076",
    "longitude": "72.877"
  }'
```

**Save the returned JWT tokens for next steps**

---

### Test 2: Crop Listing (Farmer)

#### List a Crop
```bash
curl -X POST http://localhost:5000/api/crops \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_FARMER_TOKEN" \
  -d '{
    "cropType": "wheat",
    "quantity": "100",
    "estimatedPrice": "2000",
    "expectedSaleDate": "2026-03-15",
    "photoUrls": ["https://example.com/crop.jpg"]
  }'
```

**Response:**
```json
{
  "message": "Crop listed successfully - visible in marketplace",
  "crop": {
    "id": "...",
    "cropType": "wheat",
    "quantity": 100,
    "status": "available",
    "mandiPrice": 2000,
    "estimatedPrice": 2000
  }
}
```

#### Save the Crop ID for next steps

---

### Test 3: Buyer Marketplace (Buyer)

#### View Available Crops
```bash
curl -X GET http://localhost:5000/api/crops/marketplace/buyer \
  -H "Authorization: Bearer YOUR_BUYER_TOKEN"
```

**Response:**
```json
{
  "crops": [
    {
      "id": "...",
      "cropType": "wheat",
      "quantity": 100,
      "mandiPrice": 2000,
      "farmerName": "Raj Kumar",
      "farmerRating": 0,
      "trustBadge": false,
      "village": "Nashik",
      "priceBreakdown": {
        "basePrice": "200000.00",
        "transportCost": "200.00",
        "storageCost": "0.00",
        "platformFee": "6000.00",
        "farmerNetAmount": "193800.00",
        "totalAmount": "200000.00"
      }
    }
  ],
  "count": 1
}
```

---

### Test 4: Place Order (Buyer)

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_BUYER_TOKEN" \
  -d '{
    "cropId": "CROP_ID_FROM_STEP_2",
    "quantity": "50",
    "priceOffered": "2000",
    "deliveryDate": "2026-03-15",
    "deliveryType": "delivery"
  }'
```

**Response:**
```json
{
  "message": "Order placed successfully",
  "order": {
    "id": "...",
    "status": "pending",
    "cropId": "...",
    "quantity": 50,
    "priceOffered": 2000,
    "next": "Farmer will confirm receipt of order"
  }
}
```

**Note:** Crop status now changed to 'assigned' and hidden from other buyers ✓

---

### Test 5: Farmer Accepts Order

```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/accept \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_FARMER_TOKEN"
```

**Response:**
```json
{
  "message": "Order accepted - proceed to payment",
  "order": {
    "id": "...",
    "status": "accepted",
    "next": "Buyer will proceed to payment"
  }
}
```

---

### Test 6: Create Escrow Payment

```bash
curl -X POST http://localhost:5000/api/payments/create-order \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_BUYER_TOKEN" \
  -d '{
    "orderId": "ORDER_ID",
    "totalAmount": "100000"
  }'
```

**Response:**
```json
{
  "message": "Payment order created - funds held in escrow",
  "paymentId": "...",
  "priceBreakdown": {
    "basePrice": "100000.00",
    "transportCost": "200.00",
    "storageCost": "0.00",
    "platformFee": "3000.00",
    "totalAmount": "100000.00",
    "farmerWillReceive": "96800.00"
  }
}
```

**Farmer sees: "You will receive ₹96800"** ✓

---

### Test 7: Verify Payment (Hold in Escrow)

```bash
curl -X POST http://localhost:5000/api/payments/verify \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_BUYER_TOKEN" \
  -d '{
    "razorpay_order_id": "RAZORPAY_ORDER_ID",
    "razorpay_payment_id": "RAZORPAY_PAYMENT_ID",
    "razorpay_signature": "SIGNATURE"
  }'
```

**Response:**
```json
{
  "message": "Payment verified and held in escrow",
  "payment": {
    "id": "...",
    "status": "completed",
    "escrowStatus": "held",
    "amount": 100000
  }
}
```

---

### Test 8: Cluster Assignment

```bash
curl -X POST http://localhost:5000/api/clusters/calculate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "orderIds": ["ORDER_ID_1", "ORDER_ID_2"]
  }'
```

**Response:**
```json
{
  "message": "Created 1 clusters",
  "clusters": [
    {
      "clusterId": "...",
      "truckNumber": "MH-12-AB-1234",
      "ordersCount": 2,
      "totalWeight": 100,
      "estimatedPickupTime": "2026-02-27T12:00:00Z"
    }
  ]
}
```

**Transport cost automatically divided among farmers** ✓

---

### Test 9: Confirm Delivery & Release Payment

```bash
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/confirm-delivery \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_BUYER_TOKEN"
```

**Response:**
```json
{
  "message": "Delivery confirmed - payment released to farmer",
  "order": {
    "id": "...",
    "status": "delivered",
    "deliveryConfirmedDate": "2026-02-27T10:30:00Z"
  }
}
```

---

### Test 10: Farmer Earnings

```bash
curl -X GET http://localhost:5000/api/payments/farmer/earnings \
  -H "Authorization: Bearer YOUR_FARMER_TOKEN"
```

**Response:**
```json
{
  "summary": {
    "totalEarned": "96800.00",
    "pendingAmount": "0.00",
    "totalPayments": 1,
    "currency": "INR"
  },
  "payments": [
    {
      "paymentId": "...",
      "orderId": "...",
      "cropType": "wheat",
      "quantity": "50",
      "amount": "96800.00",
      "status": "released",
      "escrowStatus": "released",
      "date": "2026-02-27T10:30:00Z"
    }
  ]
}
```

---

## 📊 DATA FLOW VERIFICATION

✅ Crop: available → assigned → in_transit → delivered
✅ Order: pending → accepted → in_transit → delivered
✅ Payment: pending → completed → held (escrow) → released
✅ Farmer earnings: Real-time calculation
✅ Transport cost: Shared equally
✅ Platform fee: 3% deducted
✅ Real-time notifications: Via Socket.IO

---

## 🛠️ TROUBLESHOOTING

### MongoDB Connection Error
```
Error: cannot connect to MongoDB
Solution:
1. Ensure mongod is running: mongod
2. Check .env MONGODB_URI
3. For Atlas: Enable IP whitelist and use correct password
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
Solution:
1. Kill process: lsof -ti :5000 | xargs kill -9
2. Or change PORT in .env file
```

### JWT Token Expired
```
Error: Invalid token
Solution:
Re-register user and get new token
```

---

## 📝 WHAT'S IMPLEMENTED

✅ MongoDB connection (local/Atlas)
✅ Farmer → List crops (status='available')
✅ Buyer → View only 'available' crops
✅ Farmer → See all her crops in dashboard
✅ Crop visibility logic (status transitions)
✅ Order placement (crop becomes 'assigned')
✅ Escrow payment (held until delivery)
✅ Cluster assignment (region + date grouping)
✅ Transport cost sharing
✅ Automated payment release
✅ Price breakdown (line-by-line)
✅ FPO storage selection (optional)
✅ Real-time notifications
✅ Farmer earnings dashboard

---

## 🔐 Security Notes

- Use environment variables for secrets ✓
- JWT tokens expire in 30 days
- Passwords hashed with bcrypt ✓
- Role-based access control ✓
- Payment handled by Razorpay (PCI-DSS compliant)

---

## 📞 SUPPORT

For issues:
1. Check MongoDB is running
2. Verify all environment variables
3. Check API response error messages
4. Review server console logs

---

**Status: READY FOR TESTING AND DEPLOYMENT ✅**
