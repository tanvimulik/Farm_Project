# 🌾 FarmConnect - Complete Beginner Setup Guide

This guide will help you run the FarmConnect project from scratch, even if you're a complete beginner!

## 📋 What You'll Need

Before starting, you need to install some software on your computer. Don't worry, I'll guide you through each step!

---

## Step 1: Install Required Software

### 1.1 Install Node.js (JavaScript Runtime)

**What is Node.js?** It's software that lets you run JavaScript code on your computer (not just in browsers).

#### For Windows:
1. Go to https://nodejs.org/
2. Download the **LTS version** (Long Term Support) - the green button
3. Run the downloaded file (e.g., `node-v18.x.x-x64.msi`)
4. Click "Next" through all steps (keep default settings)
5. Click "Install" and wait for it to finish
6. Click "Finish"

#### For Mac:
1. Go to https://nodejs.org/
2. Download the **LTS version** for macOS
3. Open the downloaded `.pkg` file
4. Follow the installation wizard
5. Enter your password when asked

#### For Linux (Ubuntu/Debian):
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Verify Installation:
Open your terminal/command prompt and type:
```bash
node --version
npm --version
```
You should see version numbers like `v18.x.x` and `9.x.x`

---

### 1.2 Install PostgreSQL (Database)

**What is PostgreSQL?** It's a database where we store all the data (farmers, crops, orders, etc.).

#### For Windows:
1. Go to https://www.postgresql.org/download/windows/
2. Click "Download the installer"
3. Download the latest version for Windows
4. Run the installer
5. **Important Settings:**
   - Port: Keep default `5432`
   - Password: Choose a password (e.g., `postgres123`) - **REMEMBER THIS!**
   - Keep all other defaults
6. Uncheck "Stack Builder" at the end
7. Click "Finish"

#### For Mac:
**Option 1: Using Postgres.app (Easiest)**
1. Go to https://postgresapp.com/
2. Download Postgres.app
3. Move it to Applications folder
4. Open Postgres.app
5. Click "Initialize" to create a new server

**Option 2: Using Homebrew**
```bash
brew install postgresql@15
brew services start postgresql@15
```

#### For Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Verify Installation:
```bash
psql --version
```
You should see something like `psql (PostgreSQL) 15.x`

---

### 1.3 Install Redis (Cache/Real-time Data)

**What is Redis?** It's a fast storage system for temporary data and real-time features.

#### For Windows:
Redis doesn't officially support Windows, but we have options:

**Option 1: Use Docker (Recommended - see Step 2)**

**Option 2: Use WSL (Windows Subsystem for Linux)**
1. Open PowerShell as Administrator
2. Run: `wsl --install`
3. Restart your computer
4. Open Ubuntu from Start menu
5. Run: `sudo apt-get install redis-server`
6. Start Redis: `sudo service redis-server start`

**Option 3: Skip Redis for now**
- The app will work without Redis, but some features will be slower

#### For Mac:
```bash
brew install redis
brew services start redis
```

#### For Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install redis-server
sudo systemctl start redis-server
sudo systemctl enable redis-server
```

#### Verify Installation:
```bash
redis-cli ping
```
You should see `PONG`

---

### 1.4 Install Git (Version Control)

**What is Git?** It helps manage code and download projects from GitHub.

#### For Windows:
1. Go to https://git-scm.com/download/win
2. Download and run the installer
3. Keep all default settings
4. Click "Next" through all steps

#### For Mac:
```bash
brew install git
```
Or download from https://git-scm.com/download/mac

#### For Linux:
```bash
sudo apt install git
```

#### Verify Installation:
```bash
git --version
```

---

## Step 2: Download the Project

### Option A: If you already have the project files
Skip to Step 3!

### Option B: If you need to download from GitHub
1. Open terminal/command prompt
2. Navigate to where you want the project:
   ```bash
   cd Desktop
   ```
3. Clone the repository (if it's on GitHub):
   ```bash
   git clone <repository-url>
   cd farmconnect-marketplace
   ```

---

## Step 3: Set Up the Project

### 3.1 Open Terminal in Project Folder

#### Windows:
1. Open File Explorer
2. Navigate to your project folder
3. Click in the address bar and type `cmd` then press Enter
4. OR right-click in the folder and select "Open in Terminal"

#### Mac/Linux:
1. Open Terminal
2. Navigate to project folder:
   ```bash
   cd /path/to/farmconnect-marketplace
   ```

### 3.2 Install Project Dependencies

In the terminal, run:
```bash
npm install
```

**What's happening?** This downloads all the code libraries the project needs.

**Wait time:** 2-5 minutes depending on your internet speed.

You'll see lots of text scrolling - that's normal! Wait until you see your command prompt again.

---

## Step 4: Set Up the Database

### 4.1 Create the Database

#### Windows:
1. Open Command Prompt or PowerShell
2. Run:
   ```bash
   psql -U postgres
   ```
3. Enter the password you set during PostgreSQL installation
4. You'll see `postgres=#` prompt
5. Type:
   ```sql
   CREATE DATABASE farmconnect;
   ```
6. Press Enter
7. Type `\q` to exit

#### Mac/Linux:
```bash
# If using Postgres.app, open it first
psql postgres

# Or if installed via package manager:
sudo -u postgres psql

# Then create database:
CREATE DATABASE farmconnect;
\q
```

### 4.2 Create Database Tables

In your project terminal, run:

#### Windows:
```bash
psql -U postgres -d farmconnect -f server/database/schema.sql
```

#### Mac/Linux:
```bash
psql -d farmconnect -f server/database/schema.sql
```

Enter your PostgreSQL password when asked.

**What's happening?** This creates all the tables (farmers, crops, orders, etc.) in your database.

### 4.3 Add Sample Data (Optional but Recommended)

```bash
# Windows:
psql -U postgres -d farmconnect -f server/database/seed.sql

# Mac/Linux:
psql -d farmconnect -f server/database/seed.sql
```

**What's happening?** This adds test data so you can see the app working immediately.

---

## Step 5: Configure Environment Variables

### 5.1 Create .env File

1. In your project folder, find the file `.env.example`
2. Make a copy of it and rename the copy to `.env`

#### Windows (using Command Prompt):
```bash
copy .env.example .env
```

#### Mac/Linux:
```bash
cp .env.example .env
```

### 5.2 Edit .env File

Open the `.env` file in any text editor (Notepad, VS Code, etc.) and update these values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=farmconnect
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE

# Redis Configuration (if you installed Redis)
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT Secret (change this to any random string)
JWT_SECRET=my_super_secret_key_12345

# Payment Gateway (optional for now - can add later)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Google Maps API (optional for now)
GOOGLE_MAPS_API_KEY=

# eNAM API (optional for now)
ENAM_API_KEY=
ENAM_API_URL=https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070

# Platform Configuration
PLATFORM_FEE_PERCENTAGE=3
DEFAULT_TRANSPORT_COST_PER_KM=2
DEFAULT_STORAGE_COST_PER_KG_DAY=0.5
```

**Important:** Replace `YOUR_POSTGRES_PASSWORD_HERE` with the password you set for PostgreSQL!

---

## Step 6: Start the Application

### 6.1 Start Redis (if installed)

#### Windows (WSL):
```bash
wsl
sudo service redis-server start
```

#### Mac:
```bash
brew services start redis
```

#### Linux:
```bash
sudo systemctl start redis-server
```

**If you don't have Redis:** The app will still work, just skip this step.

### 6.2 Start the Backend Server

Open a terminal in your project folder and run:

```bash
npm start
```

OR for development mode (auto-restarts on code changes):

```bash
npm run dev
```

**You should see:**
```
Server running on port 5000
Environment: development
Database connected successfully
```

**Keep this terminal window open!** The server needs to keep running.

### 6.3 Start the Frontend

**Option 1: Simple Python Server (if you have Python)**
Open a NEW terminal window in the project folder:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Using Node.js http-server**
In a NEW terminal:

```bash
npx http-server -p 8000
```

**Option 3: Just open the HTML file**
Double-click `index.html` in your file explorer. It will open in your browser.

---

## Step 7: Access the Application

### 7.1 Open Your Browser

Go to: **http://localhost:8000**

You should see the FarmConnect landing page!

### 7.2 Test with Sample Data

If you loaded the seed data, you can login with:

**Farmer Account:**
- Phone: `9876543210`
- Password: `test123`

**Buyer Account:**
- Phone: `9876543211`
- Password: `test123`

**Logistics Account:**
- Phone: `9876543212`
- Password: `test123`

---

## Step 8: Test the Features

### 8.1 Register a New User
1. Click "Get Started"
2. Choose "Farmer"
3. Fill in the form
4. Click "Register"

### 8.2 List a Crop (as Farmer)
1. Login as farmer
2. Click "List New Crop"
3. Select crop type
4. Enter quantity
5. Click "List Crop"

### 8.3 Place an Order (as Buyer)
1. Login as buyer
2. Browse available crops
3. Click on a crop
4. Click "Place Order"

---

## 🎉 Congratulations!

Your FarmConnect application is now running!

---

## 🔧 Troubleshooting Common Issues

### Issue 1: "Port 5000 already in use"

**Solution:**
1. Find what's using port 5000:
   ```bash
   # Windows:
   netstat -ano | findstr :5000
   
   # Mac/Linux:
   lsof -i :5000
   ```
2. Kill that process or change the PORT in `.env` to `5001`

### Issue 2: "Database connection failed"

**Solution:**
1. Check if PostgreSQL is running:
   ```bash
   # Windows:
   pg_isready
   
   # Mac/Linux:
   pg_isready
   ```
2. Verify your password in `.env` file
3. Make sure database `farmconnect` exists

### Issue 3: "Cannot find module"

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue 4: Redis connection error

**Solution:**
- If you don't have Redis, the app will still work
- Or start Redis:
  ```bash
  # Mac:
  brew services start redis
  
  # Linux:
  sudo systemctl start redis-server
  ```

### Issue 5: "psql: command not found"

**Solution:**
Add PostgreSQL to your PATH:

**Windows:**
1. Search "Environment Variables" in Start menu
2. Click "Environment Variables"
3. Under "System Variables", find "Path"
4. Click "Edit"
5. Click "New"
6. Add: `C:\Program Files\PostgreSQL\15\bin`
7. Click OK
8. Restart your terminal

**Mac/Linux:**
Add to your `~/.bashrc` or `~/.zshrc`:
```bash
export PATH="/usr/local/opt/postgresql@15/bin:$PATH"
```

---

## 📱 Using the Application

### For Farmers:
1. Register with your details
2. Add GPS location (click "Get Location")
3. List your crops
4. View price breakdown
5. Accept buyer orders
6. Track truck assignments

### For Buyers:
1. Register your business
2. Search for crops
3. View farmer ratings
4. Place orders
5. Track deliveries
6. Rate farmers

### For Logistics:
1. Register your organization
2. Add trucks
3. Get assigned to clusters
4. Update GPS location
5. Complete deliveries

---

## 🎯 Next Steps

1. ✅ Get the app running (you're here!)
2. ✅ Test with sample data
3. ✅ Create your own accounts
4. ✅ List crops and create orders
5. ⬜ Get API keys for production features:
   - Razorpay (for real payments)
   - Google Maps (for better maps)
   - eNAM (for real mandi prices)

---

## 📞 Need More Help?

### Check the logs:
- Backend logs are in the terminal where you ran `npm start`
- Look for error messages in red

### Test the API:
Open browser and go to: http://localhost:5000/health

You should see:
```json
{"status":"ok","timestamp":"2026-02-26T..."}
```

### Common Commands:

```bash
# Stop the server: Press Ctrl+C in the terminal

# Restart the server:
npm start

# Check if database exists:
psql -U postgres -l

# View database tables:
psql -U postgres -d farmconnect -c "\dt"

# Check Redis:
redis-cli ping
```

---

## 📚 Learning Resources

- **Node.js Tutorial:** https://nodejs.dev/learn
- **PostgreSQL Tutorial:** https://www.postgresqltutorial.com/
- **JavaScript Basics:** https://javascript.info/

---

## ✅ Quick Checklist

Before asking for help, verify:
- [ ] Node.js is installed (`node --version`)
- [ ] PostgreSQL is installed and running
- [ ] Database `farmconnect` exists
- [ ] `.env` file exists with correct password
- [ ] `npm install` completed successfully
- [ ] Backend server is running (port 5000)
- [ ] Frontend is accessible (port 8000 or file opened)

---

**You're all set! Happy farming! 🌾**
