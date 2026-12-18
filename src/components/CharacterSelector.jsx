import { useState, useEffect } from 'react';
import '../styles/components/ui/CharacterSelector.css';
import SaveLoadManager from '../utils/SaveLoadManager';

const CharacterSelector = ({ isOpen, onClose, onSelectCharacter, onNewCharacter }) => {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('modified'); // 'modified', 'created', 'name', 'level'

  // Load characters when modal opens
  useEffect(() => {
    if (isOpen) {
      loadCharacters();
    }
  }, [isOpen]);

  const loadCharacters = () => {
    setIsLoading(true);
    try {
      const savedCharacters = SaveLoadManager.getSavedCharacters();
      setCharacters(savedCharacters);
    } catch (error) {
      console.error('Error loading characters:', error);
      alert('Failed to read saved characters. Your browser storage may be corrupted or unavailable.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCharacter = (characterId, characterName) => {
    if (window.confirm(`Are you sure you want to delete "${characterName}"? This action cannot be undone.`)) {
      if (SaveLoadManager.deleteCharacter(characterId)) {
        loadCharacters(); // Refresh the list
        if (selectedCharacter?.id === characterId) {
          setSelectedCharacter(null);
        }
      } else {
        alert('Failed to delete character. Please try again.');
      }
    }
  };

  const handleLoadCharacter = () => {
    if (!selectedCharacter) return;
    
    setIsLoading(true);
    try {
      const characterData = SaveLoadManager.loadCharacter(selectedCharacter.id);
      if (characterData) {
        onSelectCharacter(characterData);
        onClose();
      } else {
        alert('Failed to load character. The save file may be corrupted.');
      }
    } catch (error) {
      console.error('Error loading character:', error);
      alert('Failed to load character. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAndSortedCharacters = characters
    .filter(char => 
      char.metadata.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      char.metadata.class.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.metadata.name.localeCompare(b.metadata.name);
        case 'level':
          return b.metadata.level - a.metadata.level;
        case 'created':
          return b.metadata.created - a.metadata.created;
        case 'modified':
        default:
          return b.metadata.modified - a.metadata.modified;
      }
    });

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getClassDisplayName = (className, adventurerType) => {
    if (className === 'adventurer' && adventurerType) {
      return `${className} (${adventurerType.replace('-', '/')})`;
    }
    return className;
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-panel character-selector-modal">
        <div className="modal-header">
          <h2>Load Character</h2>
          <button 
            onClick={onClose}
            className="close-button"
            aria-label="Close"
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        <div className="modal-content">
          {/* Controls */}
          <div className="selector-controls">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search characters..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="sort-controls">
              <label htmlFor="sort-select">Sort by:</label>
              <select 
                id="sort-select"
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="modified">Last Modified</option>
                <option value="created">Date Created</option>
                <option value="name">Name</option>
                <option value="level">Level</option>
              </select>
            </div>
          </div>

          {/* Character List */}
          <div className="character-list">
            {isLoading ? (
              <div className="loading-message">Loading characters...</div>
            ) : filteredAndSortedCharacters.length === 0 ? (
              <div className="empty-message">
                {searchTerm ? 'No characters found matching your search.' : 'No saved characters found.'}
              </div>
            ) : (
              filteredAndSortedCharacters.map(character => (
                <div 
                  key={character.id}
                  className={`character-item ${selectedCharacter?.id === character.id ? 'selected' : ''}`}
                  onClick={() => setSelectedCharacter(character)}
                >
                  <div className="character-info">
                    <div className="character-name">{character.metadata.name}</div>
                    <div className="character-details">
                      <span className="character-class">
                        Level {character.metadata.level} {getClassDisplayName(character.metadata.class, character.metadata.adventurerType)}
                      </span>
                    </div>
                    <div className="character-dates">
                      <span className="date-modified">Modified: {formatDate(character.metadata.modified)}</span>
                      {character.metadata.created !== character.metadata.modified && (
                        <span className="date-created">Created: {formatDate(character.metadata.created)}</span>
                      )}
                    </div>
                  </div>
                  <div className="character-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCharacter(character.id, character.metadata.name);
                      }}
                      className="delete-button"
                      title="Delete Character"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Character Preview */}
          {selectedCharacter && (
            <div className="character-preview">
              <h3>Character Preview</h3>
              <div className="preview-details">
                <div className="preview-row">
                  <strong>Name:</strong> {selectedCharacter.metadata.name}
                </div>
                <div className="preview-row">
                  <strong>Class:</strong> {getClassDisplayName(selectedCharacter.metadata.class, selectedCharacter.metadata.adventurerType)}
                </div>
                <div className="preview-row">
                  <strong>Level:</strong> {selectedCharacter.metadata.level}
                </div>
                <div className="preview-row">
                  <strong>Last Modified:</strong> {formatDate(selectedCharacter.metadata.modified)}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button 
            onClick={onNewCharacter}
            className="new-character-button"
            disabled={isLoading}
          >
            New Character
          </button>
          <div className="load-controls">
            <button 
              onClick={onClose}
              className="cancel-button"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button 
              onClick={handleLoadCharacter}
              className="load-button"
              disabled={!selectedCharacter || isLoading}
            >
              {isLoading ? 'Loading...' : 'Load Character'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelector;