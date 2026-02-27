@echo off
echo ====================================
echo    FarmConnect Fresh Start Setup
echo ====================================
echo.

REM Kill any existing processes
echo 🔄 Cleaning up processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing backend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do (
    echo Killing frontend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo ✅ All processes cleaned up
echo.

echo ⚠️  IMPORTANT: MongoDB Setup Required
echo ====================================
echo.
echo Before starting the servers, you need to:
echo.
echo 1. 📝 Update .env file with your MongoDB connection:
echo    MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
echo.
echo 2. 🗄️  Your database will be fresh and empty
echo    - No existing users
echo    - No existing crops
echo    - No existing orders
echo.
echo 3. 🔑 You'll need to register new users from scratch
echo.
echo ====================================
echo.

REM Check if MongoDB URI is set
findstr "MONGODB_URI=mongodb" .env >nul
if %errorlevel% neq 0 (
    echo ❌ MongoDB URI not configured in .env file
    echo.
    echo Please edit .env file and add:
    echo MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
    echo.
    pause
    exit /b 1
)

echo ✅ MongoDB URI found in .env
echo.

echo 🚀 Starting Fresh FarmConnect...
echo.

REM Start backend
echo 📡 Starting Backend Server...
start "FarmConnect Backend" cmd /k "node server/index.js"

REM Wait for backend
echo ⏳ Waiting for backend to start...
timeout /t 3 /nobreak >nul

REM Start frontend  
echo 🌐 Starting Frontend Server...
start "FarmConnect Frontend" cmd /k "npx http-server -p 8000"

echo.
echo ====================================
echo ✅ FarmConnect Started Fresh!
echo ====================================
echo 🔗 Frontend: http://localhost:8000
echo 🔗 Backend:  http://localhost:5000
echo.
echo 📋 Next Steps:
echo 1. Open http://localhost:8000
echo 2. Register new users (database is empty)
echo 3. Test all functionality from scratch
echo.
echo 🗄️  Database Status: FRESH & EMPTY
echo ====================================

timeout /t 2 /nobreak >nul
start http://localhost:8000

pause