import React, { useState, useEffect } from 'react';
import { TempleCard } from '../components/TempleCard';
import { Compass, Filter, MapPin, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ExplorePage = ({ onSelectTemple }) => {
  const { applyOverrides } = useAuth();
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDeity, setSelectedDeity] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Complete list of all 28 Indian States & 8 Union Territories
  const statesList = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 
    'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 
    'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 
    'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 
    'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  useEffect(() => {
    fetchFilteredTemples();
  }, [selectedState, selectedDeity, selectedStyle, searchQuery]);

  const fetchFilteredTemples = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedState) params.append('state', selectedState);
      if (selectedDeity) params.append('deity', selectedDeity);
      if (searchQuery) params.append('q', searchQuery);

      const res = await fetch(`/api/temples?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        let results = applyOverrides(data.data);
        if (selectedStyle) {
          results = results.filter(t => t.architecture_style?.toLowerCase().includes(selectedStyle.toLowerCase()));
        }
        setTemples(results);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.6rem', marginBottom: '0.5rem', fontWeight: '900' }}>
          Explore India's Sacred Shrines
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          Browse temples state-wise across all 36 Indian States & UTs, by deity traditions, or architectural styles.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--secondary-crimson)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
              Search Keywords
            </label>
            <input 
              type="text" 
              className="search-input" 
              style={{ paddingLeft: '1rem' }} 
              placeholder="Search temple name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--secondary-crimson)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
              Select Indian State / UT
            </label>
            <select 
              className="search-select" 
              style={{ paddingLeft: '1rem' }}
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
            >
              <option value="">All States & UTs ({statesList.length})</option>
              {statesList.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--secondary-crimson)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
              Deity Tradition
            </label>
            <select 
              className="search-select" 
              style={{ paddingLeft: '1rem' }}
              value={selectedDeity}
              onChange={(e) => setSelectedDeity(e.target.value)}
            >
              <option value="">All Deities</option>
              <option value="shiva">Lord Shiva (Shaivism)</option>
              <option value="vishnu">Lord Vishnu (Vaishnavism)</option>
              <option value="shakti">Goddess Shakti (Shaktism)</option>
              <option value="ganesha">Lord Ganesha</option>
              <option value="surya">Lord Surya</option>
              <option value="sai-baba">Shirdi Sai Baba</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--secondary-crimson)', display: 'block', marginBottom: '0.4rem', fontWeight: '700' }}>
              Architecture Style
            </label>
            <select 
              className="search-select" 
              style={{ paddingLeft: '1rem' }}
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
            >
              <option value="">All Architecture Styles</option>
              <option value="Dravidian">Dravidian Style (South India)</option>
              <option value="Nagara">Nagara Style (North India)</option>
              <option value="Kalinga">Kalinga Architecture (Odisha)</option>
              <option value="Himalayan">Himalayan Stone Masonry</option>
              <option value="Sikh">Sikh Architecture</option>
              <option value="Maru-Gurjara">Maru-Gurjara Marble Carvings</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Found {temples.length} Temple Heritage Sites</h3>
        {(selectedState || selectedDeity || selectedStyle || searchQuery) && (
          <button 
            className="btn btn-outline" 
            style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}
            onClick={() => {
              setSelectedState('');
              setSelectedDeity('');
              setSelectedStyle('');
              setSearchQuery('');
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--primary-gold)', fontWeight: '600' }}>
          Loading temple catalog...
        </div>
      ) : temples.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h3 style={{ color: 'var(--secondary-crimson)' }}>No Temples Found</h3>
          <p style={{ color: 'var(--text-muted)' }}>No temples listed for this filter.</p>
        </div>
      ) : (
        <div className="temple-grid">
          {temples.map(temple => (
            <TempleCard key={temple.id} temple={temple} onSelectTemple={onSelectTemple} />
          ))}
        </div>
      )}
    </div>
  );
};
