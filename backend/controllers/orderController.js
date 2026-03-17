const Order = require('../models/Order');
const Product = require('../models/Product');
const { generateInvoicePDF } = require('../utils/invoiceGenerator');

/**
 * @desc    Place a new order
 * @route   POST /api/orders
 * @access  Private
 */
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    if (!shippingAddress || !shippingAddress.address || !shippingAddress.city) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }

    // Calculate total and validate stock
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`,
        });
      }

      // Deduct stock
      product.stock -= item.quantity;
      await product.save();

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.image,
      });

      totalAmount += product.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      totalAmount,
      paymentMethod: paymentMethod || 'COD',
      isNotified: false,
    });

    const populatedOrder = await Order.findById(order._id).populate('user', 'name email');
    res.status(201).json(populatedOrder);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Failed to place order' });
  }
};

/**
 * @desc    Get logged-in user's orders
 * @route   GET /api/orders/myorders
 * @access  Private
 */
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get my orders error:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

/**
 * @desc    Get all orders (Admin only)
 * @route   GET /api/orders
 * @access  Private/Admin
 */
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

/**
 * @desc    Update order status (Admin only)
 * @route   PUT /api/orders/:id
 * @access  Private/Admin
 */
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = req.body.status || order.status;
    order.isNotified = true;
    const updatedOrder = await order.save();

    const populated = await Order.findById(updatedOrder._id).populate('user', 'name email');
    res.json(populated);
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({ message: 'Failed to update order' });
  }
};

/**
 * @desc    Get new (unnotified) orders count for admin
 * @route   GET /api/orders/notifications
 * @access  Private/Admin
 */
const getOrderNotifications = async (req, res) => {
  try {
    const count = await Order.countDocuments({ isNotified: false });
    const newOrders = await Order.find({ isNotified: false })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json({ count, orders: newOrders });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ message: 'Failed to fetch notifications' });
  }
};

/**
 * @desc    Mark notifications as read
 * @route   PUT /api/orders/notifications/read
 * @access  Private/Admin
 */
const markNotificationsRead = async (req, res) => {
  try {
    await Order.updateMany({ isNotified: false }, { isNotified: true });
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Mark notifications error:', error);
    res.status(500).json({ message: 'Failed to mark notifications' });
  }
};

/**
 * @desc    Download invoice PDF for an order
 * @route   GET /api/orders/:id/invoice
 * @access  Private
 */
const downloadInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Ensure user can only download their own invoices (or admin can download any)
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to access this invoice' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${order._id}.pdf`);

    generateInvoicePDF(order, res);
  } catch (error) {
    console.error('Download invoice error:', error);
    res.status(500).json({ message: 'Failed to generate invoice' });
  }
};

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/orders/stats
 * @access  Private/Admin
 */
const getDashboardStats = async (req, res) => {
  try {
    const User = require('../models/User');
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();

    const revenueResult = await Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    res.json({ totalUsers, totalOrders, totalProducts, totalRevenue });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderNotifications,
  markNotificationsRead,
  downloadInvoice,
  getDashboardStats,
};
