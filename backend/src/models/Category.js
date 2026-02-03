/**
 * Category Model - SQL Version
 * @file backend/src/models/Category.js
 */

const { pool } = require('../config/database');

class Category {
  // Create category table
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) UNIQUE NOT NULL,
        slug VARCHAR(50) UNIQUE NOT NULL,
        description TEXT,
        image VARCHAR(255),
        icon VARCHAR(255),
        isActive BOOLEAN DEFAULT true,
        productCount INT DEFAULT 0,
        createdBy INT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug),
        INDEX idx_active (isActive)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query);
      connection.release();
      console.log('Categories table created successfully');
    } catch (error) {
      console.error('Error creating categories table:', error);
    }
  }

  // Create category
  static async create(data) {
    const { name, slug, description, image, icon, isActive = true } = data;

    const query = `
      INSERT INTO categories (name, slug, description, image, icon, isActive)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        name,
        slug,
        description,
        image,
        icon,
        isActive
      ]);
      connection.release();
      return { id: result.insertId, ...data };
    } catch (error) {
      throw error;
    }
  }

  // Find by ID
  static async findById(id) {
    const query = `SELECT * FROM categories WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Find by slug
  static async findBySlug(slug) {
    const query = `SELECT * FROM categories WHERE slug = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [slug]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Get all categories
  static async find(filter = {}) {
    let query = 'SELECT * FROM categories WHERE 1=1';
    const values = [];

    if (filter.isActive !== undefined) {
      query += ' AND isActive = ?';
      values.push(filter.isActive);
    }

    query += ' ORDER BY name ASC';

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Update category
  static async updateById(id, data) {
    const fields = [];
    const values = [];

    const updatableFields = ['name', 'slug', 'description', 'image', 'icon', 'isActive'];

    for (const field of updatableFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    if (fields.length === 0) return null;

    values.push(id);
    const query = `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, values);
      connection.release();
      return result.affectedRows > 0 ? this.findById(id) : null;
    } catch (error) {
      throw error;
    }
  }

  // Delete category
  static async deleteById(id) {
    const query = `DELETE FROM categories WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [id]);
      connection.release();
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Update product count
  static async updateProductCount(categoryId) {
    const query = `
      UPDATE categories SET productCount = (
        SELECT COUNT(*) FROM products WHERE categoryId = ?
      ) WHERE id = ?
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [categoryId, categoryId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Category;
