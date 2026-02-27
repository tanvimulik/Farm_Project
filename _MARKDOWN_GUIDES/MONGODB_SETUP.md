# 🍃 MongoDB Atlas Setup Guide

## ✅ PostgreSQL Removed - MongoDB Atlas Integrated!

Your FarmConnect project now uses **MongoDB Atlas** instead of PostgreSQL.

---

## 🚀 Quick Setup Steps:

### 1. Create MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for FREE (no credit card required)
3. Choose **FREE M0 Cluster** (512MB storage)

### 2. Create a Cluster

1. After login, click **"Build a Database"**
2. Choose **FREE Shared Cluster**
3. Select **Cloud Provider**: AWS
4. Select **Region**: Mumbai (ap-south-1) or closest to you
5. Cluster Name: `Cluster0` (default is fine)
6. Click **"Create Cluster"** (takes 3-5 minutes)

### 3. Create Database User

1. Click **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `farmconnect_user`
5. Password: Generate a strong password (SAVE THIS!)
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

### 4. Whitelist Your IP Address

1. Click **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - IP Address: `0.0.0.0/0`
4. Click **"Confirm"**

### 5. Get Your Connection String

1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Driver: **Node.js**
5. Version: **4.1 or later**
6. Copy the connection string:

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### 6. Update Your .env File

Open `.env` file and update the `MONGODB_URI`:

```env
MONGODB_URI=mongodb+srv://farmconnect_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/farmconnect?retryWrites=true&w=majority
```

**Replace:**
- `YOUR_PASSWORD` with the password you created
- `cluster0.xxxxx` with your actual cluster address
- `farmconnect` is your database name (can be anything)

---

## 📦 Install Dependencies

Run this command to install MongoDB driver:

```bash
npm install
```

This will install `mongoose` (MongoDB ODM) instead of `pg` (PostgreSQL).

---

## 🏃 Run Your Project

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

You should see:

```
MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
Database: farmconnect
Server running on port 5000
```

---

## 🗄️ Database Structure

### Collections (MongoDB equivalent of tables):

1. **users** - All user accounts
2. **farmers** - Farmer profiles
3. **buyers** - Buyer profiles
4. **logisticsorgs** - Truck organizations
5. **crops** - Crop listings
6. **orders** - Orders
7. **trucks** - Truck details
8. **hubs** - Storage hubs
9. **clusters** - Truck clusters
10. **clusterassignments** - Cluster assignments
11. **payments** - Payment records
12. **ratings** - User ratings
13. **notifications** - User notifications
14. **mandiprices** - Market price cache

---

## 🔍 View Your Data

### Option 1: MongoDB Atlas Web Interface

1. Go to your cluster in MongoDB Atlas
2. Click **"Browse Collections"**
3. View all your data in the web interface

### Option 2: MongoDB Compass (Desktop App)

1. Download: https://www.mongodb.com/try/download/compass
2. Install and open
3. Paste your connection string
4. Click **"Connect"**
5. Browse your database visually

### Option 3: VS Code Extension

1. Install **"MongoDB for VS Code"** extension
2. Click MongoDB icon in sidebar
3. Add connection with your connection string
4. Browse collections in VS Code

---

## 🧪 Test Your Setup

### 1. Check Health Endpoint

```bash
curl http://localhost:5000/health
```

Should return:
```json
{"status":"ok","timestamp":"2026-02-26T..."}
```

### 2. Test Registration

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

### 3. Check MongoDB Atlas

Go to **"Browse Collections"** in Atlas and you should see:
- `users` collection with 1 document
- `farmers` collection with 1 document

---

## 🔧 What Changed?

### Removed:
- ❌ PostgreSQL (`pg` package)
- ❌ SQL queries
- ❌ `server/database/schema.sql`
- ❌ `server/database/seed.sql`
- ❌ Database connection pooling

### Added:
- ✅ MongoDB Atlas
- ✅ Mongoose ODM
- ✅ Mongoose models (in `server/models/`)
- ✅ MongoDB connection in `server/config/database.js`
- ✅ Geospatial indexes for location queries
- ✅ Automatic timestamps

---

## 📝 Key Differences

### PostgreSQL vs MongoDB:

| Feature | PostgreSQL | MongoDB |
|---------|-----------|---------|
| Type | SQL (Relational) | NoSQL (Document) |
| Structure | Tables with rows | Collections with documents |
| Schema | Fixed schema | Flexible schema |
| Queries | SQL | JavaScript/JSON |
| Joins | SQL JOINs | populate() |
| IDs | Serial integers | ObjectId (24-char hex) |

### Code Changes:

**Before (PostgreSQL):**
```javascript
const result = await pool.query(
  'SELECT * FROM users WHERE phone = $1',
  [phone]
);
const user = result.rows[0];
```

**After (MongoDB):**
```javascript
const user = await User.findOne({ phone });
```

---

## 🎯 MongoDB Atlas Features

### Free Tier Includes:
- ✅ 512 MB storage
- ✅ Shared RAM
- ✅ Automatic backups
- ✅ Built-in monitoring
- ✅ Charts & analytics
- ✅ Full-text search
- ✅ Geospatial queries
- ✅ 99.95% uptime SLA

### Upgrade Options:
- M10: $0.08/hour (~$57/month) - 10GB storage
- M20: $0.20/hour (~$145/month) - 20GB storage
- M30: $0.54/hour (~$390/month) - 40GB storage

---

## 🐛 Troubleshooting

### Error: "MongooseServerSelectionError"

**Problem:** Can't connect to MongoDB Atlas

**Solutions:**
1. Check your internet connection
2. Verify connection string in `.env`
3. Check IP whitelist in Network Access
4. Verify username/password are correct
5. Make sure cluster is running (not paused)

### Error: "Authentication failed"

**Problem:** Wrong username or password

**Solutions:**
1. Go to Database Access in Atlas
2. Edit user and reset password
3. Update `.env` with new password
4. Restart server

### Error: "Database not found"

**Problem:** Database name doesn't exist

**Solution:**
- MongoDB creates databases automatically
- Just make sure your connection string has the database name
- Example: `...mongodb.net/farmconnect?...`

### Slow Queries

**Problem:** Queries taking too long

**Solutions:**
1. Check indexes are created (they're automatic with Mongoose)
2. Use `.lean()` for read-only queries
3. Use `.select()` to limit fields returned
4. Add compound indexes if needed

---

## 📊 Monitoring

### View Performance:

1. Go to MongoDB Atlas
2. Click **"Metrics"** tab
3. See:
   - Operations per second
   - Network traffic
   - Connections
   - Query performance

### Set Up Alerts:

1. Click **"Alerts"** in Atlas
2. Configure alerts for:
   - High CPU usage
   - Low storage
   - Connection spikes
   - Slow queries

---

## 🔐 Security Best Practices

### 1. Strong Password
- Use 16+ characters
- Mix uppercase, lowercase, numbers, symbols
- Don't use common words

### 2. IP Whitelist
- For production, whitelist only your server IP
- Don't use `0.0.0.0/0` in production

### 3. Environment Variables
- Never commit `.env` to Git
- Use different credentials for dev/prod
- Rotate passwords regularly

### 4. Database User Permissions
- Create separate users for different apps
- Use read-only users where possible
- Limit privileges to specific databases

---

## 🚀 Production Deployment

### Heroku:

```bash
heroku config:set MONGODB_URI="mongodb+srv://..."
```

### Vercel:

Add environment variable in Vercel dashboard:
```
MONGODB_URI=mongodb+srv://...
```

### AWS/DigitalOcean:

Add to your environment variables or `.env` file on server.

---

## 📚 Learn More

- MongoDB Docs: https://docs.mongodb.com/
- Mongoose Docs: https://mongoosejs.com/docs/
- MongoDB University: https://university.mongodb.com/ (FREE courses)
- Atlas Docs: https://docs.atlas.mongodb.com/

---

## ✅ Checklist

- [ ] Created MongoDB Atlas account
- [ ] Created free cluster
- [ ] Created database user
- [ ] Whitelisted IP address
- [ ] Copied connection string
- [ ] Updated `.env` file
- [ ] Ran `npm install`
- [ ] Started server successfully
- [ ] Tested registration endpoint
- [ ] Verified data in Atlas

---

## 🎉 You're All Set!

Your FarmConnect project is now running on MongoDB Atlas!

**No more PostgreSQL setup needed!**

Just update your `.env` file and run `npm start`.

---

**Need Help?**

Check the console logs for detailed error messages. MongoDB errors are usually very descriptive and tell you exactly what's wrong.

**Happy Coding! 🚀**
