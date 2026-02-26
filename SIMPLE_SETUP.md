# 🚀 FarmConnect - Super Simple Setup (Just 3 Commands!)

## Prerequisites (Install These First)

1. **Node.js** - Download from: https://nodejs.org/ (click the big green LTS button)
2. **PostgreSQL** (Optional) - Download from: https://www.postgresql.org/download/windows/
   - During installation, set password to: `postgres123` (or remember your own)

---

## 🎯 AUTOMATED SETUP (Recommended)

### Just run these 3 commands:

```bash
# 1. Run automated setup
npm run setup

# 2. Start backend (in one terminal)
npm start

# 3. Start frontend (in another terminal)
npm run frontend
```

**That's it!** Open http://localhost:8000 in your browser! 🎉

---

## 🎯 EVEN EASIER - Double Click Method

### After running `npm run setup` once:

**Just double-click:** `start.bat`

This will:
- Start backend automatically
- Start frontend automatically  
- Open browser automatically

---

## 📋 What the Setup Does Automatically

The `npm run setup` command will:

✅ Check if Node.js is installed
✅ Check if PostgreSQL is installed
✅ Install all npm dependencies
✅ Create .env configuration file
✅ Create database "farmconnect"
✅ Create all database tables
✅ Add sample data for testing
✅ Tell you exactly what to do next

---

## 🧪 Test Login Credentials

After setup, you can login with:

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

## 🔧 If Setup Asks for PostgreSQL Password

**Enter the password you set during PostgreSQL installation.**

**If you don't remember or didn't install PostgreSQL:**
- Type `y` when asked to skip database setup
- The app will still work, just without database features

---

## 🛑 To Stop the Application

**Press `Ctrl + C` in each terminal window**

Or just close the terminal windows.

---

## 🔄 To Restart

**Option 1: Use the batch file**
```bash
# Just double-click
start.bat
```

**Option 2: Manual start**
```bash
# Terminal 1
npm start

# Terminal 2
npm run frontend
```

---

## ❓ Troubleshooting

### "npm is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from: https://nodejs.org/
- Restart your terminal/VS Code after installation

### "Setup failed"
- Make sure you're in the project folder
- Check if PostgreSQL is installed (or skip database setup)
- Try running: `npm install` first

### "Port already in use"
- Close any other terminals running the app
- Or change the port in `.env` file

---

## 📞 Need Help?

Check these files for more details:
- `BEGINNER_SETUP_GUIDE.md` - Detailed step-by-step guide
- `WINDOWS_SETUP.md` - Windows-specific instructions
- `QUICKSTART.md` - Quick reference guide

---

## ✅ Complete Command Reference

```bash
# One-time setup
npm run setup

# Start backend
npm start

# Start frontend (in new terminal)
npm run frontend

# Or use the batch file
start.bat

# Open in browser
http://localhost:8000
```

---

**That's all you need! Just 3 commands and you're running! 🚀**
