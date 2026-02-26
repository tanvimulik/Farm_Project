# 🚀 Run FarmConnect - Complete Guide

## 🎯 EASIEST WAY - Just 2 Commands!

### First Time Setup (Run Once):
```bash
npm run setup
```

### Run Entire Project (Every Time):
```bash
npm run run-all
```

**That's it!** Everything starts automatically:
- ✅ Backend server (port 5000)
- ✅ Frontend server (port 8000)
- ✅ Browser opens automatically
- ✅ Ready to use!

---

## 📋 What Happens When You Run

### `npm run setup` (First time only):
1. Checks Node.js ✓
2. Checks PostgreSQL (or lets you skip)
3. Installs all dependencies
4. Creates database
5. Creates tables
6. Adds sample data
7. Creates .env file

### `npm run run-all` (Every time):
1. Starts backend server
2. Waits 3 seconds
3. Starts frontend server
4. Waits 2 seconds
5. Opens browser automatically
6. Shows you test login credentials

---

## 🛑 To Stop Everything

**Press `Ctrl + C` in the terminal**

This will stop both backend and frontend automatically.

---

## 🔄 Alternative Methods

### Method 1: Single Command (Recommended)
```bash
npm run run-all
```

### Method 2: Separate Terminals
```bash
# Terminal 1
npm start

# Terminal 2 (new terminal)
npm run frontend
```

### Method 3: Batch File (Windows)
```bash
# Just double-click
start.bat
```

---

## 🧪 Test the Application

### Login Credentials:

**Farmer Account:**
- Phone: `9876543210`
- Password: `test123`

**Buyer Account:**
- Phone: `9876543211`
- Password: `test123`

**Logistics Account:**
- Phone: `9876543212`
- Password: `test123`

### What to Test:

1. **Register New User**
   - Click "Get Started"
   - Choose role (Farmer/Buyer/Logistics)
   - Fill form
   - Register

2. **Farmer Features**
   - Login as farmer
   - List a new crop
   - View price breakdown
   - See dashboard stats

3. **Buyer Features**
   - Login as buyer
   - Search crops
   - Place order
   - View orders

4. **Voice Features**
   - Click 🎤 for voice input
   - Click 🔊 to hear prices
   - Change language (English/Hindi/Marathi)

---

## 🌐 Access URLs

- **Frontend:** http://localhost:8000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

---

## ❓ Troubleshooting

### "Cannot find module"
```bash
npm install
```

### "Port already in use"
```bash
# Stop all Node processes
taskkill /F /IM node.exe

# Or change port in .env
```

### "Database connection failed"
```bash
# Check if PostgreSQL is running
# Or run setup again and skip database
npm run setup
```

### "psql not found"
```bash
# Run setup and choose to skip database
npm run setup
# Type 'y' when asked to skip
```

---

## 📊 Project Structure

```
Your Project/
├── server/              ← Backend code
│   ├── index.js         ← Main server file
│   ├── routes/          ← API endpoints
│   ├── database/        ← Database files
│   └── config/          ← Configuration
├── index.html           ← Frontend homepage
├── styles.css           ← Styling
├── script.js            ← Frontend logic
├── package.json         ← Dependencies
├── .env                 ← Your configuration
└── run-all.js           ← Runs everything
```

---

## 🎯 Complete Workflow

### First Time:
```bash
# 1. Setup (once)
npm run setup

# 2. Run project
npm run run-all

# 3. Browser opens automatically
# 4. Login and test!
```

### Every Other Time:
```bash
# Just run
npm run run-all
```

---

## 🔐 Environment Variables

Your `.env` file contains:
```env
PORT=5000                    # Backend port
DB_HOST=localhost            # Database host
DB_PORT=5432                 # Database port
DB_NAME=farmconnect          # Database name
DB_USER=postgres             # Database user
DB_PASSWORD=postgres123      # Your password
JWT_SECRET=your_secret       # Security key
```

---

## 📱 Features Available

✅ User registration (Farmer/Buyer/Logistics)
✅ Login/Authentication
✅ Crop listing with photos
✅ Real-time mandi prices
✅ Price breakdown (transparent pricing)
✅ Order management
✅ Cluster logistics algorithm
✅ GPS tracking
✅ Payment system (Razorpay integration)
✅ Rating system
✅ Notifications
✅ Multilingual (English/Hindi/Marathi)
✅ Voice input/output
✅ Responsive design

---

## 🚀 Quick Commands Reference

```bash
# Setup (first time)
npm run setup

# Run everything
npm run run-all

# Run backend only
npm start

# Run frontend only
npm run frontend

# Stop everything
Ctrl + C
```

---

## 📞 Need Help?

Check these files:
- `SIMPLE_SETUP.md` - Simple setup guide
- `BEGINNER_SETUP_GUIDE.md` - Detailed guide
- `WINDOWS_SETUP.md` - Windows specific
- `VISUAL_GUIDE.md` - Visual flowcharts
- `README_FULLSTACK.md` - Technical docs

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] PostgreSQL installed (or skipped)
- [ ] Ran `npm run setup`
- [ ] Ran `npm run run-all`
- [ ] Browser opened automatically
- [ ] Can see FarmConnect homepage
- [ ] Can login with test credentials
- [ ] Can register new users
- [ ] Can list crops (farmer)
- [ ] Can place orders (buyer)

---

**You're all set! Just run `npm run run-all` and start farming! 🌾**
