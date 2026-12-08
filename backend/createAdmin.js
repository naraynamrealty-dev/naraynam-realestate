const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/narayanam_realestate';

const setupAdmin = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected successfully!');

    const email = 'naraynam@naraynam.in';
    const rawPassword = '12345678';

    // Hash the password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(rawPassword, salt);

    // Look for existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log(`User ${email} already exists. Updating password and admin privileges...`);
      existingUser.password = hashedPassword;
      existingUser.isAdmin = true;
      await existingUser.save();
      console.log('Admin account updated successfully!');
    } else {
      console.log(`Creating new Admin account for ${email}...`);
      const newAdmin = new User({
        email,
        password: hashedPassword,
        isAdmin: true
      });
      await newAdmin.save();
      console.log('Admin account created successfully!');
    }
  } catch (err) {
    console.error('Error setting up admin account:', err);
  } finally {
    mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
};

setupAdmin();
