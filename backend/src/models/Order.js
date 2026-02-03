/**
 * Order Model - SQL Version
 * @file backend/src/models/Order.js
 */

const { pool } = require('../config/database');

class Order {
  // Create order tables
  static async createTable() {
    const ordersQuery = `
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        orderId VARCHAR(50) UNIQUE NOT NULL,
        userId INT NOT NULL,
        deliveryAddressName VARCHAR(100),
        deliveryAddressPhone VARCHAR(20),
        deliveryAddressStreet VARCHAR(255),
        deliveryAddressCity VARCHAR(50),
        deliveryAddressState VARCHAR(50),
        deliveryAddressPincode VARCHAR(10),
        deliveryAddressLandmark VARCHAR(255),
        subtotal DECIMAL(12, 2),
        taxAmount DECIMAL(12, 2),
        deliveryCharge DECIMAL(12, 2),
        couponDiscount DECIMAL(12, 2),
        totalAmount DECIMAL(12, 2),
        paymentMethod ENUM('online', 'cod') NOT NULL,
        paymentStatus ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
        razorpayOrderId VARCHAR(255),
        razorpayPaymentId VARCHAR(255),
        razorpaySignature VARCHAR(255),
        stripePaymentIntentId VARCHAR(255),
        orderStatus ENUM('confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'returned') DEFAULT 'confirmed',
        trackingId VARCHAR(100),
        estimatedDeliveryDate DATE,
        actualDeliveryDate DATE,
        specialInstructions TEXT,
        notes TEXT,
        cancelReason TEXT,
        returnable BOOLEAN DEFAULT true,
        returnDeadlineDays INT DEFAULT 7,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id),
        INDEX idx_userId (userId),
        INDEX idx_orderId (orderId),
        INDEX idx_status (orderStatus),
        INDEX idx_createdAt (createdAt)
      )
    `;

    const itemsQuery = `
      CREATE TABLE IF NOT EXISTS orderItems (
        id INT AUTO_INCREMENT PRIMARY KEY,
        orderId INT NOT NULL,
        productId INT,
        productName VARCHAR(255),
        quantity INT,
        price DECIMAL(12, 2),
        discountPrice DECIMAL(12, 2),
        totalPrice DECIMAL(12, 2),
        FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (productId) REFERENCES products(id),
        INDEX idx_orderId (orderId)
      )
    `;

    const statusHistoryQuery = `
      CREATE TABLE IF NOT EXISTS orderStatusHistory (
        id INT AUTO_INCREMENT PRIMARY KEY,
        orderId INT NOT NULL,
        status VARCHAR(50),
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        note TEXT,
        FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
        INDEX idx_orderId (orderId)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(ordersQuery);
      await connection.execute(itemsQuery);
      await connection.execute(statusHistoryQuery);
      connection.release();
      console.log('Order tables created successfully');
    } catch (error) {
      console.error('Error creating order tables:', error);
    }
  }

  // Generate Order ID
  static generateOrderId() {
    const timestamp = Date.now().toString();
    const randomNum = Math.floor(Math.random() * 10000);
    return `MH${timestamp}${randomNum}`;
  }

  // Create order
  static async create(data) {
    const {
      userId,
      items,
      deliveryAddress,
      subtotal,
      taxAmount,
      deliveryCharge,
      couponDiscount = 0,
      totalAmount,
      paymentMethod,
      specialInstructions
    } = data;

    const orderId = this.generateOrderId();
    const totalAmount_ = subtotal + taxAmount + deliveryCharge - couponDiscount;

    const query = `
      INSERT INTO orders (
        orderId, userId, deliveryAddressName, deliveryAddressPhone,
        deliveryAddressStreet, deliveryAddressCity, deliveryAddressState,
        deliveryAddressPincode, deliveryAddressLandmark,
        subtotal, taxAmount, deliveryCharge, couponDiscount, totalAmount,
        paymentMethod, specialInstructions
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [
        orderId,
        userId,
        deliveryAddress.name,
        deliveryAddress.phone,
        deliveryAddress.street,
        deliveryAddress.city,
        deliveryAddress.state,
        deliveryAddress.pincode,
        deliveryAddress.landmark,
        subtotal,
        taxAmount,
        deliveryCharge,
        couponDiscount,
        totalAmount_,
        paymentMethod,
        specialInstructions
      ]);

      const orderId_ = result.insertId;

      // Add items
      const itemQuery = `
        INSERT INTO orderItems (orderId, productId, productName, quantity, price, discountPrice, totalPrice)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      for (const item of items) {
        await connection.execute(itemQuery, [
          orderId_,
          item.productId,
          item.productName,
          item.quantity,
          item.price,
          item.discountPrice,
          item.totalPrice
        ]);
      }

      connection.release();
      return { id: orderId_, orderId, userId, items, deliveryAddress, totalAmount: totalAmount_ };
    } catch (error) {
      throw error;
    }
  }

  // Find by Order ID
  static async findByOrderId(orderId) {
    const query = `SELECT * FROM orders WHERE orderId = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [orderId]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Find by ID
  static async findById(id) {
    const query = `SELECT * FROM orders WHERE id = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [id]);
      connection.release();
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Get user orders
  static async find(filter = {}, limit = 10, skip = 0) {
    let query = 'SELECT * FROM orders WHERE 1=1';
    const values = [];

    if (filter.userId) {
      query += ' AND userId = ?';
      values.push(filter.userId);
    }
    if (filter.orderStatus) {
      query += ' AND orderStatus = ?';
      values.push(filter.orderStatus);
    }
    if (filter.paymentStatus) {
      query += ' AND paymentStatus = ?';
      values.push(filter.paymentStatus);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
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

  // Update order status
  static async updateStatus(orderId, status, note = '') {
    const query = `UPDATE orders SET orderStatus = ? WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [status, orderId]);

      // Add to status history
      const historyQuery = `INSERT INTO orderStatusHistory (orderId, status, note) VALUES (?, ?, ?)`;
      await connection.execute(historyQuery, [orderId, status, note]);

      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Update payment status
  static async updatePaymentStatus(orderId, paymentStatus, paymentId = null) {
    let query = `UPDATE orders SET paymentStatus = ?`;
    const values = [paymentStatus];

    if (paymentId) {
      query += `, razorpayPaymentId = ?`;
      values.push(paymentId);
    }

    query += ` WHERE id = ?`;
    values.push(orderId);

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, values);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Cancel order
  static async cancel(orderId, reason = '') {
    const query = `UPDATE orders SET orderStatus = 'cancelled', cancelReason = ? WHERE id = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [reason, orderId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Order;
