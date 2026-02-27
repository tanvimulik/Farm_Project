# 🧪 API Testing Guide

## Complete API Testing Documentation

---

## 📋 Files Created:

1. **API_COMPLETE_TESTS.json** - All API endpoints with test data
2. **test-api.sh** - Bash script for Linux/Mac
3. **test-api.bat** - Batch script for Windows
4. **This README** - Testing instructions

---

## 🚀 Quick Start

### Step 1: Start Server

```bash
npm start
```

**You should see:**
```
═══════════════════════════════════════════════════════
🚀 Starting FarmConnect Server...
═══════════════════════════════════════════════════════
🔄 Connecting to MongoDB Atlas...
✅ MongoDB Connected Successfully!
📊 Host: cluster0-shard-00-00.xxxxx.mongodb.net
🗄️  Database: farmconnect
🔌 Connection State: Connected
✅ MongoDB Connection: SUCCESS
📊 Database Status: CONNECTED
═══════════════════════════════════════════════════════
✅ Server Status: RUNNING
🌐 Port: 5000
📍 Environment: development
🔗 API Base URL: http://localhost:5000
🏠 Frontend URL: http://localhost:8000
═══════════════════════════════════════════════════════
```

**If MongoDB is NOT connected, you'll see:**
```
❌ MongoDB Connection: FAILED
⚠️  Error: [error message]
💡 Check your MONGODB_URI in .env file
```

---

## 🧪 Testing Methods

### Method 1: Using Test Scripts (Easiest)

**Windows:**
```bash
test-api.bat
```

**Linux/Mac:**
```bash
chmod +x test-api.sh
./test-api.sh
```

### Method 2: Using curl (Manual)

**Health Check:**
```bash
curl http://localhost:5000/health
```

**Register Farmer:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "password": "farmer123",
    "role": "farmer",
    "name": "Ramesh Kumar",
    "village": "Shirdi",
    "farmType": "medium",
    "farmSize": 3.5,
    "latitude": 19.7645,
    "longitude": 74.9876
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "password": "farmer123"
  }'
```

**Copy the token from response!**

**Get Farmer Profile:**
```bash
curl -X GET http://localhost:5000/api/farmers/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Method 3: Using Postman

1. Download Postman: https://www.postman.com/downloads/
2. Import `API_COMPLETE_TESTS.json`
3. Set `baseUrl` variable to `http://localhost:5000`
4. Run tests

### Method 4: Using Thunder Client (VS Code)

1. Install Thunder Client extension in VS Code
2. Import `API_COMPLETE_TESTS.json`
3. Run tests directly in VS Code

### Method 5: Using REST Client (VS Code)

1. Install REST Client extension
2. Use `api-tests.http` file
3. Click "Send Request" above each request

---

## 📊 All API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user (farmer/buyer/logistics) |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/verify` | Verify JWT token |

### 👨‍🌾 Farmers

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/farmers/profile` | Get farmer profile | ✅ Farmer |
| GET | `/api/farmers/dashboard` | Get dashboard stats | ✅ Farmer |
| GET | `/api/farmers/orders` | Get farmer's orders | ✅ Farmer |
| PUT | `/api/farmers/profile` | Update profile | ✅ Farmer |

### 🌾 Crops

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/crops` | List new crop | ✅ Farmer |
| GET | `/api/crops` | Get all crops | ✅ Any |
| GET | `/api/crops/:id` | Get crop by ID | ✅ Any |
| PUT | `/api/crops/:id` | Update crop | ✅ Farmer |

### 🛒 Buyers

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/buyers/profile` | Get buyer profile | ✅ Buyer |
| GET | `/api/buyers/dashboard` | Get dashboard | ✅ Buyer |
| PUT | `/api/buyers/profile` | Update profile | ✅ Buyer |

### 📦 Orders

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/orders` | Create order | ✅ Buyer |
| GET | `/api/orders` | Get all orders | ✅ Any |
| GET | `/api/orders/:id` | Get order by ID | ✅ Any |
| PUT | `/api/orders/:id` | Update order | ✅ Any |
| DELETE | `/api/orders/:id` | Cancel order | ✅ Any |

### 🚚 Logistics

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/logistics/profile` | Get logistics profile | ✅ Logistics |
| POST | `/api/logistics/trucks` | Add truck | ✅ Logistics |
| GET | `/api/logistics/trucks` | Get all trucks | ✅ Logistics |
| PUT | `/api/logistics/trucks/:id/location` | Update truck GPS | ✅ Logistics |

### 🔗 Clusters

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/clusters` | Create cluster | ✅ Any |
| GET | `/api/clusters` | Get all clusters | ✅ Any |
| POST | `/api/clusters/:id/assign` | Assign to cluster | ✅ Any |

### 💰 Payments

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/payments` | Create payment | ✅ Buyer |
| GET | `/api/payments/order/:id` | Get payment by order | ✅ Any |
| PUT | `/api/payments/:id/release` | Release payment | ✅ Any |

### ⭐ Ratings

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/ratings` | Create rating | ✅ Any |
| GET | `/api/ratings/user/:id` | Get user ratings | ✅ Any |

### 🔔 Notifications

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/notifications` | Get notifications | ✅ Any |
| PUT | `/api/notifications/:id/read` | Mark as read | ✅ Any |
| PUT | `/api/notifications/read-all` | Mark all as read | ✅ Any |

### 📈 Market Prices

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/market/prices` | Get mandi prices | ✅ Any |
| GET | `/api/market/trends` | Get price trends | ✅ Any |

### ❤️ Health

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/health` | Server health check | ❌ No |

---

## 🔑 Authentication Flow

### 1. Register
```json
POST /api/auth/register
{
  "phone": "9876543210",
  "password": "farmer123",
  "role": "farmer",
  "name": "Ramesh Kumar",
  "village": "Shirdi"
}
```

**Response:**
```json
{
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1234567890abcdef12345",
    "phone": "9876543210",
    "role": "farmer"
  }
}
```

### 2. Save Token
Copy the `token` value from response.

### 3. Use Token
Add to all subsequent requests:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📝 Test Scenarios

### Scenario 1: Farmer Journey

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","password":"farmer123","role":"farmer","name":"Ramesh Kumar","village":"Shirdi"}'

# 2. Login (if already registered)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","password":"farmer123"}'

# 3. Get Profile
curl -X GET http://localhost:5000/api/farmers/profile \
  -H "Authorization: Bearer YOUR_TOKEN"

# 4. List Crop
curl -X POST http://localhost:5000/api/crops \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cropType":"wheat","quantity":500,"expectedSaleDate":"2026-03-15"}'

# 5. View Dashboard
curl -X GET http://localhost:5000/api/farmers/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Scenario 2: Buyer Journey

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543211","password":"buyer123","role":"buyer","name":"Suresh Patil","buyerType":"kirana","businessName":"Patil Store","deliveryAddress":"Pune"}'

# 2. Browse Crops
curl -X GET "http://localhost:5000/api/crops?status=available" \
  -H "Authorization: Bearer YOUR_TOKEN"

# 3. Create Order
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cropId":"CROP_ID","quantity":100,"priceOffered":18,"deliveryType":"delivery"}'
```

---

## 🐛 Troubleshooting

### Error: "Cannot connect to server"

**Check:**
1. Is server running? (`npm start`)
2. Is it on port 5000?
3. Check console for errors

### Error: "MongoDB connection failed"

**Check:**
1. Is `MONGODB_URI` set in `.env`?
2. Is MongoDB Atlas cluster running?
3. Is IP whitelisted?
4. Is username/password correct?

### Error: "Invalid token" or "No token provided"

**Solution:**
1. Register or login first
2. Copy the token from response
3. Add to Authorization header: `Bearer YOUR_TOKEN`

### Error: "User already exists"

**Solution:**
Use different phone number or login with existing credentials.

---

## 📚 Additional Resources

- **Full API List:** `API_COMPLETE_TESTS.json`
- **MongoDB Setup:** `MONGODB_SETUP.md`
- **Quick Start:** `QUICKSTART_MONGODB.md`
- **Migration Guide:** `MONGODB_MIGRATION_COMPLETE.md`

---

## ✅ Testing Checklist

- [ ] Server starts successfully
- [ ] MongoDB connection shows "SUCCESS"
- [ ] Health check returns `{"status":"ok"}`
- [ ] Can register farmer
- [ ] Can login
- [ ] Can get profile with token
- [ ] Can list crop
- [ ] Can view all crops
- [ ] Can register buyer
- [ ] Can create order

---

## 🎯 Quick Test Commands

**Test everything in 30 seconds:**

```bash
# 1. Health
curl http://localhost:5000/health

# 2. Register
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"phone":"9999999999","password":"test123","role":"farmer","name":"Test","village":"Test"}'

# 3. Login
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"phone":"9999999999","password":"test123"}'
```

---

**Happy Testing! 🚀**
