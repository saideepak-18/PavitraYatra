import React, { useState, useEffect } from 'react';
import { ShieldCheck, Plus, CheckCircle, Trash2, Edit3, Lock, LogOut, Sun, MapPin, Image as ImageIcon, X, Search, Filter, ChevronLeft, ChevronRight, AlertTriangle, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminPage = ({ onSelectTemple }) => {
  const { adminToken, adminUser, loginAdmin, logoutAdmin, saveTempleOverride, applyOverrides } = useAuth();
  
  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [temples, setTemples] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [previewLoaded, setPreviewLoaded] = useState(true);

  // Search, Filter & Pagination State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [stateFilter, setStateFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Form State
  const initialFormState = {
    name: '',
    state: '',
    city: '',
    address: '',
    deity_id: 'shiva',
    deity_name: 'Lord Shiva',
    architecture_style: 'Nagara Style',
    history_background: '',
    significance: '',
    cover_image: '',
    circuit_tags: ['12 Jyotirlingas'],
    opening_time: '05:00 AM',
    closing_time: '10:00 PM',
    entry_fee: 'Free Entry',
    dress_code: 'Traditional Indian attire required.',
    nearest_railway: '',
    nearest_airport: '',
    status: 'PUBLISHED'
  };

  const [formData, setFormData] = useState(initialFormState);
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, [adminToken]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        loginAdmin(data.token, data.user);
      } else {
        setLoginError(data.message || 'Invalid Admin Credentials');
      }
    } catch (err) {
      setLoginError('Server connection failed');
    }
  };

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/temples?status=ALL');
      const data = await res.json();
      if (data.success) {
        setTemples(applyOverrides(data.data));
      }

      const resS = await fetch('/api/circuits/stats');
      const dataS = await resS.json();
      if (dataS.success) setStats(dataS.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Filtered & Paginated Temples Computation
  const filteredTemples = temples.filter(t => {
    const matchesSearch = 
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.deity_name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesState = !stateFilter || t.state === stateFilter;

    return matchesSearch && matchesStatus && matchesState;
  });

  const totalPages = Math.ceil(filteredTemples.length / itemsPerPage) || 1;
  const paginatedTemples = filteredTemples.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const statesList = [...new Set(temples.map(t => t.state))].sort();

  const handleStartEdit = (temple) => {
    setEditingId(temple.id);
    setPreviewLoaded(true);
    setFormData({
      name: temple.name || '',
      state: temple.state || '',
      city: temple.city || '',
      address: temple.address || '',
      deity_id: temple.deity_id || 'shiva',
      deity_name: temple.deity_name || '',
      architecture_style: temple.architecture_style || '',
      history_background: temple.history_background || '',
      significance: temple.significance || '',
      cover_image: temple.cover_image || '',
      circuit_tags: temple.circuit_tags || [],
      opening_time: temple.darshan_info?.opening_time || '05:00 AM',
      closing_time: temple.darshan_info?.closing_time || '10:00 PM',
      entry_fee: temple.darshan_info?.entry_fee || 'Free Entry',
      dress_code: temple.darshan_info?.dress_code || 'Traditional attire required.',
      nearest_railway: temple.facilities?.nearest_railway || '',
      nearest_airport: temple.facilities?.nearest_airport || '',
      status: temple.status || 'PUBLISHED'
    });
    setShowAddForm(true);
    window.scrollTo({ top: 250, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setShowAddForm(false);
    setPreviewLoaded(true);
  };

  const handleApproveStatus = async (templeId, newStatus) => {
    try {
      const res = await fetch(`/api/admin/temples/${templeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTemple = async (templeId) => {
    if (!window.confirm('Are you sure you want to delete this temple record?')) return;
    try {
      const res = await fetch(`/api/admin/temples/${templeId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      });
      const data = await res.json();
      if (data.success) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveTemple = async (e) => {
    e.preventDefault();
    setFormMsg('');

    const payload = {
      name: formData.name,
      state: formData.state,
      city: formData.city,
      address: formData.address,
      deity_id: formData.deity_id,
      deity_name: formData.deity_name,
      architecture_style: formData.architecture_style,
      history_background: formData.history_background,
      significance: formData.significance,
      cover_image: formData.cover_image,
      circuit_tags: typeof formData.circuit_tags === 'string' ? formData.circuit_tags.split(',').map(s => s.trim()) : formData.circuit_tags,
      status: formData.status,
      darshan_info: {
        opening_time: formData.opening_time,
        closing_time: formData.closing_time,
        entry_fee: formData.entry_fee,
        dress_code: formData.dress_code,
        photography_allowed: false
      },
      facilities: {
        nearest_railway: formData.nearest_railway,
        nearest_airport: formData.nearest_airport
      }
    };

    try {
      let res, data;
      if (editingId) {
        res = await fetch(`/api/admin/temples/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
          },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/temples', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
          },
          body: JSON.stringify(payload)
        });
      }

      data = await res.json();
      if (data.success) {
        if (editingId) {
          saveTempleOverride(editingId, payload);
        } else if (data.data && data.data.id) {
          saveTempleOverride(data.data.id, payload);
        }
        setFormMsg(editingId ? '✓ Temple details and image URL saved successfully!' : '✓ New temple record created successfully!');
        // Update local state immediately
        await fetchAdminData();
        setTimeout(() => {
          handleCancelEdit();
        }, 1200);
      } else {
        setFormMsg(data.message || 'Error saving temple record');
      }
    } catch (err) {
      setFormMsg('Server connection error. Please verify backend is running.');
    }
  };

  if (!adminToken) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '500px' }}>
        <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', background: '#ffffff' }}>
          <div className="logo-icon" style={{ margin: '0 auto 1.25rem auto', width: '56px', height: '56px' }}>
            <Lock size={28} />
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary-crimson)', marginBottom: '0.5rem', fontWeight: '900' }}>
            Admin Portal
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Enter administrator credentials to manage temple catalog.
          </p>

          {loginError && (
            <div style={{ background: 'rgba(153, 27, 27, 0.1)', color: 'var(--secondary-crimson)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: '600' }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
                Username
              </label>
              <input 
                type="text" 
                className="search-input" 
                style={{ paddingLeft: '1rem' }} 
                required 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Enter admin username"
                autoComplete="off"
              />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
                Password
              </label>
              <input 
                type="password" 
                className="search-input" 
                style={{ paddingLeft: '1rem' }} 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter admin password"
                autoComplete="off"
              />
            </div>

            <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: '0.5rem' }}>
              Sign In to CMS Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      {/* Top Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Content Management System</span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: '900' }}>Temple Heritage Directory CMS</h1>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-gold" onClick={() => {
            if (showAddForm && !editingId) {
              setShowAddForm(false);
            } else {
              setEditingId(null);
              setFormData(initialFormState);
              setShowAddForm(true);
            }
          }}>
            <Plus size={18} /> {showAddForm && !editingId ? 'Close Form' : 'Add New Temple'}
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: '#ffffff' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--secondary-crimson)', fontWeight: '900' }}>{stats.total_temples || temples.length}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Total Temples in Database</p>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: '#ffffff' }}>
          <h3 style={{ fontSize: '2rem', color: '#16a34a', fontWeight: '900' }}>{stats.published_temples || temples.filter(t => t.status === 'PUBLISHED').length}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Published Shrines</p>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: '#ffffff' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--sacred-saffron)', fontWeight: '900' }}>{stats.pending_approvals || temples.filter(t => t.status === 'PENDING_APPROVAL').length}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Pending Verification</p>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: '#ffffff' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--primary-gold)', fontWeight: '900' }}>{stats.total_circuits || 4}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Active Circuits</p>
        </div>
      </div>

      {/* ADD / EDIT TEMPLE FORM */}
      {showAddForm && (
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '3rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', fontSize: '1.4rem', fontWeight: '800' }}>
              {editingId ? `Edit Temple Details: ${formData.name}` : 'Add New Temple Heritage Site'}
            </h3>
            <button className="btn btn-outline" style={{ padding: '0.3rem 0.6rem' }} onClick={handleCancelEdit}>
              <X size={16} /> Cancel
            </button>
          </div>

          {formMsg && (
            <div style={{ background: formMsg.startsWith('✓') ? 'rgba(22, 163, 74, 0.12)' : 'rgba(153, 27, 27, 0.1)', color: formMsg.startsWith('✓') ? '#16a34a' : 'var(--secondary-crimson)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '700' }}>
              {formMsg}
            </div>
          )}

          <form onSubmit={handleSaveTemple} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Temple Name *</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Kashi Vishwanath Temple" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Indian State *</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} required value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} placeholder="e.g. Uttar Pradesh" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>City / Location *</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} placeholder="e.g. Varanasi" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Deity Name & Tradition</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} value={formData.deity_name} onChange={(e) => setFormData({...formData, deity_name: e.target.value})} placeholder="e.g. Lord Shiva" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Architecture Style</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} value={formData.architecture_style} onChange={(e) => setFormData({...formData, architecture_style: e.target.value})} placeholder="e.g. Dravidian / Nagara Style" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>
                <ImageIcon size={14} color="var(--primary-gold)" /> Cover Image URL (Direct Photo Link) *
              </label>
              <input 
                type="text" 
                className="search-input" 
                style={{ paddingLeft: '1rem' }} 
                required 
                value={formData.cover_image} 
                onChange={(e) => {
                  setFormData({...formData, cover_image: e.target.value});
                  setPreviewLoaded(true);
                }} 
                placeholder="https://images.unsplash.com/... or https://..." 
              />
              <p style={{ fontSize: '0.75rem', color: 'var(--primary-gold)', marginTop: '0.35rem', fontWeight: '600' }}>
                💡 Tip: Right-click any image online and click <strong>"Copy Image Address"</strong>.
              </p>
            </div>

            {/* LIVE IMAGE PREVIEW BOX */}
            <div style={{ gridColumn: '1 / -1', background: '#faf7f2', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {formData.cover_image && (
                <img 
                  src={formData.cover_image} 
                  alt="Image Preview"
                  referrerPolicy="no-referrer"
                  style={{ width: '160px', height: '95px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: previewLoaded ? '2px solid #16a34a' : '2px solid #dc2626' }}
                  onLoad={() => setPreviewLoaded(true)}
                  onError={() => setPreviewLoaded(false)}
                />
              )}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--secondary-crimson)', fontWeight: '700', textTransform: 'uppercase' }}>Live Image Preview</span>
                  {formData.cover_image && (
                    previewLoaded ? (
                      <span className="badge badge-gold" style={{ background: 'rgba(22, 163, 74, 0.15)', color: '#16a34a', border: '1px solid #16a34a' }}>
                        <Check size={12} /> Image URL Valid
                      </span>
                    ) : (
                      <span className="badge badge-crimson" style={{ background: 'rgba(220, 38, 38, 0.15)', color: '#dc2626', border: '1px solid #dc2626' }}>
                        <AlertTriangle size={12} /> Image failed to load in browser
                      </span>
                    )
                  )}
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {previewLoaded ? 'Photo renders cleanly in browser. Click Save below to persist permanently.' : 'This image URL cannot be loaded by your browser (e.g. host blocks hotlinking or link is broken). Use an Unsplash or direct image link.'}
                </p>
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>History & Antiquity Background</label>
              <textarea 
                className="search-input" 
                style={{ padding: '0.75rem 1rem', height: '90px', resize: 'vertical' }} 
                value={formData.history_background} 
                onChange={(e) => setFormData({...formData, history_background: e.target.value})} 
                placeholder="Historical significance, builder dynasty, mythological background..." 
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Spiritual Significance</label>
              <textarea 
                className="search-input" 
                style={{ padding: '0.75rem 1rem', height: '70px', resize: 'vertical' }} 
                value={formData.significance} 
                onChange={(e) => setFormData({...formData, significance: e.target.value})} 
                placeholder="Religious importance, rituals, beliefs..." 
              />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Darshan Opening Time</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} value={formData.opening_time} onChange={(e) => setFormData({...formData, opening_time: e.target.value})} placeholder="e.g. 05:00 AM" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Darshan Closing Time</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} value={formData.closing_time} onChange={(e) => setFormData({...formData, closing_time: e.target.value})} placeholder="e.g. 10:00 PM" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Entry Fee / Passes</label>
              <input type="text" className="search-input" style={{ paddingLeft: '1rem' }} value={formData.entry_fee} onChange={(e) => setFormData({...formData, entry_fee: e.target.value})} placeholder="e.g. Free Entry" />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem', fontWeight: '700' }}>Status</label>
              <select className="search-select" style={{ paddingLeft: '1rem' }} value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="PUBLISHED">PUBLISHED (Visible to Public)</option>
                <option value="PENDING_APPROVAL">PENDING_APPROVAL (Draft)</option>
              </select>
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-gold" style={{ padding: '0.8rem 2rem' }}>
                <CheckCircle size={18} /> {editingId ? 'Save Changes to Database' : 'Publish Temple to Directory'}
              </button>
              <button type="button" className="btn btn-outline" onClick={handleCancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCH, FILTER & DIRECTORY TABLE */}
      <div className="glass-card" style={{ padding: '1.75rem', background: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h3 style={{ color: 'var(--secondary-crimson)', fontSize: '1.3rem', fontWeight: '800' }}>
            Temple Directory Catalog ({filteredTemples.length} Records)
          </h3>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: '220px' }}>
              <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="search-input" 
                style={{ padding: '0.45rem 0.75rem 0.45rem 2.2rem', fontSize: '0.85rem' }} 
                placeholder="Search temples..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>

            <select 
              className="search-select" 
              style={{ padding: '0.45rem 1rem', fontSize: '0.85rem', width: '150px' }}
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="ALL">All Statuses</option>
              <option value="PUBLISHED">Published</option>
              <option value="PENDING_APPROVAL">Pending Approval</option>
            </select>

            <select 
              className="search-select" 
              style={{ padding: '0.45rem 1rem', fontSize: '0.85rem', width: '150px' }}
              value={stateFilter}
              onChange={(e) => { setStateFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All States</option>
              {statesList.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--primary-gold)' }}>Loading records...</div>
        ) : filteredTemples.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No temples match the search or filter criteria.
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Temple Name</th>
                    <th>State & City</th>
                    <th>Deity</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedTemples.map(temple => (
                    <tr key={temple.id}>
                      <td style={{ width: '80px' }}>
                        <img 
                          src={temple.cover_image} 
                          alt={temple.name} 
                          referrerPolicy="no-referrer"
                          style={{ width: '70px', height: '48px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--glass-border)' }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </td>
                      <td>
                        <strong style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{temple.name}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{temple.architecture_style}</div>
                      </td>
                      <td>
                        <span style={{ color: 'var(--secondary-crimson)', fontWeight: '600', fontSize: '0.85rem' }}>
                          <MapPin size={12} style={{ display: 'inline', marginRight: '3px' }} />
                          {temple.city}, {temple.state}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{temple.deity_name}</span>
                      </td>
                      <td>
                        <span className={`badge ${temple.status === 'PUBLISHED' ? 'badge-gold' : 'badge-crimson'}`}>
                          {temple.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button 
                            className="btn btn-outline" 
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
                            onClick={() => handleStartEdit(temple)}
                            title="Edit Temple Record"
                          >
                            <Edit3 size={13} /> Edit
                          </button>

                          {temple.status === 'PENDING_APPROVAL' && (
                            <button 
                              className="btn btn-gold" 
                              style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}
                              onClick={() => handleApproveStatus(temple.id, 'PUBLISHED')}
                              title="Approve & Publish"
                            >
                              <CheckCircle size={13} /> Approve
                            </button>
                          )}

                          <button 
                            className="btn btn-outline" 
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem', color: 'var(--secondary-crimson)', borderColor: 'rgba(153, 27, 27, 0.3)' }}
                            onClick={() => handleDeleteTemple(temple.id)}
                            title="Delete Temple"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredTemples.length)} of {filteredTemples.length} shrines
                </span>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className="btn"
                      style={{
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.8rem',
                        background: currentPage === page ? 'var(--primary-gold)' : '#ffffff',
                        color: currentPage === page ? '#ffffff' : 'var(--text-main)',
                        border: '1px solid var(--glass-border)'
                      }}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
