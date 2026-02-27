# FarmConnect - Complete Full-Stack Farm-to-Market Marketplace

A production-ready, multilingual digital marketplace connecting farmers directly to buyers with real-time pricing, cluster logistics, GPS tracking, and automated escrow payments.

## 🚀 Features

### Core Platform Features
- **Multilingual Support**: English, Hindi, Marathi with voice navigation
- **Real-Time Pricing**: Integration with eNAM API for live mandi prices
- **Cluster Logistics**: Automatic grouping of nearby farmers for efficient truck routing
- **GPS Tracking**: Real-time truck location updates via WebSocket
- **Escrow Payments**: Secure payment holding and release via Razorpay
- **Voice Assistance**: Web Speech API for low-literacy users
- **Offline Support**: Service workers and local caching
- **Rating System**: Trust scores for farmers, buyers, and logistics providers

### User Roles

#### Farmers
- Register with Aadhaar verification
- List crops with photos and voice input
- View transparent price breakdown (mandi price - transport - storage - platform fee)
- Accept buyer orders
- Track cluster truck assignment and ETA
- Receive automatic payments after delivery confirmation
- View earnings dashboard and ratings

#### Buyers
- Search crops by type, quantity, location
- Place orders for immediate or future delivery
- Post reverse demand (farmers respond)
- Track delivery in real-time on map
- Rate farmers after delivery
- Choose pickup from hub or delivery

#### Logistics Organizations
- Register trucks with capacity and cost per km
- Update real-time GPS location
- Get assigned to optimized clusters
- Automatic payment for transport services

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with connection pooling
- **Cache**: Redis for session management and real-time data
- **Real-Time**: Socket.io for WebSocket connections
- **Authentication**: JWT tokens with bcrypt password hashing
- **Payments**: Razorpay integration with escrow logic
- **Scheduling**: node-cron for daily price updates

### Frontend (Existing)
- HTML5, CSS3, Vanilla JavaScript
- Web Speech API for voice features
- Geolocation API for GPS
- Responsive design for mobile-first experience

### APIs & Integrations
- **eNAM API**: Government mandi price data
- **Razorpay**: Payment gateway with escrow
- **Google Maps API**: Location services and routing
- **Web Speech API**: Voice input and text-to-speech

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- Redis (v6 or higher)
- npm or yarn

### Step 1: Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Or if you have a separate client folder
npm run install-all
```

### Step 2: Database Setup

```bash
# Create PostgreSQL database
createdb farmconnect

# Run schema
psql -d farmconnect -f server/database/schema.sql
```

### Step 3: Environment Configuration

```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your credentials
nano .env
```

Required environment variables:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=farmconnect
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
GOOGLE_MAPS_API_KEY=your_google_maps_key
ENAM_API_KEY=your_enam_api_key
```

### Step 4: Start Services

```bash
# Start Redis
redis-server

# Start backend server
npm run dev

# Backend runs on http://localhost:5000
```

### Step 5: Access Frontend

Open `index.html` in your browser or serve it:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000

# Access at http://localhost:8000
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Farmers
- `GET /api/farmers/profile` - Get farmer profile
- `GET /api/farmers/dashboard` - Get dashboard stats
- `GET /api/farmers/orders` - Get farmer's orders
- `PUT /api/farmers/profile` - Update profile

### Crops
- `POST /api/crops` - List new crop
- `GET /api/crops` - Get all available crops
- `GET /api/crops/:id` - Get crop details with price breakdown
- `PUT /api/crops/:id` - Update crop

### Orders
- `POST /api/orders` - Create order (buyer)
- `PUT /api/orders/:id/accept` - Accept order (farmer)
- `PUT /api/orders/:id/confirm-delivery` - Confirm delivery (buyer)
- `GET /api/orders/:id` - Get order details

### Logistics
- `POST /api/logistics/trucks` - Register truck
- `GET /api/logistics/trucks` - Get all trucks
- `PUT /api/logistics/trucks/:id/location` - Update GPS location
- `GET /api/logistics/hubs` - Get nearby hubs

### Clusters
- `POST /api/clusters/calculate` - Calculate optimal cluster
- `GET /api/clusters/:id` - Get cluster details

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `POST /api/payments/release` - Release escrow payment
- `GET /api/payments/history` - Get payment history

### Market Data
- `GET /api/market/mandi-price/:cropType` - Get current mandi price
- `GET /api/market/price-history/:cropType` - Get price history

### Ratings
- `POST /api/ratings` - Submit rating
- `GET /api/ratings/user/:userId` - Get user ratings

### Notifications
- `POST /api/notifications` - Create notification
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read

## 🔌 WebSocket Events

### Client → Server
- `join-room` - Join user-specific room
- `track-truck` - Subscribe to truck location updates

### Server → Client
- `new-crop-listed` - New crop available
- `new-order` - New order received
- `order-accepted` - Order accepted by farmer
- `cluster-assigned` - Truck assigned to cluster
- `truck-location-update` - Real-time GPS update
- `payment-released` - Payment released to farmer
- `delivery-confirmed` - Delivery confirmed
- `notification` - General notification

## 🗄️ Database Schema

### Key Tables
- `users` - Authentication and role management
- `farmers` - Farmer profiles with GPS location
- `buyers` - Buyer profiles and delivery addresses
- `crops` - Crop listings with mandi prices
- `orders` - Order management and status tracking
- `trucks` - Truck fleet with real-time GPS
- `hubs` - Storage and aggregation nodes
- `clusters` - Optimized farmer groupings
- `cluster_assignments` - Farmer-to-cluster mapping
- `payments` - Escrow payment tracking
- `ratings` - Trust and reputation system
- `notifications` - Real-time alerts
- `mandi_prices` - Cached market prices

## 🔐 Security Features

- JWT-based authentication with 30-day expiry
- Bcrypt password hashing (10 rounds)
- Role-based access control (RBAC)
- SQL injection prevention via parameterized queries
- CORS configuration for API security
- Escrow payment system for transaction safety
- Aadhaar verification for farmer trust

## 📊 Business Logic

### Price Calculation
```
Mandi Price (from eNAM API)
- Transport Cost (distance × rate ÷ cluster size)
- Storage Cost (kg × days × rate)
- Platform Fee (3% of mandi price)
= Net Farmer Income
```

### Cluster Algorithm
1. Group accepted orders by region
2. Calculate centroid of farmer locations
3. Find nearest hub
4. Calculate total weight
5. Assign truck with sufficient capacity
6. Optimize pickup sequence by distance
7. Notify all farmers with ETA

### Payment Flow
1. Buyer creates order
2. Payment held in Razorpay escrow
3. Farmer delivers to hub
4. Truck transports to buyer
5. Buyer confirms delivery
6. Payment auto-distributed:
   - Farmer receives net amount
   - Logistics org receives transport fee
   - Hub receives storage fee
   - Platform receives 3% fee

## 🌐 Multilingual Support

Languages supported:
- English (en)
- Hindi (hi)
- Marathi (mr)

Voice synthesis available in all three languages using Web Speech API.

## 📱 Mobile Optimization

- Responsive design for smartphones
- Large touch targets (>24pt)
- High contrast colors
- Minimal text with icons
- Offline mode for low connectivity
- Voice input for low-literacy users

## 🚀 Deployment

### Production Checklist
- [ ] Set strong JWT_SECRET
- [ ] Configure production database
- [ ] Set up Redis cluster
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up monitoring (PM2, New Relic)
- [ ] Configure backup strategy
- [ ] Set up CDN for static assets
- [ ] Enable rate limiting
- [ ] Configure logging (Winston, Sentry)

### Deployment Options

#### AWS
```bash
# EC2 for backend
# RDS for PostgreSQL
# ElastiCache for Redis
# S3 for file uploads
# CloudFront for CDN
```

#### Docker
```bash
# Build image
docker build -t farmconnect .

# Run container
docker-compose up -d
```

## 📈 Performance Optimization

- Database connection pooling (max 20 connections)
- Redis caching for mandi prices
- Indexed database queries
- WebSocket for real-time updates (reduces polling)
- Lazy loading for crop images
- Service workers for offline support

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Test API endpoints
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"1234567890","password":"test123"}'
```

## 📝 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

Contributions welcome! Please follow these steps:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create pull request

## 📞 Support

For issues and questions:
- Create GitHub issue
- Email: support@farmconnect.example

## 🎯 Roadmap

- [ ] WhatsApp integration for notifications
- [ ] AR crop preview
- [ ] Advanced analytics dashboard
- [ ] Mobile apps (React Native)
- [ ] AI-based price prediction
- [ ] Multi-state expansion
- [ ] Cold chain integration
- [ ] Insurance integration
- [ ] Weather API integration
- [ ] Soil testing integration

---

Built with ❤️ for Indian farmers
