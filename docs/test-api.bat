@echo off
REM FarmConnect API Test Script for Windows
REM Run this to test all major endpoints

set BASE_URL=http://localhost:5000

echo ═══════════════════════════════════════════════════════
echo 🧪 FarmConnect API Testing Script
echo ═══════════════════════════════════════════════════════
echo.

REM Test 1: Health Check
echo 1️⃣  Testing Health Check...
curl -s %BASE_URL%/health
echo.
echo.

REM Test 2: Register Farmer
echo 2️⃣  Testing Farmer Registration...
curl -s -X POST %BASE_URL%/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"phone\":\"9876543210\",\"password\":\"farmer123\",\"role\":\"farmer\",\"name\":\"Ramesh Kumar\",\"village\":\"Shirdi\",\"farmType\":\"medium\",\"farmSize\":3.5,\"latitude\":19.7645,\"longitude\":74.9876}"
echo.
echo.

REM Test 3: Login
echo 3️⃣  Testing Login...
curl -s -X POST %BASE_URL%/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"phone\":\"9876543210\",\"password\":\"farmer123\"}"
echo.
echo.

echo ═══════════════════════════════════════════════════════
echo ✅ Basic API Testing Complete!
echo 💡 Copy the token from login response to test other endpoints
echo 📖 See API_COMPLETE_TESTS.json for all endpoints
echo ═══════════════════════════════════════════════════════
pause
