/**
 * Email Service
 * @file backend/src/utils/emailService.js
 */

const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send order confirmation email
const sendOrderConfirmationEmail = async (email, orderDetails) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Order Confirmation - ${orderDetails.orderId}`,
      html: `
        <h2>Order Confirmed!</h2>
        <p>Hi ${orderDetails.customerName},</p>
        <p>Your order has been confirmed. Here are your order details:</p>
        
        <h3>Order ID: ${orderDetails.orderId}</h3>
        
        <h4>Items:</h4>
        <ul>
          ${orderDetails.items.map(item => `
            <li>${item.productName} x ${item.quantity} = ₹${item.totalPrice}</li>
          `).join('')}
        </ul>
        
        <h4>Order Summary:</h4>
        <p>Subtotal: ₹${orderDetails.subtotal}</p>
        <p>Tax: ₹${orderDetails.taxAmount}</p>
        <p>Delivery Charge: ₹${orderDetails.deliveryCharge}</p>
        <p><strong>Total: ₹${orderDetails.totalAmount}</strong></p>
        
        <h4>Delivery Address:</h4>
        <p>${orderDetails.deliveryAddress.street}</p>
        <p>${orderDetails.deliveryAddress.city}, ${orderDetails.deliveryAddress.state} ${orderDetails.deliveryAddress.pincode}</p>
        
        <p>Thank you for shopping with Mahamaya Mart!</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation email sent to ${email}`);
  } catch (error) {
    console.error(`Error sending email: ${error.message}`);
  }
};

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken) => {
  try {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset - Mahamaya Mart',
      html: `
        <h2>Password Reset Request</h2>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, ignore this email.</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Password reset email sent to ${email}`);
  } catch (error) {
    console.error(`Error sending email: ${error.message}`);
  }
};

module.exports = {
  sendOrderConfirmationEmail,
  sendPasswordResetEmail
};
