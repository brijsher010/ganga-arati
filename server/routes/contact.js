const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const sendEmail = require('../utils/sendEmail');

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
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

      const { name, email, phone, message } = req.body;

      // Save to database
      const contact = await Contact.create({
        name,
        email,
        phone,
        message,
      });

      // Send email to admin
      try {
        const emailMessage = `
          New Contact Form Submission:
          
          Name: ${name}
          Email: ${email}
          Phone: ${phone}
          Message: ${message}
          
          Submitted at: ${new Date().toLocaleString()}
        `;

        await sendEmail({
          email: process.env.EMAIL_USER, // Admin email
          subject: 'New Contact Form Submission - Ganga Aarti Events',
          message: emailMessage,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
            <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
          `,
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Don't fail the request if email fails
      }

      res.status(201).json({
        success: true,
        message: 'Thank you for contacting us! We will get back to you soon.',
        data: {
          id: contact._id,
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

// @route   GET /api/contact
// @desc    Get all contact submissions (Admin)
// @access  Private (Admin)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const query = status ? { status } : {};

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      data: contacts,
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

