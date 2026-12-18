import React, { useState } from 'react';
import '../styles/components/modals/ArtLibraryModal.css';
import { ART_LIBRARY } from '../data/artLibrary';

const ArtLibraryModal = ({ isOpen, onClose, onSelectArt, selectedTraditions = [] }) => {
  const [search, setSearch] = useState('');
  const [selectedTradition, setSelectedTradition] = useState('all');
  const [selectedArt, setSelectedArt] = useState(null);

  // Get available arts based on selected traditions
  const getAvailableArts = () => {
    const availableArts = [];
    
    selectedTraditions.forEach(traditionId => {
      let traditionKey = traditionId;
      let traditionDisplayName = traditionId;
      
      // Map tradition IDs to ART_LIBRARY keys and display names
      switch (traditionId) {
        case 'high-mage':
          traditionKey = 'highMagic';
          traditionDisplayName = 'High Magic';
          break;
        case 'elementalist':
          traditionKey = 'elementalMagic';
          traditionDisplayName = 'Elemental Magic';
          break;
        case 'necromancer':
          traditionKey = 'necromancers';
          traditionDisplayName = 'Necromancer';
          break;
        case 'healer':
          traditionKey = 'healers';
          traditionDisplayName = 'Healer';
          break;
        case 'vowed':
          traditionKey = 'vowed';
          traditionDisplayName = 'Vowed';
          break;
        default:
          traditionKey = traditionId;
          traditionDisplayName = traditionId;
      }
      
      if (ART_LIBRARY[traditionKey]) {
        ART_LIBRARY[traditionKey].forEach(art => {
          availableArts.push({
            ...art,
            tradition: traditionDisplayName,
            traditionId: traditionId
          });
        });
      }
    });
    
    return availableArts;
  };

  // Get unique traditions for filtering
  const getAvailableTraditions = () => {
    const arts = getAvailableArts();
    // First get unique tradition IDs, then map to objects
    const uniqueTraditionIds = [...new Set(arts.map(art => art.traditionId))];
    const traditions = uniqueTraditionIds.map(id => {
      const art = arts.find(a => a.traditionId === id);
      return { id: id, name: art.tradition };
    });
    return traditions;
  };

  // Filter arts based on search and tradition
  const getFilteredArts = () => {
    let arts = getAvailableArts();
    
    // Filter by tradition
    if (selectedTradition !== 'all') {
      arts = arts.filter(art => art.traditionId === selectedTradition);
    }
    
    // Filter by search
    if (search.trim()) {
      const searchTerm = search.toLowerCase();
      arts = arts.filter(art => 
        art.name.toLowerCase().includes(searchTerm) ||
        art.description.toLowerCase().includes(searchTerm) ||
        art.activation.toLowerCase().includes(searchTerm) ||
        art.commitment.toLowerCase().includes(searchTerm)
      );
    }
    
    return arts;
  };

  const handleArtSelect = (art) => {
    setSelectedArt(art);
  };

  const handleConfirmSelection = () => {
    if (selectedArt) {
      onSelectArt(selectedArt);
      onClose();
    }
  };

  const resetAndClose = () => {
    setSearch('');
    setSelectedTradition('all');
    setSelectedArt(null);
    onClose();
  };

  if (!isOpen) return null;

  const filteredArts = getFilteredArts();
  const availableTraditions = getAvailableTraditions();

  return (
    <div className="library-modal-overlay">
      <div className="modal-panel library-modal art-library-modal">
        <div className="library-header">
          <h2>Art Library</h2>
          <button className="close-button" aria-label="Close" onClick={resetAndClose}>×</button>
        </div>
        
        <div className="library-controls">
          <div className="search-section">
            <label htmlFor="artSearch">Search Arts</label>
            <input
              type="text"
              id="artSearch"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, description, activation, or commitment..."
            />
          </div>
          
          <div className="filter-section">
            <label htmlFor="traditionFilter">Filter by Tradition</label>
            <select
              id="traditionFilter"
              value={selectedTradition}
              onChange={(e) => setSelectedTradition(e.target.value)}
            >
              <option value="all">All Traditions ({getAvailableArts().length})</option>
              {availableTraditions.map(tradition => (
                <option key={tradition.id} value={tradition.id}>
                  {tradition.name} ({getAvailableArts().filter(art => art.traditionId === tradition.id).length})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="library-content">
          <div className="arts-grid">
            <div className="arts-count">
              {filteredArts.length} art{filteredArts.length !== 1 ? 's' : ''} found
            </div>
            
            <div className="arts-list">
              {filteredArts.map((art, index) => (
                <div 
                  key={`${art.traditionId}-${art.name}-${index}`}
                  className={`library-art-card ${selectedArt?.name === art.name ? 'selected' : ''}`}
                  onClick={() => handleArtSelect(art)}
                >
                  <div className="art-card-header">
                    <h4 className="art-name">{art.name}</h4>
                    <span className="art-tradition-badge">{art.tradition}</span>
                  </div>
                  
                  <div className="art-card-meta">
                    <span className="art-commitment">
                      <strong>Effort:</strong> {art.commitment}
                    </span>
                    <span className="art-activation">
                      <strong>Activation:</strong> {art.activation}
                    </span>
                  </div>
                  
                  <div className="art-card-description">
                    {art.description}
                  </div>
                  
                  {art.pageRef && (
                    <div className="art-card-reference">
                      {art.pageRef}
                    </div>
                  )}
                </div>
              ))}
              
              {filteredArts.length === 0 && (
                <div className="no-arts-message">
                  No arts found matching your search criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="library-footer">
          <div className="selection-info">
            {selectedArt ? (
              <span>Selected: <strong>{selectedArt.name}</strong></span>
            ) : (
              <span>Select an art to add to your character</span>
            )}
          </div>
          
          <div className="library-buttons">
            <button 
              className="confirm-button" 
              onClick={handleConfirmSelection}
              disabled={!selectedArt}
            >
              Add Selected Art
            </button>
            <button className="cancel-button" onClick={resetAndClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtLibraryModal;