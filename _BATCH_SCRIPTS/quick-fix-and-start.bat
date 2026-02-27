@echo off
echo ====================================
echo    FarmConnect Quick Fix & Start
echo ====================================
echo.

echo 🔧 Applying fixes...
echo   ✅ MongoDB Atlas connection configured
echo   ✅ Location permission handling improved
echo   ✅ Buyer registration debugging added
echo   ✅ Favicon created
echo.

echo 🚀 Starting servers...
echo.

REM Start backend
echo 📡 Starting Backend Server...
start "Backend" cmd /k "echo FarmConnect Backend Starting... && echo. && node server/index.js"

REM Wait a bit
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🌐 Starting Frontend Server...
start "Frontend" cmd /k "echo FarmConnect Frontend Starting... && echo. && npx http-server -p 8000"

echo.
echo ====================================
echo ✅ System Started with Fixes!
echo ====================================
echo.
echo 🔗 Open: http://localhost:8000
echo 🔍 Check: Browser console for debugging info
echo 📊 Health: http://localhost:5000/health
echo.
echo 🐛 Debugging Tips:
echo   - Open browser console (F12)
echo   - Check both terminal windows for errors
echo   - Location permission: Allow or skip
echo   - Registration: Check console logs
echo.

timeout /t 2 /nobreak >nul
start http://localhost:8000

echo 🌐 Browser opened!
echo.
pause