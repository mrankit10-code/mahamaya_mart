# 🗂️ MySQL Documentation Index

## 📍 Start Here Based on Your Situation

### ⏱️ **I have 5 minutes** (Just get it running!)
→ Read: [MYSQL_QUICK_START.md](MYSQL_QUICK_START.md)

### 📖 **I have 15 minutes** (Complete setup guide)
→ Read: [MYSQL_CONNECTION_SETUP.md](MYSQL_CONNECTION_SETUP.md)

### 🎨 **I'm a visual learner**
→ Read: [MYSQL_VISUAL_GUIDE.md](MYSQL_VISUAL_GUIDE.md)

### 🏗️ **I want to understand the architecture**
→ Read: [MYSQL_ARCHITECTURE.md](MYSQL_ARCHITECTURE.md)

### ✅ **I want a complete summary**
→ Read: [MYSQL_SETUP_COMPLETE.md](MYSQL_SETUP_COMPLETE.md)

---

## 📚 All Documentation Files

### Quick References
| File | Purpose | Time |
|------|---------|------|
| [MYSQL_QUICK_START.md](MYSQL_QUICK_START.md) | Fast setup (5 steps) | 5 min |
| [MYSQL_VISUAL_GUIDE.md](MYSQL_VISUAL_GUIDE.md) | Flowcharts and diagrams | 10 min |

### Detailed Guides
| File | Purpose | Time |
|------|---------|------|
| [MYSQL_CONNECTION_SETUP.md](MYSQL_CONNECTION_SETUP.md) | Complete setup with troubleshooting | 15 min |
| [MYSQL_ARCHITECTURE.md](MYSQL_ARCHITECTURE.md) | System design and database schema | 20 min |
| [MYSQL_SETUP_COMPLETE.md](MYSQL_SETUP_COMPLETE.md) | Full summary of all changes | 15 min |

### Setup Scripts
| File | Platform | Usage |
|------|----------|-------|
| [setup-mysql.bat](setup-mysql.bat) | Windows | `double-click or run in cmd` |
| [setup-mysql.sh](setup-mysql.sh) | macOS/Linux | `chmod +x setup-mysql.sh && ./setup-mysql.sh` |

---

## 🚀 Quick Setup Steps

### Step 1: Prerequisites
```bash
# Check if MySQL is installed
mysql --version

# If not, install from:
# Windows: https://dev.mysql.com/downloads/mysql/
# macOS: brew install mysql
# Linux: sudo apt-get install mysql-server
```

### Step 2: Create Database
```bash
# Windows
cd backend
setup-mysql.bat

# macOS/Linux
cd backend
chmod +x setup-mysql.sh
./setup-mysql.sh

# Or manually:
mysql -u root -p
CREATE DATABASE mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 3: Configure .env
Edit `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mahamaya_mart
```

### Step 4: Install & Run
```bash
cd backend
npm install
npm run dev
```

### Step 5: Verify
Check console for:
```
✓ MySQL Connected: localhost
All database tables initialized successfully
```

---

## 📊 What Gets Created

### Database
- **Name:** `mahamaya_mart`
- **Charset:** utf8mb4 (supports emojis)
- **Collation:** utf8mb4_unicode_ci

### Tables (9 total)
1. **users** - Customer accounts and profiles
2. **admins** - Admin user accounts with permissions
3. **categories** - Product categories
4. **products** - Product listings with details
5. **carts** - Shopping carts
6. **cartItems** - Items in shopping carts
7. **orders** - Customer orders
8. **orderItems** - Items in orders
9. **payments** - Payment transactions

### Features Enabled
- ✅ User authentication & registration
- ✅ Product browsing & management
- ✅ Shopping cart functionality
- ✅ Order processing
- ✅ Payment integration (Razorpay, Stripe, COD)
- ✅ Admin dashboard
- ✅ Role-based access control
- ✅ Secure connections with JWT

---

## 🔧 Configuration

### Environment Variables Required

#### Database (MySQL)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=mahamaya_mart
```

#### Server
```env
PORT=5000
NODE_ENV=development
```

#### Authentication
```env
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
ADMIN_JWT_SECRET=admin_secret_key
ADMIN_JWT_EXPIRE=7d
```

#### Email Service
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

#### Payment Gateways
```env
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
STRIPE_SECRET_KEY=your_secret
STRIPE_PUBLISHABLE_KEY=your_key
```

#### URLs
```env
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001
```

---

## 🔍 Verification Commands

### Check MySQL Server
```bash
# Windows
mysql -u root -p -e "SELECT 1;"

# macOS/Linux
mysql -u root -p -e "SELECT 1;"
```

### Check Database Exists
```bash
mysql -u root -p -e "SHOW DATABASES;" | grep mahamaya_mart
```

### Check Tables Created
```bash
mysql -u root -p mahamaya_mart -e "SHOW TABLES;"
```

### Check Specific Table Schema
```bash
mysql -u root -p mahamaya_mart -e "DESCRIBE users;"
```

### Check Indexes
```bash
mysql -u root -p mahamaya_mart -e "SHOW INDEXES FROM products;"
```

---

## ❓ Common Questions

### Q: How do I reset the database?
```sql
mysql -u root -p
DROP DATABASE mahamaya_mart;
CREATE DATABASE mahamaya_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Q: How do I change MySQL credentials?
1. Update `.env` file with new credentials
2. Restart the server
3. Server will connect with new credentials

### Q: How do I add more tables?
1. Create the SQL schema in a model class
2. Call `Model.createTable()` in server.js
3. Restart the server

### Q: How do I backup the database?
```bash
mysqldump -u root -p mahamaya_mart > backup.sql
```

### Q: How do I restore from backup?
```bash
mysql -u root -p mahamaya_mart < backup.sql
```

### Q: Can I use this on Windows/macOS/Linux?
Yes! It works on all operating systems.

### Q: Is MySQL pre-installed?
No, you need to install it. See setup guides above.

### Q: What if I already have MySQL on port 3306?
You can either:
1. Use that MySQL server (recommended)
2. Install MySQL on a different port and update `DB_HOST`

---

## 🆘 Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:3306"
**Solution:** MySQL server is not running
```bash
# Windows
net start MySQL80

# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### Error: "Access denied for user 'root'@'localhost'"
**Solution:** Check MySQL password in .env
```env
DB_PASSWORD=your_correct_password
```

### Error: "Unknown database 'mahamaya_mart'"
**Solution:** Run the setup script or create database manually

### Error: "Table already exists"
**Solution:** This is normal! The CREATE TABLE IF NOT EXISTS statement handles it.

### Error: "Lost connection to MySQL server"
**Solution:** Check network and MySQL server status

### Error: "Too many connections"
**Solution:** 
1. Close unused connections
2. Restart MySQL server
3. Increase `connectionLimit` in database.js

### Error: "Syntax error in SQL"
**Solution:** Check that all models are using correct syntax

---

## 📈 Performance Tips

### Indexes
All important fields already have indexes:
- ✅ user email
- ✅ product slug
- ✅ order dates
- ✅ payment status

### Connection Pooling
- **Limit:** 10 concurrent connections
- **Keep-alive:** Enabled
- **Queue:** Automatic

### Query Optimization
- Use prepared statements (prevents SQL injection)
- Use LIMIT for large datasets
- Use indexes for filtering
- Use FULLTEXT search for text

---

## 🔒 Security Checklist

- ✅ MySQL credentials in .env (not in code)
- ✅ Password hashing with bcryptjs
- ✅ JWT tokens for authentication
- ✅ Prepared statements (SQL injection safe)
- ✅ CORS configured
- ✅ Rate limiting enabled
- ✅ Foreign key constraints
- ✅ Input validation

---

## 📞 Getting Help

### Documentation
1. Check the relevant guide above
2. Search for your error message
3. Review example code in models/

### MySQL Docs
- Official: https://dev.mysql.com/doc/
- mysql2/promise: https://www.npmjs.com/package/mysql2

### Express.js Docs
- Official: https://expressjs.com/

### Project Files
- `package.json` - Dependencies
- `API_ENDPOINTS.md` - API reference
- `src/models/*` - Database schemas
- `src/controllers/*` - Business logic

---

## ✨ Next Steps After Setup

1. ✅ **Verify Connection**
   - Run: `npm run dev`
   - Check for "✓ MySQL Connected"

2. ✅ **Test API**
   - Install Postman
   - Test endpoints in API_ENDPOINTS.md

3. ✅ **Add Sample Data**
   ```sql
   INSERT INTO categories (name, slug) VALUES ('Vegetables', 'vegetables');
   INSERT INTO products (name, categoryId, price) VALUES ('Tomato', 1, 50);
   ```

4. ✅ **Connect Frontend**
   - Update API URL to `http://localhost:5000/api`

5. ✅ **Configure Payment Gateways**
   - Add Razorpay keys
   - Add Stripe keys

6. ✅ **Set Up Email Service**
   - Add Gmail credentials

---

## 📝 Files Summary

| File | Purpose |
|------|---------|
| `MYSQL_QUICK_START.md` | 5-minute quick setup |
| `MYSQL_CONNECTION_SETUP.md` | Complete setup guide |
| `MYSQL_VISUAL_GUIDE.md` | Flowcharts & diagrams |
| `MYSQL_ARCHITECTURE.md` | System design |
| `MYSQL_SETUP_COMPLETE.md` | Full summary |
| `setup-mysql.bat` | Windows setup script |
| `setup-mysql.sh` | macOS/Linux setup script |
| `MYSQL_DOCUMENTATION_INDEX.md` | This file |

---

## 🎯 You Are Here

```
Start
  ↓
Read This Index ← YOU ARE HERE
  ↓
Choose your documentation path:
  ├─ Quick (5 min) → MYSQL_QUICK_START.md
  ├─ Detailed (15 min) → MYSQL_CONNECTION_SETUP.md
  ├─ Visual → MYSQL_VISUAL_GUIDE.md
  ├─ Architecture → MYSQL_ARCHITECTURE.md
  └─ Summary → MYSQL_SETUP_COMPLETE.md
  ↓
Setup Database (5-10 min)
  ↓
Configure .env (2 min)
  ↓
npm install (5 min)
  ↓
npm run dev (2 min)
  ↓
✅ System Running!
  ↓
Test API → Add Data → Connect Frontend → Done!
```

---

**Ready to get started? Pick a documentation file above based on your available time!**
