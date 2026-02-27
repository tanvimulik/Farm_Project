@echo off
echo ====================================
echo    Testing Farmer Dashboard
echo ====================================
echo.

echo 🧪 Testing farmer dashboard functionality...
echo.

echo 📋 What to test:
echo   1. Register as farmer
echo   2. List a new crop
echo   3. Check dashboard shows crop details
echo   4. Verify active listings count
echo.

echo 🚀 Starting system...
start "Backend" cmd /k "echo FarmConnect Backend && node server/index.js"

timeout /t 3 /nobreak >nul

start "Frontend" cmd /k "echo FarmConnect Frontend && npx http-server -p 8000"

timeout /t 2 /nobreak >nul

echo.
echo ✅ System started!
echo.
echo 🎯 Test Steps:
echo   1. Open: http://localhost:8000
echo   2. Register as Farmer
echo   3. Go to "List New Crop"
echo   4. Fill form and submit
echo   5. Check dashboard shows crop
echo.

start http://localhost:8000

pause