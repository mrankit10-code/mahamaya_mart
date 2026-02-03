/**
 * Product Card Component
 * @file frontend/src/components/ProductCard.jsx
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import useCartStore from '../store/cartStore';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCartStore();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      await addToCart(product._id, 1);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setIsLoading(false);
    }
  };

  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link to={`/product/${product._id}`} className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-48 object-cover hover:scale-110 transition-transform"
        />
        {discountPercent > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
            -{discountPercent}%
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold text-gray-800 hover:text-green-600 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Quantity */}
        <p className="text-sm text-gray-500 mt-1">
          {product.quantity.value} {product.quantity.unit}
        </p>

        {/* Stock Status */}
        <p className={`text-sm mt-1 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-green-600">
            ₹{product.discountPrice || product.price}
          </span>
          {product.discountPrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.price}
            </span>
          )}
        </div>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mt-2">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-600">
              {product.rating.average} ({product.rating.count} reviews)
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isLoading}
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
          >
            <FaShoppingCart />
            Add
          </button>
          <button className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:border-red-500 hover:text-red-500 flex items-center justify-center gap-2">
            <FaHeart />
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
