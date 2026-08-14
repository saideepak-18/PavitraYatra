import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken') || null);
  const [adminUser, setAdminUser] = useState(JSON.parse(localStorage.getItem('adminUser') || 'null'));
  
  // Bookmarks
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('templeBookmarks') || '[]');
    } catch {
      return [];
    }
  });

  // Persistent Temple Overrides (Preserves all custom Admin image URLs & edits permanently)
  const [templeOverrides, setTempleOverrides] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pavitra_temple_overrides') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('templeBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('pavitra_temple_overrides', JSON.stringify(templeOverrides));
  }, [templeOverrides]);

  const loginAdmin = (token, user) => {
    setAdminToken(token);
    setAdminUser(user);
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminUser', JSON.stringify(user));
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  };

  const toggleBookmark = (templeId) => {
    setBookmarks(prev => 
      prev.includes(templeId) 
        ? prev.filter(id => id !== templeId)
        : [...prev, templeId]
    );
  };

  // Save a persistent temple update (image URLs, descriptions, timings)
  const saveTempleOverride = (templeId, updatedData) => {
    setTempleOverrides(prev => {
      const next = { ...prev, [templeId]: { ...(prev[templeId] || {}), ...updatedData } };
      localStorage.setItem('pavitra_temple_overrides', JSON.stringify(next));
      return next;
    });
  };

  // Delete an override
  const deleteTempleOverride = (templeId) => {
    setTempleOverrides(prev => {
      const next = { ...prev };
      delete next[templeId];
      localStorage.setItem('pavitra_temple_overrides', JSON.stringify(next));
      return next;
    });
  };

  // Helper to merge local persistent overrides on top of any temple list
  const applyOverrides = (templeList) => {
    if (!templeList || !Array.isArray(templeList)) return templeList;
    return templeList.map(t => {
      if (templeOverrides[t.id]) {
        return { 
          ...t, 
          ...templeOverrides[t.id],
          darshan_info: templeOverrides[t.id].darshan_info ? { ...t.darshan_info, ...templeOverrides[t.id].darshan_info } : t.darshan_info,
          facilities: templeOverrides[t.id].facilities ? { ...t.facilities, ...templeOverrides[t.id].facilities } : t.facilities
        };
      }
      return t;
    });
  };

  return (
    <AuthContext.Provider value={{
      adminToken,
      adminUser,
      loginAdmin,
      logoutAdmin,
      bookmarks,
      toggleBookmark,
      isBookmarked: (id) => bookmarks.includes(id),
      templeOverrides,
      saveTempleOverride,
      deleteTempleOverride,
      applyOverrides
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
