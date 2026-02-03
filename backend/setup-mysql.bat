@echo off
REM MySQL Setup Script for Mahamaya Mart
REM This script creates the database and initial tables

echo.
echo ========================================
echo Mahamaya Mart - MySQL Database Setup
echo ========================================
echo.

REM Check if mysql is installed
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] MySQL is not installed or not in PATH
    echo Please install MySQL Server first: https://dev.mysql.com/downloads/mysql/
    pause
    exit /b 1
)

echo [INFO] MySQL found in PATH
echo.
echo Please enter your MySQL root password when prompted:
echo.

REM Create database and tables
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [SUCCESS] Database 'mahamaya_mart' created successfully!
    echo.
    echo Next steps:
    echo 1. Update your .env file with MySQL credentials:
    echo    DB_HOST=localhost
    echo    DB_USER=root
    echo    DB_PASSWORD=your_mysql_password
    echo    DB_NAME=mahamaya_mart
    echo.
    echo 2. Run: npm install
    echo 3. Run: npm run dev
    echo.
    echo The server will automatically create all tables on startup.
    pause
) else (
    echo.
    echo [ERROR] Failed to create database!
    echo Check your MySQL credentials and try again.
    pause
    exit /b 1
)
