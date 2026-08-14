import React, { useState } from 'react';
import { MapPin, Clock, Bookmark, ArrowRight, Sun, Compass, Award, Landmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const TempleCard = ({ temple, onSelectTemple }) => {
  const { isBookmarked, toggleBookmark } = useAuth();
  const [imageError, setImageError] = useState(false);
  const bookmarked = isBookmarked(temple.id);

  return (
    <div className="glass-card temple-card">
      <div className="temple-card-img-wrap">
        {!imageError && temple.cover_image ? (
          <img 
            src={temple.cover_image} 
            alt={temple.name} 
            className="temple-card-img"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-gold-bright)',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <Landmark size={42} strokeWidth={1.5} style={{ marginBottom: '0.5rem', opacity: 0.85 }} />
            <span style={{ fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.05em', color: '#ffffff' }}>
              {temple.name}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--sacred-saffron)', marginTop: '0.2rem' }}>
              {temple.architecture_style || 'Sacred Heritage Shrine'}
            </span>
          </div>
        )}

        <div className="temple-card-badge">
          {temple.circuit_tags && temple.circuit_tags.length > 0 ? (
            <span className="badge badge-gold">
              <Award size={12} /> {temple.circuit_tags[0]}
            </span>
          ) : (
            <span className="badge badge-saffron">{temple.deity_name}</span>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleBookmark(temple.id);
          }}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: bookmarked ? 'var(--primary-gold)' : 'rgba(255, 255, 255, 0.9)',
            color: bookmarked ? '#ffffff' : '#0f172a',
            border: '1px solid var(--glass-border)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 3,
            transition: 'var(--transition)'
          }}
          title={bookmarked ? 'Remove Bookmark' : 'Save Temple'}
        >
          <Bookmark size={18} fill={bookmarked ? '#ffffff' : 'none'} />
        </button>
      </div>

      <div className="temple-card-content">
        <h3 className="temple-card-title">{temple.name}</h3>

        <div className="temple-card-meta">
          <span className="temple-card-meta-item" style={{ color: 'var(--secondary-crimson)' }}>
            <MapPin size={14} /> {temple.city}, {temple.state}
          </span>
        </div>

        <p className="temple-card-desc">
          {temple.history_background || temple.significance}
        </p>

        {temple.darshan_info && (
          <div style={{ background: '#faf7f2', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--glass-border)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}>
              <Clock size={14} color="var(--primary-gold)" /> Timings:
            </span>
            <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>
              {temple.darshan_info.opening_time} - {temple.darshan_info.closing_time}
            </span>
          </div>
        )}

        <div className="temple-card-footer">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '600' }}>
            <Compass size={13} color="var(--primary-gold)" /> {temple.architecture_style ? temple.architecture_style.split(' ')[0] + ' Style' : 'Heritage Site'}
          </span>
          <button 
            className="btn btn-outline" 
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}
            onClick={() => onSelectTemple(temple)}
          >
            View Details <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
