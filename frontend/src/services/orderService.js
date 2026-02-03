/**
 * Order Service
 * @file frontend/src/services/orderService.js
 */

import api from './api';

const orderService = {
  // Create order
  createOrder: (data) => api.post('/orders/create', data),

  // Get user orders
  getOrders: (params) => api.get('/orders', { params }),

  // Get single order
  getOrder: (orderId) => api.get(`/orders/${orderId}`),

  // Cancel order
  cancelOrder: (orderId, reason) => api.put(`/orders/${orderId}/cancel`, { cancelReason: reason }),

  // Admin: Get all orders
  getAllOrders: (params) => api.get('/orders/admin/all', { params }),

  // Admin: Update order status
  updateOrderStatus: (orderId, status, note) => api.put(`/orders/admin/${orderId}/status`, { status, note })
};

export default orderService;
