const express = require('express');
const Payment = require('../models/Payment');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Payment routes are prepared but disabled by default (Phase 2)
const PAYMENT_ENABLED = process.env.PAYMENT_ENABLED === 'true';

// @route   POST /api/payment/create-order
// @desc    Create Razorpay order (Phase 2 - Disabled)
// @access  Private
router.post('/create-order', protect, async (req, res) => {
  if (!PAYMENT_ENABLED) {
    return res.status(503).json({
      success: false,
      message: 'Payment feature is not enabled yet (Phase 2)',
    });
  }

  try {
    // TODO: Implement Razorpay order creation
    // const razorpay = require('razorpay');
    // const instance = new razorpay({
    //   key_id: process.env.RAZORPAY_KEY_ID,
    //   key_secret: process.env.RAZORPAY_KEY_SECRET,
    // });

    res.json({
      success: true,
      message: 'Payment feature will be implemented in Phase 2',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

// @route   POST /api/payment/verify
// @desc    Verify Razorpay payment (Phase 2 - Disabled)
// @access  Private
router.post('/verify', protect, async (req, res) => {
  if (!PAYMENT_ENABLED) {
    return res.status(503).json({
      success: false,
      message: 'Payment feature is not enabled yet (Phase 2)',
    });
  }

  try {
    // TODO: Implement Razorpay payment verification
    res.json({
      success: true,
      message: 'Payment verification will be implemented in Phase 2',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

// @route   GET /api/payment
// @desc    Get payment history (Phase 2 - Disabled)
// @access  Private
router.get('/', protect, async (req, res) => {
  if (!PAYMENT_ENABLED) {
    return res.status(503).json({
      success: false,
      message: 'Payment feature is not enabled yet (Phase 2)',
    });
  }

  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

module.exports = router;

