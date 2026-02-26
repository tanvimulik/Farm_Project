# 🔧 FarmConnect - Troubleshooting Guide

## 🚨 Quick Diagnostics

### Run this first to check your system:
```bash
node test-setup.js
```

### Or open this in browser to test:
```
test.html
```
(Just double-click the file)

---

## ❓ Common Issues & Solutions

### Issue 1: "Website not loading" or "Cannot connect"

**Symptoms:**
- Browser shows "Can't reach this page"
- "Connection refused"
- Blank page

**Solutions:**

#### A. Check if servers are running
```bash
# Check if backend is running
curl http://localhost:5000/health

# Or open in browser
http://localhost:5000/health
```

**Expected:** You should see `{"status":"ok","timestamp":"..."}`

**If not working:**
```bash
# Start backend
npm start
```

#### B. Check if frontend is running
```bash
# In a NEW terminal
npx http-server -p 8000
```

**Then open:** http://localhost:8000

#### C. Check if ports are in use
```bash
# Windows - Check port 5000
netstat -ano | findstr :5000

# Windows - Check port 8000
netstat -ano | findstr :8000
```

**If ports are in use, kill the process:**
```bash
# Kill all Node processes
taskkill /F /IM node.exe

# Then restart
npm start
```

---

### Issue 2: "npm start" fails

**Error:** `Cannot find module` or `Error: Cannot find package`

**Solution:**
```bash
# Delete node_modules
rmdir /s /q node_modules

# Clear cache
npm cache clean --force

# Reinstall
npm install

# Try again
npm start
```

---

### Issue 3: Database connection error

**Error:** `Database connection failed` or `ECONNREFUSED`

**Solutions:**

#### Option A: Skip database (Quick fix)
```bash
# Edit .env file and comment out database settings
# Or just run frontend only:
npx http-server -p 8000
```

#### Option B: Fix PostgreSQL
```bash
# Check if PostgreSQL is installed
psql --version

# If not found, install from:
# https://www.postgresql.org/download/windows/
```

---

### Issue 4: "psql is not recognized"

**Solution:**

**Option 1: Add to PATH**
1. Press `Windows Key`
2. Type "Environment Variables"
3. Edit system environment variables
4. Add: `C:\Program Files\PostgreSQL\15\bin`
5. Restart terminal

**Option 2: Skip database**
```bash
# Just run frontend
npx http-server -p 8000
```

---

### Issue 5: Port already in use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find what's using the port
netstat -ano | findstr :5000

# Kill the process (replace XXXX with PID)
taskkill /PID XXXX /F

# Or kill all Node processes
taskkill /F /IM node.exe

# Or change port in .env
# Change PORT=5000 to PORT=5001
```

---

### Issue 6: Blank page or white screen

**Possible causes:**
1. JavaScript error
2. Files not loading
3. Wrong URL

**Solutions:**

#### A. Check browser console
1. Press `F12` in browser
2. Click "Console" tab
3. Look for red errors
4. Share the error message

#### B. Check if files exist
```bash
# Run diagnostic
node test-setup.js
```

#### C. Try test page
```
# Open in browser
test.html
```

---

### Issue 7: "Cannot GET /"

**This means the server is running but can't find files**

**Solution:**
```bash
# Make sure you're in the right directory
cd path/to/your/project

# Check if index.html exists
dir index.html

# Start frontend server
npx http-server -p 8000
```

---

## 🎯 Step-by-Step Debugging

### Step 1: Check Node.js
```bash
node --version
npm --version
```
**Expected:** v18.x.x or higher

**If not:** Install from https://nodejs.org/

---

### Step 2: Check files exist
```bash
dir index.html
dir package.json
dir server\index.js
```
**All should exist**

---

### Step 3: Install dependencies
```bash
npm install
```
**Wait for completion**

---

### Step 4: Create .env file
```bash
copy .env.example .env
```

---

### Step 5: Start backend
```bash
npm start
```
**Expected output:**
```
Server running on port 5000
Database connected successfully
```

**If database error:** That's OK, continue to next step

---

### Step 6: Start frontend (NEW terminal)
```bash
npx http-server -p 8000
```
**Expected output:**
```
Starting up http-server
Available on:
  http://127.0.0.1:8000
```

---

### Step 7: Open browser
```
http://localhost:8000
```

---

## 🔍 Diagnostic Commands

```bash
# Check system
node test-setup.js

# Check if backend is running
curl http://localhost:5000/health

# Check if frontend is accessible
curl http://localhost:8000

# List running Node processes
tasklist | findstr node

# Check ports in use
netstat -ano | findstr :5000
netstat -ano | findstr :8000

# Check if files exist
dir index.html
dir server\index.js
dir package.json
```

---

## 🆘 Still Not Working?

### Provide this information:

1. **What command did you run?**
   ```
   (paste the command)
   ```

2. **What error did you see?**
   ```
   (paste the error message)
   ```

3. **What does this show?**
   ```bash
   node test-setup.js
   ```

4. **Browser console errors?**
   - Press F12 in browser
   - Click Console tab
   - Copy any red errors

5. **Screenshots:**
   - Terminal output
   - Browser page
   - Error messages

---

## ✅ Working Setup Checklist

- [ ] Node.js installed (`node --version` works)
- [ ] In correct project folder
- [ ] `npm install` completed successfully
- [ ] `.env` file exists
- [ ] `npm start` running (Terminal 1)
- [ ] `npx http-server -p 8000` running (Terminal 2)
- [ ] Browser open to http://localhost:8000
- [ ] Can see FarmConnect homepage

---

## 🚀 Quick Reset (Start Fresh)

```bash
# 1. Stop all servers (Ctrl+C in terminals)

# 2. Kill all Node processes
taskkill /F /IM node.exe

# 3. Delete node_modules
rmdir /s /q node_modules

# 4. Clear npm cache
npm cache clean --force

# 5. Reinstall
npm install

# 6. Create .env
copy .env.example .env

# 7. Start backend
npm start

# 8. Start frontend (new terminal)
npx http-server -p 8000

# 9. Open browser
http://localhost:8000
```

---

## 📞 Get Help

If still not working, provide:
- Output of `node test-setup.js`
- Screenshot of terminal
- Screenshot of browser
- Error messages

---

**Most common fix: Make sure BOTH servers are running!**
- Terminal 1: `npm start` (backend)
- Terminal 2: `npx http-server -p 8000` (frontend)
