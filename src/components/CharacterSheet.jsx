import { useState, useEffect } from 'react';
import '../styles/components/ui/CharacterSheet.css';
import MainTab from './MainTab';
import SkillsSection from './SkillsSection';
import TabSystem from './TabSystem';
import CombatSection from './CombatSection';
import InventorySection from './InventorySection';
import SpellsSection from './SpellsSection';
import AdvancementSection from './AdvancementSection';
import AttributeRollModal from './AttributeRollModal';
import ClassSection from './ClassSection';
import DetailsSection from './DetailsSection';
import CharacterSelector from './CharacterSelector';
import { useCharacterCalculations } from '../hooks/useWWNCalculations';
import { getSkillDefaultAttribute } from '../data/constants';
import SaveLoadManager from '../utils/SaveLoadManager';

const CharacterSheet = () => {
  const [activeTab, setActiveTab] = useState('main');
  const [characterLevel, setCharacterLevel] = useState(1);
  const [isAttributeModalOpen, setIsAttributeModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedAdventurerType, setSelectedAdventurerType] = useState('');
  
  // Save/Load state
  const [isCharacterSelectorOpen, setIsCharacterSelectorOpen] = useState(false);
  const [currentCharacterId, setCurrentCharacterId] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [character, setCharacter] = useState({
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
    focusSkillSelections: {
      // Maps focus name to selected skill for multi-skill foci
      // Example: 'Close Combatant': 'Stab'
    },
    skillPoints: {
      total: 0,
      used: 0,
      quickLearnerTotal: 0,
      quickLearnerUsed: 0
    },
    
    // Level progression tracking
    advancement: {
      appliedLevels: [], // Track which level choices have been applied
      pendingChoices: {}, // Track pending focus/skill choices by level
      levelOneComplete: false, // Track if Level 1 creation is complete
      // Skill point management
      skillPointsAvailable: 0, // Total skill points available from levels
      skillPointsSpent: 0, // Points spent through purchases
      quickLearnerAvailable: 0, // Quick learner points available
      quickLearnerSpent: 0 // Quick learner points spent
    },
    
    // Equipment and Resources
    inventory: {
      currency: {
        silver: 0,
        gold: 0,
        other: []
      },
      containers: [
        {
          id: 'readied',
          name: 'Readied Items',
          description: 'Quickly accessible items that count toward Readied encumbrance',
          items: []
        },
        {
          id: 'stowed',
          name: 'Stowed Items',
          description: 'Items in backpack or bags that count toward Stowed encumbrance',
          items: []
        },
        {
          id: 'property',
          name: 'Other Property',
          description: 'Property, vehicles, animals, and assets that do not affect encumbrance',
          items: []
        }
      ],
      encumbrance: {
        readiedItems: 0,
        readiedMax: 5, // Will be updated by useEffect based on Strength
        stowedItems: 0,
        stowedMax: 10  // Will be updated by useEffect based on Strength
      }
    },
    experience: 0,
    silver: 0,
    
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
      // Armor sync fields
      calculatedArmorBonus: 0,
      calculatedShieldBonus: 0,
      equippedArmor: [],
      equippedShields: [],
      manualArmorOverride: false,
      manualShieldOverride: false
    },
    weapons: [{
      name: '',
      damage: '',
      attribute: 'strength',
      combatSkill: 'Punch',
      shock: {
        damage: '',
        ac: ''
      },
      notes: ''
    }],
    
    // Magic
    magic: {
      magicType: 'none',
      tradition: '',
      traditionMode: 'single', // 'single' or 'dual'
      dualTraditions: {
        first: '',
        second: ''
      },
      traditionSkills: {
        // Maps tradition IDs to selected skills for traditions with selectable skills
        // Example: 'vowed': 'Stab' for a Vowed tradition using Stab skill
      },
      traditionBonusSkills: {
        // Maps tradition IDs to selected bonus skills (for Vowed tradition)
        // Example: 'vowed': 'Heal' for a Vowed tradition choosing Heal as bonus skill
      },
      dualEffortPools: {
        // Stores separate effort pools for dual traditions
        // Example: { 'high-mage': { max: 5, committed: { scene: 1, day: 0, indefinite: 2 } } }
      },
      spellLevels: {
        1: { known: false, prepared: 0, max: 0 },
        2: { known: false, prepared: 0, max: 0 },
        3: { known: false, prepared: 0, max: 0 },
        4: { known: false, prepared: 0, max: 0 },
        5: { known: false, prepared: 0, max: 0 }
      },
      spells: [],
      preparedSpells: [], // Array of spell IDs that are currently prepared
      dailyCasts: 0, // Number of spells cast today
      arts: [],
      effort: {
        committed: {
          scene: 0,
          day: 0,
          indefinite: 0
        }
      }
    },
  });

  // Use custom calculations hook
  const calculations = useCharacterCalculations(character, selectedClass, selectedAdventurerType, characterLevel);

  // Skill Purchase System Functions
  const getSkillPurchaseCost = (currentLevel, skillName = null) => {
    // Base cost: Level 0 costs 1 point, Level 1 costs 2 points, etc.
    let baseCost = currentLevel + 1;
    
    // Apply focus discount for level-2+ skills
    if (skillName && currentLevel >= 2) {
      const skill = character.skills.find(s => s.name === skillName);
      if (skill && skill.focusDiscount) {
        baseCost = Math.max(1, baseCost - skill.focusDiscount);
      }
    }
    
    return baseCost;
  };

  const getMaxSkillLevel = (characterLevel) => {
    if (characterLevel >= 9) return 4;
    if (characterLevel >= 6) return 3;
    if (characterLevel >= 3) return 2;
    return 1;
  };

  const canPurchaseSkillLevel = (skillName, targetLevel, currentSkills, availablePoints, isQuickLearner = false) => {
    const currentSkill = currentSkills.find(s => s.name === skillName);
    const currentLevel = currentSkill ? currentSkill.level : -1;
    
    // Check if trying to purchase next level
    if (targetLevel !== currentLevel + 1) return false;
    
    // Check character level restrictions
    const maxLevel = getMaxSkillLevel(characterLevel);
    if (targetLevel > maxLevel) return false;
    
    // Check if have enough skill points from advancement system
    const cost = getSkillPurchaseCost(targetLevel, skillName);
    const actualAvailablePoints = isQuickLearner ? 
      character.advancement.quickLearnerAvailable - character.advancement.quickLearnerSpent :
      character.advancement.skillPointsAvailable - character.advancement.skillPointsSpent;
      
    if (cost > actualAvailablePoints) return false;
    
    return true;
  };

  const purchaseSkillLevel = (skillName, targetLevel, isQuickLearner = false) => {
    const cost = getSkillPurchaseCost(targetLevel, skillName);
    const currentSkills = [...character.skills];
    const currentSkill = currentSkills.find(s => s.name === skillName);
    
    // Check if we have enough points
    const availablePoints = isQuickLearner ? 
      character.advancement.quickLearnerAvailable - character.advancement.quickLearnerSpent :
      character.advancement.skillPointsAvailable - character.advancement.skillPointsSpent;
      
    if (cost > availablePoints) {
      alert(`Not enough ${isQuickLearner ? 'Quick Learner' : 'skill'} points! Need ${cost}, have ${availablePoints}.`);
      return;
    }
    
    if (currentSkill) {
      // Update existing skill
      currentSkill.level = targetLevel;
      currentSkill.usedQuickLearner = isQuickLearner;
      currentSkill.source = 'purchased'; // Mark as purchased
      
      // If focus discount was applied, reduce remaining discount
      if (currentSkill.focusDiscount && targetLevel >= 2) {
        const baseCost = targetLevel; // Cost without discount
        const discountUsed = baseCost - cost;
        currentSkill.focusDiscount = Math.max(0, currentSkill.focusDiscount - discountUsed);
      }
    } else {
      // Add new skill
      currentSkills.push({
        name: skillName,
        level: targetLevel,
        notes: '',
        selectedAttr: getSkillDefaultAttribute(skillName),
        usedQuickLearner: isQuickLearner || false,
        source: 'purchased' // Mark as purchased
      });
    }
    
    // Update spent points
    const newAdvancement = {
      ...character.advancement,
      [isQuickLearner ? 'quickLearnerSpent' : 'skillPointsSpent']: 
        character.advancement[isQuickLearner ? 'quickLearnerSpent' : 'skillPointsSpent'] + cost
    };
    
    setCharacter(prev => ({ 
      ...prev, 
      skills: currentSkills,
      advancement: newAdvancement
    }));
    setHasUnsavedChanges(true);
  };

  // Focus Skill Selection Function
  const handleFocusSkillSelection = (focusName, selectedSkill) => {
    setCharacter(prev => {
      const newSelections = {
        ...prev.focusSkillSelections,
        [focusName]: selectedSkill
      };
      
      // Recalculate skills with new selections
      const updatedSkills = applyFocusBonusesToSkills(prev.foci, prev.skills, newSelections);
      
      return {
        ...prev,
        focusSkillSelections: newSelections,
        skills: updatedSkills
      };
    });
    setHasUnsavedChanges(true);
  };

  // Skill Reset Function
  const resetSkillsToLevel1 = () => {
    const confirmed = window.confirm(
      'This will reset all purchased skills back to Level 1 and refund your skill points. ' +
      'Skills from character creation, class abilities, and magical traditions will be preserved. ' +
      'Are you sure you want to continue?'
    );
    
    if (!confirmed) return;
    
    // Filter skills to keep only non-purchased ones
    const preservedSkills = character.skills.filter(skill => skill.source !== 'purchased');
    
    // Reset advancement skill point spending
    const resetAdvancement = {
      ...character.advancement,
      skillPointsSpent: 0,
      quickLearnerSpent: 0
    };
    
    setCharacter(prev => ({
      ...prev,
      skills: preservedSkills,
      advancement: resetAdvancement
    }));
    
    setHasUnsavedChanges(true);
    alert('Skills reset successfully! Your skill points have been refunded.');
  };

  // Focus Bonus Application Function
  const applyFocusBonusesToSkills = (foci, currentSkills = character.skills, focusSkillSelections = character.focusSkillSelections) => {
    // Start with non-focus-bonus skills to avoid duplicates, but preserve focus_purchased skills
    const baseSkills = currentSkills.filter(skill => 
      skill.source !== 'focus_bonus' && skill.source !== 'focus_skill'
    );
    const updatedSkills = [...baseSkills];
    
    // Get max skill level for current character level
    const maxSkillLevel = getMaxSkillLevel(characterLevel);
    
    // Process each focus
    foci.forEach(focus => {
      // Handle focus skills (direct skill grants like magical traditions)
      if (focus.skill && Array.isArray(focus.skill)) {
        let skillsToGrant = [];
        
        if (focus.name === 'Polymath') {
          // Polymath: Only grant the selected skill(s) as real skill increases
          // The rest get a virtual bonus (handled in skill display calculation)
          const selectedSkill = focusSkillSelections?.[focus.name];
          if (selectedSkill && focus.skill.includes(selectedSkill)) {
            skillsToGrant = [selectedSkill];
          }
          // Don't grant all skills - Polymath provides virtual bonuses only
        } else if (focus.skill.length === 1) {
          // Single skill focus - grant the skill
          skillsToGrant = focus.skill;
        } else if (focus.skill.length > 1) {
          // Multi-skill focus - check if player has made a selection
          const selectedSkill = focusSkillSelections?.[focus.name];
          if (selectedSkill && focus.skill.includes(selectedSkill)) {
            skillsToGrant = [selectedSkill];
          }
          // If no selection made, don't grant any skills yet
        }
        
        skillsToGrant.forEach(skillName => {
          // Check if this skill is already in the list
          let existingSkill = updatedSkills.find(s => s.name === skillName);
          
          if (!existingSkill) {
            // Check if we can grant level 0 (requires character level 1+)
            if (maxSkillLevel >= 1) {
              // Add the skill at level 0
              const newSkill = {
                name: skillName,
                level: 0,
                selectedAttr: getSkillDefaultAttribute(skillName),
                source: 'focus_skill',
                notes: `Gained from ${focus.name} focus`
              };
              updatedSkills.push(newSkill);
            } else {
              // Can't grant skill yet, add as discount for level 0
              const newSkill = {
                name: skillName,
                level: -1,
                selectedAttr: getSkillDefaultAttribute(skillName),
                source: 'focus_bonus',
                focusDiscount: 1, // 1 point discount towards level 0
                notes: `Discount from ${focus.name} focus`
              };
              updatedSkills.push(newSkill);
            }
          } else if (existingSkill.level < 0) {
            // Upgrade untrained skill to level 0 if within level cap
            if (maxSkillLevel >= 1) {
              existingSkill.level = 0;
              existingSkill.source = 'focus_skill';
              existingSkill.notes = `Gained from ${focus.name} focus`;
            } else {
              // Add discount instead
              existingSkill.focusDiscount = (existingSkill.focusDiscount || 0) + 1;
            }
          } else if (existingSkill.level < maxSkillLevel) {
            // Skill exists but could be increased - add as discount for next level
            const nextLevel = existingSkill.level + 1;
            const costForNextLevel = getSkillPurchaseCost(nextLevel, skillName);
            const currentDiscount = existingSkill.focusDiscount || 0;
            const newDiscount = currentDiscount + 3; // Focus grants 3 points discount
            
            // Check if discount makes next level free
            if (newDiscount >= costForNextLevel && nextLevel <= maxSkillLevel) {
              // Auto-purchase the level
              existingSkill.level = nextLevel;
              existingSkill.focusDiscount = Math.max(0, newDiscount - costForNextLevel);
              existingSkill.notes = `Upgraded by ${focus.name} focus`;
            } else {
              // Just add the discount
              existingSkill.focusDiscount = newDiscount;
            }
          }
          // If skill is already at max level for character, focus has no effect
        });
      }
      
      // Handle traditional focus bonuses (if any exist)
      if (focus.bonuses && Array.isArray(focus.bonuses)) {
        focus.bonuses.forEach(bonus => {
          if (bonus.type === 'skill' && bonus.target && bonus.value) {
            const skillName = bonus.target;
            let existingSkill = updatedSkills.find(s => s.name === skillName);
            let currentLevel = existingSkill ? existingSkill.level : -1;
            let remainingBonusPoints = bonus.value;
            
            // Cannot apply focus bonuses to level-4 skills
            if (currentLevel >= 4) {
              return;
            }
            
            // Create skill if it doesn't exist
            if (!existingSkill) {
              existingSkill = {
                name: skillName,
                level: -1,
                selectedAttr: getSkillDefaultAttribute(skillName),
                source: 'focus_bonus',
                notes: `Gained from ${focus.name} focus`
              };
              updatedSkills.push(existingSkill);
              currentLevel = -1;
            }
            
            // Simulate "purchasing" skill levels with focus bonus points
            // Each focus bonus point acts like spending up to 3 skill points
            let newLevel = currentLevel;
            let accumulatedDiscount = existingSkill.focusDiscount || 0;
            
            while (remainingBonusPoints > 0 && newLevel < 4 && newLevel < maxSkillLevel) {
              const nextLevel = newLevel + 1;
              const costForNextLevel = nextLevel; // Level 0 costs 1, Level 1 costs 2, etc.
              
              if (costForNextLevel <= 3) {
                // Focus bonus can fully purchase this level
                newLevel = nextLevel;
                remainingBonusPoints -= 1; // Use 1 bonus point
              } else {
                // Skill cost > 3, provide discount instead
                accumulatedDiscount += 3; // Add 3 points discount per remaining bonus
                remainingBonusPoints -= 1;
              }
            }
            
            // Update skill level and source
            existingSkill.level = newLevel;
            if (newLevel > currentLevel) {
              existingSkill.source = 'focus_bonus';
            }
            
            // Store any accumulated discount
            if (accumulatedDiscount > 0) {
              existingSkill.focusDiscount = accumulatedDiscount;
              
              // Check if discount makes next level free and auto-purchase it
              if (newLevel < maxSkillLevel) {
                const nextLevel = newLevel + 1;
                const costForNextLevel = getSkillPurchaseCost(nextLevel, skillName);
                
                if (accumulatedDiscount >= costForNextLevel) {
                  // Auto-purchase the level
                  existingSkill.level = nextLevel;
                  existingSkill.focusDiscount = accumulatedDiscount - costForNextLevel;
                  existingSkill.source = 'focus_bonus';
                  newLevel = nextLevel;
                }
              }
            }
            
            // If there are still remaining bonus points that couldn't be used (hit level cap),
            // convert them to discount for future levels
            if (remainingBonusPoints > 0) {
              existingSkill.focusDiscount = (existingSkill.focusDiscount || 0) + remainingBonusPoints * 3;
            }
          }
        });
      }
    });
    
    return updatedSkills;
  };

  // Save/Load Functions
  const saveCharacter = (showConfirmation = true) => {
    const characterName = character.name || 'Unnamed Character';
    const gameSettings = {
      selectedClass,
      selectedAdventurerType,
      characterLevel,
      activeTab
    };

    const success = SaveLoadManager.saveCharacter(
      character,
      gameSettings,
      characterName,
      currentCharacterId
    );

    if (success) {
      setHasUnsavedChanges(false);
      setLastSaveTime(Date.now());
      if (showConfirmation) {
        alert('Character saved successfully!');
      }
      // If this is a new character (no currentCharacterId), set it after saving
      if (!currentCharacterId) {
        const characters = SaveLoadManager.getSavedCharacters();
        const latestCharacter = characters.find(char => char.metadata.name === characterName);
        if (latestCharacter) {
          setCurrentCharacterId(latestCharacter.id);
        }
      }
    } else {
      alert('Failed to save character. Please try again.');
    }
  };

  const loadCharacter = (characterData) => {
    const { character: loadedCharacter, gameSettings, metadata } = characterData;
    
    setCharacter(loadedCharacter);
    setSelectedClass(gameSettings.selectedClass || '');
    setSelectedAdventurerType(gameSettings.selectedAdventurerType || '');
    setCharacterLevel(gameSettings.characterLevel || 1);
    setActiveTab(gameSettings.activeTab || 'main');
    setCurrentCharacterId(characterData.metadata?.id || null);
    setHasUnsavedChanges(false);
    setLastSaveTime(metadata?.modified || Date.now());
  };

  const newCharacter = () => {
    if (hasUnsavedChanges) {
      const shouldContinue = window.confirm(
        'You have unsaved changes. Are you sure you want to create a new character? Unsaved changes will be lost.'
      );
      if (!shouldContinue) return;
    }

    // Reset to default character state
    setCharacter({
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
      focusSkillSelections: {},
      skillPoints: {
        total: 0,
        used: 0,
        quickLearnerTotal: 0,
        quickLearnerUsed: 0
      },
      
        // Level progression tracking
        advancement: {
          appliedLevels: [],
          pendingChoices: {},
          levelOneComplete: false,
          skillPointsAvailable: 0,
          skillPointsSpent: 0,
          quickLearnerAvailable: 0,
          quickLearnerSpent: 0
        },      // Equipment and Resources
      inventory: {
        currency: {
          silver: 0,
          gold: 0,
          other: []
        },
        containers: [
          {
            id: 'readied',
            name: 'Readied Items',
            description: 'Quickly accessible items that count toward Readied encumbrance',
            items: []
          },
          {
            id: 'stowed',
            name: 'Stowed Items',
            description: 'Items in backpack or bags that count toward Stowed encumbrance',
            items: []
          },
          {
            id: 'property',
            name: 'Other Property',
            description: 'Property, vehicles, animals, and assets that do not affect encumbrance',
            items: []
          }
        ],
        encumbrance: {
          readiedItems: 0,
          readiedMax: 5,
          stowedItems: 0,
          stowedMax: 10
        }
      },
      experience: 0,
      silver: 0,
      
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
      weapons: [{
        name: '',
        damage: '',
        attribute: 'strength',
        combatSkill: 'Punch',
        shock: {
          damage: '',
          ac: ''
        },
        notes: ''
      }],
      
      // Magic
      magic: {
        magicType: 'none',
        tradition: '',
        traditionMode: 'single', // 'single' or 'dual'
        dualTraditions: {
          first: '',
          second: ''
        },
        traditionSkills: {
          // Maps tradition IDs to selected skills for traditions with selectable skills
        },
        dualEffortPools: {
          // Stores separate effort pools for dual traditions
        },
        spellLevels: {
          1: { known: false, prepared: 0, max: 0 },
          2: { known: false, prepared: 0, max: 0 },
          3: { known: false, prepared: 0, max: 0 },
          4: { known: false, prepared: 0, max: 0 },
          5: { known: false, prepared: 0, max: 0 }
        },
        spells: [],
        arts: [],
        effort: {
          committed: {
            scene: 0,
            day: 0,
            indefinite: 0
          }
        }
      }
    });

    setSelectedClass('');
    setSelectedAdventurerType('');
    setCharacterLevel(1);
    setActiveTab('main');
    setCurrentCharacterId(null);
    setHasUnsavedChanges(false);
    setLastSaveTime(null);
  };

  const exportCharacter = () => {
    try {
      const fileName = character.name || 'character';
      const gameSettings = {
        selectedClass,
        selectedAdventurerType,
        characterLevel,
        activeTab
      };
      
      SaveLoadManager.exportCharacter(character, gameSettings, fileName);
    } catch (error) {
      alert('Failed to export character. Please try again.');
    }
  };

  const importCharacter = async (file) => {
    try {
      const characterData = await SaveLoadManager.importCharacter(file);
      loadCharacter(characterData);
      alert('Character imported successfully!');
    } catch (error) {
      alert(`Failed to import character: ${error.message}`);
    }
  };

  // Check for auto-save on component mount
  useEffect(() => {
    const autoSave = SaveLoadManager.loadAutoSave();
    if (autoSave) {
      const shouldRestore = window.confirm(
        'Found an auto-saved character from a previous session. Would you like to restore it?'
      );
      if (shouldRestore) {
        setCharacter(autoSave.character);
        if (autoSave.gameSettings) {
          setSelectedClass(autoSave.gameSettings.selectedClass || '');
          setSelectedAdventurerType(autoSave.gameSettings.selectedAdventurerType || '');
          setCharacterLevel(autoSave.gameSettings.characterLevel || 1);
          setActiveTab(autoSave.gameSettings.activeTab || 'main');
        }
        setHasUnsavedChanges(true);
      } else {
        SaveLoadManager.clearAutoSave();
      }
    }
  }, []);

  // Track changes to mark as unsaved
  useEffect(() => {
    const timeout = setTimeout(() => {
      setHasUnsavedChanges(true);
    }, 500); // Small delay to avoid marking changes on initial load

    return () => clearTimeout(timeout);
  }, [character, selectedClass, selectedAdventurerType, characterLevel]);

  // Auto-save functionality
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      if (hasUnsavedChanges) {
        const gameSettings = {
          selectedClass,
          selectedAdventurerType,
          characterLevel,
          activeTab
        };
        SaveLoadManager.autoSave(character, gameSettings);
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [character, selectedClass, selectedAdventurerType, characterLevel, activeTab, hasUnsavedChanges]);

  // Automatically set magic type based on selected class and adventurer type
  useEffect(() => {
    if (!selectedClass) return; // Don't update if no class is selected

    // Clear adventurer type if not adventurer class
    if (selectedClass !== 'adventurer' && selectedAdventurerType) {
      setSelectedAdventurerType('');
    }

    let newMagicType = 'none';
    
    switch (selectedClass) {
      case 'warrior':
      case 'expert':
        newMagicType = 'none';
        break;
      case 'mage':
        newMagicType = 'full';
        break;
      case 'adventurer':
        // Handle adventurer sub-classes
        switch (selectedAdventurerType) {
          case 'warrior-expert':
            newMagicType = 'none';
            break;
          case 'expert-mage':
          case 'mage-warrior':
            newMagicType = 'partial';
            break;
          case 'dual-mage':
            newMagicType = 'full';
            break;
          default:
            // Don't update if no adventurer type is selected yet
            return;
        }
        break;
      default:
        newMagicType = 'none';
    }

    // Only update if the magic type is different
    setCharacter(prev => {
      if (prev.magic.magicType !== newMagicType) {
        return {
          ...prev,
          magic: {
            ...prev.magic,
            magicType: newMagicType,
            // Reset spells and arts when changing magic type
            ...(newMagicType === 'none' && {
              spells: [],
              arts: [],
              tradition: ''
            })
          }
        };
      }
      return prev;
    });
  }, [selectedClass, selectedAdventurerType]);

  // Note: Skill points are now managed by the advancement system

  // Add useEffect to automatically update base attack bonus when class or level changes
  useEffect(() => {
    const newBaseAttackBonus = calculations.baseAttackBonus;
    
    // Only update if the value has actually changed
    if (character.combatStats.baseAttackBonus !== newBaseAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          baseAttackBonus: newBaseAttackBonus
        }
      }));
    }
  }, [calculations.baseAttackBonus, character.combatStats.baseAttackBonus]);

  // Update advancement skill points when level changes
  useEffect(() => {
    // Calculate skill points based on WWN rules
    // Level 1: 0 skill points (uses character creation choices instead)
    // Level 2+: 3 skill points per level after 1
    const calculatedSkillPoints = characterLevel === 1 ? 0 : (characterLevel - 1) * 3;
    
    // Only update if the calculated value differs from current
    if (character.advancement.skillPointsAvailable !== calculatedSkillPoints) {
      setCharacter(prevChar => ({
        ...prevChar,
        advancement: {
          ...prevChar.advancement,
          skillPointsAvailable: calculatedSkillPoints
        }
      }));
    }
  }, [characterLevel, character.advancement.skillPointsAvailable]);

  // Add useEffect to automatically update initiative based on dexterity modifier
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newInitiative = getModifier(character.dexterity);
    
    // Only update if the value has actually changed
    if (character.combatStats.initiative !== newInitiative) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          initiative: newInitiative
        }
      }));
    }
  }, [character.dexterity]);

  // Add useEffect to automatically update melee attack bonus
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newMeleeAttackBonus = character.combatStats.baseAttackBonus + getModifier(character.strength);
    
    // Only update if the value has actually changed
    if (character.combatStats.meleeAttackBonus !== newMeleeAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          meleeAttackBonus: newMeleeAttackBonus
        }
      }));
    }
  }, [character.combatStats.baseAttackBonus, character.strength]);

  // Add useEffect to automatically update ranged attack bonus
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newRangedAttackBonus = character.combatStats.baseAttackBonus + getModifier(character.dexterity);
    
    // Only update if the value has actually changed
    if (character.combatStats.rangedAttackBonus !== newRangedAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          rangedAttackBonus: newRangedAttackBonus
        }
      }));
    }
  }, [character.combatStats.baseAttackBonus, character.dexterity]);

  // Add useEffect to automatically update saving throws
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const strMod = getModifier(character.strength);
    const dexMod = getModifier(character.dexterity);
    const conMod = getModifier(character.constitution);
    const intMod = getModifier(character.intelligence);
    const wisMod = getModifier(character.wisdom);

    const newPhysicalSave = 16 - characterLevel - Math.max(strMod, conMod);
    const newEvasionSave = 16 - characterLevel - Math.max(dexMod, intMod);
    const newMentalSave = 16 - characterLevel - Math.max(wisMod, conMod);
    const newLuckSave = 16 - characterLevel;

    if (character.combatStats.physicalSave !== newPhysicalSave ||
        character.combatStats.evasionSave !== newEvasionSave ||
        character.combatStats.mentalSave !== newMentalSave ||
        character.combatStats.luckSave !== newLuckSave) {
      
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          physicalSave: newPhysicalSave,
          evasionSave: newEvasionSave,
          mentalSave: newMentalSave,
          luckSave: newLuckSave
        }
      }));
    }
  }, [characterLevel, character.strength, character.dexterity, character.constitution, character.intelligence, character.wisdom]);

  // Add useEffect to automatically update max system strain based on constitution
  useEffect(() => {
    const newMaxStrain = character.constitution;
    
    // Only update if the value has actually changed
    if (character.combatStats.maxStrain !== newMaxStrain) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          maxStrain: newMaxStrain
        }
      }));
    }
  }, [character.constitution]);

  // Add useEffect to automatically update armor class
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const dexModifier = getModifier(character.dexterity);
    
    // AC = 10 (base) + DEX modifier + armor bonus + shield bonus + other bonuses
    const newArmorClass = 10 + dexModifier + 
                         character.combatStats.armorBonus + 
                         character.combatStats.shieldBonus + 
                         character.combatStats.otherACBonus;
    
    // Only update if the value has actually changed
    if (character.combatStats.armorClass !== newArmorClass) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          armorClass: newArmorClass
        }
      }));
    }
  }, [character.dexterity, character.combatStats.armorBonus, character.combatStats.shieldBonus, character.combatStats.otherACBonus]);

  // Add useEffect to automatically update encumbrance limits based on Strength
  useEffect(() => {
    // WWN Encumbrance Rules:
    // Readied: Half of Strength score (rounded down)
    // Stowed: Full Strength score
    const newReadiedMax = Math.floor(character.strength / 2);
    const newStowedMax = character.strength;
    
    // Only update if the values have actually changed
    if (character.inventory.encumbrance.readiedMax !== newReadiedMax || 
        character.inventory.encumbrance.stowedMax !== newStowedMax) {
      setCharacter(prevChar => ({
        ...prevChar,
        inventory: {
          ...prevChar.inventory,
          encumbrance: {
            ...prevChar.inventory.encumbrance,
            readiedMax: newReadiedMax,
            stowedMax: newStowedMax
          }
        }
      }));
    }
  }, [character.strength]);

  // Add useEffect to sync weapons from inventory to combat section
  useEffect(() => {
    const inventoryWeapons = character.inventory.containers
      .flatMap(container => container.items)
      .filter(item => item.type === 'weapons');

    // Create combat weapons from inventory weapons
    const combatWeaponsFromInventory = inventoryWeapons.map(invWeapon => ({
      name: invWeapon.name,
      damage: invWeapon.damage || '',
      attribute: invWeapon.attribute || 'strength',
      combatSkill: invWeapon.combatSkill || 'Punch',
      shock: {
        damage: invWeapon.shock?.damage || '',
        ac: invWeapon.shock?.ac || ''
      },
      notes: invWeapon.notes || '',
      inventoryId: invWeapon.id, // Link to inventory item
      source: 'inventory'
    }));

    // Get manually added weapons (those without inventoryId)
    const manualWeapons = character.weapons.filter(weapon => !weapon.inventoryId);

    // Combine inventory weapons with manual weapons
    const allWeapons = [...combatWeaponsFromInventory, ...manualWeapons];

    // Only update if the weapons have actually changed
    if (JSON.stringify(character.weapons) !== JSON.stringify(allWeapons)) {
      setCharacter(prevChar => ({
        ...prevChar,
        weapons: allWeapons
      }));
    }
  }, [character.inventory.containers]);

  // Add useEffect to sync armor from inventory to combat stats
  useEffect(() => {
    const inventoryArmor = character.inventory.containers
      .flatMap(container => container.items)
      .filter(item => item.type === 'armor');

    // Calculate armor and shield bonuses from inventory
    let calculatedArmorBonus = 0;
    let calculatedShieldBonus = 0;
    const equippedArmor = [];
    const equippedShields = [];

    inventoryArmor.forEach(armor => {
      if (armor.name.toLowerCase().includes('shield')) {
        // Handle shields
        const shieldAC = armor.armorClass || armor.ac;
        if (shieldAC) {
          const acValue = parseInt(shieldAC.toString().replace(/\+/, '')) || 0;
          calculatedShieldBonus = Math.max(calculatedShieldBonus, acValue);
          equippedShields.push(armor.name);
        }
      } else {
        // Handle armor
        const armorAC = armor.armorClass || armor.ac;
        if (armorAC) {
          const acValue = parseInt(armorAC.toString()) || 0;
          // For armor, we want the AC - 10 to get the bonus (AC 15 = +5 bonus)
          const armorBonus = Math.max(0, acValue - 10);
          calculatedArmorBonus = Math.max(calculatedArmorBonus, armorBonus);
          equippedArmor.push(armor.name);
        }
      }
    });

    // Check if we need to update combat stats
    const needsUpdate = 
      character.combatStats.calculatedArmorBonus !== calculatedArmorBonus ||
      character.combatStats.calculatedShieldBonus !== calculatedShieldBonus ||
      JSON.stringify(character.combatStats.equippedArmor || []) !== JSON.stringify(equippedArmor) ||
      JSON.stringify(character.combatStats.equippedShields || []) !== JSON.stringify(equippedShields);

    if (needsUpdate) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          calculatedArmorBonus,
          calculatedShieldBonus,
          equippedArmor,
          equippedShields,
          // If user hasn't manually set armor/shield bonus, use calculated values
          armorBonus: prevChar.combatStats.manualArmorOverride ? prevChar.combatStats.armorBonus : calculatedArmorBonus,
          shieldBonus: prevChar.combatStats.manualShieldOverride ? prevChar.combatStats.shieldBonus : calculatedShieldBonus
        }
      }));
    }
  }, [character.inventory.containers]);

  // Add the missing callback functions
  const handleCombatStatsChange = (newCombatStats) => {
    setCharacter(prev => ({
      ...prev,
      combatStats: newCombatStats
    }));
  };

  const handleWeaponsChange = (newWeapons) => {
    // Update weapons in combat section
    setCharacter(prev => ({
      ...prev,
      weapons: newWeapons
    }));

    // Also update corresponding inventory items for inventory-linked weapons
    const updatedContainers = character.inventory.containers.map(container => ({
      ...container,
      items: container.items.map(item => {
        if (item.type === 'weapons') {
          // Find corresponding combat weapon
          const combatWeapon = newWeapons.find(w => w.inventoryId === item.id);
          if (combatWeapon) {
            // Update inventory item with combat weapon changes
            return {
              ...item,
              damage: combatWeapon.damage,
              attribute: combatWeapon.attribute,
              combatSkill: combatWeapon.combatSkill,
              shock: combatWeapon.shock,
              notes: combatWeapon.notes
            };
          }
        }
        return item;
      })
    }));

    // Update inventory if any changes were made
    if (JSON.stringify(updatedContainers) !== JSON.stringify(character.inventory.containers)) {
      setCharacter(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          containers: updatedContainers
        }
      }));
    }
  };

  const tabs = [
    {
      id: 'main',
      label: 'Main',
      content: (
        <MainTab 
          character={character}
          setCharacter={setCharacter}
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
          characterLevel={characterLevel}
          foci={character.foci}
          setIsAttributeModalOpen={setIsAttributeModalOpen}
        />
      )
    },
    {
      id: 'skills',
      label: 'Skills & Foci',
      content: (
        <SkillsSection 
          attributes={{
            strength: character.strength,
            dexterity: character.dexterity,
            constitution: character.constitution,
            intelligence: character.intelligence,
            wisdom: character.wisdom,
            charisma: character.charisma
          }}
          skills={character.skills}
          foci={character.foci}
          focusSkillSelections={character.focusSkillSelections}
          skillPoints={{
            total: character.advancement.skillPointsAvailable || 0,
            used: character.advancement.skillPointsSpent || 0,
            quickLearnerTotal: character.advancement.quickLearnerAvailable || 0,
            quickLearnerUsed: character.advancement.quickLearnerSpent || 0
          }}
          characterLevel={characterLevel}
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
          onSkillsChange={(skills) => setCharacter(prev => ({ ...prev, skills }))}
          onFociChange={(foci) => setCharacter(prev => ({ ...prev, foci }))}
          onFocusSkillSelection={handleFocusSkillSelection}
          onPurchaseSkillLevel={purchaseSkillLevel}
          onGetSkillPurchaseCost={getSkillPurchaseCost}
          onCanPurchaseSkillLevel={canPurchaseSkillLevel}
          onGetMaxSkillLevel={getMaxSkillLevel}
        />
      )
    },
    {
      id: 'combat',
      label: 'Combat',
      content: (
        <CombatSection 
          attributes={{
            strength: character.strength,
            dexterity: character.dexterity,
            constitution: character.constitution,
            intelligence: character.intelligence,
            wisdom: character.wisdom,
            charisma: character.charisma
          }}
          combatStats={character.combatStats}
          weapons={character.weapons}
          hitPoints={character.hitPoints}
          skills={character.skills}
          onCombatStatsChange={handleCombatStatsChange}
          onWeaponsChange={handleWeaponsChange}
          selectedClass={selectedClass}
          characterLevel={characterLevel}
        />
      )
    },
    {
      id: 'inventory',
      label: 'Inventory',
      content: (
        <InventorySection
          inventory={character.inventory}
          onInventoryChange={(inventory) => setCharacter(prev => ({ ...prev, inventory }))}
        />
      )
    },
    {
      id: 'spells',
      label: 'Magic',
      content: (
        <SpellsSection
          magic={character.magic}
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
          level={characterLevel}
          wisdom={character.wisdom}
          character={character}
          onMagicChange={(magic) => setCharacter(prev => ({ ...prev, magic }))}
          onSkillsChange={(skills) => setCharacter(prev => ({ ...prev, skills }))}
        />
      )
    },
    {
      id: 'class',
      label: 'Class',
      content: <ClassSection 
        selectedClass={selectedClass} 
        setSelectedClass={setSelectedClass}
        selectedAdventurerType={selectedAdventurerType}
        setSelectedAdventurerType={setSelectedAdventurerType}
      />
    },
    {
      id: 'advancement',
      label: 'Advancement',
      content: (
        <AdvancementSection 
          level={characterLevel} 
          onLevelChange={setCharacterLevel}
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
          hitPoints={character.hitPoints}
          experience={character.experience}
          onHitPointsChange={(hp) => setCharacter(prev => ({ ...prev, hitPoints: hp }))}
          onExperienceChange={(exp) => setCharacter(prev => ({ ...prev, experience: exp }))}
          constitution={character.constitution}
          // Character data integration
          onSkillsChange={(skills) => {
            setCharacter(prev => ({ ...prev, skills }));
            setHasUnsavedChanges(true);
          }}
          onFociChange={(foci) => {
            setCharacter(prev => {
              const updatedSkills = applyFocusBonusesToSkills(foci, prev.skills, prev.focusSkillSelections);
              return { ...prev, foci, skills: updatedSkills };
            });
            setHasUnsavedChanges(true);
          }}
          onAttributesChange={(attributes) => {
            setCharacter(prev => ({
              ...prev,
              strength: attributes.strength || prev.strength,
              dexterity: attributes.dexterity || prev.dexterity,
              constitution: attributes.constitution || prev.constitution,
              intelligence: attributes.intelligence || prev.intelligence,
              wisdom: attributes.wisdom || prev.wisdom,
              charisma: attributes.charisma || prev.charisma
            }));
            setHasUnsavedChanges(true);
          }}
          currentSkills={character.skills}
          currentFoci={character.foci}
          currentAttributes={{
            strength: character.strength,
            dexterity: character.dexterity,
            constitution: character.constitution,
            intelligence: character.intelligence,
            wisdom: character.wisdom,
            charisma: character.charisma
          }}
          advancement={character.advancement}
          onAdvancementChange={(advancement) => {
            setCharacter(prev => ({ ...prev, advancement }));
            setHasUnsavedChanges(true);
          }}
          onSkillReset={resetSkillsToLevel1}
          onNavigateToFoci={() => setActiveTab('skills')}
        />
      )
    },
    {
      id: 'details',
      label: 'Details',
      content: (
        <DetailsSection
          character={character}
          setCharacter={setCharacter}
        />
      )
    }
  ];

  return (
    <div className="character-sheet">
      <div className="character-sheet-header">
        <h2>WWN Character Sheet</h2>
        <div className="save-load-controls">
          <div className="character-info">
            {character.name && <span className="character-name">{character.name}</span>}
            {hasUnsavedChanges && <span className="unsaved-indicator">●</span>}
            {lastSaveTime && (
              <span className="last-saved">
                Saved {new Date(lastSaveTime).toLocaleTimeString()}
              </span>
            )}
          </div>
          <div className="control-buttons">
            <button 
              onClick={() => setIsCharacterSelectorOpen(true)}
              className="load-button"
              title="Load Character"
            >
              📂 Load
            </button>
            <button 
              onClick={() => saveCharacter(true)}
              className="save-button"
              title="Save Character"
            >
              💾 Save
            </button>
            <button 
              onClick={newCharacter}
              className="new-button"
              title="New Character"
            >
              📄 New
            </button>
            <div className="import-export-controls">
              <button 
                onClick={exportCharacter}
                className="export-button"
                title="Export Character"
              >
                📤 Export
              </button>
              <label className="import-button" title="Import Character">
                📥 Import
                <input
                  type="file"
                  accept=".json"
                  onChange={(e) => {
                    if (e.target.files[0]) {
                      importCharacter(e.target.files[0]);
                      e.target.value = ''; // Reset input
                    }
                  }}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
      <TabSystem
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <AttributeRollModal
        isOpen={isAttributeModalOpen}
        onClose={() => setIsAttributeModalOpen(false)}
        onSave={(newAttributes) => {
          setCharacter({
            ...character,
            ...newAttributes
          });
        }}
        currentAttributes={{
          strength: character.strength,
          dexterity: character.dexterity,
          constitution: character.constitution,
          intelligence: character.intelligence,
          wisdom: character.wisdom,
          charisma: character.charisma
        }}
      />

      <CharacterSelector
        isOpen={isCharacterSelectorOpen}
        onClose={() => setIsCharacterSelectorOpen(false)}
        onSelectCharacter={loadCharacter}
        onNewCharacter={() => {
          setIsCharacterSelectorOpen(false);
          newCharacter();
        }}
      />
    </div>
  );
};

export default CharacterSheet;
