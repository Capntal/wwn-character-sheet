// src/types/character.js

/**
 * Character Data Structure Types
 * Centralizes all character-related type definitions for better maintainability
 */

export const DEFAULT_CHARACTER = {
  // Basic Info
  name: '',
  background: '',
  species: '',
  age: '',
  
  // Physical Features
  height: '',
  weight: '',
  hair: '',
  eyes: '',
  description: '',
  
  // Attributes
  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10,
  
  // Core Stats
  hitPoints: 0,
  savingThrows: { physical: 15, evasion: 15, mental: 15 },
  experience: 0,
  silver: 0,
  
  // Skills and Foci
  skills: [],
  foci: [],
  focusSkillSelections: {},
  skillPoints: {
    total: 0,
    used: 0,
    quickLearnerTotal: 0,
    quickLearnerUsed: 0
  },
  advancement: {
    appliedLevels: [],
    pendingChoices: {},
    levelOneComplete: false,
    skillPointsAvailable: 0,
    skillPointsSpent: 0,
    quickLearnerAvailable: 0,
    quickLearnerSpent: 0
  },
  
  // Equipment and Resources
  inventory: {
    currency: {
      silver: 0,
      gold: 0,
      other: []
    },
    containers: [
      { id: 'readied', name: 'Readied Items', description: 'Quickly accessible items that count toward Readied encumbrance', items: [] },
      { id: 'stowed', name: 'Stowed Items', description: 'Items in backpack or bags that count toward Stowed encumbrance', items: [] },
      { id: 'property', name: 'Other Property', description: 'Property, vehicles, animals, and assets that do not affect encumbrance', items: [] }
    ],
    encumbrance: {
      readiedItems: 0,
      readiedMax: 5,
      stowedItems: 0,
      stowedMax: 10
    }
  },
  
  // Combat
  combatStats: {
    baseAttackBonus: 0,
    meleeAttackBonus: 0,
    rangedAttackBonus: 0,
    initiative: 0,
    strain: 0,
    maxStrain: 0,
    damage: 0,
    armorClass: 10,
    armorBonus: 0,
    shieldBonus: 0,
    otherACBonus: 0,
    physicalSave: 16,
    evasionSave: 16,
    mentalSave: 16,
    luckSave: 16,
    calculatedArmorBonus: 0,
    calculatedShieldBonus: 0,
    equippedArmor: [],
    equippedShields: [],
    manualArmorOverride: false,
    manualShieldOverride: false
  },
  
  weapons: [],
  
  // Magic
  magic: {
    magicType: 'none',
    tradition: '',
    traditionMode: 'single',
    dualTraditions: { first: '', second: '' },
    traditionSkills: {},
    traditionBonusSkills: {},
    dualEffortPools: {},
    selectedTraditions: [],
    effort: {
      // Single pool for single tradition or full mages with one tradition
      max: 0,
      committed: {
        day: 0,
        scene: 0,
        indefinite: 0
      }
    },
    // Separate pools for dual partial traditions (full mages only)
    dualTraditionEffort: {},
    spellLevels: {
      1: { known: false, prepared: 0, max: 0 },
      2: { known: false, prepared: 0, max: 0 },
      3: { known: false, prepared: 0, max: 0 },
      4: { known: false, prepared: 0, max: 0 },
      5: { known: false, prepared: 0, max: 0 }
    },
    spells: [],
    preparedSpells: [],
    dailyCasts: 0,
    arts: []
  }
};

export const DEFAULT_WEAPON = {
  name: '',
  damage: '',
  attribute: 'strength',
  combatSkill: 'Punch',
  shock: {
    damage: '',
    ac: ''
  },
  notes: ''
};

export const DEFAULT_CONTAINER = {
  id: '',
  name: '',
  description: '',
  items: []
};

export const DEFAULT_ITEM = {
  id: '',
  name: '',
  type: '',
  quantity: 1,
  encumbrance: 0,
  value: 0,
  damage: '',
  armorClass: '',
  shock: { damage: '', ac: '' },
  notes: '',
  container: 'readied'
};

/**
 * Game Settings Structure
 */
export const DEFAULT_GAME_SETTINGS = {
  selectedClass: '',
  selectedAdventurerType: '',
  characterLevel: 1,
  activeTab: 'main'
};

/**
 * Magic System Data Structures
 */
export const DEFAULT_SPELL = {
  id: '',
  name: '',
  level: 1,
  prepared: 0,
  description: '',
  castingTime: '',
  duration: '',
  range: '',
  save: '',
  notes: '',
  effortCost: {
    cost: 0,
    duration: 'scene', // 'scene', 'day', 'indefinite'
    tradition: '' // Which tradition this spell belongs to
  }
};

export const DEFAULT_ART = {
  id: '',
  name: '',
  commitment: 0,
  description: '',
  activation: '',
  duration: '',
  range: '',
  notes: '',
  effortCost: {
    cost: 0,
    duration: 'indefinite', // Arts are typically indefinite commitment
    tradition: '' // Which tradition this art belongs to
  }
};

export const DEFAULT_EFFORT_POOL = {
  max: 0,
  committed: {
    day: 0,
    scene: 0,
    indefinite: 0
  }
};

/**
 * Component Prop Types (for documentation)
 */
export const COMPONENT_PROPS = {
  // CharacterSheet props
  CHARACTER_SHEET: {
    onCharacterChange: 'function',
    initialCharacter: 'object'
  },
  
  // Common section props
  SECTION_COMMON: {
    character: 'object',
    onCharacterChange: 'function',
    selectedClass: 'string',
    selectedAdventurerType: 'string',
    characterLevel: 'number'
  },
  
  // Skills section specific
  SKILLS_SECTION: {
    attributes: 'object',
    skills: 'array',
    foci: 'array',
    skillPoints: 'object',
    onSkillsChange: 'function',
    onFociChange: 'function',
    onSkillPointsChange: 'function'
  }
};

export default {
  DEFAULT_CHARACTER,
  DEFAULT_WEAPON,
  DEFAULT_CONTAINER,
  DEFAULT_ITEM,
  DEFAULT_GAME_SETTINGS,
  COMPONENT_PROPS
};