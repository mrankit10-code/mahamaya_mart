/**
 * Product Controller
 * @file backend/src/controllers/productController.js
 */

const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get All Products
// @route   GET /api/products
// @access  Public
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, search, sortBy, page = 1, limit = 12 } = req.query;

    // Get all active products
    let products = await Product.find({ isActive: true }, 1000, 0);

    // Filter by active status
    products = products.filter(p => p.isActive);

    // Filter by category
    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        products = products.filter(p => p.categoryId === cat.id);
      }
    }

    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower)
      );
    }

    // Sort options
    if (sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'rating') {
      products.sort((a, b) => b.ratingAverage - a.ratingAverage);
    }

    // Pagination
    const total = products.length;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedProducts = products.slice(skip, skip + parseInt(limit));

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: paginatedProducts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Single Product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create Product (Admin)
// @route   POST /api/admin/products
// @access  Private/Admin
exports.createProduct = async (req, res, next) => {
  try {
    const {
      name,
      category,
      price,
      discountPrice,
      stock,
      quantity,
      description,
      images,
      thumbnail
    } = req.body;

    // Validation
    if (!name || !category || !price || !stock || !quantity || !description || !thumbnail) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Check category exists
    const cat = await Category.findById(category);
    if (!cat) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Create product
    const product = await Product.create({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      price,
      discountPrice: discountPrice || price,
      stock,
      quantity,
      description,
      images: images || [],
      thumbnail,
      createdBy: req.admin.id
    });

    // Update category product count
    cat.productCount = (cat.productCount || 0) + 1;
    await cat.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Product (Admin)
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Update allowed fields
    const allowedFields = [
      'name',
      'price',
      'discountPrice',
      'stock',
      'quantity',
      'description',
      'images',
      'thumbnail',
      'isActive',
      'isFeatured'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    product = await product.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete Product (Admin)
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    await Product.deleteById(req.params.id);

    // Update category product count
    const category = await Category.findById(product.categoryId);
    if (category) {
      const count = Math.max(0, category.productCount - 1);
      await Category.updateById(product.categoryId, { productCount: count });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Featured Products
// @route   GET /api/products/featured
// @access  Public
exports.getFeaturedProducts = async (req, res, next) => {
  try {
    let products = await Product.find({ isFeatured: true, isActive: true }, 8, 0);
    products = products.slice(0, 8);

    res.status(200).json({
      success: true,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
