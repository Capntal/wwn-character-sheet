import React, { useState } from 'react';
import '../styles/components/modals/FocusLibraryModal.css';
import { FOCI_LIBRARY } from '../data/fociLibrary';

const FocusLibraryModal = ({ isOpen, onClose, onSelect }) => {
  const [search, setSearch] = useState('');
  const [selectedFocus, setSelectedFocus] = useState(null);

  // Filter foci based on search term
  const getFilteredFoci = () => {
    if (!search.trim()) {
      return FOCI_LIBRARY;
    }
    
    return FOCI_LIBRARY.filter(focus =>
      focus.name.toLowerCase().includes(search.toLowerCase()) ||
      focus.description.toLowerCase().includes(search.toLowerCase()) ||
      focus.level1.toLowerCase().includes(search.toLowerCase()) ||
      (focus.level2 && focus.level2.toLowerCase().includes(search.toLowerCase()))
    );
  };

  const handleFocusSelect = (focus) => {
    setSelectedFocus(focus);
  };

  const handleConfirmSelection = () => {
    if (selectedFocus) {
      onSelect(selectedFocus);
      onClose();
      resetModal();
    }
  };

  const resetModal = () => {
    setSearch('');
    setSelectedFocus(null);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  const filteredFoci = getFilteredFoci();

  return (
    <div className="modal-overlay">
      <div className="modal-panel library-modal focus-library-modal">
        <h3>Focus Library</h3>
        
        {/* Search */}
        <div className="form-group">
          <label htmlFor="focusSearch">Search Foci</label>
          <input
            id="focusSearch"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or description..."
            className="library-search"
          />
        </div>

        {/* Focus List */}
        <div className="library-foci">
          {filteredFoci.map((focus, index) => (
            <div
              key={`${focus.name}-${index}`}
              className={`library-focus ${selectedFocus === focus ? 'selected' : ''}`}
              onClick={() => handleFocusSelect(focus)}
            >
              <div className="library-focus-header">
                <span className="library-focus-name">{focus.name}</span>
                <span className="library-focus-ref">{focus.pageRef}</span>
              </div>
              
              <div className="library-focus-description">
                {focus.description}
              </div>
              
              <div className="library-focus-levels">
                <div className="focus-level">
                  <strong>Level 1:</strong> {focus.level1}
                </div>
                {focus.level2 && (
                  <div className="focus-level">
                    <strong>Level 2:</strong> {focus.level2}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No results message */}
        {filteredFoci.length === 0 && (
          <div className="no-results">
            <p>No foci found matching your search.</p>
          </div>
        )}

        {/* Modal Buttons */}
        <div className="modal-buttons">
          <button 
            type="button" 
            className="save-button"
            onClick={handleConfirmSelection}
            disabled={!selectedFocus}
          >
            Select Focus
          </button>
          <button 
            type="button" 
            className="cancel-button"
            onClick={handleClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default FocusLibraryModal;