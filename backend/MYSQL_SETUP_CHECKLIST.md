# ✅ MySQL Setup Checklist

## Pre-Installation

- [ ] MySQL Server downloaded
- [ ] Administrator access available
- [ ] Port 3306 available (or you know which port to use)

---

## Installation

### Windows
- [ ] MySQL installer downloaded from official website
- [ ] Run installer
- [ ] Choose setup type (Developer Default recommended)
- [ ] Configure MySQL Server (Port 3306, TCP/IP enabled)
- [ ] Set root password
- [ ] Configure MySQL as Windows Service
- [ ] Complete installation

### macOS
- [ ] Run: `brew install mysql`
- [ ] Run: `brew services start mysql`
- [ ] Set root password: `mysqladmin -u root password`
- [ ] Verify: `mysql -u root -p`

### Linux
- [ ] Run: `sudo apt-get install mysql-server`
- [ ] Run: `sudo mysql_secure_installation`
- [ ] Set root password
- [ ] Remove test databases
- [ ] Start service: `sudo systemctl start mysql`
- [ ] Verify: `mysql -u root -p`

---

## Database Setup

- [ ] Navigate to: `d:\My Desktop\Project\Mahamaya Mart\backend`
- [ ] **Windows:** Double-click `setup-mysql.bat`
- [ ] **macOS/Linux:** Run `chmod +x setup-mysql.sh && ./setup-mysql.sh`
- [ ] Or manually: Create database with SQL command
- [ ] Verify database created: `SHOW DATABASES;`

---

## Project Configuration

### .env File
- [ ] Location: `backend/.env`
- [ ] Verify: `DB_HOST=localhost`
- [ ] Verify: `DB_USER=root`
- [ ] **Update:** `DB_PASSWORD=your_mysql_password` (if needed)
- [ ] Verify: `DB_NAME=mahamaya_mart`

### package.json
- [ ] Verify: `mysql2` is in dependencies
- [ ] Verify: `dotenv` is in dependencies
- [ ] Verify: `express` is in dependencies
- [ ] Verify: `bcryptjs` is in dependencies
- [ ] Verify: `jsonwebtoken` is in dependencies

---

## Code Ready

### Configuration
- [ ] `src/config/database.js` - MySQL connection configured
- [ ] Connection pooling: 10 connections (set)
- [ ] Keep-alive: Enabled
- [ ] Error handling: Implemented

### Models Created with SQL
- [ ] `src/models/User.js` - ✅ SQL Ready
- [ ] `src/models/Admin.js` - ✅ SQL Ready
- [ ] `src/models/Category.js` - ✅ SQL Ready
- [ ] `src/models/Product.js` - ✅ SQL Ready
- [ ] `src/models/Cart.js` - ✅ SQL Ready
- [ ] `src/models/Order.js` - ✅ SQL Ready
- [ ] `src/models/Payment.js` - ✅ SQL Ready

### Controllers Ready
- [ ] `src/controllers/authController.js` - ✅ Ready
- [ ] `src/controllers/productController.js` - ✅ Ready
- [ ] `src/controllers/cartController.js` - ✅ Ready
- [ ] `src/controllers/orderController.js` - ✅ Ready
- [ ] `src/controllers/paymentController.js` - ✅ Ready

### Routes Ready
- [ ] `src/routes/authRoutes.js` - ✅ Ready
- [ ] `src/routes/productRoutes.js` - ✅ Ready
- [ ] `src/routes/cartRoutes.js` - ✅ Ready
- [ ] `src/routes/orderRoutes.js` - ✅ Ready

---

## Dependencies Installation

- [ ] Navigate to: `backend` folder
- [ ] Run: `npm install`
- [ ] Wait for completion
- [ ] Verify: No error messages
- [ ] Check: `node_modules` folder created

---

## Server Startup

- [ ] Terminal in: `backend` folder
- [ ] Run: `npm run dev`
- [ ] Check console for:
  - [ ] `PORT=5000 listening...` (or similar)
  - [ ] `✓ MySQL Connected: localhost`
  - [ ] `Users table created successfully`
  - [ ] `Admins table created successfully`
  - [ ] `Categories table created successfully`
  - [ ] `Products table created successfully`
  - [ ] `Cart tables created successfully`
  - [ ] `Order tables created successfully`
  - [ ] `Payments table created successfully`
  - [ ] `All database tables initialized successfully`

---

## Verification

### MySQL Connection
- [ ] Run: `mysql -u root -p -e "SELECT 1;"`
- [ ] Result: Should show `1`

### Database Exists
- [ ] Run: `mysql -u root -p -e "SHOW DATABASES;" | grep mahamaya_mart`
- [ ] Result: Should show `mahamaya_mart`

### Tables Created
- [ ] Run: `mysql -u root -p mahamaya_mart -e "SHOW TABLES;"`
- [ ] Result: Should show 9 tables
  - [ ] admins
  - [ ] cartItems
  - [ ] carts
  - [ ] categories
  - [ ] orderItems
  - [ ] orders
  - [ ] payments
  - [ ] products
  - [ ] users

### Server Running
- [ ] Server console shows success
- [ ] No error messages

### API Working
- [ ] Open Postman
- [ ] GET: `http://localhost:5000/api/products`
- [ ] Should return: Empty array `[]` (or products if data exists)

---

## Documentation Review

- [ ] Read: `MYSQL_QUICK_START.md`
- [ ] Read: `MYSQL_CONNECTION_SETUP.md` (for troubleshooting)
- [ ] Understand: `MYSQL_ARCHITECTURE.md`
- [ ] Reference: `API_ENDPOINTS.md` for available endpoints

---

## Data Population (Optional)

- [ ] Add sample categories:
  ```sql
  INSERT INTO categories (name, slug) VALUES 
  ('Vegetables', 'vegetables'),
  ('Fruits', 'fruits'),
  ('Dairy', 'dairy');
  ```

- [ ] Verify categories created:
  ```sql
  SELECT * FROM categories;
  ```

---

## Security Check

- [ ] `.env` file not committed to git
- [ ] `.gitignore` includes `.env`
- [ ] `DB_PASSWORD` is secure
- [ ] JWT secrets are long and random
- [ ] No hardcoded credentials in code

---

## Frontend Connection (Optional)

- [ ] Frontend running on port 3000
- [ ] Frontend `src/services/api.js` configured
- [ ] API base URL: `http://localhost:5000/api`
- [ ] CORS properly configured
- [ ] Test API calls from frontend

---

## Payment Gateway Setup (Optional)

### Razorpay
- [ ] Account created: https://razorpay.com/
- [ ] API keys obtained
- [ ] `.env` updated with keys:
  - [ ] `RAZORPAY_KEY_ID=your_key`
  - [ ] `RAZORPAY_KEY_SECRET=your_secret`

### Stripe
- [ ] Account created: https://stripe.com/
- [ ] API keys obtained
- [ ] `.env` updated with keys:
  - [ ] `STRIPE_SECRET_KEY=your_secret`
  - [ ] `STRIPE_PUBLISHABLE_KEY=your_key`

---

## Email Service Setup (Optional)

- [ ] Gmail account ready
- [ ] Gmail App Password generated
- [ ] `.env` updated:
  - [ ] `EMAIL_SERVICE=gmail`
  - [ ] `EMAIL_USER=your_email@gmail.com`
  - [ ] `EMAIL_PASSWORD=your_app_password`

---

## Testing Completed

### Authentication
- [ ] User registration works
- [ ] User login works
- [ ] JWT token generated
- [ ] Admin login works

### Products
- [ ] Get all products (GET)
- [ ] Get single product (GET)
- [ ] Add product (POST) - admin only
- [ ] Edit product (PUT) - admin only
- [ ] Delete product (DELETE) - admin only

### Shopping Cart
- [ ] Add to cart works
- [ ] View cart works
- [ ] Update quantity works
- [ ] Remove from cart works

### Orders
- [ ] Create order from cart works
- [ ] View orders works
- [ ] Cancel order works

### Payments
- [ ] Payment creation works
- [ ] Payment status tracking works

---

## Ready for Production?

### Code Quality
- [ ] No console.log statements (except errors)
- [ ] No hardcoded values
- [ ] Error handling implemented
- [ ] Input validation present
- [ ] Security headers set

### Documentation
- [ ] README.md updated
- [ ] API_ENDPOINTS.md complete
- [ ] Deployment instructions written
- [ ] Database backup procedure documented

### Testing
- [ ] Manual testing completed
- [ ] Error scenarios tested
- [ ] Edge cases handled
- [ ] Performance acceptable

### Deployment
- [ ] Production .env file prepared
- [ ] Database backup created
- [ ] Deployment server ready
- [ ] Monitoring configured

---

## Final Verification

### All Systems Go?
- [ ] MySQL Server: ✅ Running
- [ ] Database: ✅ Created (mahamaya_mart)
- [ ] Tables: ✅ All 9 created
- [ ] Backend: ✅ Running (npm run dev)
- [ ] API: ✅ Responding
- [ ] Security: ✅ Configured
- [ ] Documentation: ✅ Complete

---

## Troubleshooting Notes

### If MySQL Won't Start
- [ ] Check port 3306 is available
- [ ] Check Windows Firewall (Windows)
- [ ] Check sudo permissions (macOS/Linux)
- [ ] Reinstall MySQL if needed

### If Database Won't Create
- [ ] Check MySQL is running
- [ ] Check MySQL password is correct
- [ ] Check you have permission to create database
- [ ] Try manual SQL command

### If Tables Won't Create
- [ ] Check server starts without error
- [ ] Check database exists
- [ ] Check models have createTable() methods
- [ ] Check SQL syntax in models

### If API Won't Respond
- [ ] Check server is running (npm run dev)
- [ ] Check port 5000 is not in use
- [ ] Check frontend CORS settings
- [ ] Check API endpoint URL

---

## Success Criteria Met?

```
✅ MySQL Installed & Running
✅ Database Created
✅ Tables Auto-created
✅ Backend Configured
✅ Dependencies Installed
✅ Server Running
✅ API Responding
✅ Documentation Complete
✅ Ready for Development!
```

---

## 🎉 You're All Set!

**System Status: READY FOR DEVELOPMENT**

Next:
1. ✅ Test API with Postman
2. ✅ Add sample data
3. ✅ Connect frontend
4. ✅ Build features
5. ✅ Deploy!

---

**Date Completed:** ________________
**By:** ________________
**Notes:** ________________

---

**Keep this checklist handy for troubleshooting!**
