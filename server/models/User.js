const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false,
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin'],
    default: 'admin',
  },
  permissions: {
    gallery: {
      create: { type: Boolean, default: false },
      read: { type: Boolean, default: true },
      update: { type: Boolean, default: false },
      delete: { type: Boolean, default: false },
    },
    users: {
      create: { type: Boolean, default: false },
      read: { type: Boolean, default: false },
      update: { type: Boolean, default: false },
      delete: { type: Boolean, default: false },
    },
    visitors: {
      read: { type: Boolean, default: false },
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  console.log('\n🔐 [User Pre-Save Hook] - Save operation triggered');
  console.log('Password modified:', this.isModified('password'));
  
  if (!this.isModified('password')) {
    console.log('⏭️ [User Pre-Save Hook] - Password not modified, skipping hash');
    return next();
  }
  
  console.log('📝 [User Pre-Save Hook] - Password is modified, hashing...');
  console.log('Original Password (plaintext):', this.password);
  
  try {
    const salt = await bcrypt.genSalt(10);
    console.log('Salt generated:', salt);
    
    const hashedPassword = await bcrypt.hash(this.password, salt);
    console.log('Hashed Password:', hashedPassword);
    console.log('Password length - Original:', this.password.length, '| Hashed:', hashedPassword.length);
    
    this.password = hashedPassword;
    console.log('✅ [User Pre-Save Hook] - Password hashed successfully!');
  } catch (error) {
    console.log('❌ [User Pre-Save Hook] - Error during hashing:', error.message);
    return next(error);
  }
  
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  console.log('\n🔐 [comparePassword] - Comparing passwords');
  console.log('Entered Password (plaintext):', enteredPassword);
  console.log('Stored Password (hashed):', this.password);
  
  try {
    const isMatch = await bcrypt.compare(enteredPassword, this.password);
    console.log('bcrypt.compare result:', isMatch);
    console.log(isMatch ? '✅ Passwords match!' : '❌ Passwords do not match!');
    return isMatch;
  } catch (error) {
    console.log('❌ Error in comparePassword:', error.message);
    throw error;
  }
};

module.exports = mongoose.model('User', userSchema);

