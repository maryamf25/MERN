@echo off
echo ========================================
echo  InventoryPro - MERN Stack Application
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo Node.js is installed!
echo.

echo ========================================
echo  STEP 1: Installing Server Dependencies
echo ========================================
cd server
if not exist "node_modules\" (
    echo Installing server packages...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install server dependencies!
        pause
        exit /b 1
    )
) else (
    echo Server dependencies already installed.
)
echo.

echo ========================================
echo  STEP 2: Installing Client Dependencies
echo ========================================
cd ..\client
if not exist "node_modules\" (
    echo Installing client packages...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install client dependencies!
        pause
        exit /b 1
    )
) else (
    echo Client dependencies already installed.
)
echo.

cd ..

echo ========================================
echo  STEP 3: Environment Setup
echo ========================================
if not exist "server\.env" (
    echo WARNING: .env file not found in server directory!
    echo Please create server\.env file with your MongoDB connection string.
    echo Example:
    echo   PORT=5000
    echo   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
    echo.
    echo You can copy from server\.env.example
    pause
)

echo.
echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo To start the application:
echo   1. Open TWO terminal windows
echo   2. In Terminal 1: cd server ^&^& node server.js
echo   3. In Terminal 2: cd client ^&^& npm run dev
echo   4. Open browser to http://localhost:5173
echo.
echo Or run 'start-dev.bat' to start both servers automatically
echo.
pause
