const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true, enum: ['Villa', 'Apartment', 'Plot', 'Commercial'] },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  area: { type: Number, required: true }, // in sqft
  images: [{
    url: { type: String, required: true },
    category: { 
      type: String, 
      required: true, 
      enum: ['Front Elevation', 'Living Room', 'Kitchen', 'Bedroom', 'Hall', 'Porch', 'Other'] 
    },
    description: { type: String }
  }],
  amenities: [{ type: String }],
  isFeatured: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('Property', propertySchema);
