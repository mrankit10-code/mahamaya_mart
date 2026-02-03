/**
 * Payment Model - SQL Version
 * @file backend/src/models/Payment.js
 */

const { pool } = require('../config/database');

class Payment {
  // Create payment table
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        orderId INT NOT NULL,
        userId INT NOT NULL,
        paymentMethod ENUM('razorpay', 'stripe', 'cod') NOT NULL,
        amount DECIMAL(12, 2) NOT NULL,
        currency VARCHAR(10) DEFAULT 'INR',
        status ENUM('pending', 'completed', 'failed', 'refunded', 'cancelled') DEFAULT 'pending',
        transactionId VARCHAR(255) UNIQUE,
        razorpayOrderId VARCHAR(255),
        razorpayPaymentId VARCHAR(255),
        razorpaySignature VARCHAR(255),
        razorpayRefundId VARCHAR(255),
        stripePaymentIntentId VARCHAR(255),
        stripeChargeId VARCHAR(255),
        stripeRefundId VARCHAR(255),
        cardNetwork VARCHAR(50),
        cardLast4 VARCHAR(10),
        cardBrand VARCHAR(50),
        bankName VARCHAR(100),
        bankAccountNumber VARCHAR(100),
        refundAmount DECIMAL(12, 2) DEFAULT 0,
        refundReason TEXT,
        refundDate TIMESTAMP NULL,
        gatewayResponse LONGTEXT,
        failureReason TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (orderId) REFERENCES orders(id),
        FOREIGN KEY (userId) REFERENCES users(id),
        INDEX idx_orderId (orderId),
        INDEX idx_userId (userId),
        INDEX idx_status (status),
        INDEX idx_razorpayPaymentId (razorpayPaymentId),
        INDEX idx_stripePaymentIntentId (stripePaymentIntentId)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query);
      connection.release();
      console.log('Payments table created successfully');
    } catch (error) {
      console.error('Error creating payments table:', error);
    }
  }

  // Create payment
  static async create(data) {
    const {
      orderId,
      userId,
      paymentMethod,
      amount,
      currency = 'INR',
      razorpayOrderId,
      razorpayPaymentId,
      stripePaymentIntentId,
      transactionId
    } = data;

    const query = `
      INSERT INTO payments (
        orderId, userId, paymentMethod, amount, currency,
        razorpayOrderId, razorpayPaymentId, stripePaymentIntentId, transactionId
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        orderId,
        userId,
        paymentMethod,
        amount,
        currency,
        razorpayOrderId,
        razorpayPaymentId,
        stripePaymentIntentId,
        transactionId
      ]);
      connection.release();
      return { id: result.insertId, ...data };
    } catch (error) {
      throw error;
    }
  }

  // Find by ID
  static async findById(id) {
    const query = `SELECT * FROM payments WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      if (rows.length > 0) {
        const payment = rows[0];
        if (payment.gatewayResponse) {
          payment.gatewayResponse = JSON.parse(payment.gatewayResponse);
        }
        return payment;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Find by Order ID
  static async findByOrderId(orderId) {
    const query = `SELECT * FROM payments WHERE orderId = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [orderId]);
      connection.release();
      if (rows.length > 0) {
        const payment = rows[0];
        if (payment.gatewayResponse) {
          payment.gatewayResponse = JSON.parse(payment.gatewayResponse);
        }
        return payment;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Update payment status
  static async updateStatus(paymentId, status, data = {}) {
    const fields = ['status = ?'];
    const values = [status];

    if (data.razorpayPaymentId) {
      fields.push('razorpayPaymentId = ?');
      values.push(data.razorpayPaymentId);
    }
    if (data.razorpaySignature) {
      fields.push('razorpaySignature = ?');
      values.push(data.razorpaySignature);
    }
    if (data.failureReason) {
      fields.push('failureReason = ?');
      values.push(data.failureReason);
    }
    if (data.gatewayResponse) {
      fields.push('gatewayResponse = ?');
      values.push(JSON.stringify(data.gatewayResponse));
    }

    values.push(paymentId);
    const query = `UPDATE payments SET ${fields.join(', ')} WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, values);
      connection.release();
      return result.affectedRows > 0 ? this.findById(paymentId) : null;
    } catch (error) {
      throw error;
    }
  }

  // Process refund
  static async refund(paymentId, refundAmount, refundReason) {
    const query = `
      UPDATE payments SET status = 'refunded', refundAmount = ?, refundReason = ?, refundDate = NOW()
      WHERE id = ?
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [refundAmount, refundReason, paymentId]);
      connection.release();
      return result.affectedRows > 0 ? this.findById(paymentId) : null;
    } catch (error) {
      throw error;
    }
  }

  // Get payments by user
  static async find(filter = {}, limit = 10, skip = 0) {
    let query = 'SELECT * FROM payments WHERE 1=1';
    const values = [];

    if (filter.userId) {
      query += ' AND userId = ?';
      values.push(filter.userId);
    }
    if (filter.status) {
      query += ' AND status = ?';
      values.push(filter.status);
    }
    if (filter.paymentMethod) {
      query += ' AND paymentMethod = ?';
      values.push(filter.paymentMethod);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
    values.push(limit, skip);

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, values);
      connection.release();
      return rows.map(p => ({
        ...p,
        gatewayResponse: p.gatewayResponse ? JSON.parse(p.gatewayResponse) : null
      }));
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Payment;
