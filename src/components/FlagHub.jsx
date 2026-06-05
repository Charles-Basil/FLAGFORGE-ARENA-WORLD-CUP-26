import { useState, useRef } from 'react';
import { Search, Download, Shield, Smartphone, Check, HelpCircle } from 'lucide-react';
import { countries } from '../db/countries';
import { APP_NAME } from '../constants';

export default function FlagHub({ onSelectFavoriteTeam }) {
  const [search, setSearch] = useState('');
  const [filterConfed, setFilterConfed] = useState('All');
  const [filterGroup, setFilterGroup] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [downloadingType, setDownloadingType] = useState(null);

  const canvasRef = useRef(null);

  const confederations = ['All', 'UEFA', 'CONMEBOL', 'CAF', 'AFC', 'CONCACAF', 'OFC'];
  const groups = ['All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  const filteredCountries = countries.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesConfed = filterConfed === 'All' || c.confederation === filterConfed;
    const matchesGroup = filterGroup === 'All' || c.group === filterGroup;
    return matchesSearch && matchesConfed && matchesGroup;
  });

  const downloadSvgFlag = (country) => {
    const flagUrl = `https://flagcdn.com/${country.flagCode}.svg`;
    const link = document.createElement('a');
    link.href = flagUrl;
    link.download = `${country.name}_Flag_2026.svg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generateCircularBadge = (country) => {
    setDownloadingType('badge');
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 512;
    canvas.height = 512;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://flagcdn.com/w640/${country.flagCode}.png`;
    img.onload = () => {
      ctx.clearRect(0, 0, 512, 512);
      // background
      ctx.fillStyle = '#080812';
      ctx.fillRect(0, 0, 512, 512);
      // draw circular clipped flag
      ctx.save();
      ctx.beginPath();
      ctx.arc(256, 256, 220, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      const aspect = img.width / img.height;
      let drawW = 424, drawH = 424, drawX = 44, drawY = 44;
      if (aspect > 1) {
        drawW = 424 * aspect;
        drawX = 256 - drawW / 2;
      } else {
        drawH = 424 / aspect;
        drawY = 256 - drawH / 2;
      }
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
      // gold ring
      ctx.beginPath();
      ctx.arc(256, 256, 220, 0, Math.PI * 2);
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#d4af37';
      ctx.stroke();

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${country.name}_Badge_2026.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadingType(null);
    };
    img.onerror = () => { setDownloadingType(null); alert('Failed to load flag image.'); };
  };

  const generatePhoneWallpaper = (country) => {
    setDownloadingType('wallpaper');
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 1080;
    canvas.height = 1920;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://flagcdn.com/w640/${country.flagCode}.png`;
    img.onload = () => {
      ctx.fillStyle = '#080812';
      ctx.fillRect(0, 0, 1080, 1920);
      const aspect = img.width / img.height;
      let drawW = 1080, drawH = 1080, drawX = 0, drawY = 200;
      if (aspect > 1) {
        drawW = 1080 * aspect;
        drawX = 540 - drawW / 2;
      } else {
        drawH = 1080 / aspect;
        drawY = 200 - (drawH - 1080) / 2;
      }
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${country.name}_Wallpaper_2026.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadingType(null);
    };
    img.onerror = () => { setDownloadingType(null); alert('Failed to load flag image.'); };
  };

  return (
    <div className="container section-padding">
      <canvas ref={canvasRef} className="flaghub-hidden-canvas"></canvas>

      <div className="flaghub-header">
        <h2 className="glow-text style-title flaghub-title">{APP_NAME} Flags Hub</h2>
        <p className="flaghub-subtitle">Explore the 48 nations competing in Canada, Mexico, and the United States. Download original vector flags, custom badges, and phone wallpapers.</p>
      </div>

      <div className="glass-panel flaghub-filter-bar">
        <div className="flaghub-search-box">
          <Search size={18} className="flaghub-search-icon" />
          <input type="text" placeholder="Search country..." value={search} onChange={(e) => setSearch(e.target.value)} className="form-input flaghub-search-input" />
        </div>

        <div className="flaghub-filter-row">
          <span className="flaghub-filter-label">Confederation:</span>
          <div className="flaghub-confed-tags">
            {confederations.map(conf => (
              <button key={conf} onClick={() => setFilterConfed(conf)} className={`flaghub-filter-tag ${filterConfed === conf ? 'active' : ''}`}>{conf}</button>
            ))}
          </div>
        </div>

        <div className="flaghub-filter-row">
          <span className="flaghub-filter-label">Group stage:</span>
          <div className="flaghub-group-tags">
            {groups.map(g => (
              <button key={g} onClick={() => setFilterGroup(g)} className={`flaghub-group-tag ${filterGroup === g ? 'active' : ''}`}>{g === 'All' ? 'All' : `Group ${g}`}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-autofit mt-32">
        {filteredCountries.map(country => (
          <div key={country.id} className="glass-card flaghub-card" onClick={() => setSelectedCountry(country)}>
            <div className="waving-flag-container flaghub-flag-panel">
              <img src={`https://flagcdn.com/w320/${country.flagCode}.png`} alt={`${country.name} Flag`} className="waving-flag" />
            </div>

            <div className="flaghub-card-body">
              <div className="flaghub-card-info">
                <h4 className="country-name">{country.name}</h4>
                <span className={`badge badge-${country.confederation.toLowerCase()}`}>{country.confederation}</span>
              </div>
              <div className="card-meta">
                <span>Group {country.group}</span>
                <span className="theme-highlight theme-bold">Download</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCountries.length === 0 && (
        <div className="empty-state-content">
          <HelpCircle size={48} className="icon-muted" />
          <h4 className="mt-12">No countries matched your filters.</h4>
        </div>
      )}

      {selectedCountry && (
        <div className="modal-overlay-bg" onClick={() => setSelectedCountry(null)}>
          <div className="modal-window-panel glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title glow-text">{selectedCountry.name}</h3>
              <button onClick={() => setSelectedCountry(null)} className="modal-close-button">×</button>
            </div>

            <div className="modal-window-body">
              <div className="waving-flag-container modal-flag-wrapper">
                <img src={`https://flagcdn.com/w640/${selectedCountry.flagCode}.png`} alt={selectedCountry.name} className="waving-flag" />
              </div>

              <div className="palette-row">
                <span className="palette-label">Palette:</span>
                <div className="palette-colors">
                  {selectedCountry.colors.map(color => (
                    <div key={color} className="color-dot" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </div>

              <div className="modal-meta-grid">
                <div>
                  <span className="meta-title">CONFEDERATION</span>
                  <span className={`badge badge-${selectedCountry.confederation.toLowerCase()} modal-badge`}>{selectedCountry.confederation}</span>
                </div>
                <div>
                  <span className="meta-title">GROUP STAGE</span>
                  <span className="meta-val">Group {selectedCountry.group}</span>
                </div>
              </div>

              <div className="fun-fact-box">
                <p className="section-description"><strong>Fact:</strong> {selectedCountry.funFact}</p>
              </div>

              <div className="download-section">
                <div className="download-btns">
                  <button onClick={() => downloadSvgFlag(selectedCountry)} className="btn-secondary download-btn">
                    <Download size={14} />
                    <div className="download-btn-text">
                      <span>Standard Flag</span>
                      <span className="download-subtext">Vector SVG</span>
                    </div>
                  </button>

                  <button onClick={() => generateCircularBadge(selectedCountry)} disabled={downloadingType !== null} className="btn-secondary download-btn">
                    <Shield size={14} />
                    <div className="download-btn-text">
                      <span>Circular Badge</span>
                      <span className="download-subtext">512x512 Gold Trim PNG</span>
                    </div>
                    {downloadingType === 'badge' && <Check size={14} className="icon-success" />}
                  </button>

                  <button onClick={() => generatePhoneWallpaper(selectedCountry)} disabled={downloadingType !== null} className="btn-primary download-btn">
                    <Smartphone size={14} />
                    <div className="download-btn-text">
                      <span>Wallpaper</span>
                      <span className="download-subtext">1080x1920 Mobile PNG</span>
                    </div>
                    {downloadingType === 'wallpaper' && <Check size={14} className="icon-black" />}
                  </button>
                </div>
              </div>

              <div className="theme-apply-box">
                <button onClick={() => { onSelectFavoriteTeam(selectedCountry.id); setSelectedCountry(null); }} className="btn-secondary btn-small w-100">🎨 Apply Site Theme</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
