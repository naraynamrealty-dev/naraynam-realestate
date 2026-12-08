import React from 'react';

const PropertyCard = ({ property, onClick }) => {
  const imageUrl = property.images && property.images.length > 0 
    ? (typeof property.images[0] === 'object' ? property.images[0].url : property.images[0]) 
    : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800';

  return (
    <div className="property-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="property-image-wrapper">
        <img src={imageUrl} alt={property.title} className="property-image" />
        <span className={`property-badge ${property.isFeatured ? 'featured' : ''}`}>
          {property.isFeatured ? 'Exclusive' : 'For Sale'}
        </span>
      </div>
      <div className="property-content">
        <div className="property-meta-top">
          <span className="property-type">{property.type}</span>
          <span className="property-price">₹{property.price.toLocaleString('en-IN')}</span>
        </div>
        <h3 className="property-title">
          <a href="#">{property.title}</a>
        </h3>
        <div className="property-location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          {property.location}
        </div>
        <div className="property-specs">
          <div className="spec-item" title="Bedrooms">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 4v16M2 8h20M22 4v16M2 18h20M6 8v5M18 8v5M6 13h12"></path>
            </svg>
            <span>{property.bedrooms || 0} Beds</span>
          </div>
          <div className="spec-item" title="Bathrooms">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6H20V18H9zM9 14h11M14 6v12"></path>
            </svg>
            <span>{property.bathrooms || 0} Baths</span>
          </div>
          <div className="spec-item" title="Area (sqft)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
              <line x1="15" y1="3" x2="15" y2="21"></line>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="3" y1="15" x2="21" y2="15"></line>
            </svg>
            <span>{property.area} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
