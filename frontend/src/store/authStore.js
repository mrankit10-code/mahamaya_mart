/**
 * Auth Store - Zustand state management
 * @file frontend/src/store/authStore.js
 */

import create from 'zustand';
import authService from '../services/authService';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  // Register
  register: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.register(data);
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false
      });
      authService.setToken(response.data.token);
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Registration failed',
        isLoading: false
      });
      throw error;
    }
  },

  // Login
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(email, password);
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false
      });
      authService.setToken(response.data.token);
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Login failed',
        isLoading: false
      });
      throw error;
    }
  },

  // Get current user
  fetchUser: async () => {
    set({ isLoading: true });
    try {
      const response = await authService.getCurrentUser();
      set({ user: response.data.data, isLoading: false });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
      throw error;
    }
  },

  // Update profile
  updateProfile: async (data) => {
    try {
      const response = await authService.updateProfile(data);
      set({ user: response.data.data });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message });
      throw error;
    }
  },

  // Change password
  changePassword: async (data) => {
    try {
      const response = await authService.changePassword(data);
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message });
      throw error;
    }
  },

  // Logout
  logout: async () => {
    try {
      await authService.logout();
      set({ user: null, token: null });
      authService.removeToken();
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  // Clear error
  clearError: () => set({ error: null })
}));

export default useAuthStore;
