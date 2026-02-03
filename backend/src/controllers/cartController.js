/**
 * Cart Controller
 * @file backend/src/controllers/cartController.js
 */

const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get User Cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');

    if (!cart) {
      cart = await Cart.create({ userId: req.user.id });
    }

    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add to Cart
// @route   POST /api/cart/add
// @access  Private
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    // Validation
    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and quantity are required'
      });
    }

    // Check product exists
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check stock
    if (quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: 'Not enough stock available'
      });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      cart = await Cart.create({ userId: req.user.id });
    }

    // Check if product already in cart
    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

    if (itemIndex > -1) {
      // Update quantity if already in cart
      cart.items[itemIndex].quantity += parseInt(quantity);
      cart.items[itemIndex].totalPrice = 
        cart.items[itemIndex].quantity * cart.items[itemIndex].price;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity: parseInt(quantity),
        price: product.discountPrice || product.price,
        discountPrice: product.discountPrice,
        totalPrice: parseInt(quantity) * (product.discountPrice || product.price)
      });
    }

    // Calculate totals
    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove from Cart
// @route   DELETE /api/cart/:itemId
// @access  Private
exports.removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = cart.items.filter(item => item._id.toString() !== req.params.itemId);

    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Cart Item Quantity
// @route   PUT /api/cart/:itemId
// @access  Private
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quantity'
      });
    }

    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.find(item => item._id.toString() === req.params.itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    // Check stock
    if (quantity > item.productId.stock) {
      return res.status(400).json({
        success: false,
        message: 'Not enough stock available'
      });
    }

    item.quantity = quantity;
    item.totalPrice = quantity * item.price;

    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear Cart
// @route   DELETE /api/cart/clear
// @access  Private
exports.clearCart = async (req, res, next) => {
  try {
    await Cart.deleteOne({ userId: req.user.id });

    res.status(200).json({
      success: true,
      message: 'Cart cleared'
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to calculate cart totals
function calculateCartTotals(cart) {
  // Subtotal
  cart.subtotal = cart.items.reduce((sum, item) => sum + item.totalPrice, 0);

  // Tax (5% GST)
  cart.taxAmount = cart.subtotal * 0.05;

  // Delivery charge (Free above ₹500)
  cart.deliveryCharge = cart.subtotal >= 500 ? 0 : 50;

  // Total
  cart.totalAmount = cart.subtotal + cart.taxAmount + cart.deliveryCharge - (cart.couponDiscount || 0);
}

module.exports = exports;
