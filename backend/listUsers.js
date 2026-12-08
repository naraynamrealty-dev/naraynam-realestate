const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/narayanam_realestate';

const listAllUsers = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    const users = await User.find({}, 'email isAdmin createdAt');
    console.log('--- ALL REGISTERED USER ACCOUNTS ---');
    if (users.length === 0) {
      console.log('No user accounts exist in the database yet.');
    } else {
      users.forEach(u => {
        console.log(`Email: ${u.email} | Admin privileges: ${u.isAdmin ? 'YES' : 'NO'} | Created: ${u.createdAt}`);
      });
    }
  } catch (err) {
    console.error('Error fetching users:', err);
  } finally {
    mongoose.disconnect();
  }
};

listAllUsers();
