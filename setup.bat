@echo off
REM Ecommerce Platform - Automatic Setup Script (Windows)
REM This script sets up both frontend and backend

echo.
echo ========================================
echo   Ecommerce Platform - Windows Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%

echo.
echo ========================================
echo   Setting up Backend
echo ========================================
echo.

cd backend
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Backend folder not found
    pause
    exit /b 1
)

echo Installing backend dependencies...
call npm install

REM Create .env if it doesn't exist
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo [OK] .env created - Please edit with your settings
)

cd ..

echo.
echo ========================================
echo   Setting up Frontend
echo ========================================
echo.

cd frontend
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Frontend folder not found
    pause
    exit /b 1
)

echo Installing frontend dependencies...
call npm install

cd ..

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit backend\.env with your MongoDB URI
echo 2. Start backend: cd backend ^&^& npm run dev
echo 3. In another terminal: cd frontend ^&^& npm run dev
echo.
echo Frontend will be available at: http://localhost:5173
echo Backend will be available at: http://localhost:5000
echo.

pause
