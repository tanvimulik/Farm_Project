@echo off
echo ====================================
echo    FarmConnect Complete Startup
echo ====================================
echo.

REM Kill any existing processes on ports 5000 and 8000
echo 🔄 Cleaning up existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing process on port 5000: %%a
    taskkill /PID %%a /F >nul 2>&1
)

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do (
    echo Killing process on port 8000: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo ✅ Ports cleaned up
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
    echo ✅ Dependencies installed
    echo.
)

REM Start backend server
echo 🚀 Starting Backend Server (Port 5000)...
start "FarmConnect Backend" cmd /k "node server/index.js"

REM Wait for backend to start
echo ⏳ Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

REM Start frontend server
echo 🌐 Starting Frontend Server (Port 8000)...
start "FarmConnect Frontend" cmd /k "npx http-server -p 8000"

REM Wait for frontend to start
echo ⏳ Waiting for frontend to initialize...
timeout /t 2 /nobreak >nul

echo.
echo ====================================
echo ✅ FarmConnect Started Successfully!
echo ====================================
echo 🔗 Frontend: http://localhost:8000
echo 🔗 Backend:  http://localhost:5000
echo 🔗 Network:  http://192.168.1.103:8000
echo.
echo 📋 What's Running:
echo   - Backend API Server (Node.js)
echo   - Frontend Web Server (HTTP Server)
echo   - MongoDB Atlas Connection
echo.
echo 🎯 Next Steps:
echo   1. Open http://localhost:8000 in your browser
echo   2. Register as a buyer or farmer
echo   3. Test the complete functionality
echo.
echo ⚠️  To stop servers: Close both command windows
echo ====================================

REM Open browser automatically
timeout /t 2 /nobreak >nul
start http://localhost:8000

pause