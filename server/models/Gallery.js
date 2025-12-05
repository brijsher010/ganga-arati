const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  eventDate: {
    type: Date,
    required: [true, 'Please provide an event date'],
  },
  mediaType: {
    type: String,
    enum: ['image', 'video'],
    required: true,
  },
  mediaUrl: {
    type: String,
    required: [true, 'Please provide a media URL'],
  },
  thumbnailUrl: {
    type: String,
  },
  googleDriveId: {
    type: String,
    default: null,
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

gallerySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Gallery', gallerySchema);

