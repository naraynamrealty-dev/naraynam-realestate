const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const nodemailer = require('nodemailer');

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS  // Your Gmail App Password
  }
});

// POST a new message (Public)
router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please provide name, email, and message' });
  }

  try {
    // 1. Save to Database
    const newMessage = new Message({
      name,
      email,
      phone,
      message
    });
    const savedMessage = await newMessage.save();

    // 2. Send Email Notification
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'harsh32977@gmail.com', // Forwarding destination
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h3>New Contact Message Received</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <hr/>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log('Email forwarded successfully to harsh32977@gmail.com');
    } catch (emailErr) {
      console.error('Error sending email:', emailErr);
      // We don't throw an error here because the message was successfully saved to the DB.
      // We still want to return a 201 Success to the user.
    }

    res.status(201).json({ message: 'Message sent successfully!', data: savedMessage });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all messages (Admin only - could add auth later)
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
