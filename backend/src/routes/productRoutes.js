/**
 * Product Routes
 * @file backend/src/routes/productRoutes.js
 */

const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProduct,
  getFeaturedProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, adminProtect, checkPermission } = require('../middleware/auth');

// Public Routes
router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/:id', getProduct);

// Admin Routes
router.post('/', adminProtect, checkPermission('canManageProducts'), createProduct);
router.put('/:id', adminProtect, checkPermission('canManageProducts'), updateProduct);
router.delete('/:id', adminProtect, checkPermission('canManageProducts'), deleteProduct);

module.exports = router;
