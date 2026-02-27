# 📊 FarmConnect - Visual Setup & Flow Guide

## 🎯 Complete Setup Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    INSTALLATION PHASE                        │
└─────────────────────────────────────────────────────────────┘

Step 1: Install Node.js
   ↓
   [Download from nodejs.org] → [Run installer] → [Verify: node --version]
   
Step 2: Install PostgreSQL
   ↓
   [Download PostgreSQL] → [Install] → [Set password: postgres123] → [Verify: psql --version]
   
Step 3: Install Git (Optional)
   ↓
   [Download Git] → [Install with defaults]

┌─────────────────────────────────────────────────────────────┐
│                    PROJECT SETUP PHASE                       │
└─────────────────────────────────────────────────────────────┘

Step 4: Open Project Folder
   ↓
   [Navigate to project] → [Open terminal/cmd in folder]
   
Step 5: Install Dependencies
   ↓
   npm install
   ↓
   [Wait 2-5 minutes] → [See "added X packages"]
   
Step 6: Create Database
   ↓
   psql -U postgres
   ↓
   CREATE DATABASE farmconnect;
   ↓
   \q
   
Step 7: Create Tables
   ↓
   psql -U postgres -d farmconnect -f server/database/schema.sql
   ↓
   [See "CREATE TABLE" messages]
   
Step 8: Add Sample Data
   ↓
   psql -U postgres -d farmconnect -f server/database/seed.sql
   ↓
   [See "INSERT" messages]
   
Step 9: Configure Environment
   ↓
   [Copy .env.example to .env] → [Edit DB_PASSWORD]

┌─────────────────────────────────────────────────────────────┐
│                    RUNNING THE APP                           │
└─────────────────────────────────────────────────────────────┘

Terminal 1: Start Backend
   ↓
   npm start
   ↓
   ✅ Server running on port 5000
   ✅ Database connected
   
Terminal 2: Start Frontend
   ↓
   npx http-server -p 8000
   ↓
   ✅ Available on http://localhost:8000
   
Browser: Open Application
   ↓
   http://localhost:8000
   ↓
   🎉 FarmConnect Homepage!
```

---

## 🗂️ Project Structure Explained

```
farmconnect-marketplace/
│
├── 📄 index.html              ← Main webpage (open this in browser)
├── 🎨 styles.css              ← Makes it look pretty
├── ⚡ script.js               ← Makes it interactive
│
├── 📁 server/                 ← Backend code (Node.js)
│   ├── 📄 index.js            ← Main server file
│   │
│   ├── 📁 routes/             ← API endpoints
│   │   ├── auth.js            ← Login/Register
│   │   ├── farmers.js         ← Farmer features
│   │   ├── buyers.js          ← Buyer features
│   │   ├── crops.js           ← Crop management
│   │   ├── orders.js          ← Order management
│   │   ├── logistics.js       ← Truck/Hub management
│   │   ├── clusters.js        ← Cluster algorithm
│   │   ├── payments.js        ← Payment handling
│   │   ├── ratings.js         ← Rating system
│   │   ├── notifications.js   ← Notifications
│   │   └── market.js          ← Mandi prices
│   │
│   ├── 📁 database/           ← Database files
│   │   ├── schema.sql         ← Creates tables
│   │   └── seed.sql           ← Sample data
│   │
│   ├── 📁 config/             ← Configuration
│   │   ├── database.js        ← Database connection
│   │   └── redis.js           ← Redis connection
│   │
│   └── 📁 middleware/         ← Security
│       └── auth.js            ← Authentication
│
├── 📄 package.json            ← Project info & dependencies
├── 📄 .env                    ← Your configuration (passwords, etc.)
├── 📄 .env.example            ← Template for .env
│
└── 📚 Documentation/
    ├── README.md              ← Original simple guide
    ├── README_FULLSTACK.md    ← Complete technical docs
    ├── BEGINNER_SETUP_GUIDE.md ← You are here!
    ├── WINDOWS_SETUP.md       ← Windows-specific guide
    ├── QUICKSTART.md          ← Quick reference
    └── PROJECT_SUMMARY.md     ← What's implemented
```

---

## 🔄 How the Application Works

### User Registration Flow

```
User Opens Website
       ↓
Clicks "Get Started"
       ↓
Selects Role (Farmer/Buyer/Logistics)
       ↓
Fills Registration Form
   • Name
   • Phone
   • Location (GPS)
   • Other details
       ↓
Clicks "Register"
       ↓
Frontend sends data to Backend
       ↓
Backend:
   1. Validates data
   2. Hashes password
   3. Saves to database
   4. Creates JWT token
       ↓
Backend sends token back
       ↓
Frontend saves token
       ↓
User is logged in! → Dashboard
```

### Crop Listing Flow (Farmer)

```
Farmer Logs In
       ↓
Clicks "List New Crop"
       ↓
Selects Crop Type (wheat, rice, etc.)
       ↓
Enters Quantity (kg)
       ↓
Selects Expected Sale Date
       ↓
(Optional) Uploads Photos
       ↓
Clicks "List Crop"
       ↓
Frontend sends to Backend
       ↓
Backend:
   1. Gets current mandi price (from eNAM API)
   2. Calculates price breakdown:
      • Mandi Price: ₹20/kg
      • Transport: -₹1.5/kg
      • Storage: -₹0.5/kg
      • Platform Fee: -₹0.6/kg
      • Net to Farmer: ₹17.4/kg
   3. Saves crop to database
   4. Broadcasts to all buyers (WebSocket)
       ↓
Buyers see new crop notification
       ↓
Farmer sees crop in dashboard
```

### Order Flow (Complete Journey)

```
BUYER SIDE:
Buyer searches crops
       ↓
Finds wheat: 500kg @ ₹20/kg
       ↓
Clicks "Place Order"
       ↓
Enters quantity: 200kg
       ↓
Confirms order
       ↓
Backend creates order (status: pending)
       ↓
Farmer gets notification 🔔

FARMER SIDE:
Farmer sees new order
       ↓
Reviews order details
       ↓
Clicks "Accept Order"
       ↓
Backend updates order (status: accepted)
       ↓
Triggers cluster calculation

CLUSTER ALGORITHM:
Backend finds:
   • All accepted orders in region
   • Nearby farmers (within 50km)
   • Nearest hub
   • Available truck with capacity
       ↓
Creates cluster:
   • Farmer 1: 200kg wheat
   • Farmer 2: 150kg rice
   • Farmer 3: 100kg tomato
   • Total: 450kg
   • Truck: MH12AB1234 (capacity: 2000kg)
   • Hub: Pune Central Hub
       ↓
Assigns pickup sequence:
   1. Farmer 3 (closest to hub)
   2. Farmer 1
   3. Farmer 2
       ↓
Calculates ETA: 2 hours
       ↓
Notifies all farmers 🔔

LOGISTICS SIDE:
Truck driver gets assignment
       ↓
Starts journey
       ↓
Updates GPS location every minute
       ↓
Backend broadcasts location (WebSocket)
       ↓
Farmers & buyers see live tracking 📍

PICKUP:
Truck arrives at Farmer 1
       ↓
Farmer delivers 200kg to truck
       ↓
Driver confirms pickup
       ↓
Backend updates order (status: picked)
       ↓
Truck goes to hub

HUB:
Truck arrives at hub
       ↓
Unloads all crops
       ↓
(Optional) Crops stored in cold storage
       ↓
Storage cost calculated: ₹0.5/kg/day
       ↓
Truck loads buyer's orders
       ↓
Heads to buyer location

DELIVERY:
Truck arrives at buyer
       ↓
Buyer receives 200kg wheat
       ↓
Buyer confirms delivery in app
       ↓
Backend updates order (status: delivered)

PAYMENT:
Backend releases escrow payment:
   • Total: ₹4,100 (200kg × ₹20.50)
   • To Farmer: ₹3,480 (200kg × ₹17.4)
   • To Logistics: ₹300 (transport)
   • To Hub: ₹100 (storage)
   • To Platform: ₹123 (3% fee)
       ↓
Farmer gets payment notification 💰
       ↓
Money transferred to bank account

RATING:
Buyer rates farmer: ⭐⭐⭐⭐⭐
       ↓
Farmer rates buyer: ⭐⭐⭐⭐⭐
       ↓
Ratings updated in profiles
       ↓
✅ Transaction Complete!
```

---

## 🗄️ Database Tables Explained

```
┌─────────────┐
│    USERS    │  ← All users (farmers, buyers, logistics)
├─────────────┤
│ id          │
│ phone       │  ← Login username
│ password    │  ← Encrypted
│ role        │  ← farmer/buyer/logistics
│ verified    │
└─────────────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ↓              ↓              ↓              ↓
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   FARMERS   │ │   BUYERS    │ │  LOGISTICS  │ │   ADMINS    │
├─────────────┤ ├─────────────┤ ├─────────────┤ ├─────────────┤
│ name        │ │ name        │ │ org_name    │ │ name        │
│ village     │ │ buyer_type  │ │ trucks      │ │ permissions │
│ farm_size   │ │ address     │ │ service_area│ │             │
│ latitude    │ │ latitude    │ │             │ │             │
│ longitude   │ │ longitude   │ │             │ │             │
│ rating      │ │ rating      │ │ rating      │ │             │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
       │              │
       ↓              ↓
┌─────────────┐ ┌─────────────┐
│    CROPS    │ │   ORDERS    │
├─────────────┤ ├─────────────┤
│ farmer_id   │ │ buyer_id    │
│ crop_type   │ │ crop_id     │
│ quantity    │ │ quantity    │
│ mandi_price │ │ price       │
│ status      │ │ status      │
│ photos      │ │ delivery    │
└─────────────┘ └─────────────┘
       │              │
       └──────┬───────┘
              ↓
       ┌─────────────┐
       │  CLUSTERS   │  ← Groups orders together
       ├─────────────┤
       │ truck_id    │
       │ hub_id      │
       │ total_weight│
       │ ETA         │
       └─────────────┘
              │
              ↓
       ┌─────────────┐
       │   TRUCKS    │
       ├─────────────┤
       │ truck_number│
       │ capacity    │
       │ latitude    │  ← GPS location
       │ longitude   │
       │ status      │
       └─────────────┘
```

---

## 🌐 API Endpoints Map

```
http://localhost:5000/api/

├── /auth/
│   ├── POST /register      ← Create new account
│   ├── POST /login         ← Login
│   └── GET  /verify        ← Check if logged in
│
├── /farmers/
│   ├── GET  /profile       ← Get farmer info
│   ├── GET  /dashboard     ← Stats & earnings
│   ├── GET  /orders        ← Order history
│   └── PUT  /profile       ← Update info
│
├── /buyers/
│   ├── GET  /profile       ← Get buyer info
│   ├── GET  /search-crops  ← Find crops
│   └── GET  /orders        ← Order history
│
├── /crops/
│   ├── POST /              ← List new crop
│   ├── GET  /              ← Get all crops
│   ├── GET  /:id           ← Get one crop
│   └── PUT  /:id           ← Update crop
│
├── /orders/
│   ├── POST /              ← Create order
│   ├── PUT  /:id/accept    ← Accept order
│   ├── PUT  /:id/confirm   ← Confirm delivery
│   └── GET  /:id           ← Order details
│
├── /logistics/
│   ├── POST /trucks        ← Register truck
│   ├── GET  /trucks        ← List trucks
│   ├── PUT  /trucks/:id/location  ← Update GPS
│   └── GET  /hubs          ← Find hubs
│
├── /clusters/
│   ├── POST /calculate     ← Create cluster
│   └── GET  /:id           ← Cluster details
│
├── /payments/
│   ├── POST /create-order  ← Start payment
│   ├── POST /verify        ← Verify payment
│   ├── POST /release       ← Release escrow
│   └── GET  /history       ← Payment history
│
├── /market/
│   ├── GET  /mandi-price/:crop    ← Current price
│   └── GET  /price-history/:crop  ← Price trends
│
├── /ratings/
│   ├── POST /              ← Submit rating
│   └── GET  /user/:id      ← User ratings
│
└── /notifications/
    ├── POST /              ← Send notification
    ├── GET  /              ← Get notifications
    └── PUT  /:id/read      ← Mark as read
```

---

## 🎨 Frontend Pages

```
index.html (Main File)
│
├── Landing Page
│   ├── Hero Section
│   ├── Language Selector (EN/HI/MR)
│   ├── "Get Started" Button
│   └── "Login" Button
│
├── Role Selection Page
│   ├── Farmer Card
│   ├── Buyer Card
│   └── Logistics Card
│
├── Registration Pages
│   ├── Farmer Registration
│   │   ├── Name, Village, Farm Size
│   │   ├── Aadhaar Number
│   │   ├── GPS Location Button
│   │   └── Voice Input 🎤
│   │
│   ├── Buyer Registration
│   │   ├── Business Name, Type
│   │   ├── Delivery Address
│   │   └── Contact Info
│   │
│   └── Logistics Registration
│       ├── Organization Name
│       ├── Number of Trucks
│       └── Service Areas
│
├── Login Page
│   ├── Phone Number
│   └── Password
│
├── Farmer Dashboard
│   ├── Stats Cards
│   │   ├── Active Listings
│   │   ├── Total Earnings
│   │   ├── Rating
│   │   └── Deliveries
│   │
│   ├── My Crops List
│   │   └── Each crop shows:
│   │       ├── Photo
│   │       ├── Type & Quantity
│   │       ├── Mandi Price
│   │       └── Net Price
│   │
│   ├── Notifications
│   └── "List New Crop" Button
│
├── Crop Listing Page
│   ├── Crop Type Selector (visual icons)
│   ├── Quantity Input (with voice 🎤)
│   ├── Expected Sale Date
│   ├── Photo Upload
│   └── Price Breakdown Display
│       ├── 💰 Mandi Price
│       ├── 🚚 Transport Cost
│       ├── 🏪 Storage Cost
│       ├── 💳 Platform Fee
│       └── ✅ Net Income
│
└── Buyer Dashboard
    ├── Search Crops
    ├── My Orders
    ├── Track Delivery (with map)
    └── Rate Farmers
```

---

## 🔐 Security Flow

```
User Enters Password
       ↓
Frontend: Sends to backend
       ↓
Backend: Hashes with bcrypt
       ↓
Stored in database: $2a$10$xyz...
       ↓
Login Attempt:
       ↓
User enters password
       ↓
Backend compares hash
       ↓
If match: Generate JWT token
       ↓
Token contains:
   • User ID
   • Role (farmer/buyer/logistics)
   • Expiry (30 days)
       ↓
Frontend stores token
       ↓
Every API request includes token
       ↓
Backend verifies token
       ↓
If valid: Allow access
If invalid: Return 401 Unauthorized
```

---

## 📱 Real-Time Features (WebSocket)

```
User Opens App
       ↓
Frontend connects to WebSocket
       ↓
ws://localhost:5000
       ↓
Backend: Connection established
       ↓
User joins their room: "user-123"
       ↓
Events that trigger notifications:
       │
       ├── New crop listed
       │   → All buyers notified
       │
       ├── New order received
       │   → Farmer notified
       │
       ├── Order accepted
       │   → Buyer notified
       │
       ├── Cluster assigned
       │   → All farmers in cluster notified
       │
       ├── Truck location update
       │   → Farmers & buyers see live map
       │
       ├── Delivery confirmed
       │   → Farmer notified
       │
       └── Payment released
           → Farmer notified
```

---

## 🎯 Quick Command Reference

### Start Everything:

```bash
# Terminal 1: Backend
cd your-project-folder
npm start

# Terminal 2: Frontend
cd your-project-folder
npx http-server -p 8000

# Browser
http://localhost:8000
```

### Stop Everything:

```bash
# In each terminal:
Ctrl + C
```

### Reset Database:

```bash
# Drop and recreate
psql -U postgres -c "DROP DATABASE farmconnect;"
psql -U postgres -c "CREATE DATABASE farmconnect;"
psql -U postgres -d farmconnect -f server/database/schema.sql
psql -U postgres -d farmconnect -f server/database/seed.sql
```

### Check Status:

```bash
# Is backend running?
curl http://localhost:5000/health

# Is database running?
psql -U postgres -c "SELECT version();"

# Is Redis running?
redis-cli ping
```

---

**You now have a complete visual understanding of FarmConnect! 🎉**
