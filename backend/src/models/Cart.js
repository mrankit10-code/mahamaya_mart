/**
 * Cart Model - SQL Version
 * @file backend/src/models/Cart.js
 */

const { pool } = require('../config/database');

class Cart {
  // Create cart tables
  static async createTable() {
    const cartQuery = `
      CREATE TABLE IF NOT EXISTS carts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        userId INT UNIQUE NOT NULL,
        subtotal DECIMAL(12, 2) DEFAULT 0,
        taxAmount DECIMAL(12, 2) DEFAULT 0,
        deliveryCharge DECIMAL(12, 2) DEFAULT 0,
        totalAmount DECIMAL(12, 2) DEFAULT 0,
        couponCode VARCHAR(50),
        couponDiscount DECIMAL(12, 2) DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_userId (userId)
      )
    `;

    const itemsQuery = `
      CREATE TABLE IF NOT EXISTS cartItems (
        id INT AUTO_INCREMENT PRIMARY KEY,
        cartId INT NOT NULL,
        productId INT NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(12, 2) NOT NULL,
        discountPrice DECIMAL(12, 2) DEFAULT 0,
        totalPrice DECIMAL(12, 2) NOT NULL,
        addedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (cartId) REFERENCES carts(id) ON DELETE CASCADE,
        FOREIGN KEY (productId) REFERENCES products(id),
        INDEX idx_cartId (cartId),
        INDEX idx_productId (productId)
      )
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(cartQuery);
      await connection.execute(itemsQuery);
      connection.release();
      console.log('Cart tables created successfully');
    } catch (error) {
      console.error('Error creating cart tables:', error);
    }
  }

  // Find cart by user ID
  static async findOne(filter) {
    const query = `SELECT * FROM carts WHERE userId = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(query, [filter.userId]);
      connection.release();

      if (rows.length > 0) {
        const cart = rows[0];
        // Get items
        const itemsQuery = `
          SELECT ci.*, p.name as productName, p.thumbnail FROM cartItems ci
          JOIN products p ON ci.productId = p.id
          WHERE ci.cartId = ?
        `;
        const itemsConn = await pool.getConnection();
        const [items] = await itemsConn.execute(itemsQuery, [cart.id]);
        itemsConn.release();

        cart.items = items;
        return cart;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // Create cart
  static async create(data) {
    const { userId } = data;
    const query = `INSERT INTO carts (userId) VALUES (?)`;

    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(query, [userId]);
      connection.release();
      return { id: result.insertId, userId, items: [] };
    } catch (error) {
      throw error;
    }
  }

  // Add item to cart
  static async addItem(cartId, productId, quantity, price, discountPrice) {
    const totalPrice = quantity * (discountPrice || price);
    const checkQuery = `SELECT id FROM cartItems WHERE cartId = ? AND productId = ? LIMIT 1`;

    try {
      const connection = await pool.getConnection();
      const [existing] = await connection.execute(checkQuery, [cartId, productId]);

      if (existing.length > 0) {
        // Update quantity
        const updateQuery = `
          UPDATE cartItems SET quantity = quantity + ?, totalPrice = totalPrice + ? 
          WHERE cartId = ? AND productId = ?
        `;
        await connection.execute(updateQuery, [quantity, totalPrice, cartId, productId]);
      } else {
        // Insert new item
        const insertQuery = `
          INSERT INTO cartItems (cartId, productId, quantity, price, discountPrice, totalPrice)
          VALUES (?, ?, ?, ?, ?, ?)
        `;
        await connection.execute(insertQuery, [
          cartId,
          productId,
          quantity,
          price,
          discountPrice,
          totalPrice
        ]);
      }
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Remove item from cart
  static async removeItem(cartId, productId) {
    const query = `DELETE FROM cartItems WHERE cartId = ? AND productId = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [cartId, productId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Update cart totals
  static async updateTotals(cartId, subtotal, taxAmount, deliveryCharge, couponDiscount = 0) {
    const totalAmount = subtotal + taxAmount + deliveryCharge - couponDiscount;
    const query = `
      UPDATE carts SET subtotal = ?, taxAmount = ?, deliveryCharge = ?, couponDiscount = ?, totalAmount = ?
      WHERE id = ?
    `;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [subtotal, taxAmount, deliveryCharge, couponDiscount, totalAmount, cartId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Clear cart
  static async clear(cartId) {
    const query = `DELETE FROM cartItems WHERE cartId = ?`;

    try {
      const connection = await pool.getConnection();
      await connection.execute(query, [cartId]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Cart;
