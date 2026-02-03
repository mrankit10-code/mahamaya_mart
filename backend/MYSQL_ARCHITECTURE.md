# MySQL Connection Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│              http://localhost:3000                       │
└────────────────────────┬────────────────────────────────┘
                         │
                    API Requests
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│              Backend (Node.js/Express)                   │
│              http://localhost:5000                       │
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │           Routes & Controllers                  │   │
│  │  - authRoutes.js                              │   │
│  │  - productRoutes.js                           │   │
│  │  - cartRoutes.js                              │   │
│  │  - orderRoutes.js                             │   │
│  └────────────────┬────────────────────────────────┘   │
│                   │                                    │
│  ┌────────────────▼────────────────────────────────┐   │
│  │        Models & Database Layer                 │   │
│  │  - User.js, Product.js, Category.js           │   │
│  │  - Cart.js, Order.js, Payment.js              │   │
│  │  - Admin.js                                    │   │
│  └────────────────┬────────────────────────────────┘   │
│                   │                                    │
│  ┌────────────────▼────────────────────────────────┐   │
│  │      Database Connection Pool                  │   │
│  │      (config/database.js)                      │   │
│  │                                                │   │
│  │  - Connection pooling (10 connections)        │   │
│  │  - Keep-alive enabled                         │   │
│  │  - Auto-reconnect on failure                  │   │
│  │  - Error handling                             │   │
│  └────────────────┬────────────────────────────────┘   │
└────────────────┬─────────────────────────────────────────┘
                 │
                 │ TCP/IP (Port 3306)
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│          MySQL Database Server                          │
│        (localhost:3306 by default)                      │
│                                                         │
│  Database: mahamaya_mart                               │
│                                                         │
│  Tables:                                               │
│  ├─ users           (customer accounts)               │
│  ├─ admins          (admin users)                     │
│  ├─ categories      (product categories)              │
│  ├─ products        (product listings)                │
│  ├─ carts           (shopping carts)                  │
│  ├─ cartItems       (items in carts)                  │
│  ├─ orders          (customer orders)                 │
│  ├─ orderItems      (items in orders)                │
│  └─ payments        (payment transactions)            │
└─────────────────────────────────────────────────────────┘
```

---

## Connection Flow Details

### 1. **Initialization Phase**
```javascript
// server.js starts
require('dotenv').config()  // Load .env variables
  ↓
connectDB()  // Load config/database.js
  ↓
mysql.createPool()  // Create connection pool from .env credentials
  ↓
Test connection with getConnection() & release()
  ↓
Call all Model.createTable() functions
  ↓
Tables are created IF NOT EXISTS
```

### 2. **Request Phase**
```
Client Request
  ↓
Express Route Handler
  ↓
Controller Function
  ↓
Model.method() calls
  ↓
Get connection from pool.getConnection()
  ↓
Execute SQL query
  ↓
Release connection back to pool
  ↓
Return response to client
```

### 3. **Connection Pooling**
```
Request 1 ──┐
Request 2 ──┼──→ Connection Pool (max 10) ──→ MySQL
Request 3 ──┤
Request 4 ──┘

Pool Benefits:
✓ Reuses connections (faster)
✓ Limits total connections (prevents overload)
✓ Auto-releases connections (prevents leaks)
✓ Keep-alive enabled (persistent connections)
```

---

## Environment Variables Mapping

```javascript
// .env file
DB_HOST=localhost        →  Which server to connect to
DB_USER=root            →  MySQL username
DB_PASSWORD=password    →  MySQL password
DB_NAME=mahamaya_mart  →  Which database to use

// Gets read by config/database.js
const pool = mysql.createPool({
  host: process.env.DB_HOST,      // 'localhost'
  user: process.env.DB_USER,      // 'root'
  password: process.env.DB_PASSWORD, // 'password'
  database: process.env.DB_NAME,  // 'mahamaya_mart'
  connectionLimit: 10,  // Max concurrent connections
  waitForConnections: true, // Queue requests if no connections available
  enableKeepAlive: true // Keep connections alive
});
```

---

## Error Handling Flow

```
Connection Error Occurs
  ↓
pool.on('error') event fires
  ↓
Check error code:
  ├─ PROTOCOL_CONNECTION_LOST → Connection closed unexpectedly
  ├─ PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR → Database crashed
  └─ PROTOCOL_ENQUEUE_AFTER_INVOKING_FATAL_ERROR → Fatal error
  ↓
Log error message
  ↓
Auto-reconnect on next request (pool handles this)
```

---

## Performance Optimizations

### 1. Connection Pooling
- **Size:** 10 concurrent connections
- **Reuse:** Connections are returned to pool after use
- **Keep-alive:** Prevents timeout on idle connections

### 2. Database Indexes
```sql
-- Users table
INDEX idx_email (email)
INDEX idx_phone (phone)

-- Products table
INDEX idx_slug (slug)
INDEX idx_category (categoryId)
INDEX idx_active (isActive)
INDEX idx_featured (isFeatured)
FULLTEXT INDEX ft_search (name, description)

-- Orders table
INDEX idx_userId (userId)
INDEX idx_orderId (orderId)
INDEX idx_status (orderStatus)
INDEX idx_createdAt (createdAt)

-- Payments table
INDEX idx_orderId (orderId)
INDEX idx_status (status)
```

### 3. Data Types
- VARCHAR for strings (limited length)
- INT for IDs and counts
- DECIMAL for money (precise)
- ENUM for fixed options (compact storage)
- TIMESTAMP for automatic date tracking

---

## Security Features

✅ **Connection pooling** - Prevents resource exhaustion
✅ **Prepared statements** - Prevents SQL injection
✅ **Password hashing** - bcryptjs for user passwords
✅ **JWT tokens** - Secure authentication
✅ **Environment variables** - Credentials not in code
✅ **FOREIGN KEYS** - Data integrity constraints
✅ **Error handling** - No sensitive info in errors

---

## Troubleshooting Connection Issues

| Error | Cause | Solution |
|-------|-------|----------|
| ECONNREFUSED | MySQL not running | Start MySQL server |
| Access denied | Wrong credentials | Check .env values |
| Unknown database | Database not created | Run setup script |
| PROTOCOL_CONNECTION_LOST | Connection timeout | Check network |
| Too many connections | Connection leak | Ensure release() is called |

---

## Testing the Connection

```bash
# 1. Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# 2. Check database exists
mysql -u root -p -e "SHOW DATABASES;"

# 3. Check tables
mysql -u root -p mahamaya_mart -e "SHOW TABLES;"

# 4. Start backend server
npm run dev

# 5. Check console for "✓ MySQL Connected"
```

---

## Next Steps

1. ✅ MySQL installed
2. ✅ Database created
3. ✅ .env configured
4. ✅ Backend running
5. ⏭️ Start making API requests
6. ⏭️ Connect frontend to API
