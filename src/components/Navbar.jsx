import { Trophy, LogIn, LogOut, User, FolderHeart, Image, Palette, Flag } from 'lucide-react';
import { countries } from '../db/countries';
import { APP_NAME, APP_EVENT_SUBTITLE } from '../constants';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout, 
  onOpenAuth, 
  favoriteTeam, 
  onSelectFavoriteTeam 
}) {
  return (
    <nav className="nav-panel glass-panel">
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="nav-logo" onClick={() => setActiveTab('dashboard')}>
          <Trophy size={26} className="nav-logo-icon" />
          <div className="nav-logo-text">
            <span className="nav-logo-title glow-text">{APP_NAME.toUpperCase()}</span>
            <span className="nav-logo-sub">{APP_EVENT_SUBTITLE}</span>
          </div>
        </div>
        {/* Tab Items */}
        <div className="nav-tabs">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`nav-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <Palette size={14} />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('flags')} 
            className={`nav-tab-btn ${activeTab === 'flags' ? 'active' : ''}`}
          >
            <Flag size={14} />
            <span>Flags</span>
          </button>
          <button 
            onClick={() => setActiveTab('customizer')} 
            className={`nav-tab-btn ${activeTab === 'customizer' ? 'active' : ''}`}
          >
            <Palette size={14} />
            <span>Equipment</span>
          </button>
          <button 
            onClick={() => setActiveTab('banter')} 
            className={`nav-tab-btn ${activeTab === 'banter' ? 'active' : ''}`}
          >
            <Image size={14} />
            <span>Banter</span>
          </button>
          
          <button 
            onClick={() => {
              if (user) {
                setActiveTab('locker');
              } else {
                onOpenAuth();
              }
            }} 
            className={`nav-tab-btn ${activeTab === 'locker' ? 'active' : ''}`}
          >
            <FolderHeart size={14} />
            <span>Locker</span>
            {!user && <span className="nav-lock-badge">Lock</span>}
          </button>
        </div>

        {/* Auth / Profile & Theme Selector */}
        <div className="nav-right">
          {/* Favorite Team Theme Selector */}
          <div className="nav-theme-wrap">
            <select 
              id="team-theme-select"
              value={favoriteTeam || ''} 
              onChange={(e) => onSelectFavoriteTeam(e.target.value)}
              className="nav-theme-select"
            >
              <option value="">Theme (Default)</option>
              {countries.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {user ? (
            <div className="nav-user">
              <div className="nav-user-badge">
                <div className="nav-avatar">
                  <User size={12} />
                </div>
                <span className="nav-username">{user.username}</span>
              </div>
              <button onClick={onLogout} className="btn-secondary btn-small">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="btn-primary btn-small">
              <LogIn size={14} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

  // Inline style moved to centralized CSS classes.
