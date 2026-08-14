import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Clock, ArrowRight, Sun, Navigation, Compass, Layers, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CircuitsPage = ({ onSelectTemple }) => {
  const { applyOverrides } = useAuth();
  const [circuits, setCircuits] = useState([]);
  const [selectedCircuit, setSelectedCircuit] = useState(null);
  const [circuitDetails, setCircuitDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCircuits();
  }, []);

  const fetchCircuits = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/circuits');
      const data = await res.json();
      if (data.success) {
        setCircuits(data.data);
        if (data.data.length > 0) {
          fetchCircuitBySlug(data.data[0].slug);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCircuitBySlug = async (slug) => {
    try {
      const res = await fetch(`/api/circuits/${slug}`);
      const data = await res.json();
      if (data.success) {
        const details = data.data;
        if (details.temples) {
          details.temples = applyOverrides(details.temples);
        }
        setCircuitDetails(details);
        setSelectedCircuit(slug);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.6rem', marginBottom: '0.5rem', fontWeight: '900' }}>
          Curated Pilgrimage Circuits
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          Explore sacred route itineraries, recommended days, and step-by-step temple stops.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '2rem' }}>
        {/* Left Circuit Select List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {circuits.map(c => {
            const isSelected = selectedCircuit === c.slug;
            return (
              <div 
                key={c.id} 
                className="glass-card"
                onClick={() => fetchCircuitBySlug(c.slug)}
                style={{ 
                  padding: '1.25rem', 
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--primary-gold)' : 'var(--glass-border)',
                  background: isSelected ? 'rgba(212, 175, 55, 0.15)' : '#ffffff',
                  boxShadow: isSelected ? '0 8px 25px rgba(184, 134, 11, 0.18)' : 'var(--shadow-warm)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span className="badge badge-gold"><Layers size={12} /> {c.recommended_duration_days} Days</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--secondary-crimson)', fontWeight: '700' }}>
                    {c.states_covered?.length} States
                  </span>
                </div>
                <h3 style={{ fontSize: '1.15rem', color: isSelected ? 'var(--secondary-crimson)' : 'var(--text-main)', marginBottom: '0.35rem', fontWeight: '800' }}>
                  {c.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {c.tagline}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Circuit Detailed Itinerary */}
        {circuitDetails ? (
          <div>
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', background: '#ffffff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span className="badge badge-gold"><Award size={12} /> Official Pilgrim Itinerary</span>
                <span className="badge badge-saffron"><Clock size={12} /> {circuitDetails.recommended_duration_days} Days Trip</span>
              </div>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--secondary-crimson)', marginBottom: '0.75rem', fontWeight: '900' }}>
                {circuitDetails.name}
              </h2>
              <p style={{ color: '#334155', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                {circuitDetails.description}
              </p>

              <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', fontWeight: '600' }}>
                <div>
                  <strong style={{ color: 'var(--text-main)' }}>States Included:</strong> {circuitDetails.states_covered?.join(', ')}
                </div>
                <div>
                  <strong style={{ color: 'var(--text-main)' }}>Total Shrines in Circuit:</strong> {circuitDetails.temples?.length || 0}
                </div>
              </div>
            </div>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800' }}>
              <Navigation size={20} color="var(--primary-gold)" /> Temple Stops Along the Circuit
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {circuitDetails.temples?.map((temple, idx) => (
                <div key={temple.id} className="glass-card" style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '130px 1fr auto', gap: '1.5rem', alignItems: 'center', background: '#ffffff' }}>
                  <img 
                    src={temple.cover_image} 
                    alt={temple.name}
                    referrerPolicy="no-referrer"
                    style={{ width: '130px', height: '95px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>Stop #{idx + 1}</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--secondary-crimson)', fontWeight: '600' }}>
                        <MapPin size={13} /> {temple.city}, {temple.state}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '0.35rem', fontWeight: '800' }}>{temple.name}</h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {temple.significance || temple.history_background}
                    </p>
                  </div>

                  <button 
                    className="btn btn-outline"
                    onClick={() => onSelectTemple(temple)}
                  >
                    View Guide <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
            Select a circuit from the left menu to view detailed itinerary.
          </div>
        )}
      </div>
    </div>
  );
};
