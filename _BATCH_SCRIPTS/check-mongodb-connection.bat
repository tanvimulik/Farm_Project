@echo off
echo ====================================
echo    MongoDB Connection Test
echo ====================================
echo.

echo 🔍 Testing MongoDB Atlas Connection...
echo.
echo 📊 Your Connection Details:
echo    Cluster: cluster0.xnh8888.mongodb.net
echo    Database: farmconnect
echo    User: vidhi3121
echo.

echo 🚀 Starting Backend to Test Connection...
echo.
echo ⏳ Watch for these messages:
echo    ✅ "MongoDB Connected Successfully!" = Good
echo    ❌ "MongoDB Connection FAILED!" = Problem
echo.
echo Press Ctrl+C to stop after seeing the connection result
echo.

node server/index.js

pause