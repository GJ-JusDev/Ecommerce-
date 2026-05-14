import express from 'express';
import { authenticate, isAdmin } from '../middleware/auth.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import SellerRequest from '../models/SellerRequest.js';

const router = express.Router();

// Get all users (admin only)
router.get('/users', authenticate, isAdmin, async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all products (admin only)
router.get('/products', authenticate, isAdmin, async (req, res) => {
  try {
    const products = await Product.find().populate('seller', 'name email');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin only)
router.get('/orders', authenticate, isAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin only)
router.put('/orders/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, paymentStatus, updatedAt: Date.now() },
      { new: true }
    );

    res.json({
      message: 'Order updated successfully',
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user role (admin only)
router.put('/users/:id/role', authenticate, isAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    res.json({
      message: 'User role updated successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get dashboard stats (admin only)
router.get('/stats', authenticate, isAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending seller requests (admin only)
router.get('/seller-requests', authenticate, isAdmin, async (req, res) => {
  try {
    const requests = await SellerRequest.find({ status: 'pending' })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all seller requests (admin only)
router.get('/seller-requests/all', authenticate, isAdmin, async (req, res) => {
  try {
    const requests = await SellerRequest.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Approve seller request (admin only)
router.put('/seller-requests/:id/approve', authenticate, isAdmin, async (req, res) => {
  try {
    const sellerRequest = await SellerRequest.findById(req.params.id);
    
    if (!sellerRequest) {
      return res.status(404).json({ message: 'Seller request not found' });
    }

    // Update the user role to seller
    await User.findByIdAndUpdate(sellerRequest.userId, { role: 'seller' });

    // Update seller request status
    sellerRequest.status = 'approved';
    sellerRequest.approvedAt = new Date();
    await sellerRequest.save();

    res.json({
      message: 'Seller request approved successfully',
      sellerRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reject seller request (admin only)
router.put('/seller-requests/:id/reject', authenticate, isAdmin, async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    
    const sellerRequest = await SellerRequest.findById(req.params.id);
    
    if (!sellerRequest) {
      return res.status(404).json({ message: 'Seller request not found' });
    }

    // Update seller request status
    sellerRequest.status = 'rejected';
    sellerRequest.rejectionReason = rejectionReason || 'No reason provided';
    sellerRequest.rejectedAt = new Date();
    await sellerRequest.save();

    res.json({
      message: 'Seller request rejected successfully',
      sellerRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
