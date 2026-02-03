/**
 * Cart Service
 * @file frontend/src/services/cartService.js
 */

import api from './api';

const cartService = {
  // Get cart
  getCart: () => api.get('/cart'),

  // Add to cart
  addToCart: (productId, quantity) => api.post('/cart/add', { productId, quantity }),

  // Update cart item
  updateCartItem: (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }),

  // Remove from cart
  removeFromCart: (itemId) => api.delete(`/cart/${itemId}`),

  // Clear cart
  clearCart: () => api.delete('/cart')
};

export default cartService;
