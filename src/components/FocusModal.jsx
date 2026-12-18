import React, { useState } from 'react';
import '../styles/components/modals/FocusModal.css';
import FocusLibraryModal from './FocusLibraryModal';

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
  const [isLibraryModalOpen, setIsLibraryModalOpen] = useState(false);
  const [focusData, setFocusData] = useState({
    name: '',
    level: 1,
    description: '',
    bonuses: [] // Array of {type: 'skill'|'attribute', target: string, value: number}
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

  const handleLibrarySelect = (focusData) => {
    // Transform library focus data to match our internal state structure
    const transformedData = {
      name: focusData.name,
      level: 1,
      description: focusData.description + '\n\nLevel 1: ' + focusData.level1 + (focusData.level2 ? '\n\nLevel 2: ' + focusData.level2 : '') + '\n\n' + focusData.pageRef,
      bonuses: []
    };
    
    setFocusData(transformedData);
    setIsLibraryModalOpen(false);
  };

  const resetForm = () => {
    setFocusData({ 
      name: '', 
      level: 1, 
      description: '',
      bonuses: []
    });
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
      <div className="modal-panel focus-modal">
        <h3>Add Focus</h3>
        <form onSubmit={handleSubmit}>
          <div className="library-section">
            <button
              type="button"
              className="library-browse-btn"
              onClick={() => setIsLibraryModalOpen(true)}
            >
              Browse Focus Library
            </button>
          </div>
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

          {/* Bonuses Section */}
          <div className="form-group">
            <label>Bonuses</label>
            <div className="bonus-list">
              {focusData.bonuses.map((bonus, index) => (
                <div key={index} className="bonus-item">
                  <select
                    value={bonus.type}
                    onChange={(e) => {
                      const newBonuses = [...focusData.bonuses];
                      newBonuses[index] = { ...bonus, type: e.target.value, target: '' };
                      setFocusData(prev => ({ ...prev, bonuses: newBonuses }));
                    }}
                    className="bonus-type-select"
                  >
                    <option value="">Select Type</option>
                    <option value="skill">Skill</option>
                    <option value="attribute">Attribute</option>
                  </select>
                  
                  {bonus.type === 'skill' && (
                    <select
                      value={bonus.target}
                      onChange={(e) => {
                        const newBonuses = [...focusData.bonuses];
                        newBonuses[index] = { ...bonus, target: e.target.value };
                        setFocusData(prev => ({ ...prev, bonuses: newBonuses }));
                      }}
                      className="skill-select"
                    >
                      <option value="">Select Skill</option>
                      <option value="Administer">Administer</option>
                      <option value="Connect">Connect</option>
                      <option value="Convince">Convince</option>
                      <option value="Craft">Craft</option>
                      <option value="Exert">Exert</option>
                      <option value="Heal">Heal</option>
                      <option value="Know">Know</option>
                      <option value="Lead">Lead</option>
                      <option value="Magic">Magic</option>
                      <option value="Notice">Notice</option>
                      <option value="Perform">Perform</option>
                      <option value="Pray">Pray</option>
                      <option value="Punch">Punch</option>
                      <option value="Ride">Ride</option>
                      <option value="Sail">Sail</option>
                      <option value="Shoot">Shoot</option>
                      <option value="Sneak">Sneak</option>
                      <option value="Stab">Stab</option>
                      <option value="Survive">Survive</option>
                      <option value="Trade">Trade</option>
                      <option value="Work">Work</option>
                    </select>
                  )}
                  
                  {bonus.type === 'attribute' && (
                    <select
                      value={bonus.target}
                      onChange={(e) => {
                        const newBonuses = [...focusData.bonuses];
                        newBonuses[index] = { ...bonus, target: e.target.value };
                        setFocusData(prev => ({ ...prev, bonuses: newBonuses }));
                      }}
                      className="attribute-select"
                    >
                      <option value="">Select Attribute</option>
                      <option value="strength">Strength</option>
                      <option value="dexterity">Dexterity</option>
                      <option value="constitution">Constitution</option>
                      <option value="intelligence">Intelligence</option>
                      <option value="wisdom">Wisdom</option>
                      <option value="charisma">Charisma</option>
                    </select>
                  )}
                  
                  <input
                    type="number"
                    value={bonus.value || 0}
                    onChange={(e) => {
                      const newBonuses = [...focusData.bonuses];
                      newBonuses[index] = { ...bonus, value: parseInt(e.target.value) || 0 };
                      setFocusData(prev => ({ ...prev, bonuses: newBonuses }));
                    }}
                    placeholder="Bonus"
                    min="-3"
                    max="4"
                    className="bonus-input"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newBonuses = focusData.bonuses.filter((_, i) => i !== index);
                      setFocusData(prev => ({ ...prev, bonuses: newBonuses }));
                    }}
                    className="remove-bonus"
                    aria-label="Remove bonus"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  setFocusData(prev => ({ 
                    ...prev, 
                    bonuses: [...prev.bonuses, { type: '', target: '', value: 1 }]
                  }));
                }}
                className="add-bonus"
              >
                Add Bonus
              </button>
            </div>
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

      {isLibraryModalOpen && (
        <FocusLibraryModal
          isOpen={isLibraryModalOpen}
          onClose={() => setIsLibraryModalOpen(false)}
          onSelect={handleLibrarySelect}
        />
      )}
    </div>
  );
};

export default FocusModal;
