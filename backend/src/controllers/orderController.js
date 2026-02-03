/**
 * Order Controller
 * @file backend/src/controllers/orderController.js
 */

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Payment = require('../models/Payment');
const { sendOrderConfirmationEmail } = require('../utils/emailService');

// @desc    Create Order
// @route   POST /api/orders/create
// @access  Private
exports.createOrder = async (req, res, next) => {
  try {
    const { deliveryAddress, paymentMethod, specialInstructions } = req.body;

    // Validation
    if (!deliveryAddress || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Delivery address and payment method are required'
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Prepare order items and check stock
    const orderItems = [];
    for (let item of cart.items) {
      const product = await Product.findById(item.productId);

      if (!product || quantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Product ${product?.name} is out of stock`
        });
      }

      orderItems.push({
        productId: product._id,
        productName: product.name,
        quantity: item.quantity,
        price: item.price,
        discountPrice: item.discountPrice,
        totalPrice: item.totalPrice
      });

      // Reduce stock
      product.stock -= item.quantity;
      await product.save();
    }

    // Create order
    const order = await Order.create({
      userId: req.user.id,
      items: orderItems,
      deliveryAddress,
      subtotal: cart.subtotal,
      taxAmount: cart.taxAmount,
      deliveryCharge: cart.deliveryCharge,
      couponDiscount: cart.couponDiscount || 0,
      totalAmount: cart.totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
      specialInstructions,
      statusHistory: [
        {
          status: 'confirmed',
          updatedAt: new Date(),
          note: 'Order confirmed'
        }
      ]
    });

    // Send confirmation email
    await sendOrderConfirmationEmail(req.user.email, {
      orderId: order.orderId,
      customerName: req.user.name,
      items: order.items,
      subtotal: order.subtotal,
      taxAmount: order.taxAmount,
      deliveryCharge: order.deliveryCharge,
      totalAmount: order.totalAmount,
      deliveryAddress: order.deliveryAddress
    });

    // Clear cart
    await Cart.deleteOne({ userId: req.user.id });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get User Orders
// @route   GET /api/orders
// @access  Private
exports.getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('items.productId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Single Order
// @route   GET /api/orders/:orderId
// @access  Private
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.orderId)
      .populate('items.productId')
      .populate('deliveryPartner');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns this order
    if (order.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel Order
// @route   PUT /api/orders/:orderId/cancel
// @access  Private
exports.cancelOrder = async (req, res, next) => {
  try {
    const { cancelReason } = req.body;

    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order'
      });
    }

    // Can only cancel pending or processing orders
    if (!['confirmed', 'processing'].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled'
      });
    }

    order.orderStatus = 'cancelled';
    order.cancelReason = cancelReason;
    order.statusHistory.push({
      status: 'cancelled',
      updatedAt: new Date(),
      note: cancelReason
    });

    // Restore stock
    for (let item of order.items) {
      const product = await Product.findById(item.productId);
      product.stock += item.quantity;
      await product.save();
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get All Orders (Admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
exports.getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    let filter = {};
    if (status) {
      filter.orderStatus = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(filter)
      .populate('userId')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Order Status (Admin)
// @route   PUT /api/admin/orders/:orderId/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      {
        orderStatus: status,
        $push: {
          statusHistory: {
            status,
            updatedAt: new Date(),
            note
          }
        }
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
