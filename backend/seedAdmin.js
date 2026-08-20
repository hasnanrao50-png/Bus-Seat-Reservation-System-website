const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // Check if admin already exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });

    if (adminExists) {
      console.log('Admin already exists!');
      process.exit();
    }

    const adminUser = {
      name: 'Super Admin',
      email: 'admin@example.com',
      phone: '0000000000',
      password: 'adminpassword',
      role: 'admin',
    };

    await User.create(adminUser);

    console.log('Admin user created successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
