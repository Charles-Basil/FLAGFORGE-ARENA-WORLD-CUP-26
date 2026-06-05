import React, { useState, useEffect } from 'react';
import { Download, Trash2, FolderOpen, Heart, Eye } from 'lucide-react';

export default function Locker({ user, onOpenAuth }) {
  const [items, setItems] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    if (user) {
      loadLockerItems();
    }
  }, [user]);

  const loadLockerItems = () => {
    const saved = JSON.parse(localStorage.getItem(`wc_locker_${user.email}`) || '[]');
    setItems(saved);
  };

  const handleDelete = (itemId, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this creation?")) return;
    
    const updated = items.filter(item => item.id !== itemId);
    localStorage.setItem(`wc_locker_${user.email}`, JSON.stringify(updated));
    setItems(updated);
    if (previewItem && previewItem.id === itemId) {
      setPreviewItem(null);
    }
  };

  const handleDownload = (item, e) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = item.imageData;
    link.download = `${item.title.replace(/\s+/g, '_').toLowerCase()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredItems = items.filter(item => {
    if (filterType === 'all') return true;
    return item.type === filterType;
  });

  if (!user) {
    return (
      <div className="container section-padding empty-state-center">
        <div className="locker-empty-card glass-panel">
          <FolderOpen size={48} className="locker-empty-icon" />
          <h2 className="glow-text section-heading">Locker is Locked</h2>
          <p className="editor-hint">
            Please sign up or log in to unlock your personalized locker where you can save custom flag designs and rivalry memes.
          </p>
          <button onClick={onOpenAuth} className="btn-primary mt-12">
            Sign In to Unlock
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-padding pt-20">
      <div className="text-center mb-24">
        <h2 className="glow-text section-heading-large">{user.username}'s Locker</h2>
        <p className="section-description">Revisit, download, or manage your custom-crafted World Cup creations stored securely in your browser.</p>
      </div>

      <div className="tabs-container tabs-center">
        <button 
          onClick={() => setFilterType('all')}
          className={`tab-btn ${filterType === 'all' ? 'active' : ''}`}
        >
          All ({items.length})
        </button>
        <button 
          onClick={() => setFilterType('equipment')}
          className={`tab-btn ${filterType === 'equipment' ? 'active' : ''}`}
        >
          Equipment ({items.filter(i => i.type === 'equipment').length})
        </button>
        <button 
          onClick={() => setFilterType('banter')}
          className={`tab-btn ${filterType === 'banter' ? 'active' : ''}`}
        >
          Banter ({items.filter(i => i.type === 'banter').length})
        </button>
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid-autofit mt-32">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="glass-card locker-card" 
              onClick={() => setPreviewItem(item)}
            >
              <div className="locker-card-thumb">
                <img src={item.imageData} alt={item.title} className="locker-card-img" />
                <div className="locker-hover">
                  <Eye size={20} className="icon-primary" />
                </div>
              </div>
              
              <div className="locker-card-body">
                <h4 className="locker-item-title">{item.title}</h4>
                <p className="locker-item-meta">{item.createdAt}</p>
                
                <div className="locker-card-actions">
                  <button 
                    onClick={(e) => handleDelete(item.id, e)} 
                    className="btn-secondary btn-icon-danger"
                  >
                    <Trash2 size={14} />
                  </button>
                  <button 
                    onClick={(e) => handleDownload(item, e)} 
                    className="btn-primary btn-flex"
                  >
                    <Download size={14} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="locker-no-content">
          <Heart size={40} className="icon-muted" />
          <h4 className="mt-12">Your locker is empty!</h4>
          <p className="editor-hint max-w-300">
            Head over to the Customizer or Banter Studio to craft your first designs.
          </p>
        </div>
      )}

      {previewItem && (
        <div className="modal-overlay-bg" onClick={() => setPreviewItem(null)}>
          <div className="modal-window-panel glass-panel preview-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">{previewItem.title}</h3>
                <button className="modal-close-button" onClick={() => setPreviewItem(null)}>×</button>
              </div>
            
              <div className="preview-image-wrapper">
                <img src={previewItem.imageData} alt={previewItem.title} className="preview-image" />
              </div>

              <div className="modal-actions-row">
                <button onClick={(e) => handleDelete(previewItem.id, e)} className="btn-secondary btn-danger-small">
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
                <button onClick={(e) => { handleDownload(previewItem, e); setPreviewItem(null); }} className="btn-primary btn-danger-small">
                  <Download size={14} />
                  <span>Download PNG</span>
                </button>
              </div>
            </div>
        </div>
      )}
    </div>
  );
}
