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
  { name: 'Magic', defaultAttr: 'intelligence' },
  { name: 'Punch', defaultAttr: 'strength' },
  { name: 'Shoot', defaultAttr: 'dexterity' },
  { name: 'Stab', defaultAttr: 'dexterity' }
];

export const NON_COMBAT_SKILLS = [
  { name: 'Administer', defaultAttr: 'intelligence' },
  { name: 'Connect', defaultAttr: 'charisma' },
  { name: 'Convince', defaultAttr: 'charisma' },
  { name: 'Craft', defaultAttr: 'intelligence' },
  { name: 'Exert', defaultAttr: 'constitution' },
  { name: 'Heal', defaultAttr: 'wisdom' },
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

// ===== MAGICAL TRADITIONS =====

export const TRADITION_TYPES = {
  FULL: 'full',
  PARTIAL: 'partial'
};

export const MAGICAL_TRADITIONS = {
  HIGH_MAGE: {
    id: 'high-mage',
    name: 'High Mage',
    availableAs: ['full', 'partial'], // Can be taken as either full or partial
    effortSkill: 'Magic', // Uses Magic skill for effort calculation
    bonusSkill: 'Magic', // Gets a bonus point in Magic skill
    description: 'Classical wizard tradition with broad spell access',
    spellAccess: 'All arcane spells',
    specialRules: 'Can prepare spells from spell books, bonus to spell research'
  },
  ELEMENTALIST: {
    id: 'elementalist',
    name: 'Elementalist',
    availableAs: ['full', 'partial'], // Can be taken as either full or partial
    effortSkill: 'Magic', // Uses Magic skill for effort calculation
    bonusSkill: 'Magic', // Gets a bonus point in Magic skill
    description: 'Masters of elemental forces',
    spellAccess: 'Elemental spells (fire, water, earth, air)',
    specialRules: 'Enhanced elemental damage, elemental resistance'
  },
  NECROMANCER: {
    id: 'necromancer',
    name: 'Necromancer',
    availableAs: ['full', 'partial'], // Can be taken as either full or partial
    effortSkill: 'Magic', // Uses Magic skill for effort calculation
    bonusSkill: 'Magic', // Gets a bonus point in Magic skill
    description: 'Death magic practitioners',
    spellAccess: 'Death, undead, and life-draining spells',
    specialRules: 'Can animate undead, speak with dead, resist negative energy'
  },
  HEALER: {
    id: 'healer',
    name: 'Healer',
    availableAs: ['partial'], // Only available as partial
    effortSkill: 'Heal', // Uses Heal skill for effort calculation
    bonusSkill: 'Heal', // Gets a bonus point in Heal skill
    description: 'Divine healing and protection magic',
    spellAccess: 'Healing, protection, and blessing spells',
    specialRules: 'Enhanced healing effects, disease immunity, turn undead'
  },
  VOWED: {
    id: 'vowed',
    name: 'Vowed',
    availableAs: ['partial'], // Only available as partial
    effortSkill: 'selectable', // Can choose which skill to use
    bonusSkill: 'selectable', // Can choose any non-combat skill for bonus
    description: 'Oath-bound warriors with divine power',
    spellAccess: 'Combat blessings, divine favor, oath magic',
    specialRules: 'Oath abilities, divine intervention, sacred weapons'
  }
};

export const TRADITION_SELECTION_RULES = {
  [MAGIC_TYPES.FULL]: {
    canSelectFull: true,
    canSelectPartial: true,
    maxSelections: 1,
    alternativeRule: 'Can select 2 partial traditions instead of 1 full tradition'
  },
  [MAGIC_TYPES.PARTIAL]: {
    canSelectFull: true, // Can take full traditions as partial
    canSelectPartial: true,
    maxSelections: 1,
    fullAsPartialRule: 'Full traditions taken as partial have reduced effectiveness'
  },
  [MAGIC_TYPES.NONE]: {
    canSelectFull: false,
    canSelectPartial: false,
    maxSelections: 0
  }
};

// ===== LEVEL SYSTEM =====

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 10;
export const VALID_LEVELS = Array.from({ length: MAX_LEVEL }, (_, i) => i + MIN_LEVEL);

// ===== SKILL POINTS =====

export const BASE_SKILL_POINTS = 0;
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

/**
 * Get available magical traditions for selection based on magic type
 * @param {string} magicType - MAGIC_TYPES constant
 * @returns {Array} Array of available tradition objects
 */
export const getAvailableTraditions = (magicType) => {
  const rules = TRADITION_SELECTION_RULES[magicType];
  if (!rules) return [];
  
  const available = [];
  
  // Get all traditions that can be used for this magic type
  Object.values(MAGICAL_TRADITIONS).forEach(tradition => {
    if (magicType === MAGIC_TYPES.FULL) {
      // Full mages in single tradition mode can only select traditions available as full
      if (tradition.availableAs.includes('full')) {
        available.push({
          ...tradition,
          type: 'full' // Mark as being used as full tradition
        });
      }
    } else if (magicType === MAGIC_TYPES.PARTIAL) {
      // Partial mages can select any tradition, but use it as partial
      available.push({
        ...tradition,
        type: 'partial' // Mark as being used as partial tradition
      });
    }
  });
  
  return available;
};

/**
 * Get traditions available for dual partial selection (full mages only)
 * @returns {Array} Array of traditions that can be used as partial
 */
export const getAvailablePartialTraditions = () => {
  return Object.values(MAGICAL_TRADITIONS).map(tradition => ({
    ...tradition,
    type: 'partial' // All traditions can be used as partial in dual mode
  }));
};

/**
 * Calculate attribute modifier (helper function)
 * @param {number} attributeValue - Raw attribute value
 * @returns {number} Attribute modifier
 */
const calculateAttributeModifier = (attributeValue) => {
  return Math.floor((attributeValue - 10) / 2);
};

/**
 * Calculate maximum effort for a character with a specific tradition
 * @param {Object} character - Character object with attributes, skills, and magic type
 * @param {string} magicType - MAGIC_TYPES constant (full/partial/none)
 * @param {Object} tradition - Tradition object with effortSkill property
 * @param {string} selectedSkill - For 'selectable' traditions, the chosen skill name
 * @returns {number} Maximum effort points
 */
export const calculateTraditionEffort = (character, magicType, tradition, selectedSkill = null) => {
  if (!character || magicType === MAGIC_TYPES.NONE || !tradition) return 0;
  
  let skillToUse = tradition.effortSkill;
  
  // Handle selectable skill for Vowed tradition
  if (tradition.effortSkill === 'selectable') {
    skillToUse = selectedSkill || 'Magic'; // Default to Magic if no skill selected
  }
  
  // Find the appropriate skill in the skills array
  const skillObj = character.skills?.find(skill => skill.name === skillToUse);
  const skillLevel = skillObj?.level >= 0 ? skillObj.level : 0;
  
  const intModifier = calculateAttributeModifier(character.intelligence || 10);
  const chaModifier = calculateAttributeModifier(character.charisma || 10);
  const higherMentalMod = Math.max(intModifier, chaModifier);
  
  // Base effort: 1 + skill level + higher of INT/CHA modifier
  let baseEffort = 1 + skillLevel + higherMentalMod;
  
  // Partial mages (adventurers) have one less, but never lower than 1
  if (magicType === MAGIC_TYPES.PARTIAL) {
    baseEffort = Math.max(1, baseEffort - 1);
  }
  
  return baseEffort;
};

/**
 * Calculate maximum effort for a character based on WWN rules (legacy function, uses Magic skill)
 * @param {Object} character - Character object with attributes, skills, and magic type
 * @param {string} magicType - MAGIC_TYPES constant (full/partial/none)
 * @returns {number|Object} Maximum effort points, or object with separate pools for dual traditions
 */
export const calculateMaxEffort = (character, magicType) => {
  if (!character || magicType === MAGIC_TYPES.NONE) return 0;
  
  // Find Magic skill in the skills array
  const magicSkillObj = character.skills?.find(skill => skill.name === 'Magic');
  const magicSkill = magicSkillObj?.level >= 0 ? magicSkillObj.level : 0;
  
  const intModifier = calculateAttributeModifier(character.intelligence || 10);
  const chaModifier = calculateAttributeModifier(character.charisma || 10);
  const higherMentalMod = Math.max(intModifier, chaModifier);
  
  // Base effort: 1 + magic skill + higher of INT/CHA modifier
  let baseEffort = 1 + magicSkill + higherMentalMod;
  
  // Partial mages (adventurers) have one less, but never lower than 1
  if (magicType === MAGIC_TYPES.PARTIAL) {
    baseEffort = Math.max(1, baseEffort - 1);
  }
  
  return baseEffort;
};

/**
 * Calculate effort pools for dual partial traditions
 * @param {Object} character - Character object
 * @param {Array} selectedTraditions - Array of selected tradition objects
 * @param {Object} skillSelections - Object mapping tradition IDs to selected skills (for Vowed)
 * @returns {Object} Object with separate effort pools for each tradition
 */
export const calculateDualTraditionEffort = (character, selectedTraditions, skillSelections = {}) => {
  if (!selectedTraditions || selectedTraditions.length !== 2) return {};
  
  // Calculate effort for each tradition individually
  const firstTraditionEffort = calculateTraditionEffort(
    character, 
    MAGIC_TYPES.FULL, 
    selectedTraditions[0], 
    skillSelections[selectedTraditions[0].id]
  );
  
  const secondTraditionEffort = calculateTraditionEffort(
    character, 
    MAGIC_TYPES.FULL, 
    selectedTraditions[1], 
    skillSelections[selectedTraditions[1].id]
  );
  
  return {
    [selectedTraditions[0].id]: {
      max: firstTraditionEffort,
      current: firstTraditionEffort,
      committed: {
        day: 0,
        scene: 0,
        indefinite: 0
      }
    },
    [selectedTraditions[1].id]: {
      max: secondTraditionEffort,
      current: secondTraditionEffort,
      committed: {
        day: 0,
        scene: 0,
        indefinite: 0
      }
    }
  };
};

// ===== EFFORT MANAGEMENT =====

export const EFFORT_COMMITMENT_TYPES = {
  SCENE: 'scene',
  DAY: 'day',
  INDEFINITE: 'indefinite'
};

export const ART_COMMITMENT_LABELS = {
  scene: 'Scene',
  day: 'Day',
  none: 'None',
  instant: 'Instant',
  indefinite: 'Indefinite',
  month: 'Month',
  permanent: 'Permanent'
};

/**
 * Commit effort for a specific duration
 * @param {Object} effortPool - Current effort pool state
 * @param {number} amount - Amount of effort to commit
 * @param {string} durationType - EFFORT_COMMITMENT_TYPES constant
 * @returns {Object} Updated effort pool or error
 */
export const commitEffort = (effortPool, amount, durationType) => {
  const totalCommitted = Object.values(effortPool.committed).reduce((sum, val) => sum + val, 0);
  const availableEffort = effortPool.max - totalCommitted;
  
  if (amount > availableEffort) {
    return {
      success: false,
      message: `Not enough effort available. Available: ${availableEffort}, Requested: ${amount}`
    };
  }
  
  return {
    success: true,
    effortPool: {
      ...effortPool,
      committed: {
        ...effortPool.committed,
        [durationType]: effortPool.committed[durationType] + amount
      }
    }
  };
};

/**
 * Release committed effort
 * @param {Object} effortPool - Current effort pool state
 * @param {number} amount - Amount of effort to release
 * @param {string} durationType - EFFORT_COMMITMENT_TYPES constant
 * @returns {Object} Updated effort pool
 */
export const releaseEffort = (effortPool, amount, durationType) => {
  const currentCommitted = effortPool.committed[durationType];
  const releaseAmount = Math.min(amount, currentCommitted);
  
  return {
    ...effortPool,
    committed: {
      ...effortPool.committed,
      [durationType]: currentCommitted - releaseAmount
    }
  };
};

/**
 * Recover effort based on rest type
 * @param {Object} effortPool - Current effort pool state
 * @param {string} restType - 'scene' or 'day'
 * @returns {Object} Updated effort pool
 */
export const recoverEffort = (effortPool, restType) => {
  const newCommitted = { ...effortPool.committed };
  
  if (restType === 'scene') {
    newCommitted.scene = 0;
  } else if (restType === 'day') {
    newCommitted.scene = 0;
    newCommitted.day = 0;
  }
  
  return {
    ...effortPool,
    committed: newCommitted
  };
};

/**
 * Get available (uncommitted) effort
 * @param {Object} effortPool - Current effort pool state
 * @returns {number} Available effort points
 */
export const getAvailableEffort = (effortPool) => {
  const totalCommitted = Object.values(effortPool.committed).reduce((sum, val) => sum + val, 0);
  return effortPool.max - totalCommitted;
};

/**
 * Validate tradition selection based on magic type and current selections
 * @param {string} magicType - MAGIC_TYPES constant
 * @param {Array} currentSelections - Currently selected traditions
 * @param {string} newTraditionId - ID of tradition being added
 * @returns {Object} Validation result with isValid and message
 */
export const validateTraditionSelection = (magicType, currentSelections, newTraditionId) => {
  const rules = TRADITION_SELECTION_RULES[magicType];
  const newTradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === newTraditionId);
  
  if (!rules || !newTradition) {
    return { isValid: false, message: 'Invalid tradition or magic type' };
  }
  
  // Check if already selected
  if (currentSelections.find(t => t.id === newTraditionId)) {
    return { isValid: false, message: 'Tradition already selected' };
  }
  
  // Full mage rules
  if (magicType === MAGIC_TYPES.FULL) {
    if (currentSelections.length === 0) {
      return { isValid: true, message: '' };
    }
    
    // If one full tradition selected, can't select more
    if (currentSelections.some(t => t.type === TRADITION_TYPES.FULL)) {
      return { isValid: false, message: 'Full mages can only select one full tradition' };
    }
    
    // If selecting second partial tradition
    if (currentSelections.length === 1 && newTradition.type === TRADITION_TYPES.PARTIAL) {
      return { isValid: true, message: '' };
    }
    
    // If trying to select more than 2 partial traditions
    if (currentSelections.length >= 2) {
      return { isValid: false, message: 'Cannot select more than 2 partial traditions' };
    }
  }
  
  // Partial mage rules - only one tradition
  if (magicType === MAGIC_TYPES.PARTIAL) {
    if (currentSelections.length >= 1) {
      return { isValid: false, message: 'Partial mages can only select one tradition' };
    }
  }
  
  return { isValid: true, message: '' };
};

/**
 * Apply tradition bonus skills to character's skill array
 * @param {Array} currentSkills - Current character skills array
 * @param {Array} selectedTraditionIds - Array of selected tradition IDs
 * @param {Object} traditionBonusSkills - Object mapping tradition IDs to selected bonus skills (for Vowed)
 * @returns {Array} Updated skills array with tradition bonuses applied
 */
export const applyTraditionBonusSkills = (currentSkills, selectedTraditionIds, traditionBonusSkills = {}) => {
  if (!selectedTraditionIds || selectedTraditionIds.length === 0) {
    return currentSkills;
  }

  // Create a copy of the skills array
  let updatedSkills = [...currentSkills];

  selectedTraditionIds.forEach(traditionId => {
    const tradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === traditionId);
    
    if (!tradition || !tradition.bonusSkill) {
      return;
    }

    let skillToBonus = tradition.bonusSkill;
    
    // Handle selectable bonus skill for Vowed
    if (tradition.bonusSkill === 'selectable') {
      skillToBonus = traditionBonusSkills[traditionId];
      if (!skillToBonus) {
        return; // Skip if no skill selected
      }
    }

    // Find the skill in the array
    const skillIndex = updatedSkills.findIndex(skill => skill.name === skillToBonus);
    
    if (skillIndex >= 0) {
      // Skill exists, increase its level by 1 step
      updatedSkills[skillIndex] = {
        ...updatedSkills[skillIndex],
        level: updatedSkills[skillIndex].level + 1,
        traditionBonus: (updatedSkills[skillIndex].traditionBonus || 0) + 1
      };
    } else {
      // Skill doesn't exist (untrained = -1), create it at level 0
      updatedSkills.push({
        name: skillToBonus,
        level: 0,
        notes: '',
        selectedAttr: getSkillDefaultAttribute(skillToBonus),
        usedQuickLearner: false,
        traditionBonus: 1
      });
    }
  });

  return updatedSkills;
};

/**
 * Remove tradition bonus skills from character's skill array
 * @param {Array} currentSkills - Current character skills array
 * @param {Array} removedTraditionIds - Array of tradition IDs being removed
 * @param {Object} traditionBonusSkills - Object mapping tradition IDs to selected bonus skills (for Vowed)
 * @returns {Array} Updated skills array with tradition bonuses removed
 */
export const removeTraditionBonusSkills = (currentSkills, removedTraditionIds, traditionBonusSkills = {}) => {
  if (!removedTraditionIds || removedTraditionIds.length === 0) {
    return currentSkills;
  }

  // Create a copy of the skills array
  let updatedSkills = [...currentSkills];

  removedTraditionIds.forEach(traditionId => {
    const tradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === traditionId);
    if (!tradition || !tradition.bonusSkill) return;

    let skillToRemove = tradition.bonusSkill;
    
    // Handle selectable bonus skill for Vowed
    if (tradition.bonusSkill === 'selectable') {
      skillToRemove = traditionBonusSkills[traditionId];
      if (!skillToRemove) return; // Skip if no skill was selected
    }

    // Find the skill in the array
    const skillIndex = updatedSkills.findIndex(skill => skill.name === skillToRemove);
    
    if (skillIndex >= 0) {
      const skill = updatedSkills[skillIndex];
      const traditionBonus = skill.traditionBonus || 0;
      
      if (traditionBonus > 0) {
        const newLevel = skill.level - 1;
        const newTraditionBonus = traditionBonus - 1;
        
        if (newLevel <= -1 && newTraditionBonus === 0) {
          // Remove the skill entirely if it would go to untrained and has no other bonuses
          updatedSkills.splice(skillIndex, 1);
        } else {
          // Update the skill level and tradition bonus
          updatedSkills[skillIndex] = {
            ...skill,
            level: newLevel,
            traditionBonus: newTraditionBonus
          };
          
          // Remove traditionBonus property if it's 0
          if (newTraditionBonus === 0) {
            delete updatedSkills[skillIndex].traditionBonus;
          }
        }
      }
    }
  });

  return updatedSkills;
};

/**
 * Get currently selected tradition IDs from magic state
 * @param {Object} magic - Magic state object
 * @returns {Array} Array of selected tradition IDs
 */
export const getSelectedTraditionIds = (magic) => {
  const traditions = [];
  
  if (magic.magicType === 'full' && magic.traditionMode === 'dual') {
    // Dual traditions
    if (magic.dualTraditions?.first) {
      traditions.push(magic.dualTraditions.first);
    }
    if (magic.dualTraditions?.second) {
      traditions.push(magic.dualTraditions.second);
    }
  } else if (magic.tradition) {
    // Single tradition
    traditions.push(magic.tradition);
  }
  
  return traditions;
};
