#!/bin/bash

# Mahamaya Mart - Setup Script
# This script sets up the entire project locally

echo "🍃 Mahamaya Mart - Project Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Navigate to backend
echo "📦 Setting up Backend..."
cd backend

if [ -f ".env" ]; then
    echo "⚠️  .env file already exists. Skipping creation."
else
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your configuration"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Backend setup complete"
else
    echo "❌ Backend setup failed"
    exit 1
fi

echo ""

# Navigate to frontend
echo "⚛️  Setting up Frontend..."
cd ../frontend

if [ -f ".env" ]; then
    echo "⚠️  .env file already exists. Skipping creation."
else
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit frontend/.env with your configuration"
fi

echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend setup complete"
else
    echo "❌ Frontend setup failed"
    exit 1
fi

echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "📝 Next steps:"
echo "1. Edit backend/.env with your MongoDB URI and API keys"
echo "2. Edit frontend/.env with your API URL"
echo "3. Run: npm run dev (in backend folder)"
echo "4. Run: npm start (in frontend folder)"
echo ""
echo "🚀 Happy coding!"
