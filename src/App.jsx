import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import FlagHub from './components/FlagHub';
import EquipmentCustomizer from './components/EquipmentCustomizer';
import BanterGenerator from './components/BanterGenerator';
import Locker from './components/Locker';
import Auth from './components/Auth';
import { countries } from './db/countries';
import { APP_FOOTER_TITLE, DEFAULT_THEME, LOCAL_STORAGE_KEYS } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [favoriteTeam, setFavoriteTeam] = useState('');

  // 1. Check if user is logged in on mount
  useEffect(() => {
    const cachedUser = localStorage.getItem('wc_currentUser');
    if (cachedUser) {
      const parsed = JSON.parse(cachedUser);
      setUser(parsed);
      if (parsed.favoriteTeam) {
        setFavoriteTeam(parsed.favoriteTeam);
      }
    }

    // Check query params to allow direct config links
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, []);

  // 2. Handle favorite team selection & dynamic theme styling
  useEffect(() => {
    if (favoriteTeam) {
      const country = countries.find(c => c.id === favoriteTeam);
      if (country) {
        const c1 = country.colors[0];
        const c2 = country.colors[1] || '#ffffff';
        
        const rgb1 = hexToRgb(c1) || { r: 0, g: 242, b: 254 };
        const rgb2 = hexToRgb(c2) || { r: 79, g: 172, b: 254 };
        
        const teamTheme = {
          primary: c1,
          secondary: c2,
          primaryRgb: `${rgb1.r}, ${rgb1.g}, ${rgb1.b}`,
          secondaryRgb: `${rgb2.r}, ${rgb2.g}, ${rgb2.b}`,
          glow: `rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.4)`
        };

        applyTheme(teamTheme);

        // If user is logged in, save their preference
        if (user) {
          const updatedUser = { ...user, favoriteTeam };
          setUser(updatedUser);
          localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
          
          // Update in users registry
          const allUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USERS) || '[]');
          const idx = allUsers.findIndex(u => u.email === user.email);
          if (idx !== -1) {
            allUsers[idx].favoriteTeam = favoriteTeam;
            localStorage.setItem(LOCAL_STORAGE_KEYS.USERS, JSON.stringify(allUsers));
          }
        }
      }
    } else {
      applyTheme(DEFAULT_THEME);
    }
  }, [favoriteTeam, user]);

  const applyTheme = (theme) => {
    document.documentElement.style.setProperty('--theme-primary', theme.primary);
    document.documentElement.style.setProperty('--theme-secondary', theme.secondary);
    document.documentElement.style.setProperty('--theme-primary-rgb', theme.primaryRgb);
    document.documentElement.style.setProperty('--theme-secondary-rgb', theme.secondaryRgb);
    document.documentElement.style.setProperty('--theme-glow', theme.glow);
  };

  // HEX to RGB converter
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const handleAuthSuccess = (loggedUser) => {
    setUser(loggedUser);
    if (loggedUser.favoriteTeam) {
      setFavoriteTeam(loggedUser.favoriteTeam);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('wc_currentUser');
    setUser(null);
    setFavoriteTeam('');
    setActiveTab('dashboard');
  };

  return (
    <div>
      {/* Background Glowing Ambient Orbs */}
      <div className="bg-glow-orbs"></div>
      
      {/* Stadium Overlay Lighting */}
      <div className="stadium-overlay"></div>

      {/* Navigation Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthOpen(true)}
        favoriteTeam={favoriteTeam}
        onSelectFavoriteTeam={setFavoriteTeam}
      />

      {/* Main Page Routing */}
      <main className="app-main">
        {activeTab === 'dashboard' && (
          <Dashboard 
            setActiveTab={setActiveTab} 
            onSelectFavoriteTeam={setFavoriteTeam}
          />
        )}
        
        {activeTab === 'flags' && (
          <FlagHub 
            onSelectFavoriteTeam={setFavoriteTeam}
            user={user}
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}

        {activeTab === 'customizer' && (
          <EquipmentCustomizer 
            user={user} 
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}

        {activeTab === 'banter' && (
          <BanterGenerator 
            user={user} 
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}

        {activeTab === 'locker' && (
          <Locker 
            user={user} 
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}
      </main>

      {/* Sign Up / Login Modal Overlay */}
      {authOpen && (
        <Auth 
          onClose={() => setAuthOpen(false)} 
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* Footer Branding */}
      <footer className="app-footer">
        <div className="container">
          <div className="footer-left">
            <span className="footer-title">{APP_FOOTER_TITLE}</span>
            <p className="footer-note">Designed for football fanatics co-hosting in Canada, Mexico, and the United States.</p>
          </div>
          <div className="footer-status">
            <span className="status-indicator">
              <span className="pulse-glow indicator-dot"></span>
              All 48 Nations Registered
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Inline footer styles moved to centralized CSS.
