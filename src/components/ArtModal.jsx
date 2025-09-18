import React, { useState } from 'react';
import './ArtModal.css';
import { ART_LIBRARY } from '../data/artLibrary';

const ArtModal = ({ isOpen, onClose, onAccept, editingArt = null, selectedTraditions = [] }) => {
  const [artMode, setArtMode] = useState('custom'); // 'custom' or 'library'
  const [selectedLibraryArt, setSelectedLibraryArt] = useState(null);
  const [librarySearch, setLibrarySearch] = useState('');
  const [artData, setArtData] = useState({
    name: editingArt?.name || '',
    commitment: editingArt?.commitment || 'scene',
    description: editingArt?.description || '',
    activation: editingArt?.activation || '',
    duration: editingArt?.duration || '',
    range: editingArt?.range || '',
    notes: editingArt?.notes || ''
  });

  const resetForm = () => {
    setArtData({
      name: '',
      commitment: 'scene',
      description: '',
      activation: '',
      duration: '',
      range: '',
      notes: ''
    });
    setArtMode('custom');
    setSelectedLibraryArt(null);
    setLibrarySearch('');
  };

  const handleModeChange = (mode) => {
    setArtMode(mode);
    setSelectedLibraryArt(null);
    setLibrarySearch('');
    if (mode === 'custom') {
      resetForm();
    }
  };

  // Get available arts based on selected traditions
  const getAvailableArts = () => {
    const availableArts = [];
    
    selectedTraditions.forEach(traditionId => {
      let traditionKey = traditionId;
      
      // Map tradition IDs to ART_LIBRARY keys
      switch (traditionId) {
        case 'high-mage':
          traditionKey = 'highMagic';
          break;
        case 'elementalist':
          traditionKey = 'elementalMagic';
          break;
        case 'necromancer':
          traditionKey = 'necromancers';
          break;
        case 'healer':
          traditionKey = 'healers';
          break;
        case 'vowed':
          traditionKey = 'vowed';
          break;
        default:
          traditionKey = traditionId;
      }
      
      if (ART_LIBRARY[traditionKey]) {
        ART_LIBRARY[traditionKey].forEach(art => {
          availableArts.push({
            ...art,
            tradition: traditionId
          });
        });
      }
    });
    
    return availableArts;
  };

  const getFilteredLibraryArts = () => {
    const availableArts = getAvailableArts();
    
    if (!librarySearch.trim()) {
      return availableArts;
    }
    
    const searchTerm = librarySearch.toLowerCase();
    return availableArts.filter(art => 
      art.name.toLowerCase().includes(searchTerm) ||
      art.description.toLowerCase().includes(searchTerm)
    );
  };

  const handleLibraryArtSelect = (art) => {
    setSelectedLibraryArt(art);
    setArtData({
      name: art.name,
      commitment: art.commitment,
      description: art.description,
      activation: art.activation,
      duration: art.duration || '',
      range: art.range || '',
      notes: art.pageRef ? `Reference: ${art.pageRef}` : ''
    });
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
      // Create or update art with ID
      const art = {
        id: editingArt?.id || Date.now().toString(),
        ...artData
      };
      onAccept(art);
      if (!editingArt) {
        resetForm();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="art-modal">
        <h3>{editingArt ? 'Edit Art' : 'Add Art'}</h3>
        
        {/* Art Mode Selection */}
        {!editingArt && (
          <div className="mode-selector">
            <button 
              type="button" 
              className={`mode-button ${artMode === 'custom' ? 'active' : ''}`}
              onClick={() => handleModeChange('custom')}
            >
              Custom Art
            </button>
            <button 
              type="button" 
              className={`mode-button ${artMode === 'library' ? 'active' : ''}`}
              onClick={() => handleModeChange('library')}
            >
              Art Library
            </button>
          </div>
        )}

        {/* Library Search and Selection */}
        {artMode === 'library' && !editingArt && (
          <div className="library-section">
            <div className="form-group">
              <label htmlFor="librarySearch">Search Arts</label>
              <input
                type="text"
                id="librarySearch"
                value={librarySearch}
                onChange={(e) => setLibrarySearch(e.target.value)}
                placeholder="Search by name or description..."
              />
            </div>
            
            <div className="library-arts">
              <h4>Available Arts ({getFilteredLibraryArts().length})</h4>
              <div className="arts-list">
                {getFilteredLibraryArts().map((art, index) => (
                  <div 
                    key={`${art.tradition}-${art.name}-${index}`}
                    className={`art-item ${selectedLibraryArt?.name === art.name ? 'selected' : ''}`}
                    onClick={() => handleLibraryArtSelect(art)}
                  >
                    <div className="art-header">
                      <strong>{art.name}</strong>
                      <span className="art-tradition">{art.tradition}</span>
                    </div>
                    <div className="art-details">
                      <span className="commitment">Effort: {art.commitment}</span>
                      <span className="activation">{art.activation}</span>
                    </div>
                    <div className="art-description">{art.description}</div>
                    {art.pageRef && <div className="page-ref">{art.pageRef}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {/* Art Name */}
          <div className="form-group">
            <label htmlFor="artName">
              Art Name
              <span className="required">*</span>
            </label>
            <input
              type="text"
              id="artName"
              value={artData.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              placeholder="Enter art name"
              required
            />
          </div>

          {/* Effort Commitment */}
          <div className="form-group">
            <label htmlFor="commitment">Effort Commitment</label>
            <select
              id="commitment"
              value={artData.commitment}
              onChange={(e) => handleFieldChange('commitment', e.target.value)}
            >
              <option value="instant">Commit Effort</option>
              <option value="scene">Commit Effort for the scene</option>
              <option value="day">Commit Effort for the day</option>
            </select>
          </div>

          {/* Activation */}
          <div className="form-group">
            <label htmlFor="activation">Activation</label>
            <input
              type="text"
              id="activation"
              value={artData.activation}
              onChange={(e) => handleFieldChange('activation', e.target.value)}
              placeholder="e.g., Action, Turn, On Turn, Instant"
            />
          </div>

          {/* Duration */}
          <div className="form-group">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              value={artData.duration}
              onChange={(e) => handleFieldChange('duration', e.target.value)}
              placeholder="e.g., Instant, Scene, Constant, 10 minutes"
            />
          </div>

          {/* Range */}
          <div className="form-group">
            <label htmlFor="range">Range</label>
            <input
              type="text"
              id="range"
              value={artData.range}
              onChange={(e) => handleFieldChange('range', e.target.value)}
              placeholder="e.g., Self, Touch, 100 feet, Sight"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={artData.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              placeholder="Describe the art's effects..."
              rows="4"
            />
          </div>

          {/* Notes */}
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              value={artData.notes}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              placeholder="Additional notes, house rules, etc."
              rows="3"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="save-button">
              {editingArt ? 'Update Art' : 'Add Art'}
            </button>
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => {
                if (!editingArt) {
                  resetForm();
                }
                onClose();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArtModal;