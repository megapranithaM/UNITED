const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderNotifications,
  markNotificationsRead,
  downloadInvoice,
  getDashboardStats,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

// User routes (protected)
router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);
router.get('/:id/invoice', protect, downloadInvoice);

// Admin routes (protected + admin)
router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/notifications', protect, adminOnly, getOrderNotifications);
router.put('/notifications/read', protect, adminOnly, markNotificationsRead);
router.get('/', protect, adminOnly, getAllOrders);
router.put('/:id', protect, adminOnly, updateOrderStatus);

module.exports = router;
