/**
 * JWT Token Generator
 * @file backend/src/utils/generateToken.js
 */

const jwt = require('jsonwebtoken');

// Generate user JWT token
const generateUserToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Generate admin JWT token
const generateAdminToken = (id) => {
  return jwt.sign({ id }, process.env.ADMIN_JWT_SECRET, {
    expiresIn: process.env.ADMIN_JWT_EXPIRE || '7d'
  });
};

// Send token as response
const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = generateUserToken(user.id);

  // Cookie options
  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  res
    .status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      message,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
};

// Send admin token as response
const sendAdminTokenResponse = (admin, statusCode, res, message = 'Success') => {
  const token = generateAdminToken(admin.id);

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  res
    .status(statusCode)
    .cookie('adminToken', token, options)
    .json({
      success: true,
      message,
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
};

module.exports = {
  generateUserToken,
  generateAdminToken,
  sendTokenResponse,
  sendAdminTokenResponse
};
