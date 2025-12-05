const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Contact = require('../models/Contact');
const Gallery = require('../models/Gallery');
const Visitor = require('../models/Visitor');
const { protect, authorize } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// All routes require authentication and superadmin role
router.use(protect);
router.use(authorize('superadmin'));

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private (Super Admin)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

// @route   POST /api/admin/users
// @desc    Create admin user
// @access  Private (Super Admin)
router.post(
  '/users',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res) => {
    try {
      logger.info('📝 [Admin Create] - Request received');
      logger.debug(`Request body: ${JSON.stringify(req.body)}`);
      
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.error(`❌ [Admin Create] - Validation errors: ${JSON.stringify(errors.array())}`);
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { name, email, password, permissions } = req.body;
      logger.success('✅ [Admin Create] - Validation passed');
      logger.debug(`Name: ${name}, Email: ${email}, Password: ${password}`);

      // Check if user exists
      logger.info('🔍 [Admin Create] - Checking if user exists...');
      const userExists = await User.findOne({ email });
      if (userExists) {
        logger.error(`❌ [Admin Create] - User already exists with email: ${email}`);
        return res.status(400).json({
          success: false,
          message: 'User already exists',
        });
      }
      logger.success('✅ [Admin Create] - User does not exist, proceeding...');

      // Create admin user - password will be hashed by pre-save hook
      logger.info('💾 [Admin Create] - Creating user in database...');
      logger.debug('⚠️ Note: Password will be hashed by pre-save hook');
      const user = await User.create({
        name,
        email,
        password,
        role: 'admin',
        permissions: permissions || {
          gallery: { create: true, read: true, update: true, delete: true },
          users: { create: false, read: false, update: false, delete: false },
          visitors: { read: true },
        },
      });
      logger.success('✅ [Admin Create] - User created successfully!');
      logger.debug(`User ID: ${user._id}, User Name: ${user.name}, Email: ${user.email}, Role: ${user.role}`);

      res.status(201).json({
        success: true,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          permissions: user.permissions,
        },
      });
    } catch (error) {
      logger.error(`❌ [Admin Create] - Error: ${error.message}`);
      logger.debug(error.stack);
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message,
      });
    }
  }
);

// @route   PUT /api/admin/users/:id
// @desc    Update user (name, email, password, permissions)
// @access  Private (Super Admin)
router.put(
  '/users/:id',
  [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Please provide a valid email'),
    body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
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

      const { name, email, password, permissions } = req.body;

      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found',
        });
      }

      // Don't allow modifying superadmin
      if (user.role === 'superadmin' && req.user._id.toString() !== user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Cannot modify superadmin user',
        });
      }

      // Update name
      if (name) {
        user.name = name;
      }

      // Update email (check if already exists)
      if (email && email !== user.email) {
        const emailExists = await User.findOne({ email });
        if (emailExists) {
          return res.status(400).json({
            success: false,
            message: 'Email already exists',
          });
        }
        user.email = email;
      }

      // Update password
      if (password) {
        user.password = password; // Will be hashed by pre-save hook
      }

      // Update permissions
      if (permissions) {
        user.permissions = permissions;
      }

      await user.save();

      res.json({
        success: true,
        data: {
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

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private (Super Admin)
router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Don't allow deleting superadmin
    if (user.role === 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot delete superadmin user',
      });
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private (Super Admin)
router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalGalleryItems = await Gallery.countDocuments();
    const totalContacts = await Contact.countDocuments();
    const totalVisitors = await Visitor.countDocuments();
    const newContacts = await Contact.countDocuments({ status: 'new' });

    const recentGallery = await Gallery.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('uploadedBy', 'name email');

    const recentContacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        statistics: {
          totalUsers,
          totalGalleryItems,
          totalContacts,
          totalVisitors,
          newContacts,
        },
        recentGallery,
        recentContacts,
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

