import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import SellerRequest from '../models/SellerRequest.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Create user
    const user = new User({
      name,
      email,
      password,
      role: role || 'customer',
    });

    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    const user = await User.findById(decoded.id);

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit seller registration request
router.post('/seller-request', async (req, res) => {
  try {
    const {
      userId,
      name,
      email,
      businessName,
      businessDescription,
      businessPhone,
      businessAddress,
      businessWebsite,
      bankAccountName,
      bankAccountNumber,
      bankCode,
    } = req.body;

    // Validation
    if (!userId || !businessName || !businessDescription || !businessPhone || !bankAccountName || !bankAccountNumber || !bankCode) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if seller request already exists
    const existingRequest = await SellerRequest.findOne({ userId });
    if (existingRequest && existingRequest.status === 'pending') {
      return res.status(400).json({ message: 'You already have a pending seller request' });
    }

    // Create seller request
    const sellerRequest = new SellerRequest({
      userId,
      name,
      email,
      businessName,
      businessDescription,
      businessPhone,
      businessAddress,
      businessWebsite,
      bankAccountName,
      bankAccountNumber,
      bankCode,
    });

    await sellerRequest.save();

    res.status(201).json({
      message: 'Seller request submitted successfully. Please wait for admin approval.',
      sellerRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get seller request status
router.get('/seller-request/:userId', async (req, res) => {
  try {
    const sellerRequest = await SellerRequest.findOne({ userId: req.params.userId });
    
    if (!sellerRequest) {
      return res.status(404).json({ message: 'No seller request found' });
    }

    res.json(sellerRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
