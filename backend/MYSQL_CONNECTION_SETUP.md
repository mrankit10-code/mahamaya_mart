# MySQL Connection Setup for Mahamaya Mart

## ✅ Current Status
Your project is now configured for **MySQL database**. All models are set up with SQL table creation logic.

---

## 📋 Step-by-Step Setup Instructions

### Step 1: Install MySQL
Download and install MySQL from: https://dev.mysql.com/downloads/mysql/

#### For Windows:
- Download MySQL Community Server
- Run installer and follow setup wizard
- Note down the port (default: 3306) and root password

#### For macOS:
```bash
brew install mysql
brew services start mysql
```

#### For Linux:
```bash
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

---

### Step 2: Create Database
Connect to MySQL and create the database:

```sql
mysql -u root -p

-- After entering password:
CREATE DATABASE mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SHOW DATABASES;
```

---

### Step 3: Update Environment Variables
Your `.env` file has been updated. Verify these settings:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mahamaya_mart
```

**If your MySQL credentials are different, update accordingly:**
- `DB_HOST`: MySQL server address (localhost for local)
- `DB_USER`: MySQL username (default: root)
- `DB_PASSWORD`: MySQL password (set during installation)
- `DB_NAME`: Database name (mahamaya_mart)

---

### Step 4: Install Node Dependencies
Make sure all packages are installed:

```bash
cd backend
npm install
```

Key packages already configured:
- `mysql2`: MySQL client library
- `express`: Web framework
- `bcryptjs`: Password hashing
- `dotenv`: Environment variables

---

### Step 5: Start the Server
The server will automatically create all database tables on startup:

```bash
# Development mode (with hot reload)
npm run dev

# Or production mode
npm start
```

**Expected console output:**
```
✓ MySQL Connected: localhost
Users table created successfully
Admins table created successfully
Categories table created successfully
Products table created successfully
Cart tables created successfully
Order tables created successfully
Payments table created successfully
All database tables initialized successfully
```

---

## 📊 Database Tables Created

| Table | Purpose |
|-------|---------|
| `users` | Customer accounts and profiles |
| `admins` | Admin user accounts with role permissions |
| `categories` | Product categories |
| `products` | Product listings with details |
| `carts` | Shopping cart data |
| `cartItems` | Individual items in carts |
| `orders` | Customer orders |
| `orderItems` | Individual items in orders |
| `payments` | Payment transaction records |

---

## 🔍 Verify Connection

### Check if database is created:
```bash
mysql -u root -p mahamaya_mart -e "SHOW TABLES;"
```

### Expected output:
```
+------------------------+
| Tables_in_mahamaya_mart |
+------------------------+
| admins                 |
| cartItems              |
| carts                  |
| categories             |
| orderItems             |
| orders                 |
| payments               |
| products               |
| users                  |
+------------------------+
```

---

## ⚠️ Common Issues & Solutions

### Issue 1: "Access denied for user 'root'@'localhost'"
**Solution:** Check DB_PASSWORD in .env file matches your MySQL password

### Issue 2: "Unknown database 'mahamaya_mart'"
**Solution:** Create the database manually using SQL command in Step 2

### Issue 3: "connect ECONNREFUSED 127.0.0.1:3306"
**Solution:** 
- Ensure MySQL server is running
- Windows: `net start MySQL80` (or your version)
- macOS: `brew services start mysql`
- Linux: `sudo systemctl start mysql`

### Issue 4: "Table already exists"
**Solution:** This is not an error. The CREATE TABLE IF NOT EXISTS statement prevents duplicates.

---

## 🚀 Next Steps

1. **Add sample data:**
   ```sql
   INSERT INTO categories (name, slug, description) VALUES 
   ('Vegetables', 'vegetables', 'Fresh vegetables'),
   ('Fruits', 'fruits', 'Fresh fruits'),
   ('Dairy', 'dairy', 'Dairy products');
   ```

2. **Test API endpoints** using Postman or curl

3. **Configure frontend** to connect to `http://localhost:5000/api`

4. **Set up payment gateways:**
   - Razorpay: Add keys in .env
   - Stripe: Add keys in .env

---

## 📝 Environment Variables Reference

```env
# Server
PORT=5000
NODE_ENV=development

# Database - MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mahamaya_mart

# JWT
JWT_SECRET=mahamaya_mart_jwt_secret_key_2024_development_mode
JWT_EXPIRE=7d
ADMIN_JWT_SECRET=mahamaya_mart_admin_jwt_secret_key_2024_development
ADMIN_JWT_EXPIRE=7d

# Email Service
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Payment - Razorpay
RAZORPAY_KEY_ID=rzp_test_your_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Payment - Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key

# URLs
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
```

---

## ✨ You're All Set!
Your Mahamaya Mart project is ready to run with MySQL. Start the server and the database will be automatically initialized.

For questions or issues, check the API_ENDPOINTS.md file for available endpoints.
