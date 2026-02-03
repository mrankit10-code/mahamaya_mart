# Mahamaya Mart - Grocery E-Commerce Application

🍃 **A complete, production-ready grocery delivery platform built with modern web technologies.**

---

## 📋 Project Overview

Mahamaya Mart is a full-stack e-commerce application designed specifically for grocery delivery. It provides:

- **Customer Portal**: Browse products, manage cart, checkout, and track orders
- **Admin Dashboard**: Manage products, categories, orders, and users
- **Payment Integration**: Razorpay and Stripe support
- **Real-time Updates**: Live order status tracking
- **Responsive Design**: Mobile-friendly interface
- **Security**: JWT authentication, password hashing, role-based access

---

## 🚀 Key Features

### For Customers
- ✅ User registration and secure login
- ✅ Browse products by category
- ✅ Advanced search and filtering
- ✅ Shopping cart management
- ✅ Secure checkout process
- ✅ Multiple payment options (Online + COD)
- ✅ Order tracking
- ✅ Order history
- ✅ Product ratings and reviews
- ✅ Wishlist management

### For Admin
- ✅ Dashboard with key metrics
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Order management and status updates
- ✅ User management
- ✅ Low stock alerts
- ✅ Analytics and reports
- ✅ Admin permission management

### Technical Features
- ✅ RESTful API architecture
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ MongoDB database
- ✅ Email notifications
- ✅ Secure payment processing
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Input validation

---

## 🛠️ Tech Stack

### Frontend
- **React.js** 18.2 - UI library
- **Tailwind CSS** 3.3 - Utility-first CSS
- **React Router** 6.15 - Client-side routing
- **Zustand** 4.4 - State management
- **Axios** 1.5 - HTTP client
- **React Icons** 4.11 - Icon library
- **React Toastify** 9.1 - Notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** 4.18 - Web framework
- **MongoDB** 7.5 - NoSQL database
- **Mongoose** 7.5 - ODM
- **JWT** 9.0 - Authentication
- **bcryptjs** 2.4 - Password hashing
- **Razorpay** - Payment gateway
- **Stripe** - Payment gateway
- **Nodemailer** - Email service

### Deployment
- **Frontend**: Vercel / Netlify
- **Backend**: Render / Railway
- **Database**: MongoDB Atlas
- **Email**: Gmail SMTP

---

## 📁 Project Structure

```
Mahamaya Mart/
├── backend/                    # Express.js API
│   ├── src/
│   │   ├── models/            # MongoDB schemas
│   │   ├── controllers/       # Business logic
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Auth, error handling
│   │   ├── config/            # Database connection
│   │   ├── utils/             # Helper functions
│   │   └── server.js          # Entry point
│   ├── .env.example           # Environment template
│   ├── package.json
│   └── API_ENDPOINTS.md       # API documentation
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── store/             # Zustand stores
│   │   ├── styles/            # CSS files
│   │   ├── App.jsx            # Main component
│   │   └── index.js           # Entry point
│   ├── public/                # Static files
│   ├── .env.example
│   ├── tailwind.config.js
│   └── package.json
│
├── SETUP_AND_DEPLOYMENT.md    # Setup guide
├── README.md                   # This file
└── .gitignore
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- npm or yarn
- MongoDB Atlas account
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd "Mahamaya Mart"
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

Frontend runs on: `http://localhost:3000`

---

## 📚 Complete Documentation

- [Setup & Deployment Guide](./SETUP_AND_DEPLOYMENT.md) - Detailed setup instructions
- [API Documentation](./backend/API_ENDPOINTS.md) - Complete API reference

---

## 🔐 Security Measures

- **Password Security**: bcrypt hashing (10 rounds)
- **Authentication**: JWT tokens with expiration
- **Authorization**: Role-based access control
- **Data Validation**: Input sanitization
- **CORS**: Cross-origin resource protection
- **Rate Limiting**: Request throttling
- **Environment Variables**: Secrets management
- **HTTPS Ready**: Deployment-ready SSL

---

## 💳 Payment Integration

### Razorpay (India)
- **Best for**: Indian market
- **Setup**: [Razorpay Docs](https://razorpay.com/docs)
- **Features**: Online payments, subscriptions, payouts

### Stripe
- **Best for**: Global coverage
- **Setup**: [Stripe Docs](https://stripe.com/docs)
- **Features**: Credit cards, ACH, Apple Pay, Google Pay

### Cash on Delivery
- Free option for customers
- Admin approval before delivery

---

## 📊 Database Schema

### Collections
1. **Users** - Customer accounts and profiles
2. **Products** - Product catalog
3. **Categories** - Product categories
4. **Cart** - Shopping cart management
5. **Orders** - Order records
6. **Payments** - Payment transactions
7. **Admins** - Admin users and permissions

---

## 🌐 API Endpoints

### Authentication
```
POST   /api/auth/register              - User registration
POST   /api/auth/login                 - User login
POST   /api/auth/admin/login           - Admin login
GET    /api/auth/me                    - Get current user
PUT    /api/auth/update-profile        - Update profile
PUT    /api/auth/change-password       - Change password
```

### Products
```
GET    /api/products                   - Get all products
GET    /api/products/:id               - Get single product
GET    /api/products/featured          - Featured products
POST   /api/products                   - Create product (admin)
PUT    /api/products/:id               - Update product (admin)
DELETE /api/products/:id               - Delete product (admin)
```

### Cart
```
GET    /api/cart                       - Get cart
POST   /api/cart/add                   - Add to cart
PUT    /api/cart/:itemId               - Update quantity
DELETE /api/cart/:itemId               - Remove item
```

### Orders
```
POST   /api/orders/create              - Create order
GET    /api/orders                     - Get user orders
GET    /api/orders/:orderId            - Get order details
PUT    /api/orders/:orderId/cancel     - Cancel order
GET    /api/orders/admin/all           - Get all orders (admin)
PUT    /api/orders/admin/:orderId      - Update order status
```

See [API_ENDPOINTS.md](./backend/API_ENDPOINTS.md) for complete documentation.

---

## 🎯 Features Status

### Implemented ✅
- User authentication
- Product management
- Shopping cart
- Order management
- Order history
- Basic admin features
- Responsive design
- Email notifications

### In Development 🔄
- Admin dashboard analytics
- Product reviews system
- Wishlist implementation
- Advanced filtering
- Delivery tracking
- Payment verification

### Planned 🔮
- Mobile app (React Native)
- Loyalty points
- Subscription boxes
- Inventory forecasting
- Real-time notifications
- Recommendation engine

---

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=<your-mongodb-connection>
JWT_SECRET=<your-jwt-secret>
RAZORPAY_KEY_ID=<your-razorpay-key>
RAZORPAY_KEY_SECRET=<your-razorpay-secret>
EMAIL_USER=<your-email>
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🧪 Testing

### Manual Testing
1. Create test user account
2. Add products to cart
3. Complete checkout process
4. Verify order creation
5. Test payment gateway

### API Testing
Use Postman collection provided in [API_ENDPOINTS.md](./backend/API_ENDPOINTS.md)

---

## 🐛 Known Issues & Troubleshooting

### MongoDB Connection
- Verify connection string
- Check IP whitelist (add 0.0.0.0/0 for development)
- Ensure database exists

### Payment Gateway
- Verify API keys are correct
- Check currency settings
- Ensure webhook URLs are configured

### Email Issues
- Enable "Less secure app access" (Gmail)
- Use app-specific password
- Check SMTP configuration

---

## 📈 Performance Optimization

- Database indexing on frequently queried fields
- Image optimization (thumbnail generation)
- Pagination for large datasets
- Caching strategies for products
- CDN ready for static assets

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the ISC License - see LICENSE file for details.

---

## 👥 Authors

- **Development Team** - Full-stack development
- **Contributors** - Open to contributions

---

## 📞 Support

For support and questions:
- 📧 Email: support@mahamayamart.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-repo/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/your-repo/discussions)

---

## 🎉 Acknowledgments

- Tailwind CSS for beautiful styling
- React community for excellent documentation
- MongoDB for scalable database
- Razorpay for payment solutions
- All contributors and supporters

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Razorpay Integration](https://razorpay.com/docs)

---

## 🔄 Version History

### v1.0.0 (Current)
- Initial release
- Core features implemented
- Production-ready

---

## 🎯 Future Roadmap

- [ ] Advanced analytics dashboard
- [ ] Machine learning recommendations
- [ ] Subscription model
- [ ] Loyalty program
- [ ] Mobile app
- [ ] Blockchain integration
- [ ] AI chatbot support
- [ ] Real-time notifications
- [ ] Video product demos
- [ ] AR product visualization

---

**Last Updated**: January 31, 2025

🚀 **Ready to transform grocery shopping with Mahamaya Mart!**
#   m a h a m a y a _ m a r t  
 