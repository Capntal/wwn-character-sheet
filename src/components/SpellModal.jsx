import React, { useState } from 'react';
import '../styles/components/modals/SpellModal.css';
import SpellLibraryModal from './SpellLibraryModal';



const SpellModal = ({ isOpen, onClose, onAccept, editingSpell = null, selectedTraditions = [] }) => {
  const [isLibraryModalOpen, setIsLibraryModalOpen] = useState(false);
  const [spellData, setSpellData] = useState({
    name: editingSpell?.name || '',
    level: editingSpell?.level || 1,
    prepared: editingSpell?.prepared || false,
    description: editingSpell?.description || '',
    castingTime: editingSpell?.castingTime || '',
    duration: editingSpell?.duration || '',
    range: editingSpell?.range || '',
    save: editingSpell?.save || '',
    notes: editingSpell?.notes || ''
  });

  const resetForm = () => {
    setSpellData({
      name: '',
      level: 1,
      prepared: false,
      description: '',
      castingTime: '',
      duration: '',
      range: '',
      save: '',
      notes: ''
    });
  };

  const handleLibrarySelect = (spellData) => {
    setSpellData(spellData);
    setIsLibraryModalOpen(false);
  };

  const handleFieldChange = (field, value) => {
    setSpellData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (spellData.name.trim()) {
      // Create or update spell with ID
      const spell = {
        id: editingSpell?.id || Date.now().toString(),
        ...spellData
      };
      onAccept(spell);
      if (!editingSpell) {
        resetForm();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="spell-modal">
        <h3>{editingSpell ? 'Edit Spell' : 'Add Spell'}</h3>
        <form onSubmit={handleSubmit}>
          {!editingSpell && selectedTraditions.length > 0 && (
            <div className="library-section">
              <button
                type="button"
                className="library-browse-btn"
                onClick={() => setIsLibraryModalOpen(true)}
              >
                Browse Spell Library
              </button>
            </div>
          )}
          {/* Spell Name */}
          <div className="form-group">
            <label htmlFor="spellName">
              Spell Name
              <span className="required">*</span>
            </label>
            <input
              type="text"
              id="spellName"
              value={spellData.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              placeholder="Enter spell name"
              required
            />
          </div>

          {/* Spell Level */}
          <div className="form-group">
            <label htmlFor="spellLevel">Spell Level</label>
            <select
              id="spellLevel"
              value={spellData.level}
              onChange={(e) => handleFieldChange('level', parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map(level => (
                <option key={level} value={level}>
                  Level {level}
                </option>
              ))}
            </select>
          </div>

          {/* Prepared Checkbox */}
          <div className="form-group checkbox-group">
            <label htmlFor="spellPrepared" className="checkbox-label">
              <input
                type="checkbox"
                id="spellPrepared"
                checked={spellData.prepared}
                onChange={(e) => handleFieldChange('prepared', e.target.checked)}
              />
              <span className="checkmark"></span>
              Prepared
            </label>
          </div>

          {/* Casting Time */}
          <div className="form-group">
            <label htmlFor="castingTime">Casting Time</label>
            <input
              type="text"
              id="castingTime"
              value={spellData.castingTime}
              onChange={(e) => handleFieldChange('castingTime', e.target.value)}
              placeholder="e.g., 1 action, 1 round, 10 minutes"
            />
          </div>

          {/* Duration */}
          <div className="form-group">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              value={spellData.duration}
              onChange={(e) => handleFieldChange('duration', e.target.value)}
              placeholder="e.g., Instantaneous, 1 hour, Concentration"
            />
          </div>

          {/* Range */}
          <div className="form-group">
            <label htmlFor="range">Range</label>
            <input
              type="text"
              id="range"
              value={spellData.range}
              onChange={(e) => handleFieldChange('range', e.target.value)}
              placeholder="e.g., Touch, 30 feet, Self"
            />
          </div>

          {/* Save */}
          <div className="form-group">
            <label htmlFor="save">Saving Throw</label>
            <input
              type="text"
              id="save"
              value={spellData.save}
              onChange={(e) => handleFieldChange('save', e.target.value)}
              placeholder="e.g., Will negates, Reflex half, None"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={spellData.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              placeholder="Describe the spell's effects..."
              rows="4"
            />
          </div>

          {/* Notes */}
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              value={spellData.notes}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              placeholder="Additional notes, house rules, etc."
              rows="3"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="save-button">
              {editingSpell ? 'Update Spell' : 'Add Spell'}
            </button>
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => {
                if (!editingSpell) {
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

      {isLibraryModalOpen && (
        <SpellLibraryModal
          isOpen={isLibraryModalOpen}
          onClose={() => setIsLibraryModalOpen(false)}
          onSelect={handleLibrarySelect}
          selectedTraditions={selectedTraditions}
        />
      )}
    </div>
  );
};

export default SpellModal;