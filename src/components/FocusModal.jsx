import React, { useState } from 'react';
import './FocusModal.css';

// Common WWN Foci
const FOCUS_OPTIONS = [
  'Alert',
  'Armored Magic',
  'Armsmaster',
  'Artisan',
  'Assassin',
  'Authority',
  'Close Combatant',
  'Connected',
  'Cultured',
  'Die Hard',
  'Deadeye',
  'Dealmaker',
  'Developed Attribute',
  'Gifted Chirurgeon',
  'Henchkeeper',
  'Impervious Defense',
  'Impostor',
  'Lucky',
  'Nullifier',
  'Poisoner',
  'Polymath',
  'Rider',
  'Shocking Assault',
  'Sniper\'s Eye',
  'Special Origin',
  'Specialist',
  'Spirit Familiar',
  'Trapmaster',
  'Unarmed Combatant',
  'Unique Gift',
  'Valiant Defender',
  'Well Met',
  'Whirlwind Assault',
  'Xenoblooded',
  'Custom'
];

const FocusModal = ({ isOpen, onClose, onAccept }) => {
  const [focusData, setFocusData] = useState({
    name: '',
    level: 1,
    description: ''
  });

  const [selectedFocus, setSelectedFocus] = useState('');
  const [customFocus, setCustomFocus] = useState('');

  const handleFocusChange = (value) => {
    setSelectedFocus(value);
    if (value !== 'Custom') {
      setCustomFocus('');
      setFocusData(prev => ({ ...prev, name: value }));
    } else {
      // If switching to custom, use the current custom value
      setFocusData(prev => ({ ...prev, name: customFocus }));
    }
  };

  const handleCustomFocusChange = (value) => {
    setCustomFocus(value);
    if (selectedFocus === 'Custom') {
      setFocusData(prev => ({ ...prev, name: value }));
    }
  };

  const resetForm = () => {
    setFocusData({ name: '', level: 1, description: '' });
    setSelectedFocus('');
    setCustomFocus('');
  };

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (focusData.name.trim()) {
      onAccept(focusData);
      resetForm(); // Reset form
    }
  };

  return (
    <div className="modal-overlay">
      <div className="focus-modal">
        <h3>Add Focus</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="focusName">Focus Name</label>
            <div className="focus-selection">
              <select
                id="focusName"
                value={selectedFocus}
                onChange={(e) => handleFocusChange(e.target.value)}
                className="focus-select"
              >
                <option value="">Select a focus...</option>
                {FOCUS_OPTIONS.map(focus => (
                  <option key={focus} value={focus}>
                    {focus}
                  </option>
                ))}
              </select>
              {selectedFocus === 'Custom' && (
                <input
                  type="text"
                  value={customFocus}
                  onChange={(e) => handleCustomFocusChange(e.target.value)}
                  placeholder="Enter custom focus name"
                  className="custom-focus-input"
                />
              )}
            </div>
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
                resetForm(); // Reset form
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
