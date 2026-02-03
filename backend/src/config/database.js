/**
 * Database Connection Configuration
 * @file backend/src/config/database.js
 */

require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mahamaya_mart',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true
});

// Pool error event handling
pool.on('error', (err) => {
  console.error(`Pool Error: ${err.message}`);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.error('Database connection was closed.');
  }
  if (err.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') {
    console.error('Database had a fatal error.');
  }
  if (err.code === 'PROTOCOL_ENQUEUE_AFTER_INVOKING_FATAL_ERROR') {
    console.error('Fatal error invoked.');
  }
});

pool.on('connection', () => {
  console.log('New connection pool created');
});

const connectDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log(`✓ MySQL Connected: ${process.env.DB_HOST || 'localhost'}`);
    await connection.release();
    return pool;
  } catch (error) {
    console.error(`✗ Error connecting to MySQL: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
module.exports.pool = pool;

// Test database connection if this file is run directly
if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      console.log('✓ Database test passed successfully!');
      process.exit(0);
    } catch (error) {
      console.error('✗ Database test failed:', error.message);
      process.exit(1);
    }
  })();
}
