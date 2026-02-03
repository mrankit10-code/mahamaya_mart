/**
 * User Model - SQL Version
 * @file backend/src/models/User.js
 */

const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Create user table
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        phone VARCHAR(20) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        avatar VARCHAR(255),
        isActive BOOLEAN DEFAULT true,
        isBlocked BOOLEAN DEFAULT false,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_phone (phone)
      )
    `;
    try {
      const connection = await pool.getConnection();
      await connection.execute(query);
      connection.release();
      console.log('Users table created successfully');
    } catch (error) {
      console.error('Error creating users table:', error);
    }
  }

  // Create user
  static async create(data) {
    const { name, email, phone, password, role = 'user' } = data;
    console.log(`[User.create] Creating user: ${email}`);
    
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      console.log(`[User.create] Password hashed`);

      const query = `
        INSERT INTO users (name, email, phone, password, role)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      const connection = await pool.getConnection();
      console.log(`[User.create] Got connection from pool`);
      
      const [result] = await connection.execute(query, [
        name,
        email,
        phone,
        hashedPassword,
        role
      ]);
      console.log(`[User.create] Insert successful, ID: ${result.insertId}`);
      
      connection.release();
      return { id: result.insertId, name, email, phone, role };
    } catch (error) {
      console.error(`[User.create] Error: ${error.message}`);
      throw error;
    }
  }

  // Find user by email
  static async findByEmail(email, includePassword = false) {
    const query = includePassword
      ? `SELECT * FROM users WHERE email = ? LIMIT 1`
      : `SELECT id, name, email, phone, role, avatar, isActive, isBlocked, createdAt, updatedAt FROM users WHERE email = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [email]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Find user by ID
  static async findById(id) {
    const query = `SELECT id, name, email, phone, role, avatar, isActive, isBlocked, createdAt, updatedAt FROM users WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Update user
  static async updateById(id, data) {
    const { name, phone, avatar, isActive, isBlocked } = data;
    const fields = [];
    const values = [];

    if (name !== undefined) {
      fields.push('name = ?');
      values.push(name);
    }
    if (phone !== undefined) {
      fields.push('phone = ?');
      values.push(phone);
    }
    if (avatar !== undefined) {
      fields.push('avatar = ?');
      values.push(avatar);
    }
    if (isActive !== undefined) {
      fields.push('isActive = ?');
      values.push(isActive);
    }
    if (isBlocked !== undefined) {
      fields.push('isBlocked = ?');
      values.push(isBlocked);
    }

    if (fields.length === 0) return null;

    values.push(id);
    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, values);
      connection.release();
      return result.affectedRows > 0 ? this.findById(id) : null;
    } catch (error) {
      throw error;
    }
  }

  // Find one user (generic)
  static async findOne(filter) {
    let query = 'SELECT id, name, email, phone, role, avatar, isActive, isBlocked, createdAt, updatedAt FROM users WHERE 1=1';
    const values = [];

    if (filter.email) {
      query += ' AND email = ?';
      values.push(filter.email);
    }
    if (filter.phone) {
      query += ' AND phone = ?';
      values.push(filter.phone);
    }
    if (filter.id) {
      query += ' AND id = ?';
      values.push(filter.id);
    }

    query += ' LIMIT 1';

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Check if user exists
  static async exists(email, phone) {
    const query = `SELECT id FROM users WHERE email = ? OR phone = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [email, phone]);
      connection.release();
      return rows.length > 0;
    } catch (error) {
      throw error;
    }
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Get all users
  static async find(filter = {}, limit = 10, skip = 0) {
    let query = 'SELECT id, name, email, phone, role, isActive, createdAt FROM users WHERE 1=1';
    const values = [];

    if (filter.role) {
      query += ' AND role = ?';
      values.push(filter.role);
    }
    if (filter.isActive !== undefined) {
      query += ' AND isActive = ?';
      values.push(filter.isActive);
    }

    query += ` LIMIT ? OFFSET ?`;
    values.push(limit, skip);

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Add to wishlist
  static async addToWishlist(userId, productId) {
    const query = `
      INSERT INTO wishlist (userId, productId)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE productId = productId
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [userId, productId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Remove from wishlist
  static async removeFromWishlist(userId, productId) {
    const query = `DELETE FROM wishlist WHERE userId = ? AND productId = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [userId, productId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Get user wishlist
  static async getWishlist(userId) {
    const query = `
      SELECT p.* FROM wishlist w
      JOIN products p ON w.productId = p.id
      WHERE w.userId = ?
    `;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [userId]);
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
