/* ===================================
   WWN CHARACTER SHEET CONSTANTS
   =================================== */

/**
 * Core WWN game data and constants
 * Centralizes all repeated data used throughout the application
 */

// ===== ATTRIBUTES =====

export const ATTRIBUTES = [
  'strength',
  'dexterity', 
  'constitution',
  'intelligence',
  'wisdom',
  'charisma'
];

export const ATTRIBUTE_DISPLAY_NAMES = {
  strength: 'Strength',
  dexterity: 'Dexterity',
  constitution: 'Constitution', 
  intelligence: 'Intelligence',
  wisdom: 'Wisdom',
  charisma: 'Charisma'
};

// ===== SKILLS =====

export const COMBAT_SKILLS = [
  { name: 'Magic', defaultAttr: 'wisdom' },
  { name: 'Punch', defaultAttr: 'strength' },
  { name: 'Shoot', defaultAttr: 'dexterity' },
  { name: 'Stab', defaultAttr: 'dexterity' }
];

export const NON_COMBAT_SKILLS = [
  { name: 'Administer', defaultAttr: 'wisdom' },
  { name: 'Connect', defaultAttr: 'charisma' },
  { name: 'Convince', defaultAttr: 'charisma' },
  { name: 'Craft', defaultAttr: 'intelligence' },
  { name: 'Exert', defaultAttr: 'constitution' },
  { name: 'Heal', defaultAttr: 'intelligence' },
  { name: 'Know', defaultAttr: 'intelligence' },
  { name: 'Lead', defaultAttr: 'charisma' },
  { name: 'Notice', defaultAttr: 'wisdom' },
  { name: 'Perform', defaultAttr: 'charisma' },
  { name: 'Pray', defaultAttr: 'wisdom' },
  { name: 'Ride', defaultAttr: 'dexterity' },
  { name: 'Sail', defaultAttr: 'dexterity' },
  { name: 'Sneak', defaultAttr: 'dexterity' },
  { name: 'Survive', defaultAttr: 'wisdom' },
  { name: 'Trade', defaultAttr: 'charisma' },
  { name: 'Work', defaultAttr: 'strength' }
];

// Combined skill list for backwards compatibility
export const ALL_SKILLS = [...COMBAT_SKILLS, ...NON_COMBAT_SKILLS];

export const SKILL_NAMES = ALL_SKILLS.map(skill => skill.name);

export const COMBAT_SKILL_NAMES = COMBAT_SKILLS.map(skill => skill.name);

// ===== CLASSES =====

export const CLASS_TYPES = {
  WARRIOR: 'warrior',
  EXPERT: 'expert', 
  MAGE: 'mage',
  ADVENTURER: 'adventurer'
};

export const ADVENTURER_TYPES = {
  WARRIOR_EXPERT: 'warrior-expert',
  EXPERT_MAGE: 'expert-mage',
  MAGE_WARRIOR: 'mage-warrior',
  DUAL_MAGE: 'dual-mage'
};

export const CLASS_DATA = {
  [CLASS_TYPES.WARRIOR]: {
    name: 'Warrior',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6+${(i + 1) * 2}`),
    attackBonus: Array.from({ length: 10 }, (_, i) => i + 1),
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Any, +1 Warrior';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Killing Blow', "Veteran's Luck"]
  },
  [CLASS_TYPES.EXPERT]: {
    name: 'Expert',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6`),
    attackBonus: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Any, +1 Expert';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Masterful Expertise', 'Quick Learner']
  },
  [CLASS_TYPES.MAGE]: {
    name: 'Mage',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6-${i + 1}`),
    attackBonus: [0, 0, 0, 0, 1, 1, 1, 1, 1, 2],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Any';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Arcane Tradition']
  },
  [ADVENTURER_TYPES.WARRIOR_EXPERT]: {
    name: 'Warrior/Expert',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6+${(i + 1) * 2}`),
    attackBonus: [1, 2, 2, 3, 4, 5, 5, 6, 6, 7],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Expert, 1 Warrior, 1 Any';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Quick Learner']
  },
  [ADVENTURER_TYPES.EXPERT_MAGE]: {
    name: 'Expert/Mage',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6`),
    attackBonus: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Any, +1 Expert';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Quick Learner', 'Arcane Tradition']
  },
  [ADVENTURER_TYPES.MAGE_WARRIOR]: {
    name: 'Mage/Warrior',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6+${(i + 1) * 2}`),
    attackBonus: [1, 2, 2, 3, 4, 5, 5, 6, 6, 7],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Warrior, 1 Any';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Arcane Tradition']
  },
  [ADVENTURER_TYPES.DUAL_MAGE]: {
    name: 'Dual Mage',
    hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6-${i + 1}`),
    attackBonus: [0, 0, 0, 0, 1, 1, 1, 1, 1, 2],
    fociPicks: Array.from({ length: 10 }, (_, i) => {
      if (i === 0) return '1 Any';
      if ([1, 4, 6, 9].includes(i)) return '+1 Any';
      return '';
    }),
    abilities: ['Arcane Tradition']
  }
};

export const MAIN_CLASSES = [
  {
    id: CLASS_TYPES.WARRIOR,
    name: CLASS_DATA[CLASS_TYPES.WARRIOR].name,
    description: CLASS_DATA[CLASS_TYPES.WARRIOR].description
  },
  {
    id: CLASS_TYPES.EXPERT,
    name: CLASS_DATA[CLASS_TYPES.EXPERT].name, 
    description: CLASS_DATA[CLASS_TYPES.EXPERT].description
  },
  {
    id: CLASS_TYPES.MAGE,
    name: CLASS_DATA[CLASS_TYPES.MAGE].name,
    description: CLASS_DATA[CLASS_TYPES.MAGE].description
  },
  {
    id: CLASS_TYPES.ADVENTURER,
    name: 'Adventurer',
    description: 'Multiclass character with combined abilities'
  }
];

export const ADVENTURER_CLASS_OPTIONS = [
  {
    id: ADVENTURER_TYPES.WARRIOR_EXPERT,
    name: CLASS_DATA[ADVENTURER_TYPES.WARRIOR_EXPERT].name,
    description: CLASS_DATA[ADVENTURER_TYPES.WARRIOR_EXPERT].description
  },
  {
    id: ADVENTURER_TYPES.EXPERT_MAGE,
    name: CLASS_DATA[ADVENTURER_TYPES.EXPERT_MAGE].name,
    description: CLASS_DATA[ADVENTURER_TYPES.EXPERT_MAGE].description
  },
  {
    id: ADVENTURER_TYPES.MAGE_WARRIOR,
    name: CLASS_DATA[ADVENTURER_TYPES.MAGE_WARRIOR].name,
    description: CLASS_DATA[ADVENTURER_TYPES.MAGE_WARRIOR].description
  },
  {
    id: ADVENTURER_TYPES.DUAL_MAGE,
    name: CLASS_DATA[ADVENTURER_TYPES.DUAL_MAGE].name,
    description: CLASS_DATA[ADVENTURER_TYPES.DUAL_MAGE].description
  }
];

// ===== MAGIC TYPES =====

export const MAGIC_TYPES = {
  NONE: 'none',
  PARTIAL: 'partial',
  FULL: 'full'
};

export const CLASS_MAGIC_MAPPING = {
  [CLASS_TYPES.WARRIOR]: MAGIC_TYPES.NONE,
  [CLASS_TYPES.EXPERT]: MAGIC_TYPES.NONE,
  [CLASS_TYPES.MAGE]: MAGIC_TYPES.FULL,
  [ADVENTURER_TYPES.WARRIOR_EXPERT]: MAGIC_TYPES.NONE,
  [ADVENTURER_TYPES.EXPERT_MAGE]: MAGIC_TYPES.PARTIAL,
  [ADVENTURER_TYPES.MAGE_WARRIOR]: MAGIC_TYPES.PARTIAL,
  [ADVENTURER_TYPES.DUAL_MAGE]: MAGIC_TYPES.FULL
};

// ===== LEVEL SYSTEM =====

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 10;
export const VALID_LEVELS = Array.from({ length: MAX_LEVEL }, (_, i) => i + MIN_LEVEL);

// ===== SKILL POINTS =====

export const BASE_SKILL_POINTS = 4;
export const SKILL_POINTS_PER_LEVEL = 3;

// ===== ATTRIBUTE MODIFIERS =====

export const ATTRIBUTE_MODIFIER_THRESHOLDS = {
  TERRIBLE: { max: 3, modifier: -2 },
  POOR: { max: 7, modifier: -1 },
  AVERAGE: { max: 13, modifier: 0 },
  GOOD: { max: 17, modifier: 1 },
  EXCELLENT: { min: 18, modifier: 2 }
};

// ===== SAVING THROWS =====

export const BASE_SAVING_THROW = 16;

export const SAVING_THROW_TYPES = {
  PHYSICAL: 'physical',
  EVASION: 'evasion', 
  MENTAL: 'mental'
};

export const SAVING_THROW_ATTRIBUTES = {
  [SAVING_THROW_TYPES.PHYSICAL]: ['strength', 'constitution'],
  [SAVING_THROW_TYPES.EVASION]: ['dexterity'],
  [SAVING_THROW_TYPES.MENTAL]: ['wisdom', 'charisma']
};

// ===== DEFAULT VALUES =====

export const DEFAULT_CHARACTER_DATA = {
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
  savingThrows: {
    physical: 15,
    evasion: 15,
    mental: 15,
  },
  
  // Skills and Foci
  skills: [],
  foci: [],
  skillPoints: {
    total: 0,
    used: 0,
    quickLearnerTotal: 0,
    quickLearnerUsed: 0
  }
};

export const DEFAULT_WEAPON = {
  name: '',
  attribute: 'strength',
  combatSkill: COMBAT_SKILL_NAMES[1], // 'Punch'
  damage: '',
  shock: {
    damage: '',
    ac: ''
  }
};

export const DEFAULT_COMBAT_STATS = {
  baseAttackBonus: 0,
  initiative: 0,
  armorClass: 10,
  armorBonus: 0,
  shieldBonus: 0,
  otherACBonus: 0,
  damage: 0
};

// ===== SPELL LEVELS =====

export const SPELL_LEVELS = [1, 2, 3, 4, 5];

export const DEFAULT_SPELL_PROGRESSION = SPELL_LEVELS.reduce((acc, level) => {
  acc[level] = { known: false, prepared: 0, max: 0 };
  return acc;
}, {});

// ===== UI CONSTANTS =====

export const TAB_NAMES = {
  MAIN: 'main',
  SKILLS: 'skills', 
  COMBAT: 'combat',
  INVENTORY: 'inventory',
  SPELLS: 'spells',
  ADVANCEMENT: 'advancement'
};

export const FORM_FIELD_TYPES = {
  TEXT: 'text',
  NUMBER: 'number',
  SELECT: 'select',
  TEXTAREA: 'textarea',
  CHECKBOX: 'checkbox'
};

// ===== INVENTORY CONSTANTS =====

export const CONTAINER_TYPES = {
  READIED: 'readied',
  STOWED: 'stowed'
};

export const ITEM_TYPES = {
  WEAPON: 'weapon',
  ARMOR: 'armor',
  EQUIPMENT: 'equipment',
  CONSUMABLE: 'consumable'
};

export const ARMOR_SUBTYPES = {
  SHIELD: 'shield',
  LIGHT: 'light',
  MEDIUM: 'medium',
  HEAVY: 'heavy'
};

// ===== VALIDATION CONSTANTS =====

export const VALIDATION_RULES = {
  ATTRIBUTE_RANGE: { min: 3, max: 25 },
  LEVEL_RANGE: { min: MIN_LEVEL, max: MAX_LEVEL },
  SKILL_LEVEL_RANGE: { min: -1, max: 4 },
  NAME_MAX_LENGTH: 50,
  DESCRIPTION_MAX_LENGTH: 500
};

// ===== UTILITY FUNCTIONS =====

/**
 * Get class data by class key, handling adventurer types
 * @param {string} classKey - Class identifier
 * @param {string} adventurerType - Adventurer sub-type (if applicable) 
 * @returns {Object} Class data object
 */
export const getClassData = (classKey, adventurerType = null) => {
  if (classKey === CLASS_TYPES.ADVENTURER && adventurerType) {
    return CLASS_DATA[adventurerType];
  }
  return CLASS_DATA[classKey];
};

/**
 * Get magic type for a given class/adventurer combination
 * @param {string} classKey - Class identifier
 * @param {string} adventurerType - Adventurer sub-type (if applicable)
 * @returns {string} Magic type
 */
export const getMagicType = (classKey, adventurerType = null) => {
  if (classKey === CLASS_TYPES.ADVENTURER && adventurerType) {
    return CLASS_MAGIC_MAPPING[adventurerType] || MAGIC_TYPES.NONE;
  }
  return CLASS_MAGIC_MAPPING[classKey] || MAGIC_TYPES.NONE;
};

/**
 * Check if a class has a specific ability
 * @param {string} classKey - Class identifier  
 * @param {string} adventurerType - Adventurer sub-type (if applicable)
 * @param {string} abilityName - Name of ability to check
 * @returns {boolean} Whether class has the ability
 */
export const classHasAbility = (classKey, adventurerType, abilityName) => {
  const classData = getClassData(classKey, adventurerType);
  return classData?.abilities?.includes(abilityName) || false;
};

/**
 * Get all valid combat skills for dropdowns
 * @returns {Array} Array of combat skill names
 */
export const getCombatSkillOptions = () => COMBAT_SKILL_NAMES;

/**
 * Get default attribute for a skill
 * @param {string} skillName - Name of the skill
 * @returns {string} Default attribute name
 */
export const getSkillDefaultAttribute = (skillName) => {
  const skill = ALL_SKILLS.find(s => s.name === skillName);
  return skill?.defaultAttr || 'strength';
};

/**
 * Check if a skill is a combat skill
 * @param {string} skillName - Name of the skill
 * @returns {boolean} Whether skill is combat-related
 */
export const isCombatSkill = (skillName) => {
  return COMBAT_SKILL_NAMES.includes(skillName);
};

/**
 * Get magic type from class selection (legacy function name for compatibility)
 * @param {string} classType - Class type
 * @param {string} adventurerType - Adventurer sub-type (if applicable)
 * @returns {string} Magic type display string
 */
export const getMagicTypeFromClass = (classType, adventurerType) => {
  switch (classType) {
    case 'warrior':
    case 'expert':
      return 'Non-Magical';
    case 'mage':
      return 'Full Mage';
    case 'adventurer':
      if (!adventurerType) return 'Select Adventurer Type';
      switch (adventurerType) {
        case 'warrior-expert':
          return 'Non-Magical';
        case 'expert-mage':
        case 'mage-warrior':
          return 'Partial Mage';
        case 'dual-mage':
          return 'Full Mage';
        default:
          return 'Non-Magical';
      }
    default:
      return 'Non-Magical';
  }
};
