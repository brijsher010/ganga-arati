const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const readline = require('readline');

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) => {
  return new Promise((resolve) => rl.question(query, resolve));
};

const createSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    const name = await question('Enter Super Admin name: ');
    const email = await question('Enter Super Admin email: ');
    const password = await question('Enter Super Admin password (min 6 characters): ');

    if (password.length < 6) {
      console.error('Password must be at least 6 characters');
      process.exit(1);
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.error('User with this email already exists');
      process.exit(1);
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

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('Error creating Super Admin:', error);
    rl.close();
    process.exit(1);
  }
};

createSuperAdmin();

