/**
 * Product Model - SQL Version
 * @file backend/src/models/Product.js
 */

const { pool } = require('../config/database');

class Product {
  // Create product table
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        categoryId INT NOT NULL,
        description LONGTEXT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        discountPrice DECIMAL(10, 2) DEFAULT 0,
        discountPercent INT DEFAULT 0,
        quantityValue INT NOT NULL,
        quantityUnit ENUM('kg', 'g', 'ml', 'l', 'pieces', 'packet', 'dozen', 'box') NOT NULL,
        stock INT DEFAULT 0,
        images JSON,
        thumbnail VARCHAR(255),
        calories INT,
        protein VARCHAR(100),
        fat VARCHAR(100),
        carbohydrates VARCHAR(100),
        fiber VARCHAR(100),
        expiryDate DATE,
        manufacturingDate DATE,
        manufacturer VARCHAR(100),
        barcode VARCHAR(100) UNIQUE,
        tags JSON,
        ratingAverage DECIMAL(3, 2) DEFAULT 0,
        ratingCount INT DEFAULT 0,
        isActive BOOLEAN DEFAULT true,
        isFeatured BOOLEAN DEFAULT false,
        isOrganic BOOLEAN DEFAULT false,
        createdBy INT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (categoryId) REFERENCES categories(id),
        INDEX idx_slug (slug),
        INDEX idx_category (categoryId),
        INDEX idx_active (isActive),
        INDEX idx_featured (isFeatured),
        FULLTEXT INDEX ft_search (name, description)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query);
      connection.release();
      console.log('Products table created successfully');
    } catch (error) {
      console.error('Error creating products table:', error);
    }
  }

  // Create product
  static async create(data) {
    const {
      name,
      slug,
      categoryId,
      description,
      price,
      discountPrice = 0,
      discountPercent = 0,
      quantityValue,
      quantityUnit,
      stock = 0,
      images = [],
      thumbnail,
      manufacturer,
      barcode,
      tags = [],
      isOrganic = false
    } = data;

    const query = `
      INSERT INTO products (
        name, slug, categoryId, description, price, discountPrice, 
        discountPercent, quantityValue, quantityUnit, stock, images, 
        thumbnail, manufacturer, barcode, tags, isOrganic
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        name,
        slug,
        categoryId,
        description,
        price,
        discountPrice,
        discountPercent,
        quantityValue,
        quantityUnit,
        stock,
        JSON.stringify(images),
        thumbnail,
        manufacturer,
        barcode,
        JSON.stringify(tags),
        isOrganic
      ]);
      connection.release();
      return { id: result.insertId, ...data };
    } catch (error) {
      throw error;
    }
  }

  // Find by ID
  static async findById(id) {
    const query = `
      SELECT p.*, c.name as categoryName FROM products p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.id = ? LIMIT 1
    `;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      if (rows.length > 0) {
        const product = rows[0];
        product.images = product.images ? JSON.parse(product.images) : [];
        product.tags = product.tags ? JSON.parse(product.tags) : [];
        return product;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Find by slug
  static async findBySlug(slug) {
    const query = `
      SELECT p.*, c.name as categoryName FROM products p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.slug = ? LIMIT 1
    `;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [slug]);
      connection.release();
      if (rows.length > 0) {
        const product = rows[0];
        product.images = product.images ? JSON.parse(product.images) : [];
        product.tags = product.tags ? JSON.parse(product.tags) : [];
        return product;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Get all products with filters
  static async find(filter = {}, limit = 12, skip = 0, sort = { createdAt: -1 }) {
    let query = `
      SELECT p.*, c.name as categoryName FROM products p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE 1=1
    `;
    const values = [];

    if (filter.categoryId) {
      query += ` AND p.categoryId = ${filter.categoryId}`;
    }
    if (filter.isActive !== undefined) {
      query += ` AND p.isActive = ${filter.isActive ? 1 : 0}`;
    }
    if (filter.search) {
      query += ' AND MATCH(p.name, p.description) AGAINST(? IN BOOLEAN MODE)';
      values.push(filter.search);
    }
    if (filter.isFeatured !== undefined) {
      query += ` AND p.isFeatured = ${filter.isFeatured ? 1 : 0}`;
    }

    // Sort
    const sortKey = Object.keys(sort)[0] || 'createdAt';
    const sortOrder = sort[sortKey] === 1 ? 'ASC' : 'DESC';
    query += ` ORDER BY p.${sortKey} ${sortOrder}`;

    query += ` LIMIT ${parseInt(limit)} OFFSET ${parseInt(skip)}`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows.map(p => ({
        ...p,
        images: p.images ? JSON.parse(p.images) : [],
        tags: p.tags ? JSON.parse(p.tags) : []
      }));
    } catch (error) {
      throw error;
    }
  }

  // Count products
  static async countDocuments(filter = {}) {
    let query = 'SELECT COUNT(*) as count FROM products WHERE 1=1';
    const values = [];

    if (filter.categoryId) {
      query += ' AND categoryId = ?';
      values.push(filter.categoryId);
    }
    if (filter.isActive !== undefined) {
      query += ' AND isActive = ?';
      values.push(filter.isActive);
    }

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows[0].count;
    } catch (error) {
      throw error;
    }
  }

  // Update product
  static async updateById(id, data) {
    const fields = [];
    const values = [];

    const updatableFields = [
      'name', 'slug', 'categoryId', 'description', 'price',
      'discountPrice', 'discountPercent', 'stock', 'manufacturer',
      'isActive', 'isFeatured', 'isOrganic'
    ];

    for (const field of updatableFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    if (data.images) {
      fields.push('images = ?');
      values.push(JSON.stringify(data.images));
    }

    if (data.tags) {
      fields.push('tags = ?');
      values.push(JSON.stringify(data.tags));
    }

    if (fields.length === 0) return null;

    values.push(id);
    const query = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, values);
      connection.release();
      return result.affectedRows > 0 ? this.findById(id) : null;
    } catch (error) {
      throw error;
    }
  }

  // Add review
  static async addReview(productId, userId, rating, comment) {
    const query = `
      INSERT INTO reviews (productId, userId, rating, comment)
      VALUES (?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        productId,
        userId,
        rating,
        comment
      ]);
      connection.release();
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // Get reviews
  static async getReviews(productId) {
    const query = `
      SELECT r.*, u.name as userName FROM reviews r
      JOIN users u ON r.userId = u.id
      WHERE r.productId = ? ORDER BY r.createdAt DESC
    `;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [productId]);
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Product;
