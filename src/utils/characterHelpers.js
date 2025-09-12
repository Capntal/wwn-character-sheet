// src/utils/characterHelpers.js

/**
 * Character Management Utility Functions
 * Centralizes common character manipulation patterns
 */

import { DEFAULT_CHARACTER, DEFAULT_WEAPON, DEFAULT_CONTAINER } from '../types/character.js';

/**
 * Creates a new character with default values
 * @returns {Object} New character object
 */
export const createNewCharacter = () => {
  return JSON.parse(JSON.stringify(DEFAULT_CHARACTER));
};

/**
 * Creates a new weapon with default values
 * @returns {Object} New weapon object
 */
export const createNewWeapon = () => {
  return JSON.parse(JSON.stringify(DEFAULT_WEAPON));
};

/**
 * Creates a new container with default values
 * @param {string} name - Container name
 * @param {string} description - Container description
 * @returns {Object} New container object
 */
export const createNewContainer = (name = 'New Container', description = 'Description...') => {
  return {
    ...JSON.parse(JSON.stringify(DEFAULT_CONTAINER)),
    id: Date.now().toString(),
    name,
    description
  };
};

/**
 * Safely updates nested character properties
 * @param {Object} character - Current character object
 * @param {string} path - Dot-notation path (e.g., 'combatStats.armorClass')
 * @param {*} value - New value
 * @returns {Object} Updated character object
 */
export const updateCharacterProperty = (character, path, value) => {
  const pathArray = path.split('.');
  const newCharacter = JSON.parse(JSON.stringify(character));
  
  let current = newCharacter;
  for (let i = 0; i < pathArray.length - 1; i++) {
    if (!current[pathArray[i]]) {
      current[pathArray[i]] = {};
    }
    current = current[pathArray[i]];
  }
  
  current[pathArray[pathArray.length - 1]] = value;
  return newCharacter;
};

/**
 * Validates character data structure
 * @param {Object} character - Character object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateCharacter = (character) => {
  const errors = [];
  
  if (!character) {
    return { isValid: false, errors: ['Character object is required'] };
  }
  
  // Basic validation checks
  if (typeof character.name !== 'string') {
    errors.push('Character name must be a string');
  }
  
  if (!Array.isArray(character.skills)) {
    errors.push('Skills must be an array');
  }
  
  if (!Array.isArray(character.foci)) {
    errors.push('Foci must be an array');
  }
  
  if (!character.combatStats || typeof character.combatStats !== 'object') {
    errors.push('Combat stats must be an object');
  }
  
  if (!character.inventory || typeof character.inventory !== 'object') {
    errors.push('Inventory must be an object');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Calculates WWN attribute modifier
 * @param {number} score - Attribute score
 * @returns {number} Modifier value
 */
export const calculateAttributeModifier = (score) => {
  if (score <= 3) return -2;
  if (score <= 7) return -1;
  if (score <= 13) return 0;
  if (score <= 17) return 1;
  return 2;
};

/**
 * Gets all attribute modifiers for a character
 * @param {Object} character - Character object
 * @returns {Object} Object with all attribute modifiers
 */
export const getAttributeModifiers = (character) => {
  return {
    strength: calculateAttributeModifier(character.strength),
    dexterity: calculateAttributeModifier(character.dexterity),
    constitution: calculateAttributeModifier(character.constitution),
    intelligence: calculateAttributeModifier(character.intelligence),
    wisdom: calculateAttributeModifier(character.wisdom),
    charisma: calculateAttributeModifier(character.charisma)
  };
};

/**
 * Finds items in inventory by type
 * @param {Object} inventory - Inventory object
 * @param {string} type - Item type to search for
 * @returns {Array} Array of matching items
 */
export const findItemsByType = (inventory, type) => {
  if (!inventory.containers) return [];
  
  return inventory.containers
    .flatMap(container => container.items)
    .filter(item => item.type === type);
};

/**
 * Calculates total encumbrance for a container
 * @param {Array} items - Array of items
 * @returns {number} Total encumbrance
 */
export const calculateContainerEncumbrance = (items) => {
  return items.reduce((total, item) => {
    return total + ((item.encumbrance || 0) * (item.quantity || 1));
  }, 0);
};

/**
 * Creates a safe copy of character data for state updates
 * @param {Object} character - Character object
 * @returns {Object} Deep copy of character
 */
export const cloneCharacter = (character) => {
  return JSON.parse(JSON.stringify(character));
};

export default {
  createNewCharacter,
  createNewWeapon,
  createNewContainer,
  updateCharacterProperty,
  validateCharacter,
  calculateAttributeModifier,
  getAttributeModifiers,
  findItemsByType,
  calculateContainerEncumbrance,
  cloneCharacter
};