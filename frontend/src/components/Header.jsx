/**
 * Header Navigation Component
 * @file frontend/src/components/Header.jsx
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { cart } = useCartStore();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-green-600">
            🍃 Mahamaya Mart
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 mx-4 max-w-md"
          >
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 bg-green-600 text-white rounded-r-lg hover:bg-green-700"
              >
                <FaSearch />
              </button>
            </div>
          </form>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <Link to="/cart" className="relative">
              <FaShoppingCart className="text-xl text-gray-600 hover:text-green-600" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-600 hover:text-green-600">
                  <FaUser />
                  <span className="hidden md:inline">{user.name}</span>
                </button>

                <div className="hidden group-hover:block absolute right-0 bg-white border border-gray-300 rounded-lg shadow-lg p-2 w-40">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100 rounded"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 hover:bg-gray-100 rounded"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-red-600"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-green-600">
                <FaUser />
              </Link>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-600"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {isOpen && (
          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </form>
        )}
      </div>

      {/* Category Navigation */}
      <nav className="hidden md:block bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 flex gap-8 py-2 text-sm">
          <Link to="/products?category=vegetables" className="hover:text-green-600">
            Vegetables
          </Link>
          <Link to="/products?category=fruits" className="hover:text-green-600">
            Fruits
          </Link>
          <Link to="/products?category=dairy" className="hover:text-green-600">
            Dairy
          </Link>
          <Link to="/products?category=snacks" className="hover:text-green-600">
            Snacks
          </Link>
          <Link to="/products?category=beverages" className="hover:text-green-600">
            Beverages
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
