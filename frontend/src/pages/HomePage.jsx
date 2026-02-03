/**
 * Home Page
 * @file frontend/src/pages/HomePage.jsx
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';
import { toast } from 'react-toastify';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await productService.getFeaturedProducts();
      setFeaturedProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-500 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Fresh Groceries Delivered Home</h1>
          <p className="text-xl mb-8">
            Get fresh vegetables, fruits, dairy, and pantry items delivered to your doorstep
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Vegetables', emoji: '🥬', path: 'vegetables' },
              { name: 'Fruits', emoji: '🍎', path: 'fruits' },
              { name: 'Dairy', emoji: '🥛', path: 'dairy' },
              { name: 'Snacks', emoji: '🍿', path: 'snacks' },
              { name: 'Grocery', emoji: '🛒', path: 'grocery' },
              { name: 'Beverages', emoji: '🥤', path: 'beverages' }
            ].map((category) => (
              <Link
                key={category.path}
                to={`/products?category=${category.path}`}
                className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-2">{category.emoji}</div>
                <h3 className="font-semibold text-gray-800">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-12 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-yellow-400 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">🎉 Special Offer</h3>
              <p className="mb-4">Get 20% off on your first order</p>
              <p className="text-sm">Use code: WELCOME20</p>
            </div>
            <div className="bg-orange-400 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">🚚 Free Delivery</h3>
              <p className="mb-4">Free delivery on orders above ₹500</p>
              <p className="text-sm">Fast & Fresh Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading products...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Mahamaya Mart?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '✓', title: 'Fresh Products', desc: 'Handpicked fresh items daily' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Delivery within 2 hours' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing guaranteed' },
              { icon: '🔒', title: 'Secure Payment', desc: 'Safe and secure transactions' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg text-center shadow-md">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
