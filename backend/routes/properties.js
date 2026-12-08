const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const multer = require('multer');
const path = require('path');
const { adminAuth } = require('../middleware/auth');

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to filename
  }
});

const upload = multer({ storage: storage });

// GET all properties
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET featured properties
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({ isFeatured: true }).limit(6);
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new property (Protected)
router.post('/', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const propertyData = { ...req.body };
    
    // Convert amenities from comma-separated string to array if it comes as string
    if (typeof propertyData.amenities === 'string') {
        propertyData.amenities = propertyData.amenities.split(',').map(item => item.trim());
    }

    if (req.file) {
      // Create a URL path that the frontend can use to access the image
      const imageUrl = `/uploads/${req.file.filename}`;
      propertyData.images = [imageUrl];
    }
    
    const property = new Property(propertyData);
    const newProperty = await property.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT (update) a property (Protected)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!updatedProperty) return res.status(404).json({ message: 'Property not found' });
    res.json(updatedProperty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a property (Protected)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
