import React, { useState } from 'react';
import '../styles/components/modals/ArtModal.css';
import ArtLibraryModal from './ArtLibraryModal';

const ArtModal = ({ isOpen, onClose, onAccept, editingArt = null, selectedTraditions = [] }) => {
  const [isLibraryModalOpen, setIsLibraryModalOpen] = useState(false);
  
  const [artData, setArtData] = useState({
    name: editingArt?.name || '',
    commitment: editingArt?.commitment || 'scene',
    activation: editingArt?.activation || '',
    description: editingArt?.description || '',
    duration: editingArt?.duration || '',
    range: editingArt?.range || '',
    notes: editingArt?.notes || ''
  });

  const resetForm = () => {
    setArtData({
      name: '',
      commitment: 'scene',
      activation: '',
      description: '',
      duration: '',
      range: '',
      notes: ''
    });
  };

  const handleLibrarySelect = (art) => {
    setArtData({
      name: art.name,
      commitment: art.commitment,
      activation: art.activation || '',
      description: art.description,
      duration: art.duration || '',
      range: art.range || '',
      notes: art.pageRef ? `Reference: ${art.pageRef}` : ''
    });
    setIsLibraryModalOpen(false);
  };

  const handleFieldChange = (field, value) => {
    setArtData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (artData.name.trim()) {
      const artToSave = {
        id: editingArt?.id || Date.now().toString(),
        ...artData
      };
      onAccept(artToSave);
      if (!editingArt) {
        resetForm();
      }
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content art-modal">
        <div className="modal-header">
          <h3>{editingArt ? 'Edit Art' : 'Add New Art'}</h3>
          <button type="button" className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          {!editingArt && selectedTraditions.length > 0 && (
            <div className="library-section">
              <button
                type="button"
                className="library-browse-btn"
                onClick={() => setIsLibraryModalOpen(true)}
              >
                Browse Art Library
              </button>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="art-name">Name*</label>
              <input
                type="text"
                id="art-name"
                value={artData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="art-commitment">Commitment</label>
              <select
                id="art-commitment"
                value={artData.commitment}
                onChange={(e) => handleFieldChange('commitment', e.target.value)}
              >
                <option value="scene">Scene</option>
                <option value="day">Day</option>
                <option value="month">Month</option>
                <option value="permanent">Permanent</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="art-description">Description</label>
            <textarea
              id="art-description"
              value={artData.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              rows="4"
              placeholder="Describe the art's effects and mechanics..."
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingArt ? 'Update Art' : 'Add Art'}
            </button>
          </div>
        </form>
      </div>

      {isLibraryModalOpen && (
        <ArtLibraryModal
          isOpen={isLibraryModalOpen}
          onClose={() => setIsLibraryModalOpen(false)}
          onSelectArt={handleLibrarySelect}
          selectedTraditions={selectedTraditions}
        />
      )}
    </div>
  );
};

export default ArtModal;
