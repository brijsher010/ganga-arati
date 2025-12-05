const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const createSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Default admin credentials (you can change these)
    const name = process.argv[2] || 'Super Admin';
    const email = process.argv[3] || 'admin@gangaarti.com';
    const password = process.argv[4] || 'Admin@123';

    if (password.length < 6) {
      console.error('Password must be at least 6 characters');
      process.exit(1);
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('User with this email already exists:');
      console.log(`Email: ${existingUser.email}`);
      console.log(`Role: ${existingUser.role}`);
      process.exit(0);
    }

    // Create super admin
    const superAdmin = await User.create({
      name,
      email,
      password,
      role: 'superadmin',
      permissions: {
        gallery: { create: true, read: true, update: true, delete: true },
        users: { create: true, read: true, update: true, delete: true },
        visitors: { read: true },
      },
    });

    console.log('\n✅ Super Admin created successfully!');
    console.log(`Name: ${superAdmin.name}`);
    console.log(`Email: ${superAdmin.email}`);
    console.log(`Role: ${superAdmin.role}`);
    console.log('\n📝 Login Credentials:');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log('\nYou can now login at: http://localhost:3000/login');

    process.exit(0);
  } catch (error) {
    console.error('Error creating Super Admin:', error.message);
    process.exit(1);
  }
};

createSuperAdmin();


