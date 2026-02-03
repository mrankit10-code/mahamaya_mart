/**
 * Product Service
 * @file frontend/src/services/productService.js
 */

import api from './api';

const productService = {
  // Get all products with filters
  getProducts: (params) => api.get('/products', { params }),

  // Get featured products
  getFeaturedProducts: () => api.get('/products/featured'),

  // Get single product
  getProduct: (id) => api.get(`/products/${id}`),

  // Admin: Create product
  createProduct: (data) => api.post('/products', data),

  // Admin: Update product
  updateProduct: (id, data) => api.put(`/products/${id}`, data),

  // Admin: Delete product
  deleteProduct: (id) => api.delete(`/products/${id}`)
};

export default productService;
