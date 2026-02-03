/**
 * Admin Model - SQL Version
 * @file backend/src/models/Admin.js
 */

const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class Admin {
  // Create admin table
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('super_admin', 'admin', 'moderator') DEFAULT 'admin',
        canManageProducts BOOLEAN DEFAULT false,
        canManageCategories BOOLEAN DEFAULT false,
        canManageOrders BOOLEAN DEFAULT false,
        canManageUsers BOOLEAN DEFAULT false,
        canViewAnalytics BOOLEAN DEFAULT false,
        canManageAdmins BOOLEAN DEFAULT false,
        canManagePayments BOOLEAN DEFAULT false,
        isActive BOOLEAN DEFAULT true,
        lastLogin TIMESTAMP NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query);
      connection.release();
      console.log('Admins table created successfully');
    } catch (error) {
      console.error('Error creating admins table:', error);
    }
  }

  // Create admin
  static async create(data) {
    const { name, email, password, role = 'admin' } = data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO admins (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        name,
        email,
        hashedPassword,
        role
      ]);
      connection.release();
      return { id: result.insertId, name, email, role };
    } catch (error) {
      throw error;
    }
  }

  // Find by email
  static async findByEmail(email, includePassword = false) {
    const query = includePassword
      ? `SELECT * FROM admins WHERE email = ? LIMIT 1`
      : `SELECT id, name, email, role, isActive, lastLogin, createdAt, updatedAt FROM admins WHERE email = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [email]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Find by ID
  static async findById(id) {
    const query = `SELECT id, name, email, role, isActive, lastLogin, createdAt, updatedAt FROM admins WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Get all admins
  static async find(filter = {}, limit = 10, skip = 0) {
    let query = 'SELECT id, name, email, role, isActive, createdAt FROM admins WHERE 1=1';
    const values = [];

    if (filter.role) {
      query += ' AND role = ?';
      values.push(filter.role);
    }
    if (filter.isActive !== undefined) {
      query += ' AND isActive = ?';
      values.push(filter.isActive);
    }

    query += ' LIMIT ? OFFSET ?';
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

  // Update admin
  static async updateById(id, data) {
    const fields = [];
    const values = [];

    const updatableFields = ['name', 'email', 'role', 'isActive'];

    for (const field of updatableFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    const permissionFields = [
      'canManageProducts', 'canManageCategories', 'canManageOrders',
      'canManageUsers', 'canViewAnalytics', 'canManageAdmins', 'canManagePayments'
    ];

    for (const field of permissionFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    if (fields.length === 0) return null;

    values.push(id);
    const query = `UPDATE admins SET ${fields.join(', ')} WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, values);
      connection.release();
      return result.affectedRows > 0 ? this.findById(id) : null;
    } catch (error) {
      throw error;
    }
  }

  // Update last login
  static async updateLastLogin(id) {
    const query = `UPDATE admins SET lastLogin = NOW() WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [id]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Check permissions
  static async checkPermission(adminId, permission) {
    const query = `SELECT ?? FROM admins WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [permission, adminId]);
      connection.release();
      return rows.length > 0 ? rows[0][permission] : false;
    } catch (error) {
      throw error;
    }
  }

  // Delete admin
  static async deleteById(id) {
    const query = `DELETE FROM admins WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [id]);
      connection.release();
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Admin;
