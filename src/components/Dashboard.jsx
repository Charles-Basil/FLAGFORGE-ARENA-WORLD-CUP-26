import { Sparkles, Trophy, Calendar, Globe, ArrowRight } from 'lucide-react';
import { countries } from '../db/countries';
import { APP_NAME } from '../constants';

export default function Dashboard({ setActiveTab, onSelectFavoriteTeam }) {
  const demoTeams = [
    countries.find(c => c.id === 'ar'), // Argentina
    countries.find(c => c.id === 'br'), // Brazil
    countries.find(c => c.id === 'us'), // USA
    countries.find(c => c.id === 'de')  // Germany
  ];

  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  return (
    <div className="container section-padding pt-20">
      {/* Hero Banner Section */}
      <div className="hero-box glass-panel">
        <div className="hero-left">
          <div className="flex">
            <span className="hero-badge">
              <Trophy size={12} className="hero-badge-icon" />
              {APP_NAME} Hub
            </span>
          </div>
          <h1 className="hero-title glow-text">
            UNLEASH YOUR <br />
            <span className="theme-highlight">NATION'S FLAG</span>
          </h1>
          <p className="hero-text">
            Welcome to {APP_NAME}, the ultimate fan headquarters for the 2026 World Cup. Explore and download high-resolution flags, customize photorealistic household equipment with your team's colors, and create savage football memes to banter with rival fans.
          </p>
          
          <div className="hero-actions">
            <button onClick={() => setActiveTab('customizer')} className="btn-primary btn-large">
              <span>Customize Flag Gear</span>
              <ArrowRight size={16} />
            </button>
            <button onClick={() => setActiveTab('banter')} className="btn-secondary btn-large">
              <span>Enter Banter Studio</span>
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-trophy">
            <div className="hero-trophy-glow"></div>
            <span className="hero-trophy-emoji">🏆</span>
          </div>
        </div>
      </div>

      {/* Tournament Live Stats Grid */}
      <div className="dashboard-stats">
        <div className="stat-item glass-panel">
          <Globe className="stat-icon-primary" />
          <div>
            <h4 className="stat-val">48</h4>
            <p className="stat-desc">Competing Nations</p>
          </div>
        </div>
        
        <div className="stat-item glass-panel">
          <Trophy className="stat-icon-secondary" />
          <div>
            <h4 className="stat-val">12</h4>
            <p className="stat-desc">Tournament Groups</p>
          </div>
        </div>

        <div className="stat-item glass-panel">
          <Calendar className="stat-icon-primary" />
          <div>
            <h4 className="stat-val">3</h4>
            <p className="stat-desc">Co-Host Nations</p>
          </div>
        </div>
      </div>

      {/* Dynamic Theme Test Drive Section */}
      <div className="theme-showcase-box glass-panel">
        <div className="flex items-center gap-10 mb-12">
          <Sparkles size={20} className="icon-primary" />
          <h3 className="section-title glow-text">Test Drive Dynamic Team Themes</h3>
        </div>
        <p className="section-description">
          Select a flag below to instantly transform the layout's active color scheme, background glows, and accents to match their signature colors:
        </p>
        <div className="theme-showcase-buttons">
          <button 
            onClick={() => onSelectFavoriteTeam('')} 
            className="btn-secondary btn-small"
          >
            🎨 Default (Neon)
          </button>
          {demoTeams.map(team => {
            if (!team) return null;
            return (
              <button 
                key={team.id}
                onClick={() => onSelectFavoriteTeam(team.id)}
                className="btn-secondary btn-small"
                style={{
                  borderColor: team.colors[0],
                  boxShadow: `0 0 10px ${team.colors[0]}1a`
                }}
              >
                <img 
                  src={`https://flagcdn.com/w40/${team.flagCode}.png`} 
                  alt={team.name} 
                  className="team-flag"
                />
                <span>{team.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group Stages Grid Showcase */}
      <div className="mt-40">
        <h3 className="glow-text group-section-title">
          World Cup 2026 Bracket Groups
        </h3>
        <div className="bracket-groups">
          {groups.map(groupLetter => {
            const groupTeams = countries.filter(c => c.group === groupLetter);
            return (
              <div key={groupLetter} className="glass-panel group-card">
                <h4 className="group-card-title">GROUP {groupLetter}</h4>
                <div className="flex flex-col gap-8">
                  {groupTeams.map(team => (
                    <div 
                      key={team.id} 
                      className="group-team-row"
                      onClick={() => {
                        onSelectFavoriteTeam(team.id);
                        setActiveTab('flags');
                      }}
                      title={`Click to view flag downloads for ${team.name}`}
                    >
                      <img 
                        src={`https://flagcdn.com/w40/${team.flagCode}.png`} 
                        alt={team.name} 
                        className="group-team-flag"
                      />
                      <span className="group-team-name">{team.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
