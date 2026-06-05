import React, { useState, useEffect, useRef } from 'react';
import { Download, FolderHeart, Share2, Sparkles, Lock } from 'lucide-react';
import { countries } from '../db/countries';

const APPLIANCES = [
  {
    id: 'retro-fridge',
    name: 'Retro Refrigerator',
    description: 'A classic 1950s style double-door refrigerator with heavy chrome trims.',
    basePrice: '$1,299'
  },
  {
    id: 'smart-speaker',
    name: 'Smart Speaker',
    description: '360° omnidirectional high-fidelity smart speaker with mesh acoustic fabric.',
    basePrice: '$249'
  },
  {
    id: 'espresso-maker',
    name: 'Espresso Maker',
    description: 'Commercial-grade metal body espresso machine with steam gauges.',
    basePrice: '$899'
  },
  {
    id: 'smart-mug',
    name: 'Smart Mug & Coaster',
    description: 'Self-heating ceramic smart mug with dynamic LED temperature gauge.',
    basePrice: '$99'
  }
];

export default function EquipmentCustomizer({ user, onOpenAuth }) {
  const [selectedAppliance, setSelectedAppliance] = useState(APPLIANCES[0]);
  const [selectedCountry, setSelectedCountry] = useState(countries[3]); // Argentina
  const [engraving, setEngraving] = useState('');
  const [finish, setFinish] = useState('glossy');
  const [accentStyle, setAccentStyle] = useState('chrome');
  const [isSaved, setIsSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [rendering, setRendering] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    drawAppliance();
    setIsSaved(false);
  }, [selectedAppliance, selectedCountry, engraving, finish, accentStyle]);

  const drawAppliance = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    setRendering(true);
    canvas.width = 800;
    canvas.height = 800;

    const flagImg = new Image();
    flagImg.crossOrigin = 'anonymous';
    flagImg.src = `https://flagcdn.com/w640/${selectedCountry.flagCode}.png`;
    
    flagImg.onload = () => {
      ctx.clearRect(0, 0, 800, 800);
      
      const bgGrad = ctx.createRadialGradient(400, 400, 100, 400, 400, 500);
      bgGrad.addColorStop(0, '#101020');
      bgGrad.addColorStop(1, '#05050b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 800, 800);
      
      ctx.strokeStyle = 'rgba(255,255,255,0.01)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 800; i += 50) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 800); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(800, i); ctx.stroke();
      }
      
      const teamColor = selectedCountry.colors[0];
      ctx.shadowColor = teamColor;
      ctx.shadowBlur = 80;
      ctx.fillStyle = `${teamColor}08`;
      ctx.beginPath(); ctx.arc(400, 400, 250, 0, Math.PI*2); ctx.fill();
      ctx.shadowBlur = 0;

      if (selectedAppliance.id === 'retro-fridge') {
        drawRetroFridge(ctx, flagImg);
      } else if (selectedAppliance.id === 'smart-speaker') {
        drawSmartSpeaker(ctx, flagImg);
      } else if (selectedAppliance.id === 'espresso-maker') {
        drawEspressoMaker(ctx, flagImg);
      } else if (selectedAppliance.id === 'smart-mug') {
        drawSmartMug(ctx, flagImg);
      }
      
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.letterSpacing = '2px';
      ctx.textAlign = 'center';
      ctx.fillText(`${APP_NAME.toUpperCase()} 2026 X ${selectedCountry.name.toUpperCase()} EDITION`, 400, 750);
      
      setRendering(false);
    };

    flagImg.onerror = () => {
      setRendering(false);
      alert("Failed to wrap flag around appliance. Check your network.");
    };
  };

  const drawRetroFridge = (ctx, flagImg) => {
    const x = 275; const y = 150; const w = 250; const h = 480; const radius = 24;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 35;
    ctx.shadowOffsetY = 20;
    ctx.fillStyle = '#000000';
    ctx.beginPath(); ctx.ellipse(x + w/2, y + h, w/2 - 10, 15, 0, 0, Math.PI*2); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + radius, y); ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - 10);
    ctx.quadraticCurveTo(x + w, y + h, x + w - 10, y + h);
    ctx.lineTo(x + 10, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - 10);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.clip();

    const aspect = flagImg.width / flagImg.height;
    ctx.drawImage(flagImg, x, y, w, w / aspect);
    if (w / aspect < h) {
      ctx.drawImage(flagImg, x, y + w / aspect - 5, w, h - (w / aspect) + 10);
    }

    ctx.fillStyle = '#000000';
    ctx.fillRect(x, y + 170, w, 6);

    if (finish === 'glossy') {
      const gloss = ctx.createLinearGradient(x, y, x + w, y);
      gloss.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
      gloss.addColorStop(0.3, 'rgba(255, 255, 255, 0.45)');
      gloss.addColorStop(0.32, 'rgba(255, 255, 255, 0.1)');
      gloss.addColorStop(0.7, 'rgba(0, 0, 0, 0.35)');
      gloss.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
      ctx.fillStyle = gloss;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 15;
      ctx.beginPath(); ctx.moveTo(x - 50, y + h); ctx.lineTo(x + w + 50, y); ctx.stroke();
    } else {
      const matte = ctx.createLinearGradient(x, y, x + w, y);
      matte.addColorStop(0, 'rgba(255,255,255,0.1)');
      matte.addColorStop(0.5, 'rgba(255,255,255,0)');
      matte.addColorStop(1, 'rgba(0,0,0,0.5)');
      ctx.fillStyle = matte;
      ctx.fillRect(x, y, w, h);
    }

    ctx.restore();

    const accentColor1 = accentStyle === 'chrome' ? '#d1d5db' : '#f59e0b';
    const accentColor2 = accentStyle === 'chrome' ? '#9ca3af' : '#d97706';
    const accentColor3 = accentStyle === 'chrome' ? '#ffffff' : '#fef3c7';

    ctx.fillStyle = accentColor2;
    ctx.fillRect(x, y + 170, w, 2);
    ctx.fillStyle = accentColor1;
    ctx.fillRect(x, y + 172, w, 2);

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 3;
    
    const fHandleGrad = ctx.createLinearGradient(x + 30, y + 100, x + 35, y + 100);
    fHandleGrad.addColorStop(0, accentColor2);
    fHandleGrad.addColorStop(0.5, accentColor3);
    fHandleGrad.addColorStop(1, accentColor1);
    ctx.fillStyle = fHandleGrad;
    ctx.fillRect(x + 25, y + 60, 12, 80);
    ctx.fillRect(x + 25, y + 55, 30, 8);
    ctx.fillRect(x + 25, y + 137, 30, 8);

    ctx.fillStyle = fHandleGrad;
    ctx.fillRect(x + 25, y + 210, 12, 120);
    ctx.fillRect(x + 25, y + 205, 30, 8);
    ctx.fillRect(x + 25, y + 322, 30, 8);

    ctx.fillStyle = '#111';
    ctx.fillRect(x + 20, y + h, 30, 8);
    ctx.fillRect(x + w - 50, y + h, 30, 8);

    ctx.fillStyle = accentColor3;
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '5px';
    ctx.fillText('FLAGFORGE', x + w/2 - 50, y + 35);
    ctx.restore();

    if (engraving) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.font = 'bold 10px Courier New, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(engraving.toUpperCase(), x + w/2, y + 420);
    }
  };

  const drawSmartSpeaker = (ctx, flagImg) => {
    const x = 280; const y = 200; const w = 240; const h = 400; const r = w / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = '#000000';
    ctx.beginPath(); ctx.ellipse(x + r, y + h, r - 10, 20, 0, 0, Math.PI*2); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + r, y, r, 25, 0, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h);
    ctx.ellipse(x + r, y + h, r, 25, 0, 0, Math.PI, false);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.clip();

    const aspect = flagImg.width / flagImg.height;
    ctx.drawImage(flagImg, x, y - 20, w, h + 40);

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.lineWidth = 1.5;
    for (let d = -400; d < 400; d += 6) {
      ctx.beginPath(); ctx.moveTo(x + d, y - 50); ctx.lineTo(x + d + 300, y + h + 50); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + w - d, y - 50); ctx.lineTo(x + w - d - 300, y + h + 50); ctx.stroke();
    }

    const shading = ctx.createLinearGradient(x, y, x + w, y);
    shading.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    shading.addColorStop(0.2, 'rgba(0, 0, 0, 0.25)');
    shading.addColorStop(0.5, 'rgba(255, 255, 255, 0.15)');
    shading.addColorStop(0.8, 'rgba(0, 0, 0, 0.25)');
    shading.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
    ctx.fillStyle = shading;
    ctx.fillRect(x - 5, y - 30, w + 10, h + 60);

    ctx.restore();

    const accent1 = accentStyle === 'chrome' ? '#d1d5db' : '#f59e0b';
    const accent2 = accentStyle === 'chrome' ? '#4b5563' : '#b45309';
    const accent3 = accentStyle === 'chrome' ? '#ffffff' : '#fef3c7';

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + r, y + h, r, 25, 0, 0, Math.PI, false);
    ctx.ellipse(x + r, y + h - 8, r - 2, 23, 0, Math.PI, 0, true);
    ctx.closePath();
    const baseGrad = ctx.createLinearGradient(x, y+h, x+w, y+h);
    baseGrad.addColorStop(0, accent2);
    baseGrad.addColorStop(0.5, accent3);
    baseGrad.addColorStop(1, accent2);
    ctx.fillStyle = baseGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + r, y, r, 25, 0, 0, Math.PI*2);
    const topCapGrad = ctx.createLinearGradient(x, y - 25, x + w, y + 25);
    topCapGrad.addColorStop(0, accent2);
    topCapGrad.addColorStop(0.3, accent3);
    topCapGrad.addColorStop(0.7, '#222');
    topCapGrad.addColorStop(1, accent2);
    ctx.fillStyle = topCapGrad;
    ctx.fill();

    ctx.strokeStyle = selectedCountry.colors[0];
    ctx.lineWidth = 4;
    ctx.shadowColor = selectedCountry.colors[0];
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.ellipse(x + r, y, r - 20, 20, 0, 0, Math.PI*2); ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(x + r, y, 40, 0, Math.PI*2); ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.font = '700 16px Courier New';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('-', x + r - 20, y);
    ctx.fillText('+', x + r + 20, y);
    ctx.fillText('⏵', x + r, y);
    ctx.restore();

    if (engraving) {
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(engraving.toUpperCase(), x + r, y + 120);
    }
  };

  const drawEspressoMaker = (ctx, flagImg) => {
    const x = 250; const y = 200; const w = 300; const h = 420;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = '#000';
    ctx.fillRect(x + 20, y + h - 10, w - 40, 25);
    ctx.restore();

    const acc1 = accentStyle === 'chrome' ? '#d1d5db' : '#f59e0b';
    const acc2 = accentStyle === 'chrome' ? '#6b7280' : '#b45309';
    const acc3 = accentStyle === 'chrome' ? '#ffffff' : '#fef3c7';

    ctx.fillStyle = '#1f2937';
    ctx.fillRect(x, y, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 20, y + 60, w - 40, 200);
    ctx.clip();
    const aspect = flagImg.width / flagImg.height;
    ctx.drawImage(flagImg, x + 20, y + 60, w - 40, (w - 40) / aspect);
    
    const frontShading = ctx.createLinearGradient(x + 20, y, x + w - 20, y);
    frontShading.addColorStop(0, 'rgba(0,0,0,0.35)');
    frontShading.addColorStop(0.3, 'rgba(255,255,255,0.1)');
    if (finish === 'glossy') {
      frontShading.addColorStop(0.32, 'rgba(255,255,255,0.45)');
      frontShading.addColorStop(0.35, 'rgba(255,255,255,0.1)');
    }
    frontShading.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = frontShading;
    ctx.fillRect(x + 20, y + 60, w - 40, 200);
    ctx.restore();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 20, y + 330, w - 40, 70);

    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 25, y + 380, w - 50, 15);
    ctx.fillStyle = acc1;
    for (let sx = x + 35; sx < x + w - 35; sx += 10) {
      ctx.fillRect(sx, y + 380, 4, 15);
    }

    ctx.fillStyle = acc1;
    ctx.fillRect(x, y, w, 20);
    ctx.fillRect(x + 20, y + 260, w - 40, 15);

    ctx.fillStyle = acc2;
    ctx.fillRect(x + w/2 - 25, y + 270, 50, 20);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 5;
    ctx.fillStyle = '#111';
    ctx.fillRect(x + w/2 - 10, y + 280, 20, 80);
    ctx.restore();

    ctx.fillStyle = acc1;
    ctx.fillRect(x + w/2 - 8, y + 290, 4, 10);
    ctx.fillRect(x + w/2 + 4, y + 290, 4, 10);

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x + w/2, y + 355, 18, 0, Math.PI, false);
    ctx.lineTo(x + w/2 - 18, y + 340);
    ctx.lineTo(x + w/2 + 18, y + 340);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8B5A2B';
    ctx.beginPath(); ctx.ellipse(x + w/2, y + 340, 15, 4, 0, 0, Math.PI*2); ctx.fill();

    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(x + 60, y + 100, 25, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = acc1;
    ctx.beginPath(); ctx.arc(x + 60, y + 100, 22, 0, Math.PI*2); ctx.stroke();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 60, y + 100); ctx.lineTo(x + 70, y + 90); ctx.stroke();

    ctx.fillStyle = acc3;
    ctx.font = 'bold 12px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('ELMT', x + w/2, y + 40);

    if (engraving) {
      ctx.fillStyle = '#fff';
      ctx.font = '700 9px Courier';
      ctx.fillText(engraving.toUpperCase(), x + w/2, y + 250);
    }
  };

  const drawSmartMug = (ctx, flagImg) => {
    const x = 300; const y = 250; const w = 200; const h = 260; const r = w / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 25;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.ellipse(x + r, y + h + 20, r + 20, 12, 0, 0, Math.PI*2); ctx.fill();
    ctx.restore();

    const coasterGrad = ctx.createLinearGradient(x - 20, y + h, x + w + 20, y + h);
    coasterGrad.addColorStop(0, '#222');
    coasterGrad.addColorStop(0.5, '#444');
    coasterGrad.addColorStop(1, '#111');
    ctx.fillStyle = coasterGrad;
    ctx.beginPath(); ctx.ellipse(x + r, y + h + 15, r + 20, 10, 0, 0, Math.PI*2); ctx.fill();

    ctx.save();
    ctx.shadowColor = selectedCountry.colors[0];
    ctx.shadowBlur = 10;
    ctx.strokeStyle = selectedCountry.colors[0];
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x + r, y + h + 15, r + 15, 8, 0, 0, Math.PI*2); ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + r, y, r, 10, 0, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h - 10);
    ctx.quadraticCurveTo(x + w, y + h, x + w - 10, y + h);
    ctx.lineTo(x + 10, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - 10);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.clip();

    const aspect = flagImg.width / flagImg.height;
    ctx.drawImage(flagImg, x, y - 10, w, h + 20);

    const shad = ctx.createLinearGradient(x, y, x + w, y);
    shad.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
    shad.addColorStop(0.15, 'rgba(0, 0, 0, 0.15)');
    shad.addColorStop(0.5, 'rgba(255,255,255,0.25)');
    if (finish === 'glossy') {
      shad.addColorStop(0.52, 'rgba(255,255,255,0.55)');
      shad.addColorStop(0.55, 'rgba(255,255,255,0.1)');
    }
    shad.addColorStop(0.85, 'rgba(0,0,0,0.15)');
    shad.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
    ctx.fillStyle = shad;
    ctx.fillRect(x, y - 20, w, h + 40);

    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.ellipse(x + r, y, r, 10, 0, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#4A2711';
    ctx.beginPath(); ctx.ellipse(x + r, y + 2, r - 4, 8, 0, 0, Math.PI*2); ctx.fill();
    ctx.restore();

    const acc1 = accentStyle === 'chrome' ? '#d1d5db' : '#f59e0b';
    const acc2 = accentStyle === 'chrome' ? '#9ca3af' : '#b45309';
    const acc3 = accentStyle === 'chrome' ? '#ffffff' : '#fef3c7';

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 4;
    
    ctx.beginPath();
    ctx.ellipse(x + w, y + h/2, 35, 60, 0, -Math.PI/2, Math.PI/2, false);
    const handleGrad = ctx.createLinearGradient(x + w, y + h/2 - 60, x + w + 35, y + h/2 + 60);
    handleGrad.addColorStop(0, acc2);
    handleGrad.addColorStop(0.5, acc3);
    handleGrad.addColorStop(1, acc1);
    ctx.strokeStyle = handleGrad;
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(x + r, y + h - 40, 16, 0, Math.PI*2); ctx.fill();
    
    ctx.fillStyle = selectedCountry.colors[0];
    ctx.font = 'bold 9px Courier New';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = selectedCountry.colors[0];
    ctx.shadowBlur = 5;
    ctx.fillText('55°C', x + r, y + h - 40);
    ctx.shadowBlur = 0;

    if (engraving) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(engraving.toUpperCase(), x + r, y + h - 90);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${selectedAppliance.id}_${selectedCountry.id}_edition.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}?tab=customizer&product=${selectedAppliance.id}&team=${selectedCountry.id}&finish=${finish}&accent=${accentStyle}`;
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch(err => console.error("Could not copy text: ", err));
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
      id: `equip_${Date.now()}`,
      type: 'equipment',
      title: `${selectedCountry.name} ${selectedAppliance.name}`,
      productName: selectedAppliance.name,
      countryName: selectedCountry.name,
      countryFlagCode: selectedCountry.flagCode,
      imageData: canvas.toDataURL('image/png'),
      createdAt: new Date().toLocaleDateString()
    };

    savedItems.unshift(newItem);
    localStorage.setItem(`wc_locker_${user.email}`, JSON.stringify(savedItems));
    setIsSaved(true);
  };

  return (
    <div className="container section-padding pt-20">
      <div className="text-center mb-24">
        <h2 className="section-heading-large glow-text">Dynamic Flag Equipment Center</h2>
        <p className="section-description section-center">
          Customize premium household appliances and electronics with the flags of the 2026 World Cup nations. Adjust textures, materials, and engrave your name.
        </p>
      </div>

      <div className="workspace-grid">
        {/* Canvas Render Panel (Left) */}
        <div className="workspace-canvas-panel glass-panel">
          <div className="workspace-canvas-container aspect-4-3">
            <canvas ref={canvasRef} className="workspace-canvas"></canvas>
            {rendering && (
              <div className="canvas-loading-overlay">
                <Sparkles className="pulse-glow icon-primary" />
                <span className="overlay-status">Wrapping Flag...</span>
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

        {/* Customization Control Dashboard (Right) */}
        <div className="workspace-control-panel glass-panel">
          <h3 className="panel-header-title glow-text">Customization Console</h3>

          {/* 1. Appliance Picker */}
          <div className="editor-field">
            <label className="editor-label">Select Equipment</label>
            <div className="two-column-grid">
              {APPLIANCES.map(app => (
                <button
                  key={app.id}
                  onClick={() => setSelectedAppliance(app)}
                  className={`btn-secondary equipment-select-btn ${selectedAppliance.id === app.id ? 'active' : ''}`}
                >
                  <span className="equipment-btn-title">{app.name}</span>
                  <span className="equipment-btn-meta">{app.basePrice}</span>
                </button>
              ))}
            </div>
            <p className="editor-hint">{selectedAppliance.description}</p>
          </div>

          {/* 2. Country Flag Selector */}
          <div className="editor-field">
            <label className="editor-label">Apply Country Flag</label>
            <select
              value={selectedCountry.id}
              onChange={(e) => setSelectedCountry(countries.find(c => c.id === e.target.value))}
              className="editor-dropdown"
            >
              {countries.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Texture Finish */}
          <div className="editor-field">
            <label className="editor-label">Appliance Finish</label>
            <div className="tabs-container">
              <button
                onClick={() => setFinish('glossy')}
                className={`tab-btn ${finish === 'glossy' ? 'active' : ''}`}
              >
                Glossy Enamel
              </button>
              <button
                onClick={() => setFinish('matte')}
                className={`tab-btn ${finish === 'matte' ? 'active' : ''}`}
              >
                Matte Powder
              </button>
            </div>
          </div>

          {/* 4. Metallic Accent Styling */}
          <div className="editor-field">
            <label className="editor-label">Metallic Accent Finish</label>
            <div className="tabs-container">
              <button
                onClick={() => setAccentStyle('chrome')}
                className={`tab-btn ${accentStyle === 'chrome' ? 'active' : ''}`}
              >
                Chrome Plating
              </button>
              <button
                onClick={() => setAccentStyle('gold')}
                className={`tab-btn ${accentStyle === 'gold' ? 'active' : ''}`}
              >
                24K Gold Trim
              </button>
            </div>
          </div>

          {/* 5. Custom Engraving text */}
          <div className="editor-field">
            <label className="editor-label">Laser Engraving (Optional)</label>
            <input
              type="text"
              placeholder="e.g. ARG-001 or CHAMPIONS"
              maxLength={18}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              className="form-input"
            />
          </div>

          {/* 6. Social Share Option */}
          <div className="share-row">
            <span className="share-label">Share Design Spec</span>
            <button onClick={handleCopyLink} className="btn-secondary btn-small">
              <Share2 size={12} />
              <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
