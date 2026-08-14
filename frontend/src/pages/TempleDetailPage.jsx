import React, { useState } from 'react';
import { 
  MapPin, Clock, Calendar, ShieldAlert, Train, Bus, Plane, 
  Utensils, Bed, Bookmark, Share2, ArrowLeft, ExternalLink, 
  CheckCircle, Sun, AlertTriangle, Compass, XCircle, CameraOff, Camera, Award, Flame, Landmark
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const TempleDetailPage = ({ temple, onBack }) => {
  const { isBookmarked, toggleBookmark } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  const bookmarked = isBookmarked(temple.id);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: temple.name,
        text: `Check out ${temple.name} (${temple.city}, ${temple.state}) on PavitraYatra Temple Portal!`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      {/* Top Back Navigation Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <button className="btn btn-outline" onClick={onBack} style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={16} /> Back to Search
        </button>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn btn-outline"
            onClick={handleShare}
            style={{ padding: '0.5rem 1rem' }}
          >
            <Share2 size={16} /> {copied ? 'Link Copied!' : 'Share Guide'}
          </button>
          <button 
            className={`btn ${bookmarked ? 'btn-gold' : 'btn-outline'}`}
            onClick={() => toggleBookmark(temple.id)}
            style={{ padding: '0.5rem 1rem' }}
          >
            <Bookmark size={16} fill={bookmarked ? '#ffffff' : 'none'} /> 
            {bookmarked ? 'Saved' : 'Save Temple'}
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="detail-hero" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}>
        {!imageError && temple.cover_image ? (
          <img 
            src={temple.cover_image} 
            alt={temple.name} 
            className="detail-hero-img"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.15 }}>
            <Landmark size={180} color="#d4af37" />
          </div>
        )}
        <div className="detail-hero-overlay">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
            <span className="badge badge-gold" style={{ background: 'rgba(212, 175, 55, 0.9)', color: '#0f172a' }}>{temple.deity_name}</span>
            {temple.circuit_tags?.map(tag => (
              <span key={tag} className="badge badge-saffron" style={{ background: 'rgba(217, 119, 6, 0.9)', color: '#ffffff' }}>
                <Award size={12} /> {tag}
              </span>
            ))}
          </div>

          <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '0.5rem', color: '#ffffff' }}>
            {temple.name}
          </h1>

          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--primary-gold-bright)', fontSize: '1rem', flexWrap: 'wrap', fontWeight: '600' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <MapPin size={18} /> {temple.address || `${temple.city}, ${temple.state}`}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#ffffff' }}>
              <Compass size={18} color="var(--primary-gold-bright)" /> {temple.architecture_style}
            </span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tabs-nav">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <Sun size={16} /> Overview & Heritage
        </button>
        <button 
          className={`tab-btn ${activeTab === 'timings' ? 'active' : ''}`}
          onClick={() => setActiveTab('timings')}
        >
          <Clock size={16} /> Darshan & Aarti Schedules
        </button>
        <button 
          className={`tab-btn ${activeTab === 'guidelines' ? 'active' : ''}`}
          onClick={() => setActiveTab('guidelines')}
        >
          <ShieldAlert size={16} /> Dress Code & Rules
        </button>
        <button 
          className={`tab-btn ${activeTab === 'festivals' ? 'active' : ''}`}
          onClick={() => setActiveTab('festivals')}
        >
          <Calendar size={16} /> Festivals Calendar
        </button>
        <button 
          className={`tab-btn ${activeTab === 'facilities' ? 'active' : ''}`}
          onClick={() => setActiveTab('facilities')}
        >
          <Utensils size={16} /> Transport & Facilities
        </button>
      </div>

      {/* TAB CONTENT: Overview */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1rem', fontSize: '1.4rem' }}>
              Historical Background & Antiquity
            </h3>
            <p style={{ lineHeight: '1.8', color: '#334155', marginBottom: '2rem', fontSize: '1.05rem' }}>
              {temple.history_background}
            </p>

            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1rem', fontSize: '1.4rem' }}>
              Spiritual & Mythological Significance
            </h3>
            <p style={{ lineHeight: '1.8', color: '#334155', fontSize: '1.05rem' }}>
              {temple.significance}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--secondary-crimson)', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', fontWeight: '800' }}>
                Quick Temple Details
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Main Deity:</span>
                  <p style={{ fontWeight: '700', color: 'var(--text-main)' }}>{temple.deity_name}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Location:</span>
                  <p style={{ fontWeight: '700', color: 'var(--text-main)' }}>{temple.city}, {temple.state}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Architectural Style:</span>
                  <p style={{ fontWeight: '700', color: 'var(--text-main)' }}>{temple.architecture_style}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Circuit Tags:</span>
                  <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                    {temple.circuit_tags?.map(t => (
                      <span key={t} className="badge badge-gold" style={{ fontSize: '0.7rem' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a 
              href={`https://maps.google.com/?q=${temple.latitude},${temple.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{ padding: '1.25rem', textAlign: 'center', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--primary-gold)', fontWeight: '700' }}
            >
              Open GPS Navigation <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Darshan & Aarti */}
      {activeTab === 'timings' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={22} color="var(--primary-gold)" /> Temple Darshan Hours & Tickets
            </h3>
            
            <div style={{ marginBottom: '1.5rem', background: '#faf7f2', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Opening Time:</span>
                <span style={{ fontWeight: '800', color: 'var(--primary-gold)' }}>{temple.darshan_info?.opening_time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Closing Time:</span>
                <span style={{ fontWeight: '800', color: 'var(--primary-gold)' }}>{temple.darshan_info?.closing_time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Entry Fee / Passes:</span>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{temple.darshan_info?.entry_fee}</span>
              </div>
            </div>

            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.75rem', fontWeight: '800' }}>Aarti & Ritual Timings</h4>
            {temple.darshan_info?.aarti_timings?.map((aarti, idx) => (
              <div key={idx} className="timing-row">
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{aarti.name}</span>
                <span className="badge badge-gold">{aarti.time}</span>
              </div>
            ))}
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem' }}>
              Important Darshan Guidelines
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--primary-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem', color: 'var(--text-main)' }}>Peak Crowd Hours</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Early morning during Mangala Aarti and festival days experience high crowds. Pre-booking online passes is strongly recommended where available.
                  </p>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--primary-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem', color: 'var(--text-main)' }}>Special Darshan Counters</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Senior citizens, pregnant women, and physically challenged devotees have dedicated fast-track entry gates.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Guidelines */}
      {activeTab === 'guidelines' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={22} color="var(--primary-gold)" /> Dress Code Regulations
            </h3>
            <div style={{ background: 'rgba(217, 119, 6, 0.08)', border: '1px solid rgba(217, 119, 6, 0.3)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
              <p style={{ color: 'var(--sacred-saffron)', fontWeight: '700', lineHeight: '1.6' }}>
                {temple.darshan_info?.dress_code}
              </p>
            </div>

            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.75rem', fontWeight: '800' }}>Prohibited Items inside Sanctum</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={{ background: '#faf7f2', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)' }}>
                <XCircle size={14} color="var(--secondary-crimson)" /> Leather belts, wallets & shoes
              </div>
              <div style={{ background: '#faf7f2', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)' }}>
                <XCircle size={14} color="var(--secondary-crimson)" /> Cameras & video equipment
              </div>
              <div style={{ background: '#faf7f2', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)' }}>
                <XCircle size={14} color="var(--secondary-crimson)" /> Tobacco or alcoholic items
              </div>
              <div style={{ background: '#faf7f2', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)' }}>
                <XCircle size={14} color="var(--secondary-crimson)" /> Western short clothes/sleeveless
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem' }}>
              Photography & Security Rules
            </h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className={`badge ${temple.darshan_info?.photography_allowed ? 'badge-gold' : 'badge-crimson'}`} style={{ fontSize: '0.88rem', padding: '0.5rem 1rem' }}>
                {temple.darshan_info?.photography_allowed ? (
                  <><Camera size={14} /> Photography Allowed in Outer Premises</>
                ) : (
                  <><CameraOff size={14} /> Photography Strictly Prohibited</>
                )}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
              Devotees must deposit mobile phones, smartwatches, and electronic devices at the official cloakroom counters before entering the inner temple corridor.
            </p>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Festivals */}
      {activeTab === 'festivals' && (
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={22} color="var(--primary-gold)" /> Major Annual Festivals & Utsavs
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {temple.festivals?.map((fest, i) => (
              <div key={i} style={{ background: '#faf7f2', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.15rem', fontWeight: '800' }}>{fest.name}</h4>
                  <span className="badge badge-saffron">{fest.months}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {fest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Facilities */}
      {activeTab === 'facilities' && (
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.5rem' }}>
            Pilgrim Transport, Accommodation & Meals
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ background: '#faf7f2', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
              <h4 style={{ color: 'var(--primary-gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: '800' }}>
                <Train size={18} /> Railway Connection
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {temple.facilities?.nearest_railway || 'Nearby Railway Station available'}
              </p>
            </div>

            <div style={{ background: '#faf7f2', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
              <h4 style={{ color: 'var(--primary-gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: '800' }}>
                <Plane size={18} /> Nearest Airport
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {temple.facilities?.nearest_airport || 'Domestic airport nearby'}
              </p>
            </div>

            <div style={{ background: '#faf7f2', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
              <h4 style={{ color: 'var(--primary-gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: '800' }}>
                <Utensils size={18} /> Annadanam / Food Info
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {temple.facilities?.annadanam_food_info || 'Free prasad food served daily'}
              </p>
            </div>
          </div>

          <div style={{ background: '#faf7f2', padding: '1.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800' }}>
              <Bed size={18} color="var(--primary-gold)" /> Accommodation & Stay Options
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {temple.facilities?.accommodation_info || 'Dharamshalas and hotels available in vicinity.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
