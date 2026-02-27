@echo off
echo ====================================
echo    FarmConnect Backend (Simple Mode)
echo ====================================
echo.

echo 🔄 Setting up simple backend...

REM Create a simple .env for testing
echo # Simple Configuration for Testing > .env.temp
echo PORT=5000 >> .env.temp
echo NODE_ENV=development >> .env.temp
echo MONGODB_URI=mongodb://127.0.0.1:27017/farmconnect >> .env.temp
echo JWT_SECRET=test_secret_key_for_development >> .env.temp

echo ✅ Configuration ready
echo.

echo 🚀 Starting Backend Server...
echo.
echo ⚠️  If you see MongoDB connection errors, that's normal.
echo    The server will still start and you can test the frontend.
echo.

node server/index.js

pause