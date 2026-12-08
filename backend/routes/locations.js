const express = require('express');
const router = express.Router();
const Location = require('../models/Location');
const { adminAuth } = require('../middleware/auth');

// GET all locations
router.get('/', async (req, res) => {
  try {
    const locations = await Location.find().sort({ name: 1 });
    res.json(locations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new location (Protected)
router.post('/', adminAuth, async (req, res) => {
  const location = new Location({
    name: req.body.name
  });
  try {
    const newLocation = await location.save();
    res.status(201).json(newLocation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a location (Protected)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);
    if (!location) return res.status(404).json({ message: 'Location not found' });
    res.json({ message: 'Location deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
