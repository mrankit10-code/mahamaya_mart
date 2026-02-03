/**
 * Authentication Routes
 * @file backend/src/routes/authRoutes.js
 */

const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  getCurrentUser,
  updateProfile,
  changePassword,
  adminLogin,
  getCurrentAdmin
} = require('../controllers/authController');
const { protect, adminProtect } = require('../middleware/auth');

// User Routes
router.post('/register', register);
router.post('/login', login);
router.get('/logout', protect, logout);
router.get('/me', protect, getCurrentUser);
router.put('/update-profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

// Admin Routes
router.post('/admin/login', adminLogin);
router.get('/admin/me', adminProtect, getCurrentAdmin);

module.exports = router;
