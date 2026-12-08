import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter input states
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [priceRange, setPriceRange] = useState(searchParams.get('priceRange') || '');

  const [locations, setLocations] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const fetchPropertiesAndLocations = async () => {
      try {
        const [propRes, locRes] = await Promise.all([
          axios.get('http://localhost:5000/api/properties'),
          axios.get('http://localhost:5000/api/locations')
        ]);
        setProperties(propRes.data);
        setLocations(locRes.data);
      } catch (err) {
        console.error('Error fetching properties and locations:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPropertiesAndLocations();
  }, []);

  // Filter and sort effect
  useEffect(() => {
    let result = [...properties];

    // Location Filter
    if (location) {
      result = result.filter(
        (p) => p.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Property Type Filter
    if (type) {
      result = result.filter(
        (p) => p.type.toLowerCase() === type.toLowerCase()
      );
    }

    // Budget Level Filter
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    setFilteredProperties(result);
  }, [properties, location, type, priceRange]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    // Update URL query parameters
    const params = {};
    if (location) params.location = location;
    if (type) params.type = type;
    if (priceRange) params.priceRange = priceRange;
    setSearchParams(params);
  };

  const handleReset = () => {
    setLocation('');
    setType('');
    setPriceRange('');
    setSearchParams({});
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">Exquisite Catalogue</span>
        <h1 className="section-title">All Premium Properties</h1>
        <p className="section-desc" style={{ margin: '0 auto' }}>
          Explore our curated catalogue of premium estates, heritage-style villas, and prime commercial plots across Jaipur.
        </p>
      </div>

      {/* Interactive Filter Bar */}
      <div className="filter-container" style={{ margin: '0 auto 4rem', border: '1px solid var(--border)' }}>
        <form onSubmit={handleFilterSubmit} className="filter-grid">
          <div className="filter-group">
            <label>Location</label>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc._id} value={loc.name}>{loc.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Property Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Plot">Plot</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Budget Level</label>
            <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
              <option value="">All Budgets</option>
              <option value="0-10000000">Under ₹1 Crore</option>
              <option value="10000000-30000000">₹1 Cr - ₹3 Crore</option>
              <option value="30000000-50000000">₹3 Cr - ₹5 Crore</option>
              <option value="50000000-10000000000">₹5 Crore+</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-primary" style={{ height: '48px', flex: 2 }}>
              Apply
            </button>
            <button type="button" onClick={handleReset} className="btn btn-secondary" style={{ height: '48px', flex: 1, padding: '0 1rem' }}>
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Listing Content */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Searching matching spaces...
        </div>
      ) : filteredProperties.length > 0 ? (
        <div className="property-grid" style={{ marginBottom: '6rem' }}>
          {filteredProperties.map((property) => (
            <PropertyCard 
              key={property._id} 
              property={property} 
              onClick={() => setSelectedProperty(property)}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', margin: '6rem auto', maxWidth: '500px' }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5" style={{ marginBottom: '1.5rem' }}>
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>No Listings Found</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            No properties match your current search criteria. Try modifying your filters or resetting the form.
          </p>
          <button onClick={handleReset} className="btn btn-primary">
            Reset Filters
          </button>
        </div>
      )}

      <PropertyDetailsModal 
        property={selectedProperty} 
        isOpen={!!selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />
    </div>
  );
};

export default Properties;
