import React, { useState, useEffect, useRef } from 'react';
import { Download, FolderHeart, Share2, MessageSquare, RefreshCw, Lock } from 'lucide-react';
import { countries } from '../db/countries';

import { APP_NAME } from '../constants';

const TEMPLATES = [
  {
    id: 'rivalry-vs',
    name: 'Rivalry Face-off',
    description: 'Two flags side by side with chat bubbles and customized rivalry caption.'
  },
  {
    id: 'scoreboard-banter',
    name: 'Stadium Scoreboard',
    description: 'A stadium display board showing custom goals and a humbling headline.'
  },
  {
    id: 'group-survival',
    name: 'Group Survival',
    description: 'A badge celebrating (or mocking) group stages achievements.'
  }
];

export default function BanterGenerator({ user, onOpenAuth }) {
  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [teamA, setTeamA] = useState(countries[3]); // Argentina
  const [teamB, setTeamB] = useState(countries[6]); // England
  const [caption, setCaption] = useState("Where's your trophy cabinet?");
  const [subCaption, setSubCaption] = useState("We're waiting...");
  const [scoreA, setScoreA] = useState('3');
  const [scoreB, setScoreB] = useState('0');
  const [isSaved, setIsSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [rendering, setRendering] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    drawMeme();
    setIsSaved(false);
  }, [template, teamA, teamB, caption, subCaption, scoreA, scoreB]);

  const drawMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    setRendering(true);

    canvas.width = 800;
    canvas.height = 600;

    const flagA = new Image();
    const flagB = new Image();
    flagA.crossOrigin = 'anonymous';
    flagB.crossOrigin = 'anonymous';

    flagA.src = `https://flagcdn.com/w640/${teamA.flagCode}.png`;
    flagB.src = `https://flagcdn.com/w640/${teamB.flagCode}.png`;

    let imagesLoaded = 0;
    const checkLoad = () => {
      imagesLoaded++;
      if (imagesLoaded === 2) {
        renderMemeCanvas(ctx, flagA, flagB);
        setRendering(false);
      }
    };

    flagA.onload = checkLoad;
    flagB.onload = checkLoad;
    flagA.onerror = () => { setRendering(false); };
    flagB.onerror = () => { setRendering(false); };
  };

  const renderMemeCanvas = (ctx, flagA, flagB) => {
    ctx.fillStyle = '#0a0a14';
    ctx.fillRect(0, 0, 800, 600);

    const colorA = teamA.colors[0];
    const colorB = teamB.colors[0];

    const glowA = ctx.createRadialGradient(150, 300, 50, 200, 300, 300);
    glowA.addColorStop(0, `${colorA}33`);
    glowA.addColorStop(1, 'rgba(10,10,20,0)');
    ctx.fillStyle = glowA;
    ctx.fillRect(0, 0, 400, 600);

    const glowB = ctx.createRadialGradient(650, 300, 50, 600, 300, 300);
    glowB.addColorStop(0, `${colorB}33`);
    glowB.addColorStop(1, 'rgba(10,10,20,0)');
    ctx.fillStyle = glowB;
    ctx.fillRect(400, 0, 400, 600);

    const divGrad = ctx.createLinearGradient(400, 0, 400, 600);
    divGrad.addColorStop(0, 'rgba(255,255,255,0.01)');
    divGrad.addColorStop(0.5, 'rgba(255,255,255,0.1)');
    divGrad.addColorStop(1, 'rgba(255,255,255,0.01)');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(400, 0); ctx.lineTo(400, 600);
    ctx.stroke();

    if (template.id === 'rivalry-vs') {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 10;
      ctx.beginPath(); ctx.arc(200, 260, 110, 0, Math.PI*2); ctx.clip();
      ctx.drawImage(flagA, 200 - 165, 260 - 110, 330, 220);
      ctx.restore();

      ctx.strokeStyle = colorA;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(200, 260, 110, 0, Math.PI*2); ctx.stroke();

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 10;
      ctx.beginPath(); ctx.arc(600, 260, 110, 0, Math.PI*2); ctx.clip();
      ctx.drawImage(flagB, 600 - 165, 260 - 110, 330, 220);
      ctx.restore();

      ctx.strokeStyle = colorB;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(600, 260, 110, 0, Math.PI*2); ctx.stroke();

      ctx.save();
      ctx.fillStyle = '#ff0055';
      ctx.shadowColor = '#ff0055';
      ctx.shadowBlur = 15;
      ctx.beginPath(); ctx.arc(400, 260, 35, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('VS', 400, 260);
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(teamA.name.toUpperCase(), 200, 410);
      ctx.fillText(teamB.name.toUpperCase(), 600, 410);

      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(100, 450, 600, 90, 12);
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`"${caption}"`, 400, 490);
      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(subCaption, 400, 520);

    } else if (template.id === 'scoreboard-banter') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(80, 80, 640, 300);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 8;
      ctx.strokeRect(80, 80, 640, 300);

      ctx.fillStyle = '#022c22';
      ctx.fillRect(100, 100, 600, 260);

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 2;
      for (let lx = 100; lx < 700; lx += 10) {
        ctx.beginPath(); ctx.moveTo(lx, 100); ctx.lineTo(lx, 360); ctx.stroke();
      }

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 36px Courier New';
      ctx.textAlign = 'left';
      ctx.fillText(teamA.name.substring(0, 8).toUpperCase(), 130, 160);
      ctx.textAlign = 'right';
      ctx.fillText(teamB.name.substring(0, 8).toUpperCase(), 670, 160);

      ctx.drawImage(flagA, 130, 190, 80, 53);
      ctx.drawImage(flagB, 590, 190, 80, 53);

      ctx.fillStyle = '#f87171';
      ctx.font = '800 90px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText(scoreA, 300, 230);
      ctx.fillText(scoreB, 500, 230);
      
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(':', 400, 220);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 20px Courier New';
      ctx.fillText('FULL TIME', 400, 310);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(caption, 400, 460);
      
      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(subCaption, 400, 510);

    } else if (template.id === 'group-survival') {
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.strokeRect(50, 50, 700, 500);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.strokeRect(60, 60, 680, 480);

      ctx.fillStyle = '#d4af37';
      ctx.font = '36px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('⭐ ⭐ ⭐', 400, 120);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OFFICIAL FAN DISMISSAL DECREE', 400, 180);

      ctx.save();
      ctx.beginPath();
      ctx.arc(400, 280, 60, 0, Math.PI*2);
      ctx.clip();
      ctx.drawImage(flagB, 400 - 90, 280 - 60, 180, 120);
      ctx.restore();

      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(400, 280, 60, 0, Math.PI*2); ctx.stroke();

      ctx.fillStyle = 'var(--text-muted)';
      ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`This certifies that the nation of`, 400, 380);
      
      ctx.fillStyle = '#fbbf24';
      ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(teamB.name.toUpperCase(), 400, 420);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`"${caption}"`, 400, 470);

      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`VERDICT: ${subCaption.toUpperCase()}`, 400, 510);
    }

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${APP_NAME.toUpperCase()} MEME STUDIO`, 780, 580);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `world_cup_banter_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveToLocker = () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    const savedItems = JSON.parse(localStorage.getItem(`wc_locker_${user.email}`) || '[]');
    
    const newItem = {
      id: `banter_${Date.now()}`,
      type: 'banter',
      title: `Banter: ${teamA.name} vs ${teamB.name}`,
      teamAName: teamA.name,
      teamBName: teamB.name,
      imageData: canvas.toDataURL('image/png'),
      createdAt: new Date().toLocaleDateString()
    };

    savedItems.unshift(newItem);
    localStorage.setItem(`wc_locker_${user.email}`, JSON.stringify(savedItems));
    setIsSaved(true);
  };

  const shareToSocial = (network) => {
    const text = encodeURIComponent(`Check out this World Cup banter meme! ${caption} - ${subCaption} #WorldCup2026`);
    const shareUrl = encodeURIComponent(window.location.origin);
    
    let url = '';
    if (network === 'twitter') {
      url = `https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}`;
    } else if (network === 'whatsapp') {
      url = `https://api.whatsapp.com/send?text=${text}%20${shareUrl}`;
    } else if (network === 'facebook') {
      url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    }

    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}?tab=banter&template=${template.id}&ta=${teamA.id}&tb=${teamB.id}&cap=${encodeURIComponent(caption)}&sub=${encodeURIComponent(subCaption)}&sa=${scoreA}&sb=${scoreB}`;
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch(err => console.error("Could not copy: ", err));
  };

  return (
    <div className="container section-padding pt-20">
      <div className="text-center mb-24">
        <h2 className="section-heading-large glow-text">Banter Meme Studio</h2>
        <p className="section-description section-center">
          Create customized rivalry graphics, stadium scoreboard edits, and group survival decrees. Tease your friends with dynamic canvas downloads and social sharing!
        </p>
      </div>

      <div className="workspace-grid">
        {/* Meme preview panel (Left) */}
        <div className="workspace-canvas-panel glass-panel">
          <div className="workspace-canvas-container aspect-4-3">
            <canvas ref={canvasRef} className="workspace-canvas"></canvas>
            {rendering && (
              <div className="canvas-loading-overlay">
                <RefreshCw className="pulse-glow icon-primary" />
                <span className="overlay-status">Re-drawing Canvas...</span>
              </div>
            )}
          </div>

          <div className="workspace-canvas-actions">
            <button onClick={handleSaveToLocker} className="btn-secondary btn-flex">
              <span>{isSaved ? 'Saved!' : 'Save Locker'}</span>
              {!user && <Lock size={12} className="icon-muted" />}
            </button>
            <button onClick={handleDownload} className="btn-primary btn-flex">
              <span>Download PNG</span>
            </button>
          </div>
        </div>

        {/* Customization control panel (Right) */}
        <div className="workspace-control-panel glass-panel">
          <h3 className="panel-header-title glow-text">Banter Settings</h3>

          {/* 1. Template Select */}
            <div className="editor-field">
            <label className="editor-label">Meme Layout</label>
            <div className="template-grid">
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t)}
                  className={`btn-secondary template-btn ${template.id === t.id ? 'active' : ''}`}
                >
                  <span className="template-btn-title">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Rival Selection */}
          <div className="two-column-grid">
            <div className="editor-field">
              <label className="editor-label">Team A (Me)</label>
              <select
                value={teamA.id}
                onChange={(e) => setTeamA(countries.find(c => c.id === e.target.value))}
                className="editor-dropdown"
              >
                {countries.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="editor-field">
              <label className="editor-label">Team B (Rival)</label>
              <select
                value={teamB.id}
                onChange={(e) => setTeamB(countries.find(c => c.id === e.target.value))}
                className="editor-dropdown"
              >
                {countries.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Scoreboard Inputs if score template selected */}
          {template.id === 'scoreboard-banter' && (
            <div className="two-column-grid">
              <div className="editor-field">
                <label className="editor-label">Team A Goals</label>
                <input
                  type="number"
                  min="0"
                  max="99"
                  value={scoreA}
                  onChange={(e) => setScoreA(e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="editor-field">
                <label className="editor-label">Team B Goals</label>
                <input
                  type="number"
                  min="0"
                  max="99"
                  value={scoreB}
                  onChange={(e) => setScoreB(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
          )}

          {/* 3. Captions */}
          <div className="editor-field">
            <label className="editor-label">Headline / Primary Text</label>
            <input
              type="text"
              value={caption}
              maxLength={40}
              onChange={(e) => setCaption(e.target.value)}
              className="form-input"
              placeholder="e.g. It's coming home..."
            />
          </div>

          <div className="editor-field">
            <label className="editor-label">Subtitle / Punchline</label>
            <input
              type="text"
              value={subCaption}
              maxLength={40}
              onChange={(e) => setSubCaption(e.target.value)}
              className="form-input"
              placeholder="e.g. Try again later."
            />
          </div>

          {/* 4. Social Sharing */}
          <div className="share-options">
            <label className="editor-label">Share to Socials</label>
            
            <div className="share-buttons">
              <button onClick={() => shareToSocial('twitter')} className="btn-secondary btn-social btn-twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="icon-margin-right">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>X</span>
              </button>
              <button onClick={() => shareToSocial('whatsapp')} className="btn-secondary btn-social btn-whatsapp">
                <MessageSquare size={14} className="icon-margin-right" />
                <span>WhatsApp</span>
              </button>
              <button onClick={() => shareToSocial('facebook')} className="btn-secondary btn-social btn-facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="icon-margin-right">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.85z"/>
                </svg>
                <span>FB</span>
              </button>
            </div>

            <button onClick={handleCopyLink} className="btn-secondary btn-block">
              <Share2 size={14} />
              <span>{isCopied ? 'Link Copied!' : 'Copy Config Link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
