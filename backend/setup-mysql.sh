#!/bin/bash

# MySQL Setup Script for Mahamaya Mart
# This script creates the database and initial tables

echo ""
echo "========================================"
echo "Mahamaya Mart - MySQL Database Setup"
echo "========================================"
echo ""

# Check if mysql is installed
if ! command -v mysql &> /dev/null; then
    echo "[ERROR] MySQL is not installed"
    echo "For macOS: brew install mysql"
    echo "For Linux: sudo apt-get install mysql-server"
    echo "For Windows: Download from https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

echo "[INFO] MySQL found"
echo ""
echo "Enter your MySQL root password when prompted:"
echo ""

# Create database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if [ $? -eq 0 ]; then
    echo ""
    echo "[SUCCESS] Database 'mahamaya_mart' created successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Update your .env file with MySQL credentials:"
    echo "   DB_HOST=localhost"
    echo "   DB_USER=root"
    echo "   DB_PASSWORD=your_mysql_password"
    echo "   DB_NAME=mahamaya_mart"
    echo ""
    echo "2. Run: npm install"
    echo "3. Run: npm run dev"
    echo ""
    echo "The server will automatically create all tables on startup."
else
    echo ""
    echo "[ERROR] Failed to create database!"
    echo "Check your MySQL credentials and try again."
    exit 1
fi
