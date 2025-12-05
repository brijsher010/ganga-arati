const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { protect } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public (Super Admin can create admins via admin route)
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { name, email, password } = req.body;

      // Check if user exists
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({
          success: false,
          message: 'User already exists',
        });
      }

      // Create user (default role: admin)
      const user = await User.create({
        name,
        email,
        password,
        role: 'admin',
      });

      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          permissions: user.permissions,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message,
      });
    }
  }
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res) => {
    try {
      logger.info('🔐 [Login] - Login request received');
      logger.debug(`Email: ${req.body.email}, Password: ${req.body.password}`);
      
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.error('❌ [Login] - Validation errors: ' + JSON.stringify(errors.array()));
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;
      logger.success('✅ [Login] - Validation passed');
      logger.debug(`Email: ${email}, Password: ${password}`);

      // Check if user exists and get password
      logger.info('🔍 [Login] - Finding user in database...');
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        logger.error(`❌ [Login] - User not found with email: ${email}`);
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }
      logger.success('✅ [Login] - User found!');
      logger.debug(`User ID: ${user._id}, User Name: ${user.name}`);
      logger.debug(`Stored Hashed Password: ${user.password}`);

      // Check password
      logger.info('🔒 [Login] - Comparing passwords...');
      
      const isMatch = await user.comparePassword(password);
      logger.debug(`Password Match Result: ${isMatch}`);
      
      if (!isMatch) {
        logger.error('❌ [Login] - Password does not match!');
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }
      logger.success('✅ [Login] - Password matched!');

      const token = generateToken(user._id);
      logger.success(`✅ [Login] - Token generated: ${token}`);

      logger.success('✅ [Login] - Login successful!');
      
      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          permissions: user.permissions,
        },
      });
    } catch (error) {
      logger.error(`❌ [Login] - Error: ${error.message}`);
      logger.debug(error.stack);
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message,
      });
    }
  }
);

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions,
      },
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

