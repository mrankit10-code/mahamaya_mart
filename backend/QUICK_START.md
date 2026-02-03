# Quick Start Guide - MySQL Setup

## 🚀 Get Started in 5 Minutes

### Step 1: Ensure MySQL is Running
```bash
# Windows - Check if MySQL is running
# Mac - Run: brew services start mysql-server
# Linux - Run: sudo systemctl start mysql
```

### Step 2: Create Database
```sql
CREATE DATABASE IF NOT EXISTS mahamaya_mart;
```

### Step 3: Configure .env
Create `backend/.env` with:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=mahamaya_mart
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

### Step 4: Install & Run
```bash
cd backend
npm install
npm run dev
```

✅ **Tables auto-create on startup!**

---

## 📚 What Was Changed

| Item | Old | New |
|------|-----|-----|
| **Database** | MongoDB | MySQL |
| **Driver** | mongoose | mysql2 |
| **Models** | Mongoose Schemas | SQL Classes |
| **Tables** | Collections | 12 Relational Tables |
| **API** | Same | Same ✓ |
| **Setup** | Manual DB setup | Auto table creation |

---

## 🔑 Key Environment Variables

```env
# MySQL Connection
DB_HOST=localhost              # MySQL server address
DB_USER=root                   # MySQL username
DB_PASSWORD=your_password      # MySQL password
DB_NAME=mahamaya_mart         # Database name

# Server
PORT=5000                      # Server port
NODE_ENV=development          # development/production

# Security
JWT_SECRET=your_secret_key    # JWT token secret
JWT_EXPIRE=7d                 # Token expiration

# Frontend
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001

# Optional: Payment Gateways
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
STRIPE_SECRET_KEY=your_key
```

---

## 📦 Database Tables

All created automatically:

```
users                 → Customer accounts
admins               → Admin accounts
categories           → Product categories
products             → Product catalog
carts                → Shopping carts
cartItems            → Items in carts
orders               → Customer orders
orderItems           → Items in orders
orderStatusHistory   → Order tracking
payments             → Payment records
reviews              → Product reviews
wishlist             → User wishlists
```

---

## 🧪 Quick Test

After server starts, test with:

```bash
# Health check
curl http://localhost:5000/health

# Get all products
curl http://localhost:5000/api/products

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "phone":"9876543210",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

---

## ⚠️ Common Issues

### Issue: "Error: Access denied for user 'root'@'localhost'"
**Solution**: Check your `DB_PASSWORD` in `.env` matches your MySQL password

### Issue: "Error: Unknown database 'mahamaya_mart'"
**Solution**: Create database first: `CREATE DATABASE mahamaya_mart;`

### Issue: "Tables not created"
**Solution**: 
1. Check MySQL is running
2. Verify .env database credentials
3. Check console for error messages
4. Restart server

### Issue: "Cannot find module 'mysql2'"
**Solution**: Run `npm install` in backend folder

---

## 📖 Documentation Files

- **MYSQL_SETUP.md** - Detailed setup guide with schema
- **MYSQL_MIGRATION_SUMMARY.md** - Complete migration details
- **API_ENDPOINTS.md** - API documentation (unchanged)

---

## 🎯 What's Different for Developers

### Model Usage Examples

```javascript
// Old Mongoose Style
const user = await User.findOne({ email: 'test@example.com' });
const products = await Product.find(filter).populate('category');

// New SQL Style
const user = await User.findByEmail('test@example.com');
const products = await Product.find(filter, 12, 0); // (filter, limit, skip)
// Category info auto-included!
```

### Password Verification

```javascript
// Old
const isMatch = await user.matchPassword(password);

// New
const isMatch = await User.verifyPassword(password, hashedPassword);
```

### Update Operations

```javascript
// Old
const user = await User.findByIdAndUpdate(id, data, { new: true });

// New
const user = await User.updateById(id, data);
```

---

## ✅ Verification Checklist

- [ ] MySQL server is running
- [ ] Database `mahamaya_mart` is created
- [ ] `.env` file is configured with correct credentials
- [ ] `npm install` completed without errors
- [ ] Server started with `npm run dev`
- [ ] Tables auto-created (check console logs)
- [ ] Health check responds: `curl http://localhost:5000/health`
- [ ] Can create user/login
- [ ] Can fetch products

---

## 📞 Support

If something goes wrong:

1. **Check Console**: Look for error messages in terminal
2. **Verify MySQL**: Is it running and accessible?
3. **Check .env**: Are credentials correct?
4. **Review Logs**: Check `MYSQL_SETUP.md` troubleshooting section
5. **Database**: Connect directly: `mysql -u root -p -D mahamaya_mart`

---

## 🔗 Useful Links

- [MySQL Documentation](https://dev.mysql.com/doc/)
- [mysql2 GitHub](https://github.com/sidorares/node-mysql2)
- [Node.js Database Guide](https://nodejs.org/en/docs/)

---

**That's it! Your MySQL setup is ready to go! 🚀**
