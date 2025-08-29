import React, { useState } from 'react';
import './FocusModal.css';

const FocusModal = ({ isOpen, onClose, onAccept }) => {
  const [focusData, setFocusData] = useState({
    name: '',
    level: 1,
    description: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (focusData.name.trim()) {
      onAccept(focusData);
      setFocusData({ name: '', level: 1, description: '' }); // Reset form
    }
  };

  return (
    <div className="modal-overlay">
      <div className="focus-modal">
        <h3>Add Focus</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="focusName">Focus Name</label>
            <input
              type="text"
              id="focusName"
              value={focusData.name}
              onChange={(e) => setFocusData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter focus name..."
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="focusLevel">Level</label>
            <select
              id="focusLevel"
              value={focusData.level}
              onChange={(e) => setFocusData(prev => ({ ...prev, level: parseInt(e.target.value) }))}
            >
              <option value={1}>Level 1</option>
              <option value={2}>Level 2</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="focusDescription">Description</label>
            <textarea
              id="focusDescription"
              value={focusData.description}
              onChange={(e) => setFocusData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter focus description and benefits..."
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="save-button">
              Add Focus
            </button>
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => {
                setFocusData({ name: '', level: 1, description: '' }); // Reset form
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

export default FocusModal;
