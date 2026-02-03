@echo off
REM Mahamaya Mart - Setup Script for Windows
REM This script sets up the entire project locally

echo.
echo ===================================
echo 🍃 Mahamaya Mart - Project Setup
echo ===================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js version: %NODE_VERSION%
echo ✅ npm version: %NPM_VERSION%
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd backend

if exist ".env" (
    echo ⚠️  .env file already exists. Skipping creation.
) else (
    echo Creating .env file...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your configuration
)

echo Installing backend dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Backend setup failed
    exit /b 1
)

echo ✅ Backend setup complete
echo.

REM Setup Frontend
echo ⚛️  Setting up Frontend...
cd ..\frontend

if exist ".env" (
    echo ⚠️  .env file already exists. Skipping creation.
) else (
    echo Creating .env file...
    copy .env.example .env
    echo ⚠️  Please edit frontend\.env with your configuration
)

echo Installing frontend dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Frontend setup failed
    exit /b 1
)

echo ✅ Frontend setup complete
echo.

echo ===================================
echo ✅ Setup Complete!
echo ===================================
echo.
echo 📝 Next steps:
echo 1. Edit backend\.env with your MongoDB URI and API keys
echo 2. Edit frontend\.env with your API URL
echo 3. Run: npm run dev (in backend folder)
echo 4. Run: npm start (in frontend folder)
echo.
echo 🚀 Happy coding!
echo.
pause
