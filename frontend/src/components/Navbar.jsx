import React, { useState } from 'react';
import { Landmark, Compass, MapPin, Bookmark, ShieldCheck, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ activePage, setActivePage }) => {
  const { adminToken, logoutAdmin, bookmarks } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <a 
          href="#home" 
          className="logo" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
        >
          <div className="logo-icon">
            <Landmark size={24} />
          </div>
          <div className="logo-text">
            <h1>PavitraYatra</h1>
            <p>India Temple Heritage Portal</p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
              >
                <Landmark size={18} /> Home
              </a>
            </li>
            <li>
              <a 
                href="#explore" 
                className={`nav-link ${activePage === 'explore' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('explore'); }}
              >
                <Compass size={18} /> Explore Temples
              </a>
            </li>
            <li>
              <a 
                href="#circuits" 
                className={`nav-link ${activePage === 'circuits' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('circuits'); }}
              >
                <MapPin size={18} /> Pilgrimage Circuits
              </a>
            </li>
            <li>
              <a 
                href="#bookmarks" 
                className={`nav-link ${activePage === 'saved' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('saved'); }}
              >
                <Bookmark size={18} /> Saved ({bookmarks.length})
              </a>
            </li>
            {adminToken && (
              <li>
                <a 
                  href="#admin-cms" 
                  className={`nav-link ${activePage === 'admin' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick('admin'); }}
                >
                  <ShieldCheck size={18} /> Admin CMS
                </a>
              </li>
            )}
          </ul>
        </nav>

        {adminToken && (
          <div className="desktop-admin-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="badge badge-gold">Admin Active</span>
            <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }} onClick={logoutAdmin}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}

        {/* Mobile Hamburger Toggle Button */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-links">
            <li>
              <a 
                href="#home" 
                className={`mobile-nav-link ${activePage === 'home' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
              >
                <Landmark size={20} /> Home
              </a>
            </li>
            <li>
              <a 
                href="#explore" 
                className={`mobile-nav-link ${activePage === 'explore' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('explore'); }}
              >
                <Compass size={20} /> Explore Temples
              </a>
            </li>
            <li>
              <a 
                href="#circuits" 
                className={`mobile-nav-link ${activePage === 'circuits' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('circuits'); }}
              >
                <MapPin size={20} /> Pilgrimage Circuits
              </a>
            </li>
            <li>
              <a 
                href="#bookmarks" 
                className={`mobile-nav-link ${activePage === 'saved' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('saved'); }}
              >
                <Bookmark size={20} /> Saved Bookmarked Shrines ({bookmarks.length})
              </a>
            </li>
            {adminToken && (
              <>
                <li>
                  <a 
                    href="#admin-cms" 
                    className={`mobile-nav-link ${activePage === 'admin' ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick('admin'); }}
                  >
                    <ShieldCheck size={20} /> Admin CMS Directory
                  </a>
                </li>
                <li style={{ padding: '0.75rem 1rem' }}>
                  <button className="btn btn-crimson" style={{ width: '100%' }} onClick={logoutAdmin}>
                    <LogOut size={18} /> Logout Admin
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};
