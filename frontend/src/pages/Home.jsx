import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Search filter states
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const [locations, setLocations] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featRes, locRes] = await Promise.all([
          axios.get('http://localhost:5000/api/properties/featured'),
          axios.get('http://localhost:5000/api/locations')
        ]);
        setFeatured(featRes.data);
        setLocations(locRes.data);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // Build query parameters to pass to the properties page
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (type) params.append('type', type);
    if (priceRange) params.append('priceRange', priceRange);
    
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div>
      {/* Luxury Hero Banner */}
      <section className="hero">
        <span className="section-tag" style={{ color: 'var(--primary)' }}>Exclusive Real Estate Group</span>
        <h1 className="hero-title">Elevate Your Living <span>Experience.</span></h1>
        <p className="hero-desc">
          Narayanam Realestate is Rajasthan's premier brokerage matching discerning clients with exceptional, luxury residential villas and commercial plots in Jaipur.
        </p>
      </section>

      {/* Advanced search filter bar */}
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="filter-container">
          <form onSubmit={handleSearch} className="filter-grid">
            <div className="filter-group">
              <label>Location</label>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="">Choose Location...</option>
                {locations.map(loc => (
                  <option key={loc._id} value={loc.name}>{loc.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Property Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Select Type...</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Budget Level</label>
              <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                <option value="">Choose Budget...</option>
                <option value="0-10000000">Under ₹1 Crore</option>
                <option value="10000000-30000000">₹1 Cr - ₹3 Crore</option>
                <option value="30000000-50000000">₹3 Cr - ₹5 Crore</option>
                <option value="50000000-10000000000">₹5 Crore+</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ height: '48px', width: '100%' }}>
              Search Now
            </button>
          </form>
        </div>
      </div>

      {/* Rehomes-Style Services Section */}
      <section className="services-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag">Our Services</span>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-desc" style={{ margin: '0 auto 4rem' }}>
            Narayanam Group facilitates seamless, end-to-end luxury transactions with exceptional service standards.
          </p>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <h3>Exclusive Property Listing</h3>
              <p>Maximize your property value with our customized marketing campaigns and extensive high-net-worth network.</p>
            </div>

            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <h3>Bespoke Consultations</h3>
              <p>Our premier advisors offer in-depth portfolio consultations aligned with your investment objectives.</p>
            </div>

            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <h3>Premium Asset Acquisition</h3>
              <p>Find your luxury villa or premium commercial layout with dedicated guidance from sourcing to signing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="listings-section">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-tag">Featured Spaces</span>
          <h2 className="section-title">Luxurious Residences</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Handpicked signature properties representing the ultimate standard in craftsmanship and luxury design.
          </p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            Loading featured spaces...
          </div>
        ) : featured.length > 0 ? (
          <div className="property-grid">
            {featured.map(property => (
              <PropertyCard 
                key={property._id} 
                property={property} 
                onClick={() => setSelectedProperty(property)}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <h3>No featured listings available at the moment.</h3>
            <p>Ensure you have added some listings through your database APIs.</p>
          </div>
        )}
      </section>

      <PropertyDetailsModal 
        property={selectedProperty} 
        isOpen={!!selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />
    </div>
  );
};

export default Home;
