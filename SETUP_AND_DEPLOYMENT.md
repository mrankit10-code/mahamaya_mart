# Mahamaya Mart - Complete Setup & Deployment Guide

## Project Overview
Mahamaya Mart is a full-stack e-commerce application for grocery delivery with:
- User-facing grocery shopping website
- Secure authentication (JWT)
- Shopping cart and order management
- Admin panel for product and order management
- Payment gateway integration (Razorpay/Stripe)
- Database: MongoDB
- Responsive design for mobile & desktop

---

## Table of Contents
1. [Local Setup](#local-setup)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Database Setup](#database-setup)
5. [Payment Integration](#payment-integration)
6. [Deployment](#deployment)
7. [Project Structure](#project-structure)
8. [API Documentation](#api-documentation)

---

## Local Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Mahamaya Mart"
```

---

## Backend Setup

### 1. Navigate to Backend
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the backend folder:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mahamaya_mart?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_secure_123456789
JWT_EXPIRE=7d

# Admin JWT
ADMIN_JWT_SECRET=admin_super_secret_key_different_from_user_jwt_123
ADMIN_JWT_EXPIRE=7d

# Email Service (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your_app_specific_password

# Payment Gateway - Razorpay
RAZORPAY_KEY_ID=rzp_test_your_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Payment Gateway - Stripe
STRIPE_SECRET_KEY=sk_test_your_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key

# URLs
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001
```

### 4. Setup MongoDB Atlas
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Add IP address to Network Access: 0.0.0.0/0
4. Create database user
5. Copy connection string
6. Paste in MONGODB_URI in .env

### 5. Start Backend Server
```bash
npm run dev
```

Backend will run on: `http://localhost:5000`

---

## Frontend Setup

### 1. Navigate to Frontend
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the frontend folder:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Frontend Server
```bash
npm start
```

Frontend will run on: `http://localhost:3000`

---

## Database Setup

### MongoDB Collections

The application uses the following MongoDB collections:

#### 1. Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String (hashed),
  addresses: Array,
  wishlist: Array,
  isActive: Boolean,
  isBlocked: Boolean,
  role: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  category: ObjectId (ref: Category),
  description: String,
  price: Number,
  discountPrice: Number,
  stock: Number,
  quantity: { value: Number, unit: String },
  images: Array,
  thumbnail: String,
  rating: { average: Number, count: Number },
  isActive: Boolean,
  isFeatured: Boolean,
  createdAt: Date
}
```

#### 3. Categories Collection
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  image: String,
  productCount: Number,
  isActive: Boolean,
  createdAt: Date
}
```

#### 4. Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String,
  userId: ObjectId (ref: User),
  items: Array,
  deliveryAddress: Object,
  totalAmount: Number,
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: String,
  createdAt: Date
}
```

#### 5. Payments Collection
```javascript
{
  _id: ObjectId,
  orderId: ObjectId (ref: Order),
  userId: ObjectId (ref: User),
  paymentMethod: String,
  amount: Number,
  status: String,
  razorpayPaymentId: String,
  transactionId: String,
  createdAt: Date
}
```

### Create Initial Admin User

Using MongoDB Compass or Shell:

```javascript
db.admins.insertOne({
  name: "Super Admin",
  email: "admin@mahamayamart.com",
  password: "$2a$10$...", // bcrypt hashed password
  role: "super_admin",
  permissions: {
    canManageProducts: true,
    canManageCategories: true,
    canManageOrders: true,
    canManageUsers: true,
    canViewAnalytics: true,
    canManageAdmins: true,
    canManagePayments: true
  },
  isActive: true,
  createdAt: new Date()
})
```

---

## Payment Integration

### Razorpay Setup (Recommended for India)

1. Create account at https://razorpay.com
2. Get API Keys from dashboard
3. Add to backend .env
4. Frontend integration:

```javascript
// In checkout component
const handlePayment = async (order) => {
  const options = {
    key: process.env.REACT_APP_RAZORPAY_KEY,
    amount: order.totalAmount * 100,
    currency: "INR",
    name: "Mahamaya Mart",
    description: "Order #" + order.orderId,
    order_id: order.razorpayOrderId,
    handler: async (response) => {
      // Verify payment on backend
      await api.post('/payments/razorpay/verify', response);
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
```

### Stripe Setup

1. Create account at https://stripe.com
2. Get API keys
3. Add to backend .env
4. Use Stripe React library for frontend

---

## Deployment

### Backend Deployment (Render)

1. Push code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repository
5. Set environment variables
6. Deploy

Environment variables on Render:
- Copy all values from your .env file
- Add them in Render dashboard

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import project
4. Add environment variables
5. Deploy

Environment variable:
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

### Database Deployment (MongoDB Atlas)

1. Already setup if using MongoDB Atlas
2. Ensure IP whitelist includes deployment server IPs

---

## Project Structure

```
Mahamaya Mart/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Category.js
│   │   │   ├── Order.js
│   │   │   ├── Cart.js
│   │   │   ├── Payment.js
│   │   │   └── Admin.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   └── orderRoutes.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── utils/
│   │   │   ├── generateToken.js
│   │   │   └── emailService.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── API_ENDPOINTS.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   ├── cartService.js
│   │   │   └── orderService.js
│   │   ├── store/
│   │   │   ├── authStore.js
│   │   │   └── cartStore.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

---

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
Use deployment platform (Render, Railway, Heroku)

---

## Features Implemented

### User Features
- ✅ User registration and login with JWT
- ✅ Product browsing with filters and search
- ✅ Shopping cart management
- ✅ Order creation and tracking
- ✅ User profile management
- ✅ Password change functionality

### Admin Features
- 🔄 Product management (add, edit, delete)
- 🔄 Category management
- 🔄 Order management and status updates
- 🔄 User management (block/unblock)
- 🔄 Dashboard with analytics

### Payment
- 🔄 Razorpay integration
- 🔄 Stripe integration
- 🔄 Cash on Delivery option

### Additional Features
- ✅ Responsive design (mobile & desktop)
- ✅ Email notifications
- ✅ Product ratings and reviews
- ✅ Wishlist functionality
- ✅ Tax calculation
- ✅ Delivery charge management

---

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ CORS protection
- ✅ Input validation
- ✅ Rate limiting
- ✅ Secure payment gateway integration
- ✅ Environment variables for secrets

---

## Testing

### API Testing with Postman
1. Import API collection from `backend/API_ENDPOINTS.md`
2. Set up environment variables
3. Test endpoints

### Frontend Testing
```bash
cd frontend
npm test
```

---

## Troubleshooting

### MongoDB Connection Error
- Verify MONGODB_URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure MongoDB is running

### CORS Error
- Check FRONTEND_URL in backend .env
- Verify cross-origin headers are set

### Payment Gateway Error
- Verify API keys are correct
- Check payment gateway account settings
- Ensure correct mode (test/live)

### Email Not Sending
- Enable "Less secure app access" on Gmail
- Use app-specific password
- Check email credentials in .env

---

## Support & Contributing

For issues or contributions:
1. Create an issue with details
2. Fork repository
3. Create feature branch
4. Commit changes
5. Push to branch
6. Create Pull Request

---

## License

This project is licensed under the ISC License.

---

## Contact

For support or queries:
- Email: support@mahamayamart.com
- GitHub: [Your Repository]

---

## Future Enhancements

1. Admin analytics dashboard with charts
2. Advanced product recommendations
3. Loyalty points system
4. Subscription boxes
5. Delivery partner app
6. Advanced filtering and sorting
7. Product reviews and ratings system
8. Inventory management
9. Multiple payment methods
10. Real-time order tracking

---

Last Updated: January 2025
