# 🚀 FarmConnect - Complete Startup Guide

## ⚡ Quick Start (Easiest Way)

### Option 1: Use Startup Script (Recommended)
```bash
# Double-click this file:
start-farmconnect.bat
```

This will:
- ✅ Check if ports are free
- ✅ Kill any processes using ports 5000 or 8000
- ✅ Start backend in one window
- ✅ Start frontend in another window
- ✅ Open browser automatically

---

## 🔧 Manual Start (If Script Doesn't Work)

### Step 1: Start Backend
```bash
# Open Terminal 1
cd C:\Users\tanvi\Farm
node server/index.js
```

**Expected Output:**
```
🔄 Connecting to MongoDB Atlas...
✅ MongoDB Connected Successfully!
📊 Host: cluster0.r0avmvq.mongodb.net
🗄️  Database: farmconnect
====================================
🚀 Server Started Successfully!
📡 Running on Port: 5000
====================================
```

**If you see errors, check the troubleshooting section below.**

### Step 2: Start Frontend
```bash
# Open Terminal 2 (NEW TERMINAL)
cd C:\Users\tanvi\Farm
npx http-server -p 8000
```

**Expected Output:**
```
Starting up http-server, serving ./
Available on:
  http://127.0.0.1:8000
  http://192.168.1.103:8000
```

### Step 3: Open Browser
```
http://127.0.0.1:8000
```

---

## 🐛 Troubleshooting

### Error 1: "EADDRINUSE: address already in use"

**Problem:** Port is already being used by another process

**Solution:**
```bash
# Option A: Use fix-port.bat
fix-port.bat

# Option B: Manual fix
# Find process using port 8000
netstat -ano | findstr :8000

# Kill the process (replace XXXX with PID from above)
taskkill /PID XXXX /F

# Then try again
npx http-server -p 8000
```

---

### Error 2: "MongoDB Connection FAILED"

**Problem:** Cannot connect to MongoDB Atlas

**Possible Causes & Solutions:**

#### A. Missing Database Name in Connection String
**Check `.env` file:**
```env
# ❌ Wrong (missing database name)
MONGODB_URI=mongodb+srv://user:pass@cluster0.r0avmvq.mongodb.net

# ✅ Correct (with database name)
MONGODB_URI=mongodb+srv://user:pass@cluster0.r0avmvq.mongodb.net/farmconnect?retryWrites=true&w=majority
```

#### B. Wrong Username/Password
1. Go to MongoDB Atlas
2. Database Access → Check username
3. Reset password if needed
4. Update `.env` file

#### C. IP Not Whitelisted
1. Go to MongoDB Atlas
2. Network Access → IP Whitelist
3. Add your IP or use `0.0.0.0/0` (allow all)

#### D. No Internet Connection
- Check your internet
- Try: `ping google.com`

---

### Error 3: "Failed to fetch" in Browser

**Problem:** Frontend can't connect to backend

**Solutions:**

#### Check 1: Is Backend Running?
```bash
# Test backend
curl http://localhost:5000/health

# Or open in browser:
http://localhost:5000/health

# Should see:
{"status":"ok","timestamp":"...","uptime":123,"mongodb":"connected"}
```

#### Check 2: Check Browser Console
1. Press F12 in browser
2. Go to Console tab
3. Look for errors

**Common Console Errors:**

**Error:** `net::ERR_CONNECTION_REFUSED`
- **Solution:** Backend is not running. Start it: `node server/index.js`

**Error:** `CORS policy`
- **Solution:** Already fixed in code. Restart backend.

**Error:** `Failed to fetch`
- **Solution:** Backend offline. Check if `node server/index.js` is running.

---

### Error 4: "Cannot find module 'mongoose'"

**Problem:** Dependencies not installed

**Solution:**
```bash
cd C:\Users\tanvi\Farm
npm install
```

---

### Error 5: Port 5000 Already in Use

**Solution:**
```bash
# Find process
netstat -ano | findstr :5000

# Kill it (replace XXXX with PID)
taskkill /PID XXXX /F

# Or change port in .env
PORT=5001
```

---

## ✅ Verify Everything is Working

### Test 1: Backend Health Check
```bash
# Run this:
test-backend.bat

# Or manually:
curl http://localhost:5000/health
```

**Expected:** JSON response with status "ok"

### Test 2: Frontend Loading
```
Open: http://127.0.0.1:8000
```

**Expected:** See FarmConnect landing page

### Test 3: Backend Connection from Frontend
1. Open browser console (F12)
2. Look for: `✅ Backend connected successfully`
3. If you see warning banner, backend is offline

### Test 4: Registration
1. Click "Get Started"
2. Click "Register as Buyer"
3. Fill form:
   - Business: `Test Shop`
   - Phone: `9876543210`
   - Type: `Kirana Shop`
   - Address: `123 Main Street, Pune`
   - Password: `test123`
4. Click "Register as Buyer"

**Expected:**
- Button shows "Registering..."
- Green notification: "✅ Registration successful!"
- Redirects to buyer dashboard

---

## 📊 System Requirements

### Required:
- ✅ Node.js v14 or higher
- ✅ Internet connection (for MongoDB Atlas)
- ✅ Ports 5000 and 8000 available

### Check Node.js:
```bash
node --version
# Should show: v14.x.x or higher
```

### Check Ports:
```bash
# Check if ports are free
netstat -ano | findstr :5000
netstat -ano | findstr :8000

# If nothing shows, ports are free ✅
```

---

## 🔍 Debug Checklist

When something doesn't work, check:

- [ ] Node.js installed? (`node --version`)
- [ ] In correct directory? (`cd C:\Users\tanvi\Farm`)
- [ ] Dependencies installed? (`npm install`)
- [ ] `.env` file exists?
- [ ] MongoDB URI correct in `.env`?
- [ ] Backend running? (`node server/index.js`)
- [ ] Backend shows "MongoDB Connected"?
- [ ] Backend shows "Server Started Successfully"?
- [ ] Frontend running? (`npx http-server -p 8000`)
- [ ] Browser console shows no errors? (F12)
- [ ] Internet connection working?

---

## 📁 Important Files

### Configuration:
- `.env` - Environment variables (MongoDB URI, JWT secret)
- `package.json` - Dependencies

### Backend:
- `server/index.js` - Main server file
- `server/config/database.js` - MongoDB connection
- `server/routes/*.js` - API endpoints
- `server/models/*.js` - Database models

### Frontend:
- `index.html` - Main HTML file
- `script.js` - Frontend JavaScript
- `styles.css` - Styles

### Helper Scripts:
- `start-farmconnect.bat` - Start both servers
- `fix-port.bat` - Fix port conflicts
- `test-backend.bat` - Test backend connection

---

## 🎯 Common Scenarios

### Scenario 1: First Time Setup
```bash
1. cd C:\Users\tanvi\Farm
2. npm install
3. Check .env file has correct MONGODB_URI
4. node server/index.js (Terminal 1)
5. npx http-server -p 8000 (Terminal 2)
6. Open http://127.0.0.1:8000
```

### Scenario 2: Restarting After Computer Restart
```bash
# Just run:
start-farmconnect.bat

# Or manually:
node server/index.js (Terminal 1)
npx http-server -p 8000 (Terminal 2)
```

### Scenario 3: Port Already in Use
```bash
# Run:
fix-port.bat

# Then start normally
```

### Scenario 4: MongoDB Connection Issues
```bash
1. Check .env file
2. Verify MongoDB URI has database name
3. Check MongoDB Atlas IP whitelist
4. Test internet: ping google.com
5. Restart backend
```

---

## 🆘 Still Not Working?

### Get Detailed Logs:

**Backend Logs:**
- Look at Terminal 1 (where you ran `node server/index.js`)
- Check for error messages

**Frontend Logs:**
- Press F12 in browser
- Go to Console tab
- Look for red errors

**Network Logs:**
- Press F12 in browser
- Go to Network tab
- Try to register
- Look for failed requests (red)
- Click on failed request to see details

### Common Log Messages:

**✅ Good:**
```
✅ MongoDB Connected Successfully!
🚀 Server Started Successfully!
✅ Backend connected successfully
```

**❌ Bad:**
```
❌ MongoDB Connection FAILED!
❌ EADDRINUSE: address already in use
❌ Cannot find module 'mongoose'
Failed to fetch
net::ERR_CONNECTION_REFUSED
```

---

## 📞 Quick Reference

### Start Everything:
```bash
start-farmconnect.bat
```

### Start Backend Only:
```bash
node server/index.js
```

### Start Frontend Only:
```bash
npx http-server -p 8000
```

### Fix Port Issues:
```bash
fix-port.bat
```

### Test Backend:
```bash
test-backend.bat
```

### URLs:
- Backend: `http://localhost:5000`
- Frontend: `http://127.0.0.1:8000`
- Health Check: `http://localhost:5000/health`

---

## 🎉 Success Indicators

You'll know everything is working when:

1. ✅ Backend terminal shows "MongoDB Connected Successfully"
2. ✅ Backend terminal shows "Server Started Successfully"
3. ✅ Frontend terminal shows "Available on: http://127.0.0.1:8000"
4. ✅ Browser opens FarmConnect landing page
5. ✅ No warning banner at top of page
6. ✅ Can register as buyer successfully
7. ✅ Green notification appears
8. ✅ Redirects to buyer dashboard

---

**If all checks pass, your FarmConnect platform is ready! 🚀**
