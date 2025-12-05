const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Gallery = require('../models/Gallery');
const { protect, checkPermission } = require('../middleware/auth');
const { uploadToGoogleDrive, deleteFromGoogleDrive } = require('../utils/googleDrive');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|mp4|mov|avi|webm/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image and video files are allowed'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter,
});

// @route   GET /api/gallery
// @desc    Get all gallery items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, mediaType } = req.query;
    const query = mediaType ? { mediaType } : {};

    const galleries = await Gallery.find(query)
      .populate('uploadedBy', 'name email')
      .sort({ eventDate: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Gallery.countDocuments(query);

    res.json({
      success: true,
      data: galleries,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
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

// @route   GET /api/gallery/:id
// @desc    Get single gallery item
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id).populate('uploadedBy', 'name email');

    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    res.json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
});

// @route   POST /api/gallery
// @desc    Create gallery item
// @access  Private (Admin with create permission)
router.post(
  '/',
  protect,
  checkPermission('gallery', 'create'),
  upload.single('media'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('eventDate').isISO8601().withMessage('Valid event date is required'),
    body('mediaType').isIn(['image', 'video']).withMessage('Media type must be image or video'),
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

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Media file is required',
        });
      }

      const { title, description, eventDate, mediaType } = req.body;
      const mediaUrl = `/uploads/${req.file.filename}`;

      // Upload to Google Drive (placeholder)
      const driveResult = await uploadToGoogleDrive(req.file, 'gallery');

      const gallery = await Gallery.create({
        title,
        description,
        eventDate,
        mediaType,
        mediaUrl,
        googleDriveId: driveResult.id,
        uploadedBy: req.user._id,
      });

      const populatedGallery = await Gallery.findById(gallery._id).populate('uploadedBy', 'name email');

      res.status(201).json({
        success: true,
        data: populatedGallery,
      });
    } catch (error) {
      // Delete uploaded file if gallery creation fails
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message,
      });
    }
  }
);

// @route   PUT /api/gallery/:id
// @desc    Update gallery item
// @access  Private (Admin with update permission)
router.put(
  '/:id',
  protect,
  checkPermission('gallery', 'update'),
  upload.single('media'),
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('eventDate').optional().isISO8601().withMessage('Valid event date is required'),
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

      let gallery = await Gallery.findById(req.params.id);
      if (!gallery) {
        return res.status(404).json({
          success: false,
          message: 'Gallery item not found',
        });
      }

      const { title, description, eventDate } = req.body;

      if (title) gallery.title = title;
      if (description !== undefined) gallery.description = description;
      if (eventDate) gallery.eventDate = eventDate;

      // If new media is uploaded
      if (req.file) {
        // Delete old file
        if (gallery.mediaUrl) {
          const oldFilePath = path.join(__dirname, '../', gallery.mediaUrl);
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
          }
        }

        // Delete from Google Drive (placeholder)
        if (gallery.googleDriveId) {
          await deleteFromGoogleDrive(gallery.googleDriveId);
        }

        gallery.mediaUrl = `/uploads/${req.file.filename}`;
        const driveResult = await uploadToGoogleDrive(req.file, 'gallery');
        gallery.googleDriveId = driveResult.id;
      }

      await gallery.save();

      const populatedGallery = await Gallery.findById(gallery._id).populate('uploadedBy', 'name email');

      res.json({
        success: true,
        data: populatedGallery,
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

// @route   DELETE /api/gallery/:id
// @desc    Delete gallery item
// @access  Private (Admin with delete permission)
router.delete('/:id', protect, checkPermission('gallery', 'delete'), async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    // Delete file from server
    if (gallery.mediaUrl) {
      const filePath = path.join(__dirname, '../', gallery.mediaUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete from Google Drive (placeholder)
    if (gallery.googleDriveId) {
      await deleteFromGoogleDrive(gallery.googleDriveId);
    }

    await gallery.deleteOne();

    res.json({
      success: true,
      message: 'Gallery item deleted successfully',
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

