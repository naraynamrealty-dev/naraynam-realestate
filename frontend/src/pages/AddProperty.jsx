import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AddProperty.css';

const AddProperty = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'Apartment',
    bedrooms: '',
    bathrooms: '',
    area: '',
    amenities: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const submitData = new FormData();
    for (const key in formData) {
      submitData.append(key, formData[key]);
    }
    if (image) {
      submitData.append('image', image);
    }

    try {
      const response = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: submitData, // FormData sets the multipart/form-data header automatically
      });

      if (!response.ok) {
        throw new Error('Failed to add property');
      }

      const data = await response.json();
      console.log('Success:', data);
      navigate('/properties'); // Redirect to properties list after success
    } catch (err) {
      console.error(err);
      setError('Error adding property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-property-container">
      <div className="add-property-header">
        <h1>List Your Property</h1>
        <p>Fill in the details to add a new property to the Narayanam platform</p>
      </div>

      <form className="add-property-form" onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="title">Property Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Luxury Villa in Green Park" />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type">Property Type</label>
            <select id="type" name="type" value={formData.type} onChange={handleChange}>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Plot">Plot</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="price">Price (₹)</label>
            <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required placeholder="e.g. 5000000" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} required placeholder="e.g. Hitech City, Hyderabad" />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="bedrooms">Bedrooms</label>
            <input type="number" id="bedrooms" name="bedrooms" value={formData.bedrooms} onChange={handleChange} placeholder="e.g. 3" />
          </div>
          
          <div className="form-group">
            <label htmlFor="bathrooms">Bathrooms</label>
            <input type="number" id="bathrooms" name="bathrooms" value={formData.bathrooms} onChange={handleChange} placeholder="e.g. 2" />
          </div>

          <div className="form-group">
            <label htmlFor="area">Area (sqft)</label>
            <input type="number" id="area" name="area" value={formData.area} onChange={handleChange} required placeholder="e.g. 1500" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="amenities">Amenities (comma separated)</label>
          <input type="text" id="amenities" name="amenities" value={formData.amenities} onChange={handleChange} placeholder="e.g. Pool, Gym, Parking" />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} required placeholder="Describe the property in detail..."></textarea>
        </div>

        <div className="form-group file-upload-group">
          <label htmlFor="image">Property Image</label>
          <div className="file-upload-wrapper">
            <input type="file" id="image" name="image" accept="image/*" onChange={handleImageChange} className="file-input" />
            <div className="file-upload-custom">
              {image ? image.name : "Choose an image file..."}
            </div>
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Adding Property...' : 'Add Property'}
        </button>
      </form>
    </div>
  );
};

export default AddProperty;
