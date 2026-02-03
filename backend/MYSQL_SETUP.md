# MySQL Database Setup Guide for Mahamaya Mart

## Overview
Your Mahamaya Mart backend has been converted from MongoDB to MySQL. This guide will help you set up your MySQL database and get started.

## Prerequisites

Before you begin, ensure you have:
- MySQL Server installed (version 8.0 or higher)
- MySQL command-line client or MySQL Workbench
- Node.js and npm installed
- Your `.env` file configured

## Step 1: Create MySQL Database

Open MySQL command-line and run:

```sql
CREATE DATABASE IF NOT EXISTS mahamaya_mart;
USE mahamaya_mart;
```

## Step 2: Configure Environment Variables

Create or update your `.env` file in the `backend` folder:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mahamaya_mart

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URLs
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Payment Gateway Keys (if using)
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
STRIPE_SECRET_KEY=your_stripe_secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

## Step 3: Install Dependencies

```bash
cd backend
npm install
```

## Step 4: Start the Server

The application will automatically create all required tables when you start the server:

```bash
npm run dev
```

You should see console messages confirming table creation:
```
Users table created successfully
Admins table created successfully
Categories table created successfully
Products table created successfully
Cart tables created successfully
Order tables created successfully
Payments table created successfully
```

## Database Tables Structure

### 1. **users** Table
Stores customer information
```
- id (INT, Primary Key)
- name (VARCHAR 50)
- email (VARCHAR 100, UNIQUE)
- phone (VARCHAR 20, UNIQUE)
- password (VARCHAR 255)
- role (ENUM: 'user', 'admin')
- avatar (VARCHAR 255)
- isActive (BOOLEAN, default: true)
- isBlocked (BOOLEAN, default: false)
- createdAt, updatedAt (TIMESTAMP)
- Indexes: email, phone
```

### 2. **admins** Table
Stores admin user information
```
- id (INT, Primary Key)
- name (VARCHAR 100)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- role (ENUM: 'super_admin', 'admin', 'moderator')
- canManageProducts, canManageCategories, canManageOrders, etc. (BOOLEAN)
- isActive (BOOLEAN)
- lastLogin (TIMESTAMP NULL)
- createdAt, updatedAt (TIMESTAMP)
- Index: email
```

### 3. **categories** Table
Stores product categories
```
- id (INT, Primary Key)
- name (VARCHAR 50, UNIQUE)
- slug (VARCHAR 50, UNIQUE)
- description (TEXT)
- image (VARCHAR 255)
- icon (VARCHAR 255)
- isActive (BOOLEAN)
- productCount (INT)
- createdBy (INT, Foreign Key to admins)
- createdAt, updatedAt (TIMESTAMP)
- Indexes: slug, isActive
```

### 4. **products** Table
Stores product information
```
- id (INT, Primary Key)
- name (VARCHAR 100)
- slug (VARCHAR 100, UNIQUE)
- categoryId (INT, Foreign Key)
- description (LONGTEXT)
- price (DECIMAL 10,2)
- discountPrice (DECIMAL 10,2)
- discountPercent (INT)
- quantityValue (INT)
- quantityUnit (ENUM: 'kg', 'g', 'ml', 'l', 'pieces', 'packet', 'dozen', 'box')
- stock (INT)
- images (JSON)
- thumbnail (VARCHAR 255)
- nutrition info fields (calories, protein, fat, carbohydrates, fiber)
- expiryDate, manufacturingDate (DATE)
- manufacturer (VARCHAR 100)
- barcode (VARCHAR 100, UNIQUE)
- tags (JSON)
- ratingAverage, ratingCount (DECIMAL/INT)
- isActive, isFeatured, isOrganic (BOOLEAN)
- createdAt, updatedAt (TIMESTAMP)
- FULLTEXT Index on name, description
```

### 5. **carts** Table
Stores shopping cart information
```
- id (INT, Primary Key)
- userId (INT, UNIQUE, Foreign Key)
- subtotal, taxAmount, deliveryCharge, totalAmount (DECIMAL)
- couponCode (VARCHAR 50)
- couponDiscount (DECIMAL)
- createdAt, updatedAt (TIMESTAMP)
```

### 6. **cartItems** Table
Stores individual items in cart
```
- id (INT, Primary Key)
- cartId (INT, Foreign Key)
- productId (INT, Foreign Key)
- quantity (INT)
- price, discountPrice, totalPrice (DECIMAL)
- addedAt (TIMESTAMP)
```

### 7. **orders** Table
Stores order information
```
- id (INT, Primary Key)
- orderId (VARCHAR 50, UNIQUE)
- userId (INT, Foreign Key)
- delivery address fields (name, phone, street, city, state, pincode, landmark)
- price details (subtotal, taxAmount, deliveryCharge, couponDiscount, totalAmount)
- paymentMethod (ENUM: 'online', 'cod')
- paymentStatus (ENUM: 'pending', 'completed', 'failed', 'refunded')
- order status (ENUM: 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'returned')
- payment gateway IDs (razorpay, stripe)
- trackingId, estimatedDeliveryDate, actualDeliveryDate
- notes, cancelReason
- returnable, returnDeadlineDays
- createdAt, updatedAt (TIMESTAMP)
- Indexes: userId, orderId, orderStatus, createdAt
```

### 8. **orderItems** Table
Stores items in each order
```
- id (INT, Primary Key)
- orderId (INT, Foreign Key)
- productId (INT, Foreign Key)
- productName (VARCHAR 255)
- quantity, price, discountPrice, totalPrice
```

### 9. **orderStatusHistory** Table
Tracks order status changes
```
- id (INT, Primary Key)
- orderId (INT, Foreign Key)
- status (VARCHAR 50)
- updatedAt (TIMESTAMP)
- note (TEXT)
```

### 10. **payments** Table
Stores payment transaction information
```
- id (INT, Primary Key)
- orderId, userId (INT, Foreign Keys)
- paymentMethod (ENUM: 'razorpay', 'stripe', 'cod')
- amount, currency (DECIMAL/VARCHAR)
- status (ENUM: 'pending', 'completed', 'failed', 'refunded', 'cancelled')
- transaction IDs (razorpay, stripe)
- card/bank details fields
- refundAmount, refundReason, refundDate
- gatewayResponse, failureReason (LONGTEXT/TEXT)
- createdAt, updatedAt (TIMESTAMP)
- Indexes: orderId, userId, status, razorpayPaymentId, stripePaymentIntentId
```

### 11. **reviews** Table (Auto-created for products)
Stores product reviews
```
- id (INT, Primary Key)
- productId (INT, Foreign Key)
- userId (INT, Foreign Key)
- rating (INT)
- comment (TEXT)
- createdAt (TIMESTAMP)
```

### 12. **wishlist** Table (Auto-created for users)
Stores user wishlists
```
- id (INT, Primary Key)
- userId (INT, Foreign Key)
- productId (INT, Foreign Key)
- createdAt (TIMESTAMP)
```

## API Endpoint Changes

The API endpoints remain the same, but the backend now uses SQL queries instead of MongoDB operations. All functionality is preserved:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-profile` - Update user profile
- `POST /api/auth/admin/login` - Admin login

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/remove/:productId` - Remove from cart
- `PUT /api/cart/update/:productId` - Update cart item

### Orders
- `POST /api/orders/create` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order

## Important Model Method Changes

### User Model
```javascript
// Old: User.findOne({ email })
// New: User.findByEmail(email)

// Old: user.matchPassword(password)
// New: User.verifyPassword(password, hashedPassword)

// Old: User.findByIdAndUpdate(id, data)
// New: User.updateById(id, data)

// Old: User.find()
// New: User.find(filter, limit, skip)
```

### Product Model
```javascript
// Old: Product.find(filter).populate('category')
// New: Product.find(filter, limit, skip, sort)
// Returns populated category info automatically

// Old: Product.findById(id).populate('category')
// New: Product.findById(id)
// Returns categoryName in response
```

### Cart Model
```javascript
// Old: Cart.findOne({ userId })
// New: Cart.findOne({ userId })
// Returns items with product details

// Old: cart.items.push(...) then cart.save()
// New: Cart.addItem(cartId, productId, quantity, price, discountPrice)

// Old: cart.items.remove(...)
// New: Cart.removeItem(cartId, productId)
```

## Troubleshooting

### Connection Issues
If you get "ER_ACCESS_DENIED_FOR_USER":
```env
# Check your DB_USER and DB_PASSWORD in .env
DB_USER=root
DB_PASSWORD=correct_password
```

### Table Creation Issues
If tables don't auto-create:
1. Ensure MySQL server is running
2. Verify database credentials
3. Check that the database exists
4. Manually create database: `CREATE DATABASE mahamaya_mart;`

### Foreign Key Constraints
If you get FK constraint errors:
- Ensure parent tables are created before child tables (order is maintained in server.js)
- Don't delete from parent table if children reference it

## Data Migration from MongoDB (if applicable)

If you had existing MongoDB data, you would need to:
1. Export MongoDB collections to JSON
2. Transform the data structure to match SQL schema
3. Import into MySQL tables

Use tools like MongoDB's `mongoexport` and custom scripts to handle this.

## Performance Tips

1. **Indexes**: All commonly queried fields have indexes
2. **FULLTEXT Search**: Use for product search (name, description)
3. **Connection Pooling**: Already configured in database.js
4. **JSON Fields**: Used for complex data (images, tags, permissions)

## Next Steps

1. Install dependencies: `npm install`
2. Configure `.env` file
3. Start MySQL server
4. Run the application: `npm run dev`
5. Tables will be auto-created
6. Test API endpoints

## Additional Resources

- [MySQL Documentation](https://dev.mysql.com/doc/)
- [mysql2 Node.js Driver](https://github.com/sidorares/node-mysql2)
- [REST API Testing with Postman](https://www.postman.com/)

## Support

If you encounter issues:
1. Check console error messages
2. Verify `.env` configuration
3. Ensure MySQL server is running
4. Check database permissions
5. Review table structure

---

**Note**: The models now use SQL classes with static methods instead of Mongoose schemas. All functionality is preserved and API responses remain compatible.
