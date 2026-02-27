# 🔌 MongoDB Connection Status Guide

## How to Check if MongoDB is Connected

---

## ✅ When You Start the Server

Run:
```bash
npm start
```

---

## 🎯 What You'll See:

### ✅ SUCCESS - MongoDB Connected:

```
═══════════════════════════════════════════════════════
🚀 Starting FarmConnect Server...
═══════════════════════════════════════════════════════
🔄 Connecting to MongoDB Atlas...
✅ MongoDB Connected Successfully!
📊 Host: cluster0-shard-00-00.abc123.mongodb.net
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
📚 API Endpoints:
   POST   /api/auth/register
   POST   /api/auth/login
   GET    /api/auth/verify
   GET    /api/farmers/profile
   GET    /api/farmers/dashboard
   POST   /api/crops
   GET    /api/crops
   GET    /health
═══════════════════════════════════════════════════════
💡 Test API: curl http://localhost:5000/health
📖 Full API list: See API_COMPLETE_TESTS.json
═══════════════════════════════════════════════════════
```

**Look for these indicators:**
- ✅ MongoDB Connected Successfully!
- ✅ MongoDB Connection: SUCCESS
- 📊 Database Status: CONNECTED
- 🔌 Connection State: Connected

---

### ❌ FAILED - MongoDB NOT Connected:

```
═══════════════════════════════════════════════════════
🚀 Starting FarmConnect Server...
═══════════════════════════════════════════════════════
🔄 Connecting to MongoDB Atlas...
❌ MongoDB Connection FAILED!
📋 Error Details: [error message here]

💡 Solution:
   1. Create .env file in project root
   2. Add: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
   3. Get connection string from MongoDB Atlas

📚 Read: MONGODB_SETUP.md for detailed setup guide

❌ MongoDB Connection: FAILED
⚠️  Error: [error message]
💡 Check your MONGODB_URI in .env file
```

**Look for these indicators:**
- ❌ MongoDB Connection FAILED!
- ❌ MongoDB Connection: FAILED
- Error messages

---

## 🔍 Common Error Messages & Solutions:

### Error 1: "MONGODB_URI is not defined"

**Message:**
```
❌ MongoDB Connection FAILED!
📋 Error Details: MONGODB_URI is not defined in .env file

💡 Solution:
   1. Create .env file in project root
   2. Add: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
   3. Get connection string from MongoDB Atlas
```

**Fix:**
1. Create `.env` file in project root
2. Add your MongoDB Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/farmconnect?retryWrites=true&w=majority
```

---

### Error 2: "Authentication failed"

**Message:**
```
❌ MongoDB Connection FAILED!
📋 Error Details: Authentication failed

💡 Solution:
   1. Check username and password in connection string
   2. Verify user exists in MongoDB Atlas Database Access
   3. Make sure password has no special characters or URL encode them
```

**Fix:**
1. Go to MongoDB Atlas → Database Access
2. Verify username exists
3. Reset password if needed
4. Update `.env` with correct credentials

---

### Error 3: "Network error" or "ENOTFOUND"

**Message:**
```
❌ MongoDB Connection FAILED!
📋 Error Details: getaddrinfo ENOTFOUND cluster0.xxxxx.mongodb.net

💡 Solution:
   1. Check your internet connection
   2. Verify cluster address in connection string
   3. Check IP whitelist in MongoDB Atlas Network Access
```

**Fix:**
1. Check internet connection
2. Go to MongoDB Atlas → Network Access
3. Add IP: `0.0.0.0/0` (for development)
4. Verify cluster address in connection string

---

## 🧪 Test Connection

### Method 1: Check Server Logs

Just look at the console when you run `npm start`.

### Method 2: Test Health Endpoint

```bash
curl http://localhost:5000/health
```

**If MongoDB is connected:**
```json
{
  "status": "ok",
  "timestamp": "2026-02-26T10:30:00.000Z"
}
```

**If MongoDB is NOT connected:**
Server won't start or will crash.

### Method 3: Test Registration

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9999999999",
    "password": "test123",
    "role": "farmer",
    "name": "Test User",
    "village": "Test Village"
  }'
```

**If MongoDB is connected:**
```json
{
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {...}
}
```

**If MongoDB is NOT connected:**
```json
{
  "error": "Something went wrong!"
}
```

---

## 📊 Connection States

| State | Meaning | What You See |
|-------|---------|--------------|
| 0 | Disconnected | ❌ Not connected |
| 1 | Connected | ✅ Connected |
| 2 | Connecting | 🔄 Connecting... |
| 3 | Disconnecting | ⚠️ Disconnecting... |

**You want to see:** `Connection State: Connected` (state = 1)

---

## 🔄 Reconnection

If MongoDB disconnects:

**You'll see:**
```
⚠️  MongoDB disconnected
```

**When it reconnects:**
```
✅ MongoDB reconnected
```

---

## 🛠️ Quick Fixes

### Fix 1: Restart Server

```bash
# Stop server (Ctrl+C)
# Start again
npm start
```

### Fix 2: Check .env File

```bash
# View .env file
cat .env

# Should contain:
MONGODB_URI=mongodb+srv://...
```

### Fix 3: Test Connection String

Copy your connection string and test in MongoDB Compass:
1. Download MongoDB Compass
2. Paste connection string
3. Click Connect
4. If it works in Compass, it should work in your app

---

## 📝 Checklist

Before starting server:

- [ ] Created MongoDB Atlas account
- [ ] Created free cluster
- [ ] Created database user
- [ ] Whitelisted IP (0.0.0.0/0)
- [ ] Got connection string
- [ ] Created `.env` file
- [ ] Added `MONGODB_URI` to `.env`
- [ ] Replaced `<password>` with actual password
- [ ] Ran `npm install`

When starting server:

- [ ] See "🔄 Connecting to MongoDB Atlas..."
- [ ] See "✅ MongoDB Connected Successfully!"
- [ ] See "✅ MongoDB Connection: SUCCESS"
- [ ] See "📊 Database Status: CONNECTED"
- [ ] See "✅ Server Status: RUNNING"

---

## 🎯 Summary

**MongoDB is CONNECTED when you see:**
```
✅ MongoDB Connected Successfully!
✅ MongoDB Connection: SUCCESS
📊 Database Status: CONNECTED
```

**MongoDB is NOT CONNECTED when you see:**
```
❌ MongoDB Connection FAILED!
❌ MongoDB Connection: FAILED
```

**Simple test:**
```bash
curl http://localhost:5000/health
```

If you get a response, MongoDB is connected! 🎉

---

## 📚 More Help

- **Setup Guide:** `MONGODB_SETUP.md`
- **Quick Start:** `QUICKSTART_MONGODB.md`
- **API Testing:** `API_TESTING_README.md`
- **Troubleshooting:** `MONGODB_MIGRATION_COMPLETE.md`

---

**Your server now shows clear MongoDB connection status! 🚀**
