import React, { useState } from 'react';
import './SpellModal.css';
import { spellLibrary } from '../data/spellLibrary';



const SpellModal = ({ isOpen, onClose, onAccept, editingSpell = null, selectedTraditions = [] }) => {
  const [spellMode, setSpellMode] = useState('custom'); // 'custom' or 'library'
  const [selectedLibrarySpell, setSelectedLibrarySpell] = useState(null);
  const [librarySearch, setLibrarySearch] = useState('');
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
    setSpellMode('custom');
    setSelectedLibrarySpell(null);
    setLibrarySearch('');
  };

  const handleModeChange = (mode) => {
    setSpellMode(mode);
    setSelectedLibrarySpell(null);
    setLibrarySearch('');
    if (mode === 'custom') {
      resetForm();
    }
  };

  // Get available spells based on selected traditions
  const getAvailableSpells = () => {
    const availableSpells = [];
    
    // Check if any selected tradition allows High Magic
    const canUseHighMagic = selectedTraditions.some(tradition => 
      ['high-mage', 'elementalist', 'necromancer'].includes(tradition)
    );
    
    if (canUseHighMagic) {
      // Add High Magic spells
      Object.entries(spellLibrary.highMagic).forEach(([level, spells]) => {
        spells.forEach(spell => {
          availableSpells.push({
            ...spell,
            level: parseInt(level.replace('level', '')),
            tradition: 'High Magic'
          });
        });
      });
    }
    
    // Add Elementalist spells if tradition is selected
    if (selectedTraditions.includes('elementalist')) {
      Object.entries(spellLibrary.elementalistNewMagic).forEach(([level, spells]) => {
        spells.forEach(spell => {
          availableSpells.push({
            ...spell,
            level: parseInt(level.replace('level', '')),
            tradition: 'Elementalist'
          });
        });
      });
    }
    
    // Add Necromancer spells if tradition is selected
    if (selectedTraditions.includes('necromancer')) {
      Object.entries(spellLibrary.necromancerNewMagic).forEach(([level, spells]) => {
        spells.forEach(spell => {
          availableSpells.push({
            ...spell,
            level: parseInt(level.replace('level', '')),
            tradition: 'Necromancer'
          });
        });
      });
    }
    
    return availableSpells;
  };

  const getFilteredLibrarySpells = () => {
    const availableSpells = getAvailableSpells();
    
    if (librarySearch.trim()) {
      return availableSpells.filter(spell =>
        spell.name.toLowerCase().includes(librarySearch.toLowerCase()) ||
        spell.snippet.toLowerCase().includes(librarySearch.toLowerCase())
      );
    }
    
    return availableSpells;
  };

  const handleLibrarySpellSelect = (librarySpell) => {
    setSelectedLibrarySpell(librarySpell);
    
    // Convert library spell to our spell format
    const spellData = {
      name: librarySpell.name,
      level: librarySpell.level,
      prepared: false,
      description: librarySpell.snippet,
      castingTime: librarySpell.properties?.castingTime || '',
      duration: librarySpell.properties?.duration || '',
      range: librarySpell.properties?.range || '',
      save: librarySpell.properties?.savingThrow || '',
      notes: librarySpell.pageRef ? `Source: ${librarySpell.pageRef}` : ''
    };
    
    setSpellData(spellData);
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
          {/* Mode Selection - only show if not editing and traditions allow spells */}
          {!editingSpell && getAvailableSpells().length > 0 && (
            <div className="form-group">
              <label>Spell Source</label>
              <div className="mode-toggle">
                <button
                  type="button"
                  className={spellMode === 'custom' ? 'active' : ''}
                  onClick={() => handleModeChange('custom')}
                >
                  Custom Spell
                </button>
                <button
                  type="button"
                  className={spellMode === 'library' ? 'active' : ''}
                  onClick={() => handleModeChange('library')}
                >
                  Spell Library
                </button>
              </div>
            </div>
          )}

          {/* Library Spell Selection */}
          {spellMode === 'library' && getAvailableSpells().length > 0 && (
            <div className="library-section">
              <div className="form-group">
                <label htmlFor="librarySearch">Search Spells</label>
                <input
                  id="librarySearch"
                  type="text"
                  value={librarySearch}
                  onChange={(e) => setLibrarySearch(e.target.value)}
                  placeholder="Search by name or description..."
                  className="library-search"
                />
              </div>
              
              <div className="library-spells">
                {getFilteredLibrarySpells().map((spell, index) => (
                  <div
                    key={`${spell.name}-${index}`}
                    className={`library-spell ${selectedLibrarySpell === spell ? 'selected' : ''}`}
                    onClick={() => handleLibrarySpellSelect(spell)}
                  >
                    <div className="library-spell-header">
                      <span className="library-spell-name">{spell.name}</span>
                      <div className="library-spell-info">
                        <span className="library-spell-level">Level {spell.level}</span>
                        <span className="library-spell-tradition">{spell.tradition}</span>
                      </div>
                    </div>
                    <div className="library-spell-snippet">
                      {spell.snippet}
                    </div>
                    {spell.properties?.damage && (
                      <div className="library-spell-damage">
                        Damage: {spell.properties.damage}
                      </div>
                    )}
                    {spell.pageRef && (
                      <div className="library-spell-ref">{spell.pageRef}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Show message if no spells available for selected traditions */}
          {getAvailableSpells().length === 0 && (
            <div className="no-spells-message">
              <p>No spells available for your selected magical tradition(s). Healers and Vowed use Arts instead of Spells.</p>
              <p>You can still add custom spells if needed.</p>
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
    </div>
  );
};

export default SpellModal;