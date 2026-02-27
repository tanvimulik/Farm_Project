@echo off
echo ====================================
echo    Backend Health Check
echo ====================================
echo.

echo 🔍 Testing Backend Server Health...
echo.

REM Check if backend is running
netstat -ano | findstr :5000 >nul
if %errorlevel% equ 0 (
    echo ✅ Backend server is running on port 5000
    echo.
    echo 🌐 Testing health endpoint...
    curl -s http://localhost:5000/health
    echo.
    echo.
    echo 🧪 Testing registration endpoint...
    curl -s -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"test\":\"connection\"}"
    echo.
) else (
    echo ❌ Backend server is NOT running on port 5000
    echo.
    echo 💡 To start backend:
    echo    1. Run: start-with-mongodb.bat
    echo    2. Wait for "Server Started Successfully" message
    echo    3. Run this test again
)

echo.
pause