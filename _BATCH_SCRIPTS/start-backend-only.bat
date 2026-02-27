@echo off
echo ====================================
echo    Starting FarmConnect Backend
echo ====================================
echo.

echo 🔄 Checking for existing backend process...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing existing backend process: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo 🚀 Starting Backend Server on Port 5000...
echo.
echo ⏳ Please wait for "Server Started Successfully" message...
echo.

node server/index.js

pause