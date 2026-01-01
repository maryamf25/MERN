@echo off
echo ========================================
echo  Starting InventoryPro Servers
echo ========================================
echo.

REM Check if .env exists
if not exist "server\.env" (
    echo ERROR: server\.env file not found!
    echo Please create it first or run setup.bat
    pause
    exit /b 1
)

echo Starting Backend Server...
start "InventoryPro Backend" cmd /k "cd server && node server.js"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "InventoryPro Frontend" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo  Servers are starting...
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Two terminal windows will open.
echo Press Ctrl+C in each window to stop the servers.
echo.
pause
