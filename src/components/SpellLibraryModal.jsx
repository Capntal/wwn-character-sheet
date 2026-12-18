import React, { useState } from 'react';
import '../styles/components/modals/SpellLibraryModal.css';
import { spellLibrary } from '../data/spellLibrary';

const SpellLibraryModal = ({ isOpen, onClose, onSelect, selectedTraditions = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTradition, setSelectedTradition] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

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

  const getFilteredSpells = () => {
    let spells = getAvailableSpells();
    
    // Filter by tradition
    if (selectedTradition !== 'all') {
      spells = spells.filter(spell => spell.tradition === selectedTradition);
    }
    
    // Filter by level
    if (selectedLevel !== 'all') {
      spells = spells.filter(spell => spell.level === parseInt(selectedLevel));
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      spells = spells.filter(spell =>
        spell.name.toLowerCase().includes(term) ||
        spell.snippet.toLowerCase().includes(term)
      );
    }
    
    return spells;
  };

  const handleSpellSelect = (spell) => {
    // Convert library spell to our spell format
    const spellData = {
      name: spell.name,
      level: spell.level,
      prepared: false,
      description: spell.snippet,
      castingTime: spell.properties?.castingTime || '',
      duration: spell.properties?.duration || '',
      range: spell.properties?.range || '',
      save: spell.properties?.savingThrow || '',
      notes: spell.pageRef ? `Source: ${spell.pageRef}` : ''
    };
    
    onSelect(spellData);
  };

  // Get available traditions for filtering
  const getAvailableTraditions = () => {
    const traditions = new Set();
    getAvailableSpells().forEach(spell => traditions.add(spell.tradition));
    return Array.from(traditions);
  };

  // Get available levels for filtering
  const getAvailableLevels = () => {
    const levels = new Set();
    getAvailableSpells().forEach(spell => levels.add(spell.level));
    return Array.from(levels).sort((a, b) => a - b);
  };

  if (!isOpen) return null;

  const filteredSpells = getFilteredSpells();
  const availableTraditions = getAvailableTraditions();
  const availableLevels = getAvailableLevels();

  return (
    <div className="modal-overlay spell-library-overlay">
      <div className="modal-panel library-modal spell-library-modal">
        <div className="modal-header">
          <h3>Spell Library</h3>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="library-controls">
          <div className="search-group">
            <input
              type="text"
              placeholder="Search spells..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <select
              value={selectedTradition}
              onChange={(e) => setSelectedTradition(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Traditions</option>
              {availableTraditions.map(tradition => (
                <option key={tradition} value={tradition}>{tradition}</option>
              ))}
            </select>
            
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Levels</option>
              {availableLevels.map(level => (
                <option key={level} value={level}>Level {level}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="library-content">
          {filteredSpells.length === 0 ? (
            <div className="no-results">
              <p>No spells found matching your criteria.</p>
            </div>
          ) : (
            <div 
              className="spell-grid"
              tabIndex="0"
              onMouseEnter={(e) => e.target.focus()}
            >
              {filteredSpells.map((spell, index) => (
                <div
                  key={`${spell.tradition}-${spell.name}-${index}`}
                  className="spell-card"
                  onClick={() => handleSpellSelect(spell)}
                >
                  <div className="spell-header">
                    <h4 className="spell-name">{spell.name}</h4>
                    <div className="spell-meta">
                      <span className="spell-level">Level {spell.level}</span>
                      <span className="spell-tradition">{spell.tradition}</span>
                    </div>
                  </div>
                  <p className="spell-description">{spell.snippet}</p>
                  {spell.pageRef && (
                    <div className="spell-reference">
                      <small>Reference: {spell.pageRef}</small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpellLibraryModal;