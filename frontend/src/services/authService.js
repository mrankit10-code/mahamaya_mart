/**
 * Auth Service
 * @file frontend/src/services/authService.js
 */

import api from './api';

const authService = {
  // Register
  register: (data) => api.post('/auth/register', data),

  // Login
  login: (email, password) => api.post('/auth/login', { email, password }),

  // Get current user
  getCurrentUser: () => api.get('/auth/me'),

  // Update profile
  updateProfile: (data) => api.put('/auth/update-profile', data),

  // Change password
  changePassword: (data) => api.put('/auth/change-password', data),

  // Logout
  logout: () => api.get('/auth/logout'),

  // Store token
  setToken: (token) => localStorage.setItem('token', token),

  // Get token
  getToken: () => localStorage.getItem('token'),

  // Remove token
  removeToken: () => localStorage.removeItem('token')
};

export default authService;
