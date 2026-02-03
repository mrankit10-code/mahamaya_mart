# 🚀 Quick Start - MySQL Setup Guide

## What's Changed?
✅ Updated `.env` file to use MySQL instead of MongoDB
✅ Enhanced `database.js` with better error handling and connection pooling
✅ All models are ready with automatic table creation
✅ Created setup scripts for Windows, macOS, and Linux

---

## ⚡ Quick Setup (5 minutes)

### 1️⃣ Install MySQL
- **Windows:** Download from https://dev.mysql.com/downloads/mysql/
- **macOS:** `brew install mysql`
- **Linux:** `sudo apt-get install mysql-server`

### 2️⃣ Create Database
```bash
# Windows
double-click setup-mysql.bat

# macOS/Linux
chmod +x setup-mysql.sh
./setup-mysql.sh
```

Or manually:
```sql
mysql -u root -p
CREATE DATABASE mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3️⃣ Update .env File
Edit `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mahamaya_mart
```

### 4️⃣ Start Server
```bash
cd backend
npm install
npm run dev
```

---

## 📊 Database Tables

All these tables are **automatically created** when you start the server:

```
✓ users         - Customer accounts
✓ admins        - Admin users with permissions
✓ categories    - Product categories
✓ products      - Product listings
✓ carts         - Shopping carts
✓ cartItems     - Items in carts
✓ orders        - Customer orders
✓ orderItems    - Items in orders
✓ payments      - Payment records
```

---

## ✨ Features Ready
- ✅ User registration & authentication
- ✅ Product management
- ✅ Shopping cart
- ✅ Orders & payments (Razorpay/Stripe)
- ✅ Admin dashboard
- ✅ Email notifications
- ✅ Rate limiting
- ✅ Security middleware

---

## 🔗 API Endpoints
Base URL: `http://localhost:5000/api`

See `API_ENDPOINTS.md` for all available endpoints.

---

## ❓ Need Help?
See `MYSQL_CONNECTION_SETUP.md` for detailed setup and troubleshooting.
