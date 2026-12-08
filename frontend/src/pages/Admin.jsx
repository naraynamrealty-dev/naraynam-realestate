import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('listings');
  
  // Data States
  const [properties, setProperties] = useState([]);
  const [locations, setLocations] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  
  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Add Property Form Modal State
  const [showAddPropModal, setShowAddPropModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [propLocation, setPropLocation] = useState('');
  const [type, setType] = useState('Villa');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [area, setArea] = useState('');
  const [tempImages, setTempImages] = useState([]);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCategory, setImgCategory] = useState('Front Elevation');
  const [imgDesc, setImgDesc] = useState('');
  const [amenities, setAmenities] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  
  // Add Location Form State
  const [newLocationName, setNewLocationName] = useState('');

  // Fetch Dashboard Data
  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };
      const [propRes, locRes, inqRes] = await Promise.all([
        axios.get('http://localhost:5000/api/properties'),
        axios.get('http://localhost:5000/api/locations'),
        axios.get('http://localhost:5000/api/inquiries', config)
      ]);
      setProperties(propRes.data);
      setLocations(locRes.data);
      setInquiries(inqRes.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Add Property
  const handleAddProperty = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const parsedAmenities = amenities ? amenities.split(',').map(item => item.trim()) : [];
      await axios.post('http://localhost:5000/api/properties', {
        title,
        description,
        price: Number(price),
        location: propLocation,
        type,
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        area: Number(area),
        images: tempImages.length > 0 ? tempImages : [{ 
          url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800', 
          category: 'Front Elevation', 
          description: 'Premium front elevation' 
        }],
        amenities: parsedAmenities,
        isFeatured
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Reset Form & Refresh
      setTitle('');
      setDescription('');
      setPrice('');
      setPropLocation('');
      setType('Villa');
      setBedrooms('');
      setBathrooms('');
      setArea('');
      setTempImages([]);
      setImgUrl('');
      setImgCategory('Front Elevation');
      setImgDesc('');
      setAmenities('');
      setIsFeatured(false);
      setShowAddPropModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error adding property listing.');
    }
  };

  // Handle Delete Property
  const handleDeleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/properties/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to delete property.');
    }
  };

  // Handle Add Location
  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newLocationName) return;
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/locations', { name: newLocationName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewLocationName('');
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error adding location (might already exist).');
    }
  };

  // Handle Delete Location
  const handleDeleteLocation = async (id) => {
    if (!window.confirm('Are you sure you want to delete this location?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/locations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to delete location.');
    }
  };

  const handleAddTempImage = () => {
    if (!imgUrl) {
      alert('Please enter an image URL.');
      return;
    }
    setTempImages([...tempImages, { url: imgUrl, category: imgCategory, description: imgDesc }]);
    setImgUrl('');
    setImgDesc('');
  };

  const handleRemoveTempImage = (idx) => {
    setTempImages(tempImages.filter((_, i) => i !== idx));
  };

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '80vh' }}>
        <div className="spinner"></div>
        Preparing Admin Portal...
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <span className="section-tag">Internal Console</span>
          <h1 className="section-title" style={{ marginBottom: '0.25rem' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage properties, dynamic system locations, and customer leads.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddPropModal(true)}>
          Add Property Listing
        </button>
      </div>

      {/* Error State */}
      {error && (
        <div style={{ padding: '1rem', backgroundColor: '#FDE8E8', color: '#E02424', borderRadius: 'var(--radius-sm)', marginBottom: '2rem', fontWeight: '500' }}>
          {error}
        </div>
      )}

      {/* Metrics Cards Ribbon */}
      <div style={styles.metricsGrid}>
        <div style={styles.metricCard}>
          <div style={styles.metricLabel}>Total Listings</div>
          <div style={styles.metricValue}>{properties.length}</div>
        </div>
        <div style={styles.metricCard}>
          <div style={styles.metricLabel}>System Locations</div>
          <div style={styles.metricValue}>{locations.length}</div>
        </div>
        <div style={styles.metricCard}>
          <div style={styles.metricLabel}>Inquiry Leads</div>
          <div style={styles.metricValue}>{inquiries.length}</div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div style={styles.tabBar}>
        <button 
          onClick={() => setActiveTab('listings')} 
          style={{ ...styles.tabButton, ...(activeTab === 'listings' ? styles.activeTabButton : {}) }}
        >
          Properties List
        </button>
        <button 
          onClick={() => setActiveTab('locations')} 
          style={{ ...styles.tabButton, ...(activeTab === 'locations' ? styles.activeTabButton : {}) }}
        >
          Manage Locations
        </button>
        <button 
          onClick={() => setActiveTab('inquiries')} 
          style={{ ...styles.tabButton, ...(activeTab === 'inquiries' ? styles.activeTabButton : {}) }}
        >
          Customer Leads ({inquiries.length})
        </button>
      </div>

      {/* Tab Panels */}
      <div style={styles.panelContainer}>
        {/* Listings Tab */}
        {activeTab === 'listings' && (
          <div>
            {properties.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Property</th>
                      <th style={styles.th}>Type</th>
                      <th style={styles.th}>Location</th>
                      <th style={styles.th}>Price</th>
                      <th style={styles.th}>Featured</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map(p => (
                      <tr key={p._id} style={styles.tr}>
                        <td style={styles.td}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <img 
                              src={p.images && p.images[0] ? p.images[0] : 'https://via.placeholder.com/60'} 
                              alt="" 
                              style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                            />
                            <span style={{ fontWeight: '600' }}>{p.title}</span>
                          </div>
                        </td>
                        <td style={styles.td}>{p.type}</td>
                        <td style={styles.td}>{p.location}</td>
                        <td style={styles.td}>₹{p.price.toLocaleString('en-IN')}</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, ...(p.isFeatured ? styles.badgeFeatured : styles.badgeRegular) }}>
                            {p.isFeatured ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <button 
                            onClick={() => handleDeleteProperty(p._id)} 
                            style={styles.deleteButton}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                <h3>No properties found. Add your first listing now.</h3>
              </div>
            )}
          </div>
        )}

        {/* Locations Tab */}
        {activeTab === 'locations' && (
          <div style={styles.twoColumnGrid}>
            <div style={styles.cardBlock}>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Add New Location</h3>
              <form onSubmit={handleAddLocation} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={styles.label}>Location / Locality Name</label>
                  <input 
                    type="text" 
                    value={newLocationName} 
                    onChange={(e) => setNewLocationName(e.target.value)} 
                    placeholder="e.g. Raja Park"
                    required
                    style={styles.input}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  Create Location
                </button>
              </form>
            </div>

            <div style={styles.cardBlock}>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Current Locations</h3>
              {locations.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {locations.map(loc => (
                    <div key={loc._id} style={styles.locationListItem}>
                      <span>{loc.name}</span>
                      <button onClick={() => handleDeleteLocation(loc._id)} style={styles.deleteLink}>Delete</button>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No locations registered in system.</p>
              )}
            </div>
          </div>
        )}

        {/* Inquiries / Customer Leads Tab */}
        {activeTab === 'inquiries' && (
          <div>
            {inquiries.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Phone</th>
                      <th style={styles.th}>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map(inq => (
                      <tr key={inq._id} style={styles.tr}>
                        <td style={styles.td}>{new Date(inq.createdAt).toLocaleDateString()}</td>
                        <td style={{ ...styles.td, fontWeight: '600' }}>{inq.name}</td>
                        <td style={styles.td}>{inq.email}</td>
                        <td style={styles.td}>{inq.phone || 'N/A'}</td>
                        <td style={{ ...styles.td, maxWidth: '300px', whiteSpace: 'normal' }}>{inq.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                <h3>No inquiries submitted yet.</h3>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Property Modal */}
      {showAddPropModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <button onClick={() => setShowAddPropModal(false)} style={styles.closeBtn}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', textAlign: 'center' }}>
              Add Listing
            </h3>

            <form onSubmit={handleAddProperty} style={styles.formGrid}>
              <div style={styles.formGroupFull}>
                <label style={styles.label}>Listing Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Royal Raj Villa"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Price (₹)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                  placeholder="e.g. 15000000"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Area (sqft)</label>
                <input 
                  type="number" 
                  value={area} 
                  onChange={(e) => setArea(e.target.value)} 
                  placeholder="e.g. 3200"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Property Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} style={styles.select}>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Location / Locality</label>
                <select value={propLocation} onChange={(e) => setPropLocation(e.target.value)} required style={styles.select}>
                  <option value="">Choose System Location...</option>
                  {locations.map(loc => (
                    <option key={loc._id} value={loc.name}>{loc.name}</option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Bedrooms</label>
                <input 
                  type="number" 
                  value={bedrooms} 
                  onChange={(e) => setBedrooms(e.target.value)} 
                  placeholder="e.g. 4"
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroupHalf}>
                <label style={styles.label}>Bathrooms</label>
                <input 
                  type="number" 
                  value={bathrooms} 
                  onChange={(e) => setBathrooms(e.target.value)} 
                  placeholder="e.g. 4"
                  style={styles.input}
                />
              </div>

              <div style={{ ...styles.formGroupFull, border: '1px dashed var(--border)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', backgroundColor: '#F9FAFB', marginTop: '0.5rem' }}>
                <h4 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)', marginBottom: '1rem', fontWeight: 'bold' }}>
                  Property Image Manager ({tempImages.length} added)
                </h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <label style={{ fontSize: '0.6875rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Photo URL</label>
                    <input 
                      type="url" 
                      value={imgUrl} 
                      onChange={(e) => setImgUrl(e.target.value)} 
                      placeholder="Paste photo image URL..."
                      style={styles.input}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <label style={{ fontSize: '0.6875rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Room Category</label>
                    <select 
                      value={imgCategory} 
                      onChange={(e) => setImgCategory(e.target.value)} 
                      style={styles.select}
                    >
                      <option value="Front Elevation">Front Elevation</option>
                      <option value="Living Room">Living Room</option>
                      <option value="Kitchen">Kitchen</option>
                      <option value="Bedroom">Bedroom</option>
                      <option value="Hall">Hall</option>
                      <option value="Porch">Porch</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.6875rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Photo / Room Description</label>
                  <input 
                    type="text"
                    value={imgDesc} 
                    onChange={(e) => setImgDesc(e.target.value)} 
                    placeholder="e.g. Spacious bedroom featuring premium woodwork and balcony access."
                    style={styles.input}
                  />
                </div>

                <button 
                  type="button" 
                  onClick={handleAddTempImage} 
                  className="btn btn-secondary" 
                  style={{ width: '100%', padding: '0.6rem', fontSize: '0.75rem', marginBottom: '1rem', height: '36px' }}
                >
                  + Add Photo to Listing
                </button>

                {/* Previews Table */}
                {tempImages.length > 0 && (
                  <div style={{ maxHeight: '180px', overflowY: 'auto', border: '1px solid var(--border)', borderRadius: '4px', backgroundColor: 'var(--surface)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', backgroundColor: '#F3F4F6' }}>
                          <th style={{ padding: '0.5rem' }}>Preview</th>
                          <th style={{ padding: '0.5rem' }}>Category</th>
                          <th style={{ padding: '0.5rem' }}>Description</th>
                          <th style={{ padding: '0.5rem', textAlign: 'center' }}>Remove</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tempImages.map((img, idx) => (
                          <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ padding: '0.5rem' }}>
                              <img src={img.url} alt="" style={{ width: '40px', height: '30px', objectFit: 'cover', borderRadius: '2px' }} />
                            </td>
                            <td style={{ padding: '0.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{img.category}</td>
                            <td style={{ padding: '0.5rem', color: 'var(--text-muted)', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{img.description || 'No description'}</td>
                            <td style={{ padding: '0.5rem', textAlign: 'center' }}>
                              <button 
                                type="button" 
                                onClick={() => handleRemoveTempImage(idx)} 
                                style={{ background: 'none', border: 'none', color: '#E02424', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
                              >
                                &times;
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div style={styles.formGroupFull}>
                <label style={styles.label}>Amenities (Comma-separated)</label>
                <input 
                  type="text" 
                  value={amenities} 
                  onChange={(e) => setAmenities(e.target.value)} 
                  placeholder="e.g. Pool, Garden, Security, Gym"
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroupFull}>
                <label style={styles.descriptionLabel}>Description</label>
                <textarea 
                  rows="3" 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="Detailed description of the listing..."
                  required
                  style={{ ...styles.input, resize: 'none' }}
                />
              </div>

              <div style={{ ...styles.formGroupFull, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  id="featured" 
                  checked={isFeatured} 
                  onChange={(e) => setIsFeatured(e.target.checked)} 
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="featured" style={{ fontWeight: '600', cursor: 'pointer', fontSize: '0.9375rem' }}>
                  Mark as Exclusive / Featured Listing
                </label>
              </div>

              <div style={{ ...styles.formGroupFull, marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Submit Listing
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddPropModal(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginBottom: '4rem',
  },
  metricCard: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  metricLabel: {
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
    marginBottom: '0.5rem',
  },
  metricValue: {
    fontSize: '2.5rem',
    fontWeight: '800',
    fontFamily: 'var(--font-serif)',
    color: 'var(--secondary)',
  },
  tabBar: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    gap: '2rem',
    marginBottom: '3rem',
    overflowX: 'auto',
  },
  tabButton: {
    background: 'none',
    border: 'none',
    paddingBottom: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    transition: 'var(--transition)',
    whiteSpace: 'nowrap',
  },
  activeTabButton: {
    color: 'var(--primary)',
    borderBottomColor: 'var(--primary)',
  },
  panelContainer: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '2.5rem',
    boxShadow: 'var(--shadow-sm)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '0.9375rem',
  },
  th: {
    padding: '1.25rem 1rem',
    borderBottom: '2px solid var(--border)',
    fontWeight: '700',
    textTransform: 'uppercase',
    fontSize: '0.75rem',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
  },
  tr: {
    borderBottom: '1px solid var(--border)',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '1.25rem 1rem',
    color: 'var(--text-main)',
    verticalAlign: 'middle',
  },
  badge: {
    padding: '0.25rem 0.6rem',
    fontSize: '0.75rem',
    fontWeight: '700',
    borderRadius: '2px',
    textTransform: 'uppercase',
  },
  badgeFeatured: {
    backgroundColor: 'rgba(228, 168, 83, 0.15)',
    color: 'var(--primary-hover)',
  },
  badgeRegular: {
    backgroundColor: '#F3F4F6',
    color: 'var(--text-muted)',
  },
  deleteButton: {
    background: 'none',
    border: '1px solid #FDE8E8',
    color: '#E02424',
    padding: '0.4rem 0.8rem',
    borderRadius: '2px',
    cursor: 'pointer',
    fontSize: '0.8125rem',
    fontWeight: '600',
    transition: 'var(--transition)',
  },
  twoColumnGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '3rem',
  },
  cardBlock: {
    display: 'flex',
    flexDirection: 'column',
  },
  locationListItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.875rem 1.25rem',
    backgroundColor: '#F8F9FB',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    fontWeight: '500',
  },
  deleteLink: {
    background: 'none',
    border: 'none',
    color: '#E02424',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.875rem',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 22, 26, 0.7)',
    backdropFilter: 'blur(5px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '1.5rem',
  },
  modal: {
    backgroundColor: 'var(--surface)',
    borderRadius: 'var(--radius-sm)',
    padding: '3rem',
    maxWidth: '700px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: 'var(--shadow-lg)',
    position: 'relative',
    border: '1px solid var(--border)',
  },
  closeBtn: {
    position: 'absolute',
    top: '1.25rem',
    right: '1.25rem',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.25rem',
  },
  formGroupFull: {
    gridColumn: 'span 2',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  formGroupHalf: {
    gridColumn: 'span 1',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
  },
  descriptionLabel: {
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
    marginTop: '0.5rem',
  },
  input: {
    padding: '0.875rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: '#F8F9FB',
    outline: 'none',
    fontWeight: '500',
    transition: 'var(--transition)',
  },
  select: {
    padding: '0.875rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: '#F8F9FB',
    outline: 'none',
    fontWeight: '500',
    transition: 'var(--transition)',
    height: '48px',
  }
};

export default Admin;
