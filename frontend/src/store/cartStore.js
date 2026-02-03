/**
 * Cart Store - Zustand state management
 * @file frontend/src/store/cartStore.js
 */

import create from 'zustand';
import cartService from '../services/cartService';

const useCartStore = create((set) => ({
  cart: null,
  isLoading: false,
  error: null,

  // Fetch cart
  fetchCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await cartService.getCart();
      set({ cart: response.data.data, isLoading: false });
      return response.data.data;
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
      throw error;
    }
  },

  // Add to cart
  addToCart: async (productId, quantity) => {
    set({ isLoading: true, error: null });
    try {
      const response = await cartService.addToCart(productId, quantity);
      set({ cart: response.data.data, isLoading: false });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
      throw error;
    }
  },

  // Update cart item
  updateCartItem: async (itemId, quantity) => {
    try {
      const response = await cartService.updateCartItem(itemId, quantity);
      set({ cart: response.data.data });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message });
      throw error;
    }
  },

  // Remove from cart
  removeFromCart: async (itemId) => {
    try {
      const response = await cartService.removeFromCart(itemId);
      set({ cart: response.data.data });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.message });
      throw error;
    }
  },

  // Clear cart
  clearCart: async () => {
    try {
      await cartService.clearCart();
      set({ cart: null });
    } catch (error) {
      set({ error: error.response?.data?.message });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null })
}));

export default useCartStore;
