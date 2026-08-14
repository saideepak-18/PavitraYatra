import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { TempleDetailPage } from './pages/TempleDetailPage';
import { CircuitsPage } from './pages/CircuitsPage';
import { AdminPage } from './pages/AdminPage';
import { TempleCard } from './components/TempleCard';

const MainApp = () => {
  const [activePage, setActivePage] = useState('home'); // 'home', 'explore', 'circuits', 'saved', 'admin', 'detail'
  const [selectedTemple, setSelectedTemple] = useState(null);
  const { bookmarks } = useAuth();
  const [savedTemples, setSavedTemples] = useState([]);

  // Check URL Hash for Secret Admin Route
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#login' || hash === '#admin-cms' || hash === '#secret-admin' || hash === '#admin-portal') {
        setActivePage('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectTemple = (temple) => {
    setSelectedTemple(temple);
    setActivePage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFetchSaved = async () => {
    try {
      const res = await fetch('/api/temples');
      const data = await res.json();
      if (data.success) {
        setSavedTemples(data.data.filter(t => bookmarks.includes(t.id)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const navigateTo = (page) => {
    if (page === 'saved') {
      handleFetchSaved();
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar activePage={activePage} setActivePage={navigateTo} />

      <main style={{ flexGrow: 1 }}>
        {activePage === 'home' && (
          <HomePage onSelectTemple={handleSelectTemple} setActivePage={navigateTo} />
        )}

        {activePage === 'explore' && (
          <ExplorePage onSelectTemple={handleSelectTemple} />
        )}

        {activePage === 'circuits' && (
          <CircuitsPage onSelectTemple={handleSelectTemple} />
        )}

        {activePage === 'detail' && selectedTemple && (
          <TempleDetailPage 
            temple={selectedTemple} 
            onBack={() => setActivePage('home')} 
          />
        )}

        {activePage === 'saved' && (
          <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: '900' }}>Your Bookmarked Temples</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Quick access to temples you've saved for your upcoming pilgrimage.
            </p>

            {bookmarks.length === 0 ? (
              <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--secondary-crimson)' }}>No Saved Temples Yet</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Click the bookmark icon on any temple card to save it to your personal list.
                </p>
                <button className="btn btn-gold" onClick={() => navigateTo('explore')}>
                  Explore Temples Now
                </button>
              </div>
            ) : (
              <div className="temple-grid">
                {savedTemples.map(temple => (
                  <TempleCard 
                    key={temple.id} 
                    temple={temple} 
                    onSelectTemple={handleSelectTemple} 
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activePage === 'admin' && (
          <AdminPage onSelectTemple={handleSelectTemple} />
        )}
      </main>

      <Footer setActivePage={navigateTo} />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
