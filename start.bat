@echo off
echo ========================================
echo   FarmConnect - Starting Application
echo ========================================
echo.

echo Starting Backend Server...
start "FarmConnect Backend" cmd /k "npm start"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "FarmConnect Frontend" cmd /k "npm run frontend"

timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo   Application Started!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:8000
echo.
echo Opening browser...
timeout /t 3 /nobreak >nul
start http://localhost:8000

echo.
echo Press any key to close this window...
pause >nul
