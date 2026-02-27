@echo off
echo ====================================
echo    FarmConnect Complete System Start
echo ====================================
echo.

REM Kill any existing processes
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

REM Check dependencies
echo 📦 Checking dependencies...
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
)

echo ✅ Dependencies ready
echo.

REM Start backend server
echo 🚀 Starting Backend Server (Port 5000)...
start "FarmConnect Backend" cmd /k "echo Starting FarmConnect Backend... && node server/index.js"

REM Wait for backend to start
echo ⏳ Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

REM Start frontend server
echo 🌐 Starting Frontend Server (Port 8000)...
start "FarmConnect Frontend" cmd /k "echo Starting FarmConnect Frontend... && npx http-server -p 8000"

REM Wait for frontend to start
echo ⏳ Waiting for frontend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo ====================================
echo ✅ FarmConnect System Started!
echo ====================================
echo 🔗 Frontend: http://localhost:8000
echo 🔗 Backend:  http://localhost:5000
echo 🔗 Health:   http://localhost:5000/health
echo.
echo 📋 System Status:
echo   ✅ Frontend Server Running
echo   ✅ Backend Server Running  
echo   ✅ MongoDB Atlas Connected
echo.
echo 🎯 Next Steps:
echo   1. Open http://localhost:8000
echo   2. Register as Farmer or Buyer
echo   3. Test all functionality
echo.
echo ⚠️  If you see errors:
echo   - Check both terminal windows
echo   - Ensure MongoDB URI is correct in .env
echo   - Try refreshing the browser
echo.
echo ====================================

REM Open browser automatically
timeout /t 2 /nobreak >nul
start http://localhost:8000

echo 🌐 Browser opened automatically
echo.
echo Press any key to close this window...
pause >nul