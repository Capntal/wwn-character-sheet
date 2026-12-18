/**
 * SaveLoadManager - Handles character data persistence and management
 * Supports localStorage, JSON export/import, and data validation
 */

import { DEFAULT_CHARACTER, DEFAULT_CONTAINER, DEFAULT_GAME_SETTINGS } from '../types/character.js';

const STORAGE_KEY = 'wwn_characters';
const CURRENT_VERSION = '1.0.0';
const AUTO_SAVE_KEY = 'wwn_auto_save';

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function mergeDefaults(defaults, saved, path) {
  if (!isRecord(saved)) throw new Error(`${path} must be an object`);
  const result = { ...saved };
  for (const [key, defaultValue] of Object.entries(defaults)) {
    const value = saved[key];
    if (value === undefined) {
      result[key] = structuredClone(defaultValue);
    } else if (Array.isArray(defaultValue)) {
      if (!Array.isArray(value)) throw new Error(`${path}.${key} must be an array`);
      if (path === 'character.inventory' && key === 'containers') {
        result[key] = value.map((container, index) =>
          mergeDefaults(DEFAULT_CONTAINER, container, `${path}.${key}[${index}]`)
        );
      }
    } else if (isRecord(defaultValue)) {
      result[key] = mergeDefaults(defaultValue, value, `${path}.${key}`);
    }
  }
  return result;
}

export class SaveLoadManager {
  /**
   * Get all saved characters from localStorage
   * @returns {Array} Array of character metadata objects
   */
  static getSavedCharacters() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      
      const characters = JSON.parse(saved);
      if (!Array.isArray(characters)) throw new Error('Saved characters must be an array');
      return characters;
    } catch (error) {
      console.error('Error loading saved characters:', error);
      throw error;
    }
  }

  /**
   * Save a character to localStorage
   * @param {Object} characterData - Complete character data
   * @param {Object} gameSettings - Game settings (class, level, etc.)
   * @param {string} characterName - Display name for the character
   * @param {string} slotId - Unique identifier for this save slot
   * @returns {string|null} Saved slot ID, or null on failure
   */
  static saveCharacter(characterData, gameSettings, characterName, slotId = null) {
    try {
      const characters = this.getSavedCharacters();
      const timestamp = Date.now();
      
      // Generate slot ID if not provided
      if (!slotId) {
        slotId = `char_${timestamp}`;
        let suffix = 1;
        while (characters.some(char => char.id === slotId)) {
          slotId = `char_${timestamp}_${suffix++}`;
        }
      }

      // Create save data structure
      const saveData = {
        id: slotId,
        metadata: {
          version: CURRENT_VERSION,
          created: timestamp,
          modified: timestamp,
          name: characterName || characterData.name || 'Unnamed Character',
          level: gameSettings.characterLevel || 1,
          class: gameSettings.selectedClass || 'Unknown',
          adventurerType: gameSettings.selectedAdventurerType || null
        },
        character: this.sanitizeCharacterData(characterData),
        gameSettings: {
          selectedClass: gameSettings.selectedClass || '',
          selectedAdventurerType: gameSettings.selectedAdventurerType || '',
          characterLevel: gameSettings.characterLevel || 1,
          activeTab: gameSettings.activeTab || 'main'
        }
      };

      // Check if updating existing character
      const existingIndex = characters.findIndex(char => char.id === slotId);
      
      if (existingIndex >= 0) {
        // Update existing character, preserve created timestamp
        saveData.metadata.created = characters[existingIndex].metadata.created;
        characters[existingIndex] = saveData;
      } else {
        // Add new character
        characters.push(saveData);
      }

      // Sort by last modified
      characters.sort((a, b) => b.metadata.modified - a.metadata.modified);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
      return slotId;
    } catch (error) {
      console.error('Error saving character:', error);
      return null;
    }
  }

  /**
   * Load a character from localStorage
   * @param {string} slotId - Character slot identifier
   * @returns {Object|null} Character data and game settings, or null if not found
   */
  static loadCharacter(slotId) {
    try {
      const characters = this.getSavedCharacters();
      const character = characters.find(char => char.id === slotId);
      
      if (!character) {
        console.warn(`Character with ID ${slotId} not found`);
        return null;
      }

      // Validate and migrate data if needed
      const validatedData = this.validateAndMigrateCharacter(character);
      
      return {
        id: character.id,
        character: validatedData.character,
        gameSettings: validatedData.gameSettings,
        metadata: validatedData.metadata
      };
    } catch (error) {
      console.error('Error loading character:', error);
      return null;
    }
  }

  /**
   * Delete a character from localStorage
   * @param {string} slotId - Character slot identifier
   * @returns {boolean} Success status
   */
  static deleteCharacter(slotId) {
    try {
      const characters = this.getSavedCharacters();
      const filteredCharacters = characters.filter(char => char.id !== slotId);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredCharacters));
      return true;
    } catch (error) {
      console.error('Error deleting character:', error);
      return false;
    }
  }

  /**
   * Auto-save current character state
   * @param {Object} characterData - Complete character data
   * @param {Object} gameSettings - Game settings
   */
  static autoSave(characterData, gameSettings, slotId = null) {
    try {
      const autoSaveData = {
        timestamp: Date.now(),
        id: slotId,
        character: this.sanitizeCharacterData(characterData),
        gameSettings: gameSettings
      };
      
      localStorage.setItem(AUTO_SAVE_KEY, JSON.stringify(autoSaveData));
    } catch (error) {
      console.error('Error auto-saving:', error);
    }
  }

  /**
   * Load auto-saved data
   * @returns {Object|null} Auto-saved data or null
   */
  static loadAutoSave() {
    try {
      const autoSave = localStorage.getItem(AUTO_SAVE_KEY);
      if (!autoSave) return null;
      
      const data = JSON.parse(autoSave);
      
      // Check if auto-save is recent (within 24 hours)
      const ageHours = (Date.now() - data.timestamp) / (1000 * 60 * 60);
      if (ageHours > 24) {
        this.clearAutoSave();
        return null;
      }
      
      return { ...this.validateAndMigrateCharacter(data), id: data.id || null, timestamp: data.timestamp };
    } catch (error) {
      console.error('Error loading auto-save:', error);
      throw error;
    }
  }

  /**
   * Clear auto-save data
   */
  static clearAutoSave() {
    try {
      localStorage.removeItem(AUTO_SAVE_KEY);
    } catch (error) {
      console.error('Error clearing auto-save:', error);
    }
  }

  /**
   * Export character to JSON file
   * @param {Object} characterData - Character data to export
   * @param {Object} gameSettings - Game settings
   * @param {string} fileName - File name (without extension)
   */
  static exportCharacter(characterData, gameSettings, fileName) {
    try {
      const exportData = {
        metadata: {
          version: CURRENT_VERSION,
          exported: Date.now(),
          name: fileName || characterData.name || 'character',
          exportSource: 'WWN Character Sheet'
        },
        character: this.sanitizeCharacterData(characterData),
        gameSettings: gameSettings
      };

      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(dataBlob);
      link.download = `${fileName || 'character'}.json`;
      link.click();
      
      // Clean up
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Error exporting character:', error);
      throw error;
    }
  }

  /**
   * Import character from JSON file
   * @param {File} file - JSON file to import
   * @returns {Promise<Object>} Promise resolving to character data
   */
  static async importCharacter(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const importData = JSON.parse(e.target.result);
          
          // Validate import data structure
          if (!importData.character || !importData.gameSettings) {
            throw new Error('Invalid character file format');
          }
          
          const validatedData = this.validateAndMigrateCharacter(importData);
          resolve(validatedData);
        } catch (error) {
          reject(new Error(`Failed to import character: ${error.message}`));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  }

  /**
   * Sanitize character data by removing any undefined or function values
   * @param {Object} characterData - Raw character data
   * @returns {Object} Sanitized character data
   */
  static sanitizeCharacterData(characterData) {
    return JSON.parse(JSON.stringify(characterData));
  }

  /**
   * Validate and migrate character data to current version
   * @param {Object} saveData - Raw save data
   * @returns {Object} Validated and migrated data
   */
  static validateAndMigrateCharacter(saveData) {
    if (!isRecord(saveData)) throw new Error('Character save must be an object');
    return {
      character: mergeDefaults(DEFAULT_CHARACTER, saveData.character, 'character'),
      gameSettings: mergeDefaults(DEFAULT_GAME_SETTINGS, saveData.gameSettings, 'gameSettings'),
      metadata: saveData.metadata || {}
    };
  }

  /**
   * Get storage usage information
   * @returns {Object} Storage usage stats
   */
  static getStorageInfo() {
    try {
      const characters = this.getSavedCharacters();
      const charactersSize = new Blob([localStorage.getItem(STORAGE_KEY) || '']).size;
      const autoSaveSize = new Blob([localStorage.getItem(AUTO_SAVE_KEY) || '']).size;
      
      return {
        characterCount: characters.length,
        charactersSize: charactersSize,
        autoSaveSize: autoSaveSize,
        totalSize: charactersSize + autoSaveSize
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return {
        characterCount: 0,
        charactersSize: 0,
        autoSaveSize: 0,
        totalSize: 0
      };
    }
  }
}

export default SaveLoadManager;