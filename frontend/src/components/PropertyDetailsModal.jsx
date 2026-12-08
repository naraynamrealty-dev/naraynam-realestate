import React, { useState } from 'react';
import axios from 'axios';

const PropertyDetailsModal = ({ property, isOpen, onClose }) => {
  if (!isOpen || !property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Inquiry Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(`I am interested in inquiring about "${property.title}" located in ${property.location}.`);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Normalize images to always be an array of objects
  const normalizedImages = property.images && property.images.length > 0
    ? property.images.map(img => (typeof img === 'object' ? img : { url: img, category: 'Other', description: 'Premium view' }))
    : [{ url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800', category: 'Other', description: 'Premium view' }];

  // Dynamic Categories available
  const availableCategories = ['All', ...new Set(normalizedImages.map(img => img.category))];

  // Filtered list
  const filteredImages = selectedCategory === 'All'
    ? normalizedImages
    : normalizedImages.filter(img => img.category === selectedCategory);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveImageIndex(0);
  };

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/inquiries', {
        name,
        email,
        phone,
        message
      });
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      console.error(err);
      setError('Inquiry submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* Close Button */}
        <button onClick={onClose} style={styles.closeBtn} aria-label="Close details">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div style={styles.grid}>
          {/* Left Column: Visuals & Image Carousel */}
          <div style={styles.leftCol}>
            {/* Category Filter Tabs */}
            <div style={styles.categoryTabRow}>
              {availableCategories.map((cat, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleCategoryChange(cat)}
                  style={{
                    ...styles.categoryTabBtn,
                    ...(selectedCategory === cat ? styles.categoryTabActive : {})
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Main Featured Preview Image */}
            <div style={styles.mainImageWrapper}>
              {filteredImages.length > 0 ? (
                <img 
                  src={filteredImages[activeImageIndex]?.url} 
                  alt={property.title} 
                  style={styles.mainImage} 
                />
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
                  No photos in this category
                </div>
              )}
              <span style={styles.badge}>{property.type}</span>
            </div>

            {/* Photo / Room Description Overlay */}
            {filteredImages.length > 0 && filteredImages[activeImageIndex]?.description && (
              <div style={styles.imageDescBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: '0.125rem' }}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <span>{filteredImages[activeImageIndex].description}</span>
              </div>
            )}
            
            {/* Thumbnail Row */}
            {filteredImages.length > 1 && (
              <div style={styles.thumbnailRow}>
                {filteredImages.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImageIndex(idx)}
                    style={{ 
                      ...styles.thumbnailBtn, 
                      ...(activeImageIndex === idx ? styles.thumbnailActive : {}) 
                    }}
                  >
                    <img src={img.url} alt="" style={styles.thumbnailImg} />
                  </button>
                ))}
              </div>
            )}
            
            {/* Amenities Section */}
            {property.amenities && property.amenities.length > 0 && (
              <div style={{ marginTop: '2.5rem' }}>
                <h4 style={styles.sectionTitle}>Exclusive Features</h4>
                <div style={styles.amenitiesGrid}>
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} style={styles.amenityPill}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" style={{ flexShrink: 0 }}>
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Information & Inline Inquiry */}
          <div style={styles.rightCol}>
            <div>
              <span className="section-tag" style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Signature Space</span>
              <h2 style={styles.title}>{property.title}</h2>
              <div style={styles.price}>₹{property.price.toLocaleString('en-IN')}</div>
              
              <div style={styles.location}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>{property.location}</span>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div style={styles.specsGrid}>
              <div style={styles.specBox}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M2 4v16M2 8h20M22 4v16M2 18h20M6 8v5M18 8v5M6 13h12"></path>
                </svg>
                <div style={styles.specVal}>{property.bedrooms || 0}</div>
                <div style={styles.specLabel}>Bedrooms</div>
              </div>
              
              <div style={styles.specBox}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M9 6H20V18H9zM9 14h11M14 6v12"></path>
                </svg>
                <div style={styles.specVal}>{property.bathrooms || 0}</div>
                <div style={styles.specLabel}>Bathrooms</div>
              </div>

              <div style={styles.specBox}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="3" x2="9" y2="21"></line>
                  <line x1="15" y1="3" x2="15" y2="21"></line>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="3" y1="15" x2="21" y2="15"></line>
                </svg>
                <div style={styles.specVal}>{property.area}</div>
                <div style={styles.specLabel}>Sq. Feet</div>
              </div>
            </div>

            {/* Description */}
            <div style={{ margin: '2rem 0' }}>
              <h4 style={styles.sectionTitle}>Overview</h4>
              <p style={styles.desc}>{property.description}</p>
            </div>

            {/* Integrated Inquiry Card */}
            <div style={styles.inquiryCard}>
              <h4 style={{ ...styles.sectionTitle, marginBottom: '0.25rem' }}>Consult Brokerage</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>Send a direct request to our C-Scheme premier consulting office.</p>
              
              {success ? (
                <div style={styles.successBlock}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" style={{ marginRight: '0.5rem' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Inquiry Sent successfully! We will connect soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} style={styles.inqForm}>
                  {error && <div style={styles.errorAlert}>{error}</div>}
                  <div style={styles.inqFormGrid}>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      placeholder="Your Name" 
                      required 
                      style={styles.inqInput}
                    />
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="Email Address" 
                      required 
                      style={styles.inqInput}
                    />
                    <input 
                      type="tel" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      placeholder="Phone Number" 
                      style={{ ...styles.inqInput, gridColumn: 'span 2' }}
                    />
                    <textarea 
                      rows="2" 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)} 
                      required 
                      style={{ ...styles.inqInput, gridColumn: 'span 2', resize: 'none' }}
                    />
                  </div>
                  <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', height: '44px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {submitting ? 'Sending Request...' : 'Send Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  categoryTabRow: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
    overflowX: 'auto',
    paddingBottom: '0.25rem',
  },
  categoryTabBtn: {
    background: 'none',
    border: '1px solid var(--border)',
    padding: '0.4rem 1rem',
    fontSize: '0.8125rem',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '600',
    color: 'var(--text-muted)',
    transition: 'var(--transition)',
    whiteSpace: 'nowrap',
  },
  categoryTabActive: {
    backgroundColor: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: 'var(--dark-bg)',
  },
  imageDescBox: {
    marginTop: '1rem',
    padding: '1rem 1.25rem',
    backgroundColor: '#F8F9FB',
    borderLeft: '4px solid var(--primary)',
    borderRadius: '4px',
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'flex-start',
    lineHeight: '1.5',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 22, 26, 0.85)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '2rem',
  },
  modal: {
    backgroundColor: 'var(--surface)',
    borderRadius: 'var(--radius-sm)',
    padding: '3rem',
    maxWidth: '1100px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: 'var(--shadow-lg)',
    position: 'relative',
    border: '1px solid var(--border)',
  },
  closeBtn: {
    position: 'absolute',
    top: '1.5rem',
    right: '1.5rem',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    transition: 'color 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
    gap: '3.5rem',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  mainImageWrapper: {
    position: 'relative',
    height: '400px',
    borderRadius: 'var(--radius-sm)',
    overflow: 'hidden',
    border: '1px solid var(--border)',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  badge: {
    position: 'absolute',
    top: '1.25rem',
    left: '1.25rem',
    padding: '0.35rem 0.85rem',
    backgroundColor: 'var(--primary)',
    color: 'var(--dark-bg)',
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderRadius: '2px',
  },
  thumbnailRow: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: '1rem',
    overflowX: 'auto',
    paddingBottom: '0.5rem',
  },
  thumbnailBtn: {
    width: '80px',
    height: '60px',
    borderRadius: '2px',
    overflow: 'hidden',
    border: '2px solid transparent',
    cursor: 'pointer',
    padding: 0,
    backgroundColor: 'transparent',
    transition: 'var(--transition)',
    flexShrink: 0,
  },
  thumbnailActive: {
    borderColor: 'var(--primary)',
    transform: 'scale(0.95)',
  },
  thumbnailImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '2.5rem',
    fontFamily: 'var(--font-serif)',
    color: 'var(--secondary)',
    marginBottom: '0.5rem',
  },
  price: {
    fontSize: '2.25rem',
    fontFamily: 'var(--font-serif)',
    fontWeight: '800',
    color: 'var(--primary-hover)',
    marginBottom: '1rem',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-muted)',
    fontSize: '0.9375rem',
    marginBottom: '2rem',
  },
  specsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    marginBottom: '2rem',
  },
  specBox: {
    padding: '1.25rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#F8F9FB',
  },
  specVal: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--secondary)',
    margin: '0.5rem 0 0.125rem',
  },
  specLabel: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--secondary)',
    marginBottom: '1rem',
  },
  desc: {
    color: 'var(--text-muted)',
    lineHeight: '1.7',
    fontSize: '0.9375rem',
  },
  amenitiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '1rem',
  },
  amenityPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 0.75rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.875rem',
    backgroundColor: '#F8F9FB',
    fontWeight: '500',
  },
  inquiryCard: {
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '2rem',
    backgroundColor: '#1E242E',
    color: 'var(--text-light)',
    boxShadow: 'var(--shadow-md)',
  },
  inqForm: {
    display: 'flex',
    flexDirection: 'column',
  },
  inqFormGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.75rem',
  },
  inqInput: {
    padding: '0.75rem 1rem',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'var(--text-light)',
    outline: 'none',
    fontSize: '0.875rem',
    transition: 'var(--transition)',
  },
  successBlock: {
    padding: '1rem',
    backgroundColor: 'rgba(228, 168, 83, 0.15)',
    color: 'var(--primary)',
    borderRadius: 'var(--radius-sm)',
    display: 'flex',
    alignItems: 'center',
    fontWeight: '500',
    fontSize: '0.875rem',
  },
  errorAlert: {
    padding: '0.75rem 1rem',
    backgroundColor: '#7A1C1C',
    color: '#FDE8E8',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '1rem',
    fontSize: '0.8125rem',
  }
};

export default PropertyDetailsModal;
