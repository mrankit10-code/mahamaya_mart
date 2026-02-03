/**
 * Admin Dashboard Page
 * @file frontend/src/pages/AdminDashboardPage.jsx
 */

import React, { useEffect, useState } from 'react';
import { FaBox, FaShoppingCart, FaUsers, FaRupee } from 'react-icons/fa';
import orderService from '../services/orderService';
import productService from '../services/productService';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalProducts: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);

      // Fetch orders
      const ordersResponse = await orderService.getAllOrders({ limit: 5 });
      setRecentOrders(ordersResponse.data.data);

      // Calculate stats
      const totalOrders = ordersResponse.data.total || 0;
      const totalRevenue = ordersResponse.data.data.reduce(
        (sum, order) => sum + order.totalAmount,
        0
      );

      setStats(prev => ({
        ...prev,
        totalOrders,
        totalRevenue
      }));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className={`text-3xl ${color}`}>
          <Icon />
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your business overview.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={FaShoppingCart}
            title="Total Orders"
            value={stats.totalOrders}
            color="text-blue-600"
          />
          <StatCard
            icon={FaRupee}
            title="Total Revenue"
            value={`₹${stats.totalRevenue.toLocaleString()}`}
            color="text-green-600"
          />
          <StatCard
            icon={FaUsers}
            title="Total Users"
            value={stats.totalUsers}
            color="text-purple-600"
          />
          <StatCard
            icon={FaBox}
            title="Total Products"
            value={stats.totalProducts}
            color="text-orange-600"
          />
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>

          {isLoading ? (
            <p className="text-gray-500">Loading...</p>
          ) : recentOrders.length === 0 ? (
            <p className="text-gray-500">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order._id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 font-semibold">{order.orderId}</td>
                      <td className="py-3 px-4">{order.userId?.name || 'N/A'}</td>
                      <td className="py-3 px-4 font-semibold">₹{order.totalAmount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.orderStatus === 'delivered'
                              ? 'bg-green-100 text-green-800'
                              : order.orderStatus === 'cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <a
            href="/admin/products"
            className="bg-blue-600 text-white p-4 rounded-lg text-center hover:bg-blue-700 transition"
          >
            📦 Manage Products
          </a>
          <a
            href="/admin/orders"
            className="bg-green-600 text-white p-4 rounded-lg text-center hover:bg-green-700 transition"
          >
            🛒 View Orders
          </a>
          <a
            href="/admin/categories"
            className="bg-purple-600 text-white p-4 rounded-lg text-center hover:bg-purple-700 transition"
          >
            📂 Categories
          </a>
          <a
            href="/admin/users"
            className="bg-orange-600 text-white p-4 rounded-lg text-center hover:bg-orange-700 transition"
          >
            👥 Users
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
