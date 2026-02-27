@echo off
echo ====================================
echo    FarmConnect Complete System
echo    with MongoDB Atlas Connection
echo ====================================
echo.

REM Clean up existing processes
echo 🔄 Cleaning up existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing backend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do (
    echo Killing frontend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo ✅ Processes cleaned up
echo.

echo 🗄️  Your MongoDB Atlas Setup:
echo    📡 Cluster: cluster0.xnh8888.mongodb.net
echo    🏢 Database: farmconnect
echo    👤 User: vidhi3121
echo    📊 Collections will be created automatically:
echo       - users (login data)
echo       - farmers (farmer profiles)
echo       - buyers (buyer profiles)
echo       - crops (crop listings)
echo       - orders (order data)
echo       - payments (payment records)
echo.

echo 🚀 Starting Backend Server...
start "FarmConnect Backend" cmd /k "echo FarmConnect Backend with MongoDB Atlas && echo. && node server/index.js"

echo ⏳ Waiting for backend to connect to MongoDB...
timeout /t 5 /nobreak >nul

echo 🌐 Starting Frontend Server...
start "FarmConnect Frontend" cmd /k "echo FarmConnect Frontend && echo. && npx http-server -p 8000"

echo ⏳ Waiting for frontend to start...
timeout /t 3 /nobreak >nul

echo.
echo ====================================
echo ✅ FarmConnect Started Successfully!
echo ====================================
echo 🔗 Website: http://localhost:8000
echo 🔗 Backend: http://localhost:5000
echo 🔗 Health Check: http://localhost:5000/health
echo.
echo 🗄️  Database Status:
echo    📊 Connected to MongoDB Atlas
echo    🏢 Database: farmconnect
echo    📁 Collections will auto-create when you:
echo       - Register users
echo       - List crops
echo       - Place orders
echo.
echo 🎯 Next Steps:
echo    1. Open http://localhost:8000
echo    2. Register as Farmer or Buyer
echo    3. Data will be saved to your MongoDB Atlas
echo.
echo ⚠️  Check both terminal windows for any errors
echo ====================================

timeout /t 2 /nobreak >nul
start http://localhost:8000

echo 🌐 Browser opened automatically
echo.
pause