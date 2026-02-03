# ⚡ MAHAMAYA MART - QUICK REFERENCE GUIDE

## 🚀 Quick Start (30 seconds)

```bash
# Windows Users
cd "Mahamaya Mart"
setup.bat

# Linux/Mac Users
cd "Mahamaya Mart"
bash setup.sh
```

---

## 📋 Essential URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| API Base | http://localhost:5000/api |
| MongoDB Atlas | https://www.mongodb.com/cloud/atlas |

---

## 🔑 Key Files to Edit

| File | Purpose |
|------|---------|
| `backend/.env` | Database URI, API keys, secrets |
| `frontend/.env` | API URL configuration |
| `backend/src/server.js` | Server entry point |
| `frontend/src/App.jsx` | Frontend router setup |

---

## 📁 Important Folders

| Folder | Contains |
|--------|----------|
| `backend/src/models` | Database schemas |
| `backend/src/controllers` | Business logic |
| `backend/src/routes` | API endpoints |
| `frontend/src/pages` | Page components |
| `frontend/src/components` | Reusable components |
| `frontend/src/services` | API clients |

---

## 🔌 Main API Endpoints

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/logout
GET    /api/auth/me
```

### Products
```
GET    /api/products
GET    /api/products/:id
POST   /api/products (admin)
```

### Cart
```
GET    /api/cart
POST   /api/cart/add
DELETE /api/cart/:itemId
```

### Orders
```
POST   /api/orders/create
GET    /api/orders
GET    /api/orders/:orderId
```

See `backend/API_ENDPOINTS.md` for complete list.

---

## 🛠️ Common Commands

### Backend
```bash
cd backend
npm install           # Install dependencies
npm run dev           # Start development server
npm test              # Run tests
```

### Frontend
```bash
cd frontend
npm install           # Install dependencies
npm start             # Start dev server
npm run build         # Build for production
```

---

## 📦 Dependencies Overview

### Backend
- **express** - Web framework
- **mongoose** - Database ODM
- **jsonwebtoken** - Authentication
- **bcryptjs** - Password hashing
- **razorpay** - Payment gateway

### Frontend
- **react** - UI library
- **react-router-dom** - Routing
- **zustand** - State management
- **axios** - HTTP client
- **tailwindcss** - CSS framework

---

## 🔐 Security Checklist

- [ ] Set strong JWT_SECRET in .env
- [ ] Configure MongoDB Atlas IP whitelist
- [ ] Use app-specific email password
- [ ] Add payment gateway API keys
- [ ] Review CORS settings
- [ ] Test input validation
- [ ] Verify password hashing

---

## 🗄️ MongoDB Collections

```javascript
// User
{ _id, name, email, phone, password, addresses, role, isBlocked }

// Product
{ _id, name, category, price, stock, quantity, images, rating }

// Order
{ _id, orderId, userId, items, totalAmount, status, paymentStatus }

// Category
{ _id, name, slug, image, productCount }

// Cart
{ _id, userId, items, subtotal, taxAmount, totalAmount }

// Payment
{ _id, orderId, userId, amount, status, razorpayPaymentId }

// Admin
{ _id, email, password, role, permissions }
```

---

## 💳 Payment Integration

### Razorpay Flow
1. Create Razorpay account
2. Get API keys
3. Add to backend .env
4. Frontend calls payment gateway
5. Backend verifies signature
6. Order confirmed

---

## 📧 Email Setup

### Gmail Configuration
1. Enable 2-factor authentication
2. Generate app-specific password
3. Add to EMAIL_PASSWORD in .env
4. Use EMAIL_USER for sender

---

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Cannot connect to MongoDB | Check MONGODB_URI, IP whitelist |
| CORS error | Verify FRONTEND_URL in backend .env |
| Payment fails | Verify API keys, check payment gateway settings |
| Email not sending | Check Gmail credentials, enable 2FA |
| Dependencies error | Delete node_modules, run npm install |

---

## 📊 Project Structure Summary

```
Mahamaya Mart/
├── backend/          # Express API
├── frontend/         # React app
├── setup.sh          # Linux setup
├── setup.bat         # Windows setup
├── README.md         # Overview
├── SETUP_AND_DEPLOYMENT.md
├── API_ENDPOINTS.md
├── FEATURES_CHECKLIST.md
└── PROJECT_SUMMARY.md
```

---

## 🎯 Default Test Credentials

### Admin Login
```
Email: admin@mahamayamart.com
Password: (See MongoDB setup section)
```

### Test User Account
Create via registration page at http://localhost:3000/register

---

## 🚀 Deployment Checklist

- [ ] Push code to GitHub
- [ ] Create Render account
- [ ] Deploy backend to Render
- [ ] Create Vercel account
- [ ] Deploy frontend to Vercel
- [ ] Set environment variables
- [ ] Test all endpoints
- [ ] Verify payment gateway
- [ ] Check email notifications
- [ ] Monitor logs

---

## 💡 Pro Tips

1. **Development**: Use React DevTools and Redux DevTools
2. **API Testing**: Import endpoints to Postman
3. **Database**: Use MongoDB Compass for exploration
4. **Debugging**: Check browser console and backend logs
5. **Performance**: Use Network tab to identify slow requests
6. **Security**: Never commit .env to git

---

## 📚 Documentation

- **README.md** - Project overview
- **API_ENDPOINTS.md** - Complete API reference
- **SETUP_AND_DEPLOYMENT.md** - Detailed setup guide
- **FEATURES_CHECKLIST.md** - Feature status
- **PROJECT_SUMMARY.md** - Complete summary

---

## 🤝 Support Resources

| Resource | Link |
|----------|------|
| Node.js Docs | https://nodejs.org/docs |
| React Docs | https://react.dev |
| MongoDB Docs | https://docs.mongodb.com |
| Express Guide | https://expressjs.com |
| Tailwind Docs | https://tailwindcss.com |
| Razorpay Docs | https://razorpay.com/docs |

---

## 🎓 Learning Path

1. Start with README.md
2. Read SETUP_AND_DEPLOYMENT.md
3. Explore backend structure
4. Explore frontend structure
5. Review API_ENDPOINTS.md
6. Test endpoints with Postman
7. Customize for your needs

---

## ✨ Next Actions

1. **Run Setup**: Execute setup.sh or setup.bat
2. **Configure**: Edit .env files
3. **Start**: Run npm run dev (backend) and npm start (frontend)
4. **Test**: Create account and make a purchase
5. **Deploy**: Follow deployment section in SETUP_AND_DEPLOYMENT.md

---

## 📞 Quick Help

### Find Something?
- **API endpoint**: See API_ENDPOINTS.md
- **How to set up**: See SETUP_AND_DEPLOYMENT.md
- **Project overview**: See README.md
- **Feature status**: See FEATURES_CHECKLIST.md

---

## 🎉 Ready to Build!

You have a complete, production-ready e-commerce platform!

**Next Step**: Run `setup.bat` (Windows) or `bash setup.sh` (Linux/Mac)

---

**Last Updated**: January 31, 2025
**Version**: 1.0.0

🍃 **Happy Coding!** 🚀
