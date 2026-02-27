# 🎨 MongoDB Atlas Visual Setup Guide

## Step-by-Step with Screenshots Description

---

## 📍 Step 1: Sign Up

**Go to:** https://www.mongodb.com/cloud/atlas/register

**What you'll see:**
```
┌─────────────────────────────────────┐
│   MongoDB Atlas                     │
│                                     │
│   Sign up with:                     │
│   [ Google ]  [ GitHub ]            │
│                                     │
│   Or use email:                     │
│   Email: [________________]         │
│   Password: [________________]      │
│                                     │
│   [  Sign Up  ]                     │
└─────────────────────────────────────┘
```

**Action:** Click "Sign up with Google" or enter email/password

---

## 📍 Step 2: Choose Free Tier

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Deploy a cloud database                        │
│                                                  │
│  ┌──────────────┐  ┌──────────────┐            │
│  │   Shared     │  │  Dedicated   │            │
│  │   FREE       │  │  From $57/mo │            │
│  │              │  │              │            │
│  │ 512 MB       │  │ 10 GB+       │            │
│  │ Shared RAM   │  │ Dedicated    │            │
│  │              │  │              │            │
│  │ [  Create  ] │  │ [  Create  ] │            │
│  └──────────────┘  └──────────────┘            │
└─────────────────────────────────────────────────┘
```

**Action:** Click "Create" under "Shared" (FREE)

---

## 📍 Step 3: Configure Cluster

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Create a Shared Cluster                        │
│                                                  │
│  Cloud Provider:                                │
│  ○ AWS  ○ Google Cloud  ○ Azure                │
│  ✓ AWS                                          │
│                                                  │
│  Region:                                        │
│  [v] Mumbai (ap-south-1)                        │
│                                                  │
│  Cluster Tier: M0 Sandbox (FREE)               │
│                                                  │
│  Cluster Name:                                  │
│  [Cluster0________________]                     │
│                                                  │
│  [  Create Cluster  ]                           │
└─────────────────────────────────────────────────┘
```

**Action:**
1. Select "AWS"
2. Choose "Mumbai (ap-south-1)" or closest region
3. Keep "Cluster0" as name
4. Click "Create Cluster"

**Wait:** 3-5 minutes for cluster creation

---

## 📍 Step 4: Create Database User

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Security Quickstart                            │
│                                                  │
│  How would you like to authenticate?            │
│  ✓ Username and Password                        │
│                                                  │
│  Username: [farmconnect_________]               │
│                                                  │
│  Password: [********************]               │
│  [ Autogenerate Secure Password ]               │
│                                                  │
│  Database User Privileges:                      │
│  [v] Read and write to any database             │
│                                                  │
│  [  Create User  ]                              │
└─────────────────────────────────────────────────┘
```

**Action:**
1. Enter username: `farmconnect`
2. Click "Autogenerate Secure Password"
3. **COPY THE PASSWORD!** (You'll need it!)
4. Select "Read and write to any database"
5. Click "Create User"

---

## 📍 Step 5: Whitelist IP Address

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Where would you like to connect from?          │
│                                                  │
│  ○ My Local Environment                         │
│  ○ Cloud Environment                            │
│                                                  │
│  IP Address: [________________]                 │
│                                                  │
│  [ Add My Current IP Address ]                  │
│  [ Allow Access from Anywhere ]                 │
│                                                  │
│  Description: [Development_____]                │
│                                                  │
│  [  Add Entry  ]                                │
└─────────────────────────────────────────────────┘
```

**Action:**
1. Click "Allow Access from Anywhere"
2. This adds IP: `0.0.0.0/0`
3. Description: "Development"
4. Click "Add Entry"

**Note:** For production, use specific IP addresses!

---

## 📍 Step 6: Get Connection String

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Connect to Cluster0                            │
│                                                  │
│  Choose a connection method:                    │
│                                                  │
│  ┌──────────────────┐                           │
│  │  Compass         │                           │
│  │  (GUI)           │                           │
│  └──────────────────┘                           │
│                                                  │
│  ┌──────────────────┐                           │
│  │  Connect your    │  ← Click this!            │
│  │  application     │                           │
│  └──────────────────┘                           │
│                                                  │
│  ┌──────────────────┐                           │
│  │  MongoDB Shell   │                           │
│  └──────────────────┘                           │
└─────────────────────────────────────────────────┘
```

**Action:** Click "Connect your application"

---

## 📍 Step 7: Copy Connection String

**What you'll see:**
```
┌─────────────────────────────────────────────────┐
│  Connect your application                       │
│                                                  │
│  Driver: [v] Node.js                            │
│  Version: [v] 4.1 or later                      │
│                                                  │
│  Connection String:                             │
│  ┌───────────────────────────────────────────┐ │
│  │ mongodb+srv://farmconnect:<password>@     │ │
│  │ cluster0.abc123.mongodb.net/?retryWrites= │ │
│  │ true&w=majority                           │ │
│  │                                  [ Copy ] │ │
│  └───────────────────────────────────────────┘ │
│                                                  │
│  ⚠️ Replace <password> with your password       │
└─────────────────────────────────────────────────┘
```

**Action:**
1. Click "Copy" button
2. Save this string somewhere safe!

---

## 📍 Step 8: Update .env File

**Open your `.env` file:**

```env
# Before:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=farmconnect
# DB_USER=postgres
# DB_PASSWORD=Tanvimulik@1978

# After:
MONGODB_URI=mongodb+srv://farmconnect:YOUR_PASSWORD_HERE@cluster0.abc123.mongodb.net/farmconnect?retryWrites=true&w=majority
```

**Replace:**
- `YOUR_PASSWORD_HERE` with the password you copied in Step 4
- `cluster0.abc123` with your actual cluster address
- `farmconnect` at the end is your database name (can be anything)

**Example:**
```env
MONGODB_URI=mongodb+srv://farmconnect:MySecurePass123@cluster0.xyz789.mongodb.net/farmconnect?retryWrites=true&w=majority
```

---

## 📍 Step 9: Install Dependencies

**Open terminal in your project folder:**

```bash
npm install
```

**What happens:**
```
┌─────────────────────────────────────────────────┐
│  $ npm install                                  │
│                                                  │
│  Installing dependencies...                     │
│  ✓ mongoose@8.0.3                               │
│  ✓ express@4.18.2                               │
│  ✓ cors@2.8.5                                   │
│  ...                                            │
│                                                  │
│  added 150 packages in 15s                      │
└─────────────────────────────────────────────────┘
```

---

## 📍 Step 10: Start Server

**Run:**

```bash
npm start
```

**Success looks like:**
```
┌─────────────────────────────────────────────────┐
│  $ npm start                                    │
│                                                  │
│  > farmconnect@1.0.0 start                      │
│  > node server/index.js                         │
│                                                  │
│  MongoDB Connected: cluster0-shard-00-00.xyz... │
│  Database: farmconnect                          │
│  Server running on port 5000                    │
│  Environment: development                       │
│                                                  │
│  ✓ Ready!                                       │
└─────────────────────────────────────────────────┘
```

**If you see this, YOU'RE DONE! 🎉**

---

## 📍 Step 11: View Your Data

**Go back to MongoDB Atlas:**

```
┌─────────────────────────────────────────────────┐
│  Cluster0                                       │
│                                                  │
│  [  Browse Collections  ]  ← Click this!        │
│  [  Connect  ]                                  │
│  [  Metrics  ]                                  │
│  [  ...  ]                                      │
└─────────────────────────────────────────────────┘
```

**You'll see:**
```
┌─────────────────────────────────────────────────┐
│  farmconnect Database                           │
│                                                  │
│  Collections:                                   │
│  ├─ users (0 documents)                         │
│  ├─ farmers (0 documents)                       │
│  ├─ buyers (0 documents)                        │
│  ├─ crops (0 documents)                         │
│  └─ ...                                         │
│                                                  │
│  Collections will appear after first insert     │
└─────────────────────────────────────────────────┘
```

---

## 🧪 Test Registration

**Open new terminal:**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "password": "test123",
    "role": "farmer",
    "name": "Test Farmer",
    "village": "Test Village"
  }'
```

**Success response:**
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

**Now check MongoDB Atlas:**
```
┌─────────────────────────────────────────────────┐
│  farmconnect Database                           │
│                                                  │
│  Collections:                                   │
│  ├─ users (1 document) ← New!                   │
│  ├─ farmers (1 document) ← New!                 │
│  ├─ buyers (0 documents)                        │
│  └─ ...                                         │
└─────────────────────────────────────────────────┘
```

**Click on "users" to see:**
```json
{
  "_id": "65f1234567890abcdef12345",
  "phone": "9876543210",
  "passwordHash": "$2a$10$...",
  "role": "farmer",
  "verified": false,
  "createdAt": "2026-02-26T10:30:00.000Z",
  "updatedAt": "2026-02-26T10:30:00.000Z"
}
```

---

## ✅ Success Checklist

```
✓ Created MongoDB Atlas account
✓ Created free cluster (M0)
✓ Created database user
✓ Whitelisted IP (0.0.0.0/0)
✓ Copied connection string
✓ Updated .env file
✓ Ran npm install
✓ Started server successfully
✓ Saw "MongoDB Connected" message
✓ Tested registration endpoint
✓ Viewed data in Atlas
```

---

## 🎉 You're All Set!

Your FarmConnect is now running on MongoDB Atlas!

**No PostgreSQL needed!**
**No local database setup!**
**Just cloud database ready to go!**

---

## 📱 Open Your Website

```
http://localhost:8000
```

Click language buttons, register as farmer, list crops - everything works!

---

## 🐛 Common Issues

### Issue: "MongooseServerSelectionError"

**Screen shows:**
```
Error: Could not connect to any servers in your MongoDB Atlas cluster
```

**Fix:**
1. Check internet connection
2. Verify connection string in `.env`
3. Check IP whitelist (should be 0.0.0.0/0)
4. Wait a few minutes if cluster just created

### Issue: "Authentication failed"

**Screen shows:**
```
Error: Authentication failed
```

**Fix:**
1. Check password in `.env` (no spaces!)
2. Make sure you replaced `<password>` in connection string
3. Verify user exists in Database Access
4. Special characters in password need URL encoding

### Issue: "Cannot find module 'mongoose'"

**Screen shows:**
```
Error: Cannot find module 'mongoose'
```

**Fix:**
```bash
npm install
```

---

## 🎯 Next Steps

1. ✅ Setup complete!
2. 🌐 Open http://localhost:8000
3. 🧪 Test registration and login
4. 📊 View data in MongoDB Atlas
5. 🚀 Start building features!

---

**Happy Coding! 🚜🌾**
