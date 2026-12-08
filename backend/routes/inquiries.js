const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');
const { adminAuth } = require('../middleware/auth');

// GET all inquiries (Admin Only view) (Protected)
router.get('/', adminAuth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new inquiry (Public submission)
router.post('/', async (req, res) => {
  const inquiry = new Inquiry({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message
  });
  try {
    const newInquiry = await inquiry.save();
    res.status(201).json(newInquiry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
