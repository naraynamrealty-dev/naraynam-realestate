const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/narayanam_realestate';

const removeOldAdmin = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected successfully!');

    const email = 'admin@narayanam.com';

    // Delete user matching the old email
    const result = await User.deleteOne({ email });

    if (result.deletedCount > 0) {
      console.log(`Successfully removed the old admin account: ${email}`);
    } else {
      console.log(`Old admin account (${email}) was not found or already removed.`);
    }
  } catch (err) {
    console.error('Error removing old admin account:', err);
  } finally {
    mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
};

removeOldAdmin();
