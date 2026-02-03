/**
 * Order Routes
 * @file backend/src/routes/orderRoutes.js
 */

const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect, adminProtect, checkPermission } = require('../middleware/auth');

// User Routes
router.post('/create', protect, createOrder);
router.get('/', protect, getUserOrders);
router.get('/:orderId', protect, getOrder);
router.put('/:orderId/cancel', protect, cancelOrder);

// Admin Routes
router.get('/admin/all', adminProtect, checkPermission('canManageOrders'), getAllOrders);
router.put('/admin/:orderId/status', adminProtect, checkPermission('canManageOrders'), updateOrderStatus);

module.exports = router;
