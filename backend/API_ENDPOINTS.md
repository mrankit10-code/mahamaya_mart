# Mahamaya Mart - Complete API Documentation

## Base URL
```
Development: http://localhost:5000
Production: https://api.mahamayamart.com
```

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## 1. AUTHENTICATION ENDPOINTS

### 1.1 User Registration
**POST** `/api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user"
  }
}
```

### 1.2 User Login
**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### 1.3 Get Current User
**GET** `/api/auth/me`
- **Protected:** Yes
- **Response:** User details

### 1.4 Update Profile
**PUT** `/api/auth/update-profile`
```json
{
  "name": "John Updated",
  "phone": "9876543210"
}
```

### 1.5 Change Password
**PUT** `/api/auth/change-password`
```json
{
  "oldPassword": "OldPassword123",
  "newPassword": "NewPassword123",
  "confirmPassword": "NewPassword123"
}
```

### 1.6 Logout
**GET** `/api/auth/logout`

### 1.7 Admin Login
**POST** `/api/auth/admin/login`
```json
{
  "email": "admin@example.com",
  "password": "AdminPassword123"
}
```

### 1.8 Get Current Admin
**GET** `/api/auth/admin/me`
- **Protected:** Yes (Admin)

---

## 2. PRODUCT ENDPOINTS

### 2.1 Get All Products
**GET** `/api/products`

**Query Parameters:**
- `category` (string): Category slug
- `search` (string): Search query
- `sortBy` (string): 'price-asc', 'price-desc', 'newest', 'rating'
- `page` (number): Default 1
- `limit` (number): Default 12

**Response (200):**
```json
{
  "success": true,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Fresh Tomatoes",
      "category": { "_id": "...", "name": "Vegetables" },
      "price": 50,
      "discountPrice": 40,
      "stock": 100,
      "quantity": { "value": 1, "unit": "kg" },
      "thumbnail": "url...",
      "rating": { "average": 4.5, "count": 120 }
    }
  ]
}
```

### 2.2 Get Single Product
**GET** `/api/products/:id`

### 2.3 Get Featured Products
**GET** `/api/products/featured`

### 2.4 Create Product (Admin)
**POST** `/api/products`
- **Protected:** Yes (Admin - canManageProducts)
```json
{
  "name": "Fresh Apples",
  "category": "507f1f77bcf86cd799439011",
  "price": 120,
  "discountPrice": 100,
  "stock": 50,
  "quantity": { "value": 1, "unit": "kg" },
  "description": "Fresh red apples from Himachal Pradesh",
  "images": ["url1", "url2"],
  "thumbnail": "url1"
}
```

### 2.5 Update Product (Admin)
**PUT** `/api/products/:id`
- **Protected:** Yes (Admin - canManageProducts)

### 2.6 Delete Product (Admin)
**DELETE** `/api/products/:id`
- **Protected:** Yes (Admin - canManageProducts)

---

## 3. CART ENDPOINTS

### 3.1 Get Cart
**GET** `/api/cart`
- **Protected:** Yes

### 3.2 Add to Cart
**POST** `/api/cart/add`
- **Protected:** Yes
```json
{
  "productId": "507f1f77bcf86cd799439011",
  "quantity": 2
}
```

### 3.3 Update Cart Item
**PUT** `/api/cart/:itemId`
- **Protected:** Yes
```json
{
  "quantity": 3
}
```

### 3.4 Remove from Cart
**DELETE** `/api/cart/:itemId`
- **Protected:** Yes

### 3.5 Clear Cart
**DELETE** `/api/cart/`
- **Protected:** Yes

---

## 4. ORDER ENDPOINTS

### 4.1 Create Order
**POST** `/api/orders/create`
- **Protected:** Yes
```json
{
  "deliveryAddress": {
    "name": "John Doe",
    "phone": "9876543210",
    "street": "123 Main Street",
    "city": "Delhi",
    "state": "Delhi",
    "pincode": "110001",
    "landmark": "Near Metro Station"
  },
  "paymentMethod": "online",
  "specialInstructions": "Ring doorbell twice"
}
```

### 4.2 Get User Orders
**GET** `/api/orders`
- **Protected:** Yes
- **Query:** `page`, `limit`

### 4.3 Get Single Order
**GET** `/api/orders/:orderId`
- **Protected:** Yes

### 4.4 Cancel Order
**PUT** `/api/orders/:orderId/cancel`
- **Protected:** Yes
```json
{
  "cancelReason": "Changed my mind"
}
```

### 4.5 Get All Orders (Admin)
**GET** `/api/orders/admin/all`
- **Protected:** Yes (Admin - canManageOrders)
- **Query:** `status`, `page`, `limit`

### 4.6 Update Order Status (Admin)
**PUT** `/api/orders/admin/:orderId/status`
- **Protected:** Yes (Admin - canManageOrders)
```json
{
  "status": "shipped",
  "note": "Order shipped via courier"
}
```

**Order Status Values:**
- `confirmed` - Order confirmed
- `processing` - Being prepared
- `packed` - Ready for pickup
- `shipped` - In transit
- `delivered` - Delivered
- `cancelled` - Cancelled
- `returned` - Returned

---

## 5. PAYMENT ENDPOINTS

### 5.1 Razorpay Integration
The payment is initiated on the frontend using Razorpay SDK. After successful payment, use the payment details to verify the transaction.

**Verify Razorpay Payment:**
```
POST /api/payments/razorpay/verify
{
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "signature_xxx"
}
```

### 5.2 Stripe Integration
Similar to Razorpay, Stripe payment is handled on the frontend.

---

## ERROR RESPONSES

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## ADMIN PERMISSIONS

Admin users have role-based permissions:

```javascript
{
  "canManageProducts": true,      // Add, edit, delete products
  "canManageCategories": true,    // Manage categories
  "canManageOrders": true,        // View and update orders
  "canManageUsers": true,         // Block/unblock users
  "canViewAnalytics": true,       // View dashboard analytics
  "canManageAdmins": true,        // Manage other admins
  "canManagePayments": true       // Manage payment settings
}
```

Roles:
- `super_admin` - Full access to all features
- `admin` - Based on assigned permissions
- `moderator` - Limited permissions

---

## PAGINATION

Paginated endpoints support:
- `page` (default: 1)
- `limit` (default: varies)

Response includes:
```json
{
  "success": true,
  "total": 150,
  "page": 1,
  "pages": 8,
  "data": [...]
}
```

---

## RATE LIMITING

To prevent abuse, API endpoints are rate-limited:
- 100 requests per 15 minutes per IP
- Authentication endpoints: 5 requests per minute

---

## NOTES

- All prices are in Indian Rupees (₹)
- All timestamps are in ISO 8601 format
- Tax is calculated as 5% GST
- Delivery charge: ₹50 (free for orders > ₹500)
- Products must be marked as `isActive: true` to be visible
