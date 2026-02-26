# 🚀 FarmConnect Quick Start Guide

Get FarmConnect up and running in 5 minutes!

## Option 1: Docker (Recommended - Easiest)

### Prerequisites
- Docker and Docker Compose installed

### Steps

```bash
# 1. Start all services
docker-compose up -d

# 2. Check if services are running
docker-compose ps

# 3. View logs
docker-compose logs -f backend

# 4. Access the application
# Frontend: http://localhost:8080
# Backend API: http://localhost:5000
# Health Check: http://localhost:5000/health
```

### Test Login Credentials
```
Farmer:
Phone: 9876543210
Password: test123

Buyer:
Phone: 9876543211
Password: test123

Logistics:
Phone: 9876543212
Password: test123
```

### Stop Services
```bash
docker-compose down

# To remove volumes (database data)
docker-compose down -v
```

## Option 2: Manual Setup

### Prerequisites
- Node.js v16+
- PostgreSQL v13+
- Redis v6+

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Create database
createdb farmconnect

# 3. Run schema
psql -d farmconnect -f server/database/schema.sql

# 4. Load sample data (optional)
psql -d farmconnect -f server/database/seed.sql

# 5. Configure environment
cp .env.example .env
# Edit .env with your settings

# 6. Start Redis
redis-server

# 7. Start backend (in new terminal)
npm run dev

# 8. Serve frontend (in new terminal)
npx http-server -p 8000

# 9. Access application
# Frontend: http://localhost:8000
# Backend: http://localhost:5000
```

## Option 3: Automated Setup Script

```bash
# Make script executable
chmod +x setup.sh

# Run setup
./setup.sh

# Follow the prompts
```

## 🧪 Testing the API

### Register a Farmer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9999999999",
    "password": "test123",
    "role": "farmer",
    "name": "Test Farmer",
    "village": "Test Village",
    "farm_type": "small",
    "farm_size": 2.5,
    "latitude": 18.5204,
    "longitude": 73.8567
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9999999999",
    "password": "test123"
  }'
```

### List a Crop (use token from login)
```bash
curl -X POST http://localhost:5000/api/crops \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "crop_type": "wheat",
    "quantity": 500,
    "expected_sale_date": "2026-03-15"
  }'
```

### Get Mandi Price
```bash
curl http://localhost:5000/api/market/mandi-price/wheat
```

## 📱 Using the Frontend

### 1. Landing Page
- Select language (English/Hindi/Marathi)
- Click "Get Started" or "Login"

### 2. Register
- Choose role: Farmer, Buyer, or Truck Organization
- Fill in details
- Use voice input (click 🎤 button)
- Enable GPS for location

### 3. Farmer Dashboard
- View stats (earnings, ratings, deliveries)
- List new crops
- Accept buyer orders
- Track truck assignments

### 4. Buyer Dashboard
- Search available crops
- View price breakdown
- Place orders
- Track deliveries

### 5. Voice Features
- Click 🎤 for voice input
- Click 🔊 to hear price breakdown
- Automatic voice notifications

## 🔧 Troubleshooting

### Database Connection Error
```bash
# Check if PostgreSQL is running
pg_isready

# Check connection
psql -d farmconnect -U postgres
```

### Redis Connection Error
```bash
# Check if Redis is running
redis-cli ping

# Should return: PONG
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change PORT in .env
```

### Docker Issues
```bash
# Rebuild containers
docker-compose build --no-cache

# Remove all containers and volumes
docker-compose down -v

# Start fresh
docker-compose up -d
```

## 📊 Sample Data

The seed file includes:
- 4 hubs (Pune, Mumbai, Nashik, Nagpur)
- 7 crop types with mandi prices
- 3 sample users (farmer, buyer, logistics)
- 3 trucks
- 2 sample crops

## 🌐 API Documentation

Full API documentation available at:
- Swagger UI: http://localhost:5000/api-docs (if configured)
- See README_FULLSTACK.md for endpoint details

## 🔐 Security Notes

### For Production:
1. Change JWT_SECRET in .env
2. Use strong database passwords
3. Enable HTTPS
4. Configure CORS properly
5. Set up rate limiting
6. Enable API authentication
7. Use environment-specific configs

## 📞 Need Help?

- Check README_FULLSTACK.md for detailed documentation
- Review server logs: `docker-compose logs backend`
- Check database: `psql -d farmconnect`
- Test API health: `curl http://localhost:5000/health`

## 🎯 Next Steps

1. ✅ Get the app running
2. ✅ Test with sample data
3. ✅ Register your own users
4. ✅ List crops and create orders
5. ✅ Test cluster assignment
6. ✅ Configure real APIs (eNAM, Razorpay, Google Maps)
7. ✅ Deploy to production

---

Happy farming! 🌾
