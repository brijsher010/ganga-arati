const express = require('express');
const Visitor = require('../models/Visitor');
const { protect, checkPermission } = require('../middleware/auth');
const getLocationFromIP = require('../utils/getLocationFromIP');
const parseUserAgent = require('../utils/parseUserAgent');

const router = express.Router();

// @route   POST /api/visitors
// @desc    Track visitor
// @access  Public
router.post('/', async (req, res) => {
  try {
    // Get IP address (handles proxy/load balancer)
    let ip = req.ip || 
             req.connection?.remoteAddress || 
             req.socket?.remoteAddress ||
             (req.headers['x-forwarded-for'] ? req.headers['x-forwarded-for'].split(',')[0].trim() : null) ||
             req.headers['x-real-ip'] ||
             'unknown';
    
    // Clean up IP (remove IPv6 prefix if present)
    if (ip && ip.startsWith('::ffff:')) {
      ip = ip.substring(7);
    }
    
    const userAgent = req.headers['user-agent'] || '';
    const referrer = req.headers.referer || req.headers.referrer || '';

    const { device, browser, os } = parseUserAgent(userAgent);
    const location = await getLocationFromIP(ip);

    const visitor = await Visitor.create({
      ip,
      userAgent,
      device,
      browser,
      os,
      location,
      referrer,
    });

    res.json({
      success: true,
      data: {
        id: visitor._id,
      },
    });
  } catch (error) {
    // Don't fail the request if tracking fails
    console.error('Visitor tracking error:', error);
    res.json({
      success: false,
      message: 'Tracking failed',
    });
  }
});

// @route   GET /api/visitors
// @desc    Get visitor statistics
// @access  Private (Admin with visitors read permission)
router.get('/', protect, checkPermission('visitors', 'read'), async (req, res) => {
  try {
    const { page = 1, limit = 50, startDate, endDate } = req.query;
    
    let query = {};
    if (startDate || endDate) {
      query.visitedAt = {};
      if (startDate) query.visitedAt.$gte = new Date(startDate);
      if (endDate) query.visitedAt.$lte = new Date(endDate);
    }

    const visitors = await Visitor.find(query)
      .sort({ visitedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Visitor.countDocuments(query);

    // Get statistics
    const totalVisits = await Visitor.countDocuments();
    const uniqueIPs = await Visitor.distinct('ip').then(ips => ips.length);
    const deviceStats = await Visitor.aggregate([
      { $group: { _id: '$device', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const countryStats = await Visitor.aggregate([
      { $group: { _id: '$location.country', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.json({
      success: true,
      data: visitors,
      statistics: {
        totalVisits,
        uniqueIPs,
        deviceStats,
        countryStats,
      },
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

module.exports = router;

