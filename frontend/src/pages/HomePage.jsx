import React, { useState, useEffect } from 'react';
import { HeroSearch } from '../components/HeroSearch';
import { TempleCard } from '../components/TempleCard';
import { InteractiveMap } from '../components/InteractiveMap';
import { Sun, MapPin, Landmark, ArrowRight, Compass, ShieldCheck, Award, Layers, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const HomePage = ({ onSelectTemple, setActivePage }) => {
  const { applyOverrides } = useAuth();
  const [temples, setTemples] = useState([]);
  const [circuits, setCircuits] = useState([]);
  const [stats, setStats] = useState({ total_temples: 17, total_states: 12, total_circuits: 4 });
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDeity, setSelectedDeity] = useState('');
  const [selectedCircuit, setSelectedCircuit] = useState('');
  const [filterOptions, setFilterOptions] = useState({ states: [], cities: [] });

  useEffect(() => {
    fetchTemples();
    fetchCircuitsAndStats();
  }, [searchTerm, selectedState, selectedDeity, selectedCircuit]);

  const fetchTemples = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (searchTerm) queryParams.append('q', searchTerm);
      if (selectedState) queryParams.append('state', selectedState);
      if (selectedDeity) queryParams.append('deity', selectedDeity);
      if (selectedCircuit) queryParams.append('circuit', selectedCircuit);

      const res = await fetch(`/api/temples?${queryParams.toString()}`);
      const data = await res.json();

      if (data.success) {
        setTemples(applyOverrides(data.data));
        if (data.filterOptions) {
          setFilterOptions(data.filterOptions);
        }
      }
    } catch (err) {
      console.error('Error fetching temples:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCircuitsAndStats = async () => {
    try {
      const resC = await fetch('/api/circuits');
      const dataC = await resC.json();
      if (dataC.success) setCircuits(dataC.data);

      const resS = await fetch('/api/circuits/stats');
      const dataS = await resS.json();
      if (dataS.success) setStats(dataS.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedState('');
    setSelectedDeity('');
    setSelectedCircuit('');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-tag">
            <Sun size={16} color="var(--primary-gold)" /> Authentic Temple Heritage & Visitor Guidelines Portal
          </div>
          <h1 className="hero-title">
            Discover India's Sacred <span>Temple Heritage & Circuits</span>
          </h1>
          <p className="hero-subtitle">
            Explore authentic history, daily Darshan timings, Aarti schedules, festival dates, and visitor guidelines for ancient temples and holy pilgrimage routes across all Indian states.
          </p>

          <HeroSearch 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedState={selectedState}
            setSelectedState={setSelectedState}
            selectedDeity={selectedDeity}
            setSelectedDeity={setSelectedDeity}
            selectedCircuit={selectedCircuit}
            setSelectedCircuit={setSelectedCircuit}
            filterOptions={filterOptions}
            onResetFilters={handleResetFilters}
          />
        </div>
      </section>

      {/* KPI Stats Strip */}
      <div className="container" style={{ marginBottom: '3.5rem' }}>
        <div className="glass-card" style={{ padding: '1.75rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          <div>
            <h3 style={{ fontSize: '2.4rem', color: 'var(--secondary-crimson)', fontWeight: '900' }}>{stats.total_temples}+</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>Sacred Shrines Listed</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.4rem', color: 'var(--sacred-saffron)', fontWeight: '900' }}>{stats.total_states}+</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>Indian States & UTs</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.4rem', color: 'var(--primary-gold)', fontWeight: '900' }}>{stats.total_circuits}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>Curated Pilgrimage Circuits</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.4rem', color: '#0284c7', fontWeight: '900' }}>100%</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>Verified Darshan Schedules</p>
          </div>
        </div>
      </div>

      {/* Main Temple Listings */}
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {selectedCircuit ? `${selectedCircuit} Shrines` : 'Featured Sacred Temples'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.25rem', fontWeight: '500' }}>
              Showing {temples.length} verified temple records
            </p>
          </div>

          <button 
            className="btn btn-outline"
            onClick={() => setActivePage('explore')}
          >
            Explore All Temples <ArrowRight size={16} />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--primary-gold)', fontWeight: '600' }}>
            Loading sacred temple information...
          </div>
        ) : temples.length === 0 ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', marginBottom: '4rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--secondary-crimson)' }}>No Temples Found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              No temples matched your search criteria. Try clearing or adjusting your state/deity filters.
            </p>
            <button className="btn btn-gold" onClick={handleResetFilters}>
              Reset Search Filters
            </button>
          </div>
        ) : (
          <div className="temple-grid">
            {temples.map(temple => (
              <TempleCard 
                key={temple.id} 
                temple={temple} 
                onSelectTemple={onSelectTemple} 
              />
            ))}
          </div>
        )}

        {/* Interactive Geographic Map View */}
        {temples.length > 0 && (
          <InteractiveMap 
            temples={temples} 
            onSelectTemple={onSelectTemple} 
          />
        )}

        {/* Curated Pilgrimage Circuits Banner */}
        <section className="circuits-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Popular Pilgrimage Circuits</h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Trace ancient holy paths across the Indian subcontinent</p>
            </div>

            <button 
              className="btn btn-outline"
              onClick={() => setActivePage('circuits')}
            >
              View All Circuits <ArrowRight size={16} />
            </button>
          </div>

          <div className="circuit-grid">
            {circuits.map(circuit => (
              <div 
                key={circuit.id} 
                className="circuit-card"
                onClick={() => setActivePage('circuits')}
              >
                <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                  <Layers size={12} /> {circuit.recommended_duration_days} Days Recommended
                </span>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: '800' }}>
                  {circuit.name}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  {circuit.tagline}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--secondary-crimson)', fontWeight: '700' }}>
                  <span>{circuit.states_covered?.join(', ')}</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
