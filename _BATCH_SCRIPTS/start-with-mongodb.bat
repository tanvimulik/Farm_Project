@echo off
echo ====================================
echo    FarmConnect with MongoDB Atlas
echo ====================================
echo.

echo 🔄 Cleaning up existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing backend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo ✅ Processes cleaned
echo.

echo 🗄️  MongoDB Configuration:
echo    📡 Cluster: cluster0.xnh8888.mongodb.net
echo    🏢 Database: farmconnect
echo    👤 User: vidhi3121
echo.

echo 🚀 Starting Backend with MongoDB Atlas...
echo.
echo ⏳ Connecting to your MongoDB cluster...
echo    Please wait for "MongoDB Connected Successfully!" message
echo.

node server/index.js

pause