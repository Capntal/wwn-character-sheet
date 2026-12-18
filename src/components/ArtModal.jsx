import { useState } from 'react';
import { ART_COMMITMENT_LABELS } from '../data/constants';
import '../styles/components/modals/ArtModal.css';
import ArtLibraryModal from './ArtLibraryModal';

const ArtModal = ({ onClose, onAccept, editingArt = null, selectedTraditions = [] }) => {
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
      onAccept(artData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-panel art-modal">
        <div className="modal-header">
          <h3>{editingArt ? 'Edit Art' : 'Add New Art'}</h3>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>&times;</button>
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
                {Object.entries(ART_COMMITMENT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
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
