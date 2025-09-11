import { useMemo, useCallback } from 'react';
import { 
  CLASS_DATA, 
  CLASS_TYPES,
  ADVENTURER_TYPES,
  BASE_SKILL_POINTS,
  SKILL_POINTS_PER_LEVEL,
  ATTRIBUTE_MODIFIER_THRESHOLDS,
  BASE_SAVING_THROW,
  getClassData
} from '../data/constants';

/**
 * WWN Calculation Utilities and Custom Hooks
 * Centralizes all game rule calculations for consistency and reusability
 */

// Pure calculation functions (no React dependencies)

/**
 * Calculate attribute modifier based on WWN rules
 * @param {number} score - Attribute score (3-18+)
 * @returns {number} Modifier (-2 to +2)
 */
export const calculateAttributeModifier = (score) => {
  if (score <= ATTRIBUTE_MODIFIER_THRESHOLDS.TERRIBLE.max) return ATTRIBUTE_MODIFIER_THRESHOLDS.TERRIBLE.modifier;
  if (score <= ATTRIBUTE_MODIFIER_THRESHOLDS.POOR.max) return ATTRIBUTE_MODIFIER_THRESHOLDS.POOR.modifier;
  if (score <= ATTRIBUTE_MODIFIER_THRESHOLDS.AVERAGE.max) return ATTRIBUTE_MODIFIER_THRESHOLDS.AVERAGE.modifier;
  if (score <= ATTRIBUTE_MODIFIER_THRESHOLDS.GOOD.max) return ATTRIBUTE_MODIFIER_THRESHOLDS.GOOD.modifier;
  return ATTRIBUTE_MODIFIER_THRESHOLDS.EXCELLENT.modifier;
};

/**
 * Calculate skill points total based on character level
 * @param {number} level - Character level (1-10)
 * @returns {number} Total skill points available
 */
export const calculateSkillPoints = (level) => {
  return BASE_SKILL_POINTS + ((level - 1) * SKILL_POINTS_PER_LEVEL);
};

/**
 * Calculate base attack bonus based on class and level
 * @param {string} selectedClass - Character class
 * @param {string} selectedAdventurerType - Adventurer sub-type (if applicable)
 * @param {number} level - Character level (1-10)
 * @returns {number} Base attack bonus
 */
export const calculateBaseAttackBonus = (selectedClass, selectedAdventurerType, level) => {
  if (!selectedClass || level < 1) return 0;
  
  const classData = getClassData(selectedClass, selectedAdventurerType);
  if (!classData || level > classData.attackBonus.length) return 0;

  return classData.attackBonus[level - 1];
};

/**
 * Calculate weapon attack bonus including all modifiers
 * @param {number} baseAttack - Base attack bonus from class/level
 * @param {number} attribute - Relevant attribute score
 * @param {Array|Object} skills - Skills array or object
 * @param {string} combatSkill - Combat skill name
 * @returns {number} Total attack bonus
 */
export const calculateAttackBonus = (baseAttack, attribute, skills, combatSkill) => {
  const attrMod = calculateAttributeModifier(attribute);
  
  // Get skill bonus - handle both array and object formats
  let skill;
  if (Array.isArray(skills)) {
    skill = skills.find(s => s.name === combatSkill);
  } else {
    skill = skills && skills[combatSkill];
  }
  
  let skillBonus = 0;
  if (skill) {
    skillBonus = skill.level >= 0 ? skill.level : -1;
  }
  
  return baseAttack + attrMod + skillBonus;
};

/**
 * Calculate saving throw bonus based on attribute and level
 * @param {number} attribute - Relevant attribute score
 * @param {number} level - Character level
 * @returns {number} Saving throw target (lower is better)
 */
export const calculateSavingThrow = (attribute, level) => {
  const attrMod = calculateAttributeModifier(attribute);
  const levelBonus = Math.floor(level / 2);
  return BASE_SAVING_THROW - attrMod - levelBonus;
};

/**
 * Calculate maximum system strain based on constitution
 * @param {number} constitution - Constitution score
 * @returns {number} Maximum system strain
 */
export const calculateMaxSystemStrain = (constitution) => {
  return Math.max(1, constitution);
};

/**
 * Calculate encumbrance limits based on strength
 * @param {number} strength - Strength score
 * @returns {Object} Object with readied and stowed limits
 */
export const calculateEncumbranceLimits = (strength) => {
  return {
    readied: Math.floor(strength / 2),
    stowed: strength
  };
};

/**
 * Calculate armor class from components
 * @param {number} dexterity - Dexterity score
 * @param {number} armorBonus - Armor AC bonus
 * @param {number} shieldBonus - Shield AC bonus
 * @param {number} otherBonus - Other AC bonuses
 * @returns {number} Total armor class
 */
export const calculateArmorClass = (dexterity, armorBonus, shieldBonus, otherBonus) => {
  const dexMod = calculateAttributeModifier(dexterity);
  return 10 + dexMod + armorBonus + shieldBonus + otherBonus;
};

// Custom hooks that use the calculation functions

/**
 * Hook for character-wide calculations that update when dependencies change
 * @param {Object} character - Character state object
 * @param {string} selectedClass - Selected class
 * @param {string} selectedAdventurerType - Selected adventurer type
 * @param {number} characterLevel - Character level
 * @returns {Object} Calculated values
 */
export const useCharacterCalculations = (character, selectedClass, selectedAdventurerType, characterLevel) => {
  return useMemo(() => {
    const skillPointsTotal = calculateSkillPoints(characterLevel);
    const baseAttackBonus = calculateBaseAttackBonus(selectedClass, selectedAdventurerType, characterLevel);
    const encumbranceLimits = calculateEncumbranceLimits(character.strength);
    const maxSystemStrain = calculateMaxSystemStrain(character.constitution);
    
    // Calculate saving throws
    const physicalSave = calculateSavingThrow(
      Math.max(character.strength, character.constitution),
      characterLevel
    );
    const evasionSave = calculateSavingThrow(character.dexterity, characterLevel);
    const mentalSave = calculateSavingThrow(
      Math.max(character.wisdom, character.charisma),
      characterLevel
    );

    // Calculate AC
    const armorClass = calculateArmorClass(
      character.dexterity,
      character.combatStats?.armorBonus || 0,
      character.combatStats?.shieldBonus || 0,
      character.combatStats?.otherACBonus || 0
    );

    return {
      skillPointsTotal,
      baseAttackBonus,
      encumbranceLimits,
      maxSystemStrain,
      savingThrows: {
        physical: physicalSave,
        evasion: evasionSave,
        mental: mentalSave
      },
      armorClass
    };
  }, [
    character.strength,
    character.dexterity,
    character.constitution,
    character.wisdom,
    character.charisma,
    character.combatStats?.armorBonus,
    character.combatStats?.shieldBonus,
    character.combatStats?.otherACBonus,
    selectedClass,
    selectedAdventurerType,
    characterLevel
  ]);
};

/**
 * Hook for weapon attack bonus calculations
 * @param {Array} weapons - Array of weapon objects
 * @param {Object} character - Character state object
 * @returns {Array} Array of calculated attack bonuses
 */
export const useWeaponAttackBonuses = (weapons, character) => {
  return useMemo(() => {
    return weapons.map(weapon => {
      if (!weapon.name) return 0;
      
      const attribute = character[weapon.attribute] || 10;
      return calculateAttackBonus(
        character.combatStats?.baseAttackBonus || 0,
        attribute,
        character.skills,
        weapon.combatSkill
      );
    });
  }, [weapons, character.combatStats?.baseAttackBonus, character.skills, character.strength, character.dexterity]);
};

/**
 * Hook for armor calculations from inventory
 * @param {Object} inventory - Inventory object with containers
 * @returns {Object} Calculated armor and shield bonuses
 */
export const useArmorCalculations = (inventory) => {
  return useMemo(() => {
    let calculatedArmorBonus = 0;
    let calculatedShieldBonus = 0;
    let equippedArmor = [];
    let equippedShields = [];

    if (inventory?.containers) {
      inventory.containers.forEach(container => {
        if (container.id === 'readied' && container.items) {
          container.items.forEach(item => {
            if (item.armorClass && item.armorClass > 0) {
              if (item.type === 'armor' && item.subtype === 'shield') {
                calculatedShieldBonus = Math.max(calculatedShieldBonus, item.armorClass);
                equippedShields.push(item);
              } else if (item.type === 'armor') {
                calculatedArmorBonus = Math.max(calculatedArmorBonus, item.armorClass);
                equippedArmor.push(item);
              }
            }
          });
        }
      });
    }

    return {
      calculatedArmorBonus,
      calculatedShieldBonus,
      equippedArmor,
      equippedShields
    };
  }, [inventory]);
};

/**
 * Hook for focus bonuses calculations
 * @param {Array} foci - Array of focus objects
 * @param {Object} character - Character state object
 * @returns {Object} Calculated bonuses from foci
 */
export const useFocusBonuses = (foci, character) => {
  return useMemo(() => {
    const skillBonuses = {};
    const attributeBonuses = {};

    foci.forEach(focus => {
      if (focus.bonuses && Array.isArray(focus.bonuses)) {
        focus.bonuses.forEach(bonus => {
          if (bonus.type === 'skill' && bonus.target && bonus.value) {
            skillBonuses[bonus.target] = (skillBonuses[bonus.target] || 0) + bonus.value;
          } else if (bonus.type === 'attribute' && bonus.target && bonus.value) {
            attributeBonuses[bonus.target] = (attributeBonuses[bonus.target] || 0) + bonus.value;
          }
        });
      }
    });

    return {
      skillBonuses,
      attributeBonuses
    };
  }, [foci]);
};
