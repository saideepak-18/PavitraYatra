import React from 'react';
import { Landmark, Heart, Shield, Sun, Compass, CheckCircle2 } from 'lucide-react';

export const Footer = ({ setActivePage }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div className="logo" style={{ marginBottom: '1.25rem' }}>
              <div className="logo-icon">
                <Landmark size={24} />
              </div>
              <div className="logo-text">
                <h1 style={{ fontSize: '1.25rem' }}>PavitraYatra</h1>
                <p>Temple Heritage Portal</p>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.7' }}>
              Dedicated to preserving, organizing, and celebrating the temple heritage, sacred architecture, and historic pilgrimage routes across India.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem', fontWeight: '800' }}>Quick Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <a href="#explore" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }} onClick={(e) => { e.preventDefault(); setActivePage('explore'); }}>
                  Search All Temples
                </a>
              </li>
              <li>
                <a href="#circuits" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }} onClick={(e) => { e.preventDefault(); setActivePage('circuits'); }}>
                  12 Jyotirlingas Circuit
                </a>
              </li>
              <li>
                <a href="#circuits" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }} onClick={(e) => { e.preventDefault(); setActivePage('circuits'); }}>
                  Maha Char Dham Route
                </a>
              </li>
              <li>
                <a href="#bookmarks" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }} onClick={(e) => { e.preventDefault(); setActivePage('saved'); }}>
                  Saved Bookmarked Shrines
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem', fontWeight: '800' }}>Temple Categories</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Sun size={14} color="var(--primary-gold)" /> Shaivism Shrines & Jyotirlingas</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Compass size={14} color="var(--primary-gold)" /> Vaishnavite Temples & Divya Desams</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Shield size={14} color="var(--primary-gold)" /> Shakti Peethas & Devi Mandirs</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Landmark size={14} color="var(--primary-gold)" /> UNESCO World Heritage Shrines</li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--secondary-crimson)', marginBottom: '1.25rem', fontWeight: '800' }}>Portal Integrity</h4>
            <div style={{ background: '#faf7f2', border: '1px solid var(--glass-border)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-gold)', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                <CheckCircle2 size={16} /> Verified Information
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                Darshan timings, aarti schedules, and visitor dress codes are verified through official temple trusts and authentic heritage records.
              </p>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(184, 134, 11, 0.2)', paddingTop: '1.75rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>© 2026 PavitraYatra. Preserving Indian Temple Heritage for pilgrims and future generations.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '600', color: 'var(--secondary-crimson)' }}>
            Built with <Heart size={14} color="var(--secondary-crimson)" fill="var(--secondary-crimson)" /> for India's Sacred Architecture
          </p>
        </div>
      </div>
    </footer>
  );
};
