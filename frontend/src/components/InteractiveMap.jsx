import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Compass, Layers, Globe } from 'lucide-react';

export const InteractiveMap = ({ temples, onSelectTemple }) => {
  const [activeTemple, setActiveTemple] = useState(temples[0] || null);

  // Normalize map position (India bounding coordinates: lat 8 - 35, lon 68 - 97)
  const getMapCoordinates = (lat, lng) => {
    const minLat = 8;
    const maxLat = 35;
    const minLng = 68;
    const maxLng = 97;

    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    
    return {
      top: `${Math.max(12, Math.min(88, y))}%`,
      left: `${Math.max(12, Math.min(88, x))}%`
    };
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '3.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ color: 'var(--secondary-crimson)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.35rem' }}>
            <Globe size={22} color="var(--primary-gold)" /> Geographic Pilgrim Map of India
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Explore sacred shrines located across Indian states with real-time location tags
          </p>
        </div>
        <span className="badge badge-gold" style={{ padding: '0.4rem 0.85rem' }}>
          <Layers size={14} /> {temples.length} Mapped Shrines
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 320px', gap: '1.5rem' }}>
        {/* Visual Map Canvas Box - Stylized India Map Background */}
        <div style={{ 
          position: 'relative', 
          height: '420px', 
          background: '#f8f4ec',
          borderRadius: 'var(--radius-md)', 
          overflow: 'hidden',
          border: '1px solid var(--glass-border)',
          boxShadow: 'inset 0 0 25px rgba(184, 134, 11, 0.15)'
        }}>
          {/* India Contour / Topographical SVG Pattern */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }} xmlns="http://www.w3.org/2000/svg">
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#b8860b" strokeWidth="0.8" />
              <circle cx="20" cy="20" r="1.5" fill="#d97706" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#mapGrid)" />
          </svg>

          {/* India Map Outline Graphic */}
          <div style={{
            position: 'absolute',
            inset: '10px',
            background: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/India_outline_map.svg/1000px-India_outline_map.svg.png") center/contain no-repeat',
            opacity: 0.25,
            filter: 'contrast(1.2) sepia(0.5)'
          }} />

          {/* Map Compass Rose Emblem */}
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-gold)', opacity: 0.7, fontSize: '0.75rem', fontWeight: '700' }}>
            <Compass size={28} /> NORTH
          </div>

          {/* Pins */}
          {temples.map((temple) => {
            const coords = getMapCoordinates(temple.latitude || 20, temple.longitude || 78);
            const isSelected = activeTemple?.id === temple.id;

            return (
              <div
                key={temple.id}
                onClick={() => setActiveTemple(temple)}
                style={{
                  position: 'absolute',
                  top: coords.top,
                  left: coords.left,
                  transform: 'translate(-50%, -50%)',
                  cursor: 'pointer',
                  zIndex: isSelected ? 10 : 2,
                  transition: 'var(--transition)'
                }}
                title={`${temple.name} (${temple.city}, ${temple.state})`}
              >
                <div style={{
                  background: isSelected ? 'linear-gradient(135deg, #b91c1c, #991b1b)' : 'linear-gradient(135deg, #d4af37, #b8860b)',
                  color: '#ffffff',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  boxShadow: isSelected ? '0 0 20px rgba(185, 28, 28, 0.6)' : '0 4px 12px rgba(184, 134, 11, 0.3)',
                  fontWeight: '700',
                  fontSize: '0.78rem',
                  border: isSelected ? '2px solid #ffffff' : '1.5px solid #ffffff'
                }}>
                  <MapPin size={13} fill="#ffffff" />
                  <span style={{ whiteSpace: 'nowrap' }}>{temple.city}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Temple Sidebar Detail */}
        {activeTemple ? (
          <div style={{ 
            background: '#ffffff', 
            border: '1px solid var(--glass-border)', 
            borderRadius: 'var(--radius-md)', 
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-warm)'
          }}>
            <div>
              <img 
                src={activeTemple.cover_image} 
                alt={activeTemple.name}
                referrerPolicy="no-referrer"
                style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '0.75rem', border: '1px solid var(--glass-border)' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <h4 style={{ color: 'var(--text-main)', fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.25rem' }}>{activeTemple.name}</h4>
              <p style={{ color: 'var(--secondary-crimson)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={14} /> {activeTemple.city}, {activeTemple.state}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                {activeTemple.significance || activeTemple.history_background}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                className="btn btn-gold" 
                style={{ width: '100%', padding: '0.65rem', fontSize: '0.88rem' }}
                onClick={() => onSelectTemple(activeTemple)}
              >
                View Complete Guide & Timings
              </button>
              <a 
                href={`https://maps.google.com/?q=${activeTemple.latitude},${activeTemple.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ width: '100%', padding: '0.5rem', fontSize: '0.8rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}
              >
                Open Google Maps Navigation <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            Select a pin on the map to view details
          </div>
        )}
      </div>
    </div>
  );
};
