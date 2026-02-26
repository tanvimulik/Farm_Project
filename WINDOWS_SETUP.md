# 🪟 FarmConnect - Windows Setup Guide

Complete step-by-step guide specifically for Windows users.

---

## Part 1: Install Software (One-time setup)

### Step 1: Install Node.js

1. **Open your web browser** (Chrome, Edge, Firefox)

2. **Go to:** https://nodejs.org/

3. **Download:** Click the big green button that says "LTS" (Long Term Support)
   - File will be named something like: `node-v18.19.0-x64.msi`

4. **Run the installer:**
   - Find the downloaded file (usually in Downloads folder)
   - Double-click it
   - Click "Next"
   - Accept the license agreement
   - Click "Next" (keep default location)
   - Click "Next" (keep all features selected)
   - Click "Install"
   - Click "Yes" if Windows asks for permission
   - Wait for installation (1-2 minutes)
   - Click "Finish"

5. **Verify it worked:**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter
   - In the black window, type: `node --version`
   - Press Enter
   - You should see: `v18.19.0` (or similar)
   - Type: `npm --version`
   - You should see: `9.x.x` (or similar)

✅ **Node.js is installed!**

---

### Step 2: Install PostgreSQL

1. **Go to:** https://www.postgresql.org/download/windows/

2. **Click:** "Download the installer"

3. **Click:** The latest version (e.g., PostgreSQL 15.x)

4. **Download:** The Windows x86-64 version

5. **Run the installer:**
   - Find the downloaded file (e.g., `postgresql-15.x-windows-x64.exe`)
   - Double-click it
   - Click "Yes" if Windows asks for permission
   - Click "Next"
   - Click "Next" (keep default location)
   - Click "Next" (keep all components selected)
   - Click "Next" (keep default data directory)

6. **IMPORTANT - Set Password:**
   - You'll see "Password for database superuser (postgres)"
   - Enter a password: `postgres123` (or your own - REMEMBER THIS!)
   - Re-enter the same password
   - Click "Next"

7. **Port:**
   - Keep default: `5432`
   - Click "Next"

8. **Locale:**
   - Keep default
   - Click "Next"

9. **Summary:**
   - Click "Next"
   - Wait for installation (3-5 minutes)

10. **Finish:**
    - UNCHECK "Launch Stack Builder"
    - Click "Finish"

11. **Verify it worked:**
    - Press `Windows Key + R`
    - Type `cmd` and press Enter
    - Type: `psql --version`
    - Press Enter
    - You should see: `psql (PostgreSQL) 15.x`

✅ **PostgreSQL is installed!**

---

### Step 3: Install Git (Optional but recommended)

1. **Go to:** https://git-scm.com/download/win

2. **Download:** Will start automatically

3. **Run the installer:**
   - Find `Git-2.x.x-64-bit.exe` in Downloads
   - Double-click it
   - Click "Next" through all steps (keep defaults)
   - Click "Install"
   - Click "Finish"

✅ **Git is installed!**

---

## Part 2: Set Up the Project

### Step 1: Open the Project Folder

1. **Find your project folder** (where you have all the files)

2. **Open Command Prompt in that folder:**
   - Click in the address bar at the top
   - Type `cmd`
   - Press Enter
   - A black window will open

---

### Step 2: Install Dependencies

In the Command Prompt, type:

```bash
npm install
```

Press Enter and wait (2-5 minutes). You'll see lots of text - that's normal!

When it's done, you'll see your folder path again.

✅ **Dependencies installed!**

---

### Step 3: Create the Database

1. **Open a NEW Command Prompt:**
   - Press `Windows Key + R`
   - Type `cmd`
   - Press Enter

2. **Connect to PostgreSQL:**
   ```bash
   psql -U postgres
   ```
   Press Enter

3. **Enter your password** (the one you set during installation)
   - Type it (you won't see it as you type - that's normal!)
   - Press Enter

4. **You should see:** `postgres=#`

5. **Create the database:**
   ```sql
   CREATE DATABASE farmconnect;
   ```
   Press Enter

6. **You should see:** `CREATE DATABASE`

7. **Exit:**
   ```sql
   \q
   ```
   Press Enter

✅ **Database created!**

---

### Step 4: Create Database Tables

In your project Command Prompt (the one in your project folder), type:

```bash
psql -U postgres -d farmconnect -f server/database/schema.sql
```

Press Enter, then enter your PostgreSQL password.

You'll see lots of text like "CREATE TABLE" - that's good!

✅ **Tables created!**

---

### Step 5: Add Sample Data

```bash
psql -U postgres -d farmconnect -f server/database/seed.sql
```

Press Enter, enter your password.

✅ **Sample data added!**

---

### Step 6: Create .env File

1. **In your project folder**, find the file `.env.example`

2. **Right-click** on it → **Copy**

3. **Right-click** in empty space → **Paste**

4. **Rename** the copy to `.env` (just `.env`, no `.example`)

5. **Open `.env` with Notepad:**
   - Right-click `.env`
   - Click "Open with"
   - Choose "Notepad"

6. **Find this line:**
   ```
   DB_PASSWORD=your_password
   ```

7. **Change it to your PostgreSQL password:**
   ```
   DB_PASSWORD=postgres123
   ```
   (or whatever password you used)

8. **Save the file:**
   - Click File → Save
   - Close Notepad

✅ **Configuration done!**

---

## Part 3: Run the Application

### Step 1: Start the Backend

In your project Command Prompt, type:

```bash
npm start
```

Press Enter.

**You should see:**
```
Server running on port 5000
Database connected successfully
```

**KEEP THIS WINDOW OPEN!** Don't close it.

✅ **Backend is running!**

---

### Step 2: Start the Frontend

1. **Open a NEW Command Prompt:**
   - Go to your project folder
   - Click in the address bar
   - Type `cmd`
   - Press Enter

2. **Start the frontend:**
   ```bash
   npx http-server -p 8000
   ```
   Press Enter

   **First time?** It will ask to install http-server. Type `y` and press Enter.

3. **You should see:**
   ```
   Starting up http-server
   Available on:
     http://127.0.0.1:8000
   ```

**KEEP THIS WINDOW OPEN TOO!**

✅ **Frontend is running!**

---

### Step 3: Open in Browser

1. **Open your web browser** (Chrome, Edge, Firefox)

2. **Go to:** http://localhost:8000

3. **You should see the FarmConnect homepage!**

🎉 **SUCCESS!**

---

## Part 4: Test the Application

### Login with Sample Data

**Farmer Account:**
- Phone: `9876543210`
- Password: `test123`

**Buyer Account:**
- Phone: `9876543211`
- Password: `test123`

1. Click "Login"
2. Enter phone and password
3. Click "Login" button
4. You should see the dashboard!

---

## 🛑 Common Problems & Solutions

### Problem 1: "psql is not recognized"

**Solution:**
1. Press `Windows Key`
2. Type "Environment Variables"
3. Click "Edit the system environment variables"
4. Click "Environment Variables" button
5. Under "System variables", find "Path"
6. Click "Edit"
7. Click "New"
8. Add: `C:\Program Files\PostgreSQL\15\bin`
9. Click OK on all windows
10. Close and reopen Command Prompt
11. Try again

---

### Problem 2: "Port 5000 is already in use"

**Solution:**
1. In Command Prompt, type:
   ```bash
   netstat -ano | findstr :5000
   ```
2. You'll see a number at the end (PID)
3. Type:
   ```bash
   taskkill /PID <that_number> /F
   ```
4. Try starting the server again

---

### Problem 3: "Cannot connect to database"

**Solution:**
1. Check if PostgreSQL is running:
   - Press `Ctrl + Shift + Esc` (Task Manager)
   - Click "More details"
   - Look for "postgres.exe" in the list
   - If not there, restart your computer

2. Check your password in `.env` file

---

### Problem 4: "npm install" fails

**Solution:**
1. Delete the `node_modules` folder
2. Run:
   ```bash
   npm cache clean --force
   npm install
   ```

---

## 📝 Quick Reference

### To Start the App:

**Terminal 1 (Backend):**
```bash
cd C:\path\to\your\project
npm start
```

**Terminal 2 (Frontend):**
```bash
cd C:\path\to\your\project
npx http-server -p 8000
```

**Browser:**
```
http://localhost:8000
```

### To Stop the App:

- In each Command Prompt window, press `Ctrl + C`
- Type `Y` and press Enter

---

## 🎯 You're Done!

Your FarmConnect application is now running on Windows!

**Next Steps:**
1. Try registering a new farmer
2. List a crop
3. Create a buyer account
4. Place an order

**Need help?** Check BEGINNER_SETUP_GUIDE.md for more details!

---

**Happy Farming! 🌾**
