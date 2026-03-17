const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  deleteUser,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { generateStockReportPDF } = require('../utils/stockReportGenerator');
const Product = require('../models/Product');
const Order = require('../models/Order');

// User profile routes (protected)
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

// Admin routes
router.get('/', protect, adminOnly, getAllUsers);
router.delete('/:id', protect, adminOnly, deleteUser);

// Admin report - Stock Report PDF
router.get('/reports/stock', protect, adminOnly, async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=stock-report.pdf');
    generateStockReportPDF(products, res);
  } catch (error) {
    console.error('Stock report error:', error);
    res.status(500).json({ message: 'Failed to generate stock report' });
  }
});

// Admin report - Order Report PDF
router.get('/reports/orders', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    const PDFDocument = require('pdfkit');
    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res);

    // Header
    doc.fontSize(22).fillColor('#1a237e').text('United Fabricators', { align: 'center' });
    doc.fontSize(14).fillColor('#333').text('Order Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(10).fillColor('#666').text(`Generated: ${new Date().toLocaleDateString()}`, { align: 'center' });
    doc.moveDown(2);

    // Summary
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    doc.fontSize(12).fillColor('#1a237e').text('Revenue Summary');
    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#333');
    doc.text(`Total Orders: ${orders.length}`);
    doc.text(`Total Revenue: Rs. ${totalRevenue.toLocaleString()}`);
    doc.moveDown(2);

    // Orders table
    orders.forEach((order, index) => {
      if (doc.y > 680) doc.addPage();
      doc.fontSize(11).fillColor('#1a237e').text(`Order #${index + 1}`, { underline: true });
      doc.fontSize(9).fillColor('#333');
      doc.text(`Order ID: ${order._id}`);
      doc.text(`Customer: ${order.user?.name || 'N/A'} (${order.user?.email || 'N/A'})`);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`);
      doc.text(`Status: ${order.status}`);
      doc.text(`Items:`);
      order.items.forEach((item) => {
        doc.text(`   - ${item.name} x${item.quantity} @ Rs.${item.price}`);
      });
      doc.text(`Total: Rs. ${order.totalAmount.toLocaleString()}`);
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    console.error('Order report error:', error);
    res.status(500).json({ message: 'Failed to generate order report' });
  }
});

module.exports = router;
