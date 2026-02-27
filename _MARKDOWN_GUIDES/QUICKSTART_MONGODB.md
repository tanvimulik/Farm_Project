# 🚀 Quick Start with MongoDB Atlas

## 3-Minute Setup Guide

### Step 1: Create MongoDB Atlas Account (1 minute)

1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with Google/GitHub or email (FREE - no credit card!)

### Step 2: Create Free Cluster (1 minute)

1. Click **"Build a Database"**
2. Choose **"FREE"** (M0 Sandbox)
3. Provider: **AWS**
4. Region: **Mumbai (ap-south-1)** or closest
5. Click **"Create"** (wait 3-5 minutes)

### Step 3: Setup Access (1 minute)

**Create User:**
1. Click **"Database Access"** → **"Add New Database User"**
2. Username: `farmconnect`
3. Password: Click **"Autogenerate Secure Password"** → **COPY IT!**
4. Privileges: **"Read and write to any database"**
5. Click **"Add User"**

**Allow IP:**
1. Click **"Network Access"** → **"Add IP Address"**
2. Click **"Allow Access from Anywhere"**
3. Click **"Confirm"**

### Step 4: Get Connection String (30 seconds)

1. Go to **"Database"** → Click **"Connect"**
2. Choose **"Connect your application"**
3. Copy the connection string:
```
mongodb+srv://farmconnect:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 5: Update .env File (30 seconds)

Open `.env` and update:

```env
MONGODB_URI=mongodb+srv://farmconnect:YOUR_COPIED_PASSWORD@cluster0.xxxxx.mongodb.net/farmconnect?retryWrites=true&w=majority
```

**Replace:**
- `YOUR_COPIED_PASSWORD` with the password you copied
- `cluster0.xxxxx` with your actual cluster address from the connection string

### Step 6: Install & Run (30 seconds)

```bash
npm install
npm start
```

**Success!** You should see:
```
MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
Database: farmconnect
Server running on port 5000
```

---

## ✅ That's It!

Your FarmConnect is now running with MongoDB Atlas!

**No PostgreSQL installation needed!**
**No database setup scripts!**
**Just cloud database ready to go!**

---

## 🧪 Test It:

### Open your browser:
```
http://localhost:8000
```

### Or test API:
```bash
curl http://localhost:5000/health
```

---

## 📊 View Your Data:

Go to MongoDB Atlas → **"Browse Collections"** to see your data!

---

## 🐛 Problems?

### Can't connect?
- Check internet connection
- Verify password in `.env` (no spaces, special chars need encoding)
- Make sure IP is whitelisted (0.0.0.0/0)

### Authentication failed?
- Double-check password
- Make sure you replaced `<password>` in connection string
- Verify user exists in Database Access

### Need more help?
Check `MONGODB_SETUP.md` for detailed guide!

---

## 🎉 You're Ready!

Start building your farm-to-market marketplace! 🚜🌾
