# 🚀 FarmConnect - Quick Reference Card

## ⚡ Start Application (2 Commands)

### Terminal 1 - Backend:
```bash
node server/index.js
```
✅ Runs on: `http://localhost:5000`

### Terminal 2 - Frontend:
```bash
npx http-server -p 8000
```
✅ Access: `http://127.0.0.1:8000`

---

## 👥 Test Users

### Farmer:
- Mobile: `9876543210`
- Password: `farmer123`

### Buyer:
- Mobile: `9876543211`
- Password: `buyer123`

---

## 🎯 Quick Test Flow

### 1. Register Farmer (30 seconds)
```
Landing → Get Started → Farmer → Fill Form → Register
```

### 2. List Crop (20 seconds)
```
Dashboard → List New Crop → Select Wheat → Enter 500kg → List
```

### 3. Register Buyer (30 seconds)
```
New Window → Get Started → Buyer → Fill Form → Register
```

### 4. Search & Order (30 seconds)
```
Dashboard → Search "wheat" → View Details → Place Order
```

**Total: 2 minutes to test complete flow!**

---

## 🔑 Key Features

### ✅ Working Features:
- User Registration (Farmer/Buyer/Truck)
- Login/Logout
- Farmer Dashboard (real data)
- Crop Listing (saves to MongoDB)
- Buyer Dashboard (NEW)
- Crop Search (text + voice)
- Advanced Filters
- Price Breakdown
- Order Placement
- Multilingual (EN/HI/MR)
- Voice Features
- Mobile Responsive

---

## 📱 Pages Available

1. **Landing Page** - `http://127.0.0.1:8000`
2. **Role Selection** - Choose farmer/buyer/truck
3. **Login** - All roles
4. **Farmer Registration** - With GPS
5. **Buyer Registration** - Business details
6. **Truck Registration** - Fleet details
7. **Farmer Dashboard** - Stats + Crop listings
8. **Buyer Dashboard** - Search + Orders (NEW)
9. **Crop Listing** - Add new crop

---

## 🔍 Buyer Dashboard Features

### Market Overview:
- Today's mandi prices
- Price trends (↑↓)
- Multiple locations

### Search:
- Text search by crop name
- Voice search (🎤)
- Filters: quantity, price, location

### Results:
- Crop cards with details
- Farmer info + rating
- Mandi vs Final price
- View Details button
- Place Order button

### Orders:
- Order history
- Status tracking
- Order details

---

## 💰 Price Breakdown

```
Mandi Price:     ₹20.00/kg
Transport Cost:  ₹2.00/kg
Storage Cost:    ₹0.5/kg
Platform Fee:    ₹0.60/kg (3%)
─────────────────────────
Final Price:     ₹23.10/kg
```

---

## 🎤 Voice Commands

### Voice Search:
1. Click "🎤 Voice Search"
2. Say: "wheat" or "tomato" or "onion"
3. Results appear

### Voice Input:
1. Click 🎤 next to any input field
2. Speak the value
3. Field fills automatically

### Languages:
- English: "wheat"
- Hindi: "गेहूं"
- Marathi: "गहू"

---

## 🌍 Language Switching

Click language buttons:
- **English** - Full English UI
- **हिंदी** - Full Hindi UI
- **मराठी** - Full Marathi UI

All pages, buttons, forms translate instantly!

---

## 🔧 Troubleshooting

### Backend not starting?
```bash
cd C:\Users\tanvi\Farm
npm install
node server/index.js
```

### Frontend not loading?
```bash
npx http-server -p 8000
```

### Login not working?
```javascript
// Browser console (F12)
localStorage.clear()
location.reload()
```

### MongoDB not connecting?
Check `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
```

---

## 📊 API Endpoints

### Auth:
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login

### Farmer:
- `GET /api/farmers/dashboard` - Dashboard data
- `POST /api/crops` - List crop

### Buyer:
- `GET /api/buyers/orders` - Get orders
- `GET /api/buyers/search-crops` - Search

### Crops:
- `GET /api/crops` - All crops
- `GET /api/crops/:id` - Crop details

### Orders:
- `POST /api/orders` - Place order

---

## 📁 Important Files

### Frontend:
- `index.html` - All pages
- `script.js` - All logic + API calls
- `styles.css` - All styles

### Backend:
- `server/index.js` - Main server
- `server/routes/auth.js` - Authentication
- `server/routes/farmers.js` - Farmer routes
- `server/routes/buyers.js` - Buyer routes
- `server/routes/crops.js` - Crop routes
- `server/models/*.js` - MongoDB models

### Config:
- `.env` - Environment variables
- `package.json` - Dependencies

---

## ✅ Testing Checklist

Quick 5-minute test:

- [ ] Start backend (node server/index.js)
- [ ] Start frontend (npx http-server -p 8000)
- [ ] Register farmer
- [ ] List crop
- [ ] Register buyer
- [ ] Search crop
- [ ] View details
- [ ] Place order
- [ ] Switch language
- [ ] Test voice search

**All checked? Platform works! ✅**

---

## 🎯 Demo Script (2 Minutes)

### Minute 1 - Farmer:
1. "This is FarmConnect - connecting farmers to buyers"
2. Register farmer → "Farmer registers with GPS location"
3. List crop → "Lists wheat, sees transparent pricing"
4. Dashboard → "Real-time dashboard with earnings"

### Minute 2 - Buyer:
1. Register buyer → "Buyer registers their business"
2. Search → "Searches for wheat using voice"
3. View details → "Sees complete price breakdown"
4. Place order → "Places order, payment secured"
5. Language switch → "Works in Hindi and Marathi too!"

**Demo complete! 🎉**

---

## 📞 Support

### Check Logs:
- Backend: Terminal running `node server/index.js`
- Frontend: Browser console (F12)

### Common Errors:
- Port 5000 busy → Kill process or change port
- MongoDB error → Check connection string
- CORS error → Backend not running

---

## 🎉 Success Indicators

### Backend Running:
```
✅ MongoDB Connected Successfully!
✅ Server Started Successfully!
📡 Running on Port: 5000
```

### Frontend Working:
- Page loads at `http://127.0.0.1:8000`
- Language buttons work
- Forms submit
- Voice works

### Database Working:
- Users can register
- Crops save
- Orders save
- Data persists

---

## 🏆 You Have:

✅ Complete working platform
✅ Frontend-backend connected
✅ MongoDB integrated
✅ Buyer dashboard with search
✅ Multilingual support
✅ Voice features
✅ Mobile responsive
✅ Price transparency

**Ready for demo/presentation! 🚀**

---

## 📚 Full Documentation:

1. `BUYER_DASHBOARD_IMPLEMENTATION.md` - Technical details
2. `TESTING_GUIDE.md` - Complete testing scenarios
3. `IMPLEMENTATION_COMPLETE.md` - What's implemented
4. `QUICK_REFERENCE.md` - This file

---

**Last Updated:** Now
**Status:** ✅ PRODUCTION READY
**Next:** Demo or Phase 2 features
