import { useState } from 'react';
import '../styles/components/sections/AdvancementSection.css';
import { ALL_SKILLS, CLASS_DATA, CLASS_TYPES, ADVENTURER_TYPES, getSkillDefaultAttribute } from '../data/constants';
import FocusLibraryModal from './FocusLibraryModal';

// Standard saving throw progressions for WWN classes
const SAVING_THROWS = {
  // Better saves for physical classes
  warrior: {
    physical: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
    evasion: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
    mental: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
    luck: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5]
  },
  // Balanced saves for experts
  expert: {
    physical: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
    evasion: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
    mental: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
    luck: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6]
  },
  // Better mental saves for mages
  mage: {
    physical: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
    evasion: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
    mental: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
    luck: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6]
  }
};

const AdvancementSection = ({ 
  level, 
  onLevelChange, 
  selectedClass, 
  selectedAdventurerType, 
  hitPoints, 
  onHitPointsChange, 
  constitution,
  // Character data integration callbacks
  onSkillsChange,
  onFociChange,
  onAttributesChange,
  currentSkills = [],
  currentFoci = [],
  currentAttributes = {},
  // Advancement state
  advancement = { appliedLevels: [], pendingChoices: {}, levelOneComplete: false },
  onAdvancementChange,
  onSkillReset,
  onNavigateToFoci
}) => {
  const [experiencePoints, setExperiencePoints] = useState(0);
  const [advancementStyle, setAdvancementStyle] = useState('fast');
  
  // Focus selection state
  const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);
  const [focusSelectionLevel, setFocusSelectionLevel] = useState(null);
  const [focusSelectionType, setFocusSelectionType] = useState(null);
  
  // Level 1 Character Creation State
  const [characterCreation, setCharacterCreation] = useState({
    backgroundSkill: '',
    learningSkill1: '',
    learningSkill2: '',
    additionalSkill: '',
    // Selection method: 'learning' or 'growth'
    selectionMethod: 'learning',
    // Growth & Learning rolls (3 rolls)
    growthLearningRolls: ['', '', ''],
    // Selected focus
    selectedFocus: null,
    // Class-specific bonus foci
    warriorBonusFocus: null,
    expertBonusFocus: null
  });

  // Growth & Learning Modal State
  const [isGrowthLearningModalOpen, setIsGrowthLearningModalOpen] = useState(false);
  
  // Focus choice modal state
  const [focusChoiceModal, setFocusChoiceModal] = useState({ isOpen: false, level: null, focusType: '' });

  // Helper functions for bonus focus eligibility
  const hasWarriorBonusFocus = () => {
    if (selectedClass === 'warrior') return true;
    if (selectedClass === 'adventurer') {
      return selectedAdventurerType === 'warrior-expert' || selectedAdventurerType === 'mage-warrior';
    }
    return false;
  };

  const hasExpertBonusFocus = () => {
    if (selectedClass === 'expert') return true;
    if (selectedClass === 'adventurer') {
      return selectedAdventurerType === 'warrior-expert' || selectedAdventurerType === 'expert-mage';
    }
    return false;
  };

  const getConstitutionModifier = (conScore) => {
    if (conScore <= 3) return -2;
    if (conScore <= 7) return -1;
    if (conScore <= 13) return 0;
    if (conScore <= 17) return 1;
    return 2;
  };

  const rollHitPoints = () => {
    if (!selectedClass) {
      alert('Please select a class first');
      return;
    }

    if (selectedClass === 'adventurer' && !selectedAdventurerType) {
      alert('Please select an adventurer type first');
      return;
    }

    let total = 0;
    let diceCount = level;
    let levelModifier = 0;
    const conModifier = getConstitutionModifier(constitution);

    // Apply class-specific modifiers
    switch (selectedClass) {
      case 'warrior':
        levelModifier = level * 2; // Warriors get +2 per level
        break;
      case 'mage':
        levelModifier = -level; // Mages get -1 per level
        break;
      case 'expert':
        // No modifier for expert
        break;
      case 'adventurer':
        // Handle adventurer sub-classes
        switch (selectedAdventurerType) {
          case 'warrior-expert':
          case 'mage-warrior':
            levelModifier = level * 2; // Warrior hybrid gets +2 per level
            break;
          case 'expert-mage':
            // No modifier for expert hybrid
            break;
          case 'dual-mage':
            levelModifier = -level; // Dual mage gets -1 per level
            break;
          default:
            break;
        }
        break;
      default:
        return;
    }

    // Roll the dice
    for (let i = 0; i < diceCount; i++) {
      total += Math.floor(Math.random() * 6) + 1; // d6 roll
    }

    // Apply the class and constitution modifiers
    total += levelModifier + (conModifier * level);

    // Ensure minimum of 1 HP
    total = Math.max(1, total);

    onHitPointsChange(total);
  };



  // WWN XP tables
  const xpTables = {
    fast: {
      1: 0,
      2: 3,
      3: 6,
      4: 12,
      5: 18,
      6: 27,
      7: 39,
      8: 54,
      9: 72,
      10: 93
    },
    slow: {
      1: 0,
      2: 6,
      3: 15,
      4: 24,
      5: 36,
      6: 51,
      7: 69,
      8: 87,
      9: 105,
      10: 139
    }
  };

  const handleLevelChange = (newLevel) => {
    const newLevelValue = Math.max(1, Math.min(10, parseInt(newLevel) || 1));
    onLevelChange(newLevelValue);
  };

  const handleXPChange = (newXP) => {
    const xp = parseInt(newXP) || 0;
    setExperiencePoints(xp);
  };

  const getNextLevelXP = () => {
    if (level >= 10) return "Special";
    return xpTables[advancementStyle][level + 1];
  };

  const handleAdvancementStyleChange = (style) => {
    setAdvancementStyle(style);
  };

  const getClassProgression = () => {
    if (!selectedClass) return null;
    
    let classKey;
    if (selectedClass === 'adventurer') {
      if (!selectedAdventurerType) return null;
      classKey = selectedAdventurerType;
    } else {
      classKey = selectedClass;
    }
    
    return CLASS_DATA[classKey];
  };

  const getLevelProgression = (targetLevel) => {
    const progression = getClassProgression();
    if (!progression) return null;

    const levelIndex = targetLevel - 1; // Convert to 0-based index
    
    // Determine base class for saving throws
    let saveClass = selectedClass;
    if (selectedClass === 'adventurer') {
      // Use the first part of the adventurer type for saves
      if (selectedAdventurerType?.includes('warrior')) saveClass = 'warrior';
      else if (selectedAdventurerType?.includes('expert')) saveClass = 'expert';
      else if (selectedAdventurerType?.includes('mage')) saveClass = 'mage';
    }
    
    const saves = SAVING_THROWS[saveClass] || SAVING_THROWS.expert;
    
    return {
      level: targetLevel,
      attackBonus: progression.attackBonus[levelIndex] || 0,
      saves: {
        physical: saves.physical[levelIndex] || 16,
        evasion: saves.evasion[levelIndex] || 16,
        mental: saves.mental[levelIndex] || 16,
        luck: saves.luck[levelIndex] || 16
      },
      // Change 1: Remove starting skill points for level 1, Change 3: 3 skill points per level (except level 1)
      skillPoints: targetLevel === 1 ? 0 : 3,
      // Change 1: Class abilities only at level 1, foci at designated levels
      specialAbilities: getSpecialAbilities(targetLevel, progression),
      fociPicks: progression.fociPicks[levelIndex] || '',
      hitDie: progression.hitDice[levelIndex] || `${targetLevel}d6`
    };
  };

  const getSpecialAbilities = (targetLevel, progression) => {
    const abilities = [];
    
    // Class abilities only at level 1
    if (targetLevel === 1 && progression.abilities) {
      abilities.push(...progression.abilities);
    }
    
    // Foci picks at designated levels
    const fociPick = progression.fociPicks[targetLevel - 1];
    if (fociPick) {
      abilities.push(`Choose Focus: ${fociPick}`);
    }
    
    return abilities;
  };

  // Character Creation Handlers
  const handleCharacterCreationChange = (field, value) => {
    setCharacterCreation(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getAvailableSkills = (excludeSkills = []) => {
    const selectedSkills = [
      characterCreation.backgroundSkill,
      characterCreation.learningSkill1,
      characterCreation.learningSkill2,
      characterCreation.additionalSkill
    ].filter(Boolean);
    
    const allExclusions = [...excludeSkills, ...selectedSkills];
    return ALL_SKILLS.filter(skill => !allExclusions.includes(skill.name));
  };

  const getSkillsForLearningSelect = (currentField) => {
    const otherLearningSkill = currentField === 'learningSkill1' ? 
      characterCreation.learningSkill2 : 
      characterCreation.learningSkill1;
    
    return ALL_SKILLS.filter(skill => 
      skill.name !== characterCreation.backgroundSkill && 
      skill.name !== otherLearningSkill &&
      skill.name !== characterCreation.additionalSkill
    );
  };

  const getSkillsForAdditionalSelect = () => {
    return ALL_SKILLS.filter(skill => 
      skill.name !== characterCreation.backgroundSkill && 
      skill.name !== characterCreation.learningSkill1 &&
      skill.name !== characterCreation.learningSkill2
    );
  };

  const handleGrowthLearningModal = () => {
    setIsGrowthLearningModalOpen(true);
  };

  const handleGrowthLearningRollChange = (rollIndex, value) => {
    const newRolls = [...characterCreation.growthLearningRolls];
    newRolls[rollIndex] = value;
    setCharacterCreation(prev => ({
      ...prev,
      growthLearningRolls: newRolls
    }));
  };

  const handleSelectionMethodChange = (method) => {
    setCharacterCreation(prev => ({
      ...prev,
      selectionMethod: method,
      // Clear opposite method's data when switching
      ...(method === 'learning' ? {
        growthLearningRolls: ['', '', '']
      } : {
        learningSkill1: '',
        learningSkill2: ''
      })
    }));
  };

  // Get all possible Growth & Learning options
  const getGrowthLearningOptions = () => {
    const options = [];
    
    // Add skills (only if character doesn't already have them at level 1+)
    ALL_SKILLS.forEach(skill => {
      options.push({
        value: `skill-${skill.name}`,
        label: `${skill.name} (${skill.defaultAttr.substring(0, 3).toUpperCase()})`,
        category: 'Skills'
      });
    });
    
    // Add attribute bonuses
    const attributes = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
    attributes.forEach(attr => {
      options.push({
        value: `attr-${attr}-1`,
        label: `${attr.charAt(0).toUpperCase() + attr.slice(1)} +1`,
        category: 'Attributes'
      });
      options.push({
        value: `attr-${attr}-2`,
        label: `${attr.charAt(0).toUpperCase() + attr.slice(1)} +2`,
        category: 'Attributes'
      });
    });
    
    return options;
  };

  // Apply Level 1 Character Creation Choices
  const applyLevelOneChoices = () => {
    const newSkills = [...currentSkills];
    const attributeBonus = { ...currentAttributes };
    
    // Track skill selections to handle stacking (max level-1 at character creation)
    const skillSelectionCount = {};
    
    const countSkillSelection = (skillName) => {
      if (!skillSelectionCount[skillName]) {
        skillSelectionCount[skillName] = 0;
      }
      skillSelectionCount[skillName]++;
    };
    
    // Count all skill selections first
    if (characterCreation.backgroundSkill) {
      countSkillSelection(characterCreation.backgroundSkill);
    }
    
    if (characterCreation.selectionMethod === 'learning') {
      if (characterCreation.learningSkill1) {
        countSkillSelection(characterCreation.learningSkill1);
      }
      if (characterCreation.learningSkill2) {
        countSkillSelection(characterCreation.learningSkill2);
      }
    } else if (characterCreation.selectionMethod === 'growth') {
      characterCreation.growthLearningRolls.forEach(roll => {
        if (roll && roll.startsWith('skill-')) {
          const skillName = roll.replace('skill-', '');
          countSkillSelection(skillName);
        } else if (roll && roll.startsWith('attr-')) {
          const parts = roll.replace('attr-', '').split('-');
          const attrName = parts[0];
          const bonus = parseInt(parts[1]);
          attributeBonus[attrName] = (attributeBonus[attrName] || 0) + bonus;
        }
      });
    }
    
    if (characterCreation.additionalSkill) {
      countSkillSelection(characterCreation.additionalSkill);
    }
    
    // Count focus skill selection (if applicable)
    if (characterCreation.selectedFocus) {
      const focus = characterCreation.selectedFocus;
      if (focus.skill && Array.isArray(focus.skill)) {
        if (focus.name === 'Polymath') {
          // Polymath provides virtual bonuses, not actual skill levels
          // Don't count any skills here - handled separately
        } else if (focus.skill.length === 1) {
          // Single skill focus
          countSkillSelection(focus.skill[0]);
        } else {
          // Multi-skill focus - will be handled by focus bonus system
          // Don't count here as it needs skill selection first
        }
      }
    }
    
    // Helper function to add skill with proper level based on selection count
    const addSkill = (skillName) => {
      const selectionCount = skillSelectionCount[skillName] || 0;
      // At character creation: 1 selection = level-0, 2+ selections = level-1 (max)
      const level = Math.min(selectionCount - 1, 1);
      
      if (level < 0) return; // No selections, skip
      
      const existingIndex = newSkills.findIndex(s => s.name === skillName);
      if (existingIndex >= 0) {
        // Update existing skill to the calculated level
        newSkills[existingIndex].level = Math.max(newSkills[existingIndex].level, level);
      } else {
        // Add new skill
        const skillData = ALL_SKILLS.find(s => s.name === skillName);
        if (skillData) {
          newSkills.push({
            name: skillName,
            level: level,
            notes: '',
            selectedAttr: skillData.defaultAttr,
            usedQuickLearner: false,
            source: 'character-creation' // Mark as from character creation
          });
        }
      }
    };
    
    // Apply all selected skills
    Object.keys(skillSelectionCount).forEach(skillName => {
      addSkill(skillName);
    });
    
    // Update character data with skills from character creation
    onSkillsChange?.(newSkills);
    if (Object.keys(attributeBonus).some(key => attributeBonus[key] !== currentAttributes[key])) {
      onAttributesChange?.(attributeBonus);
    }
    
    // Apply selected focus (this will trigger focus bonus system to add focus skills)
    if (characterCreation.selectedFocus) {
      const newFocus = {
        ...characterCreation.selectedFocus,
        level: 1,
        levelObtained: 1
      };
      
      const updatedFoci = [...currentFoci, newFocus];
      
      // Apply warrior bonus focus if applicable
      if (characterCreation.warriorBonusFocus) {
        const warriorBonusFocus = {
          ...characterCreation.warriorBonusFocus,
          level: 1,
          levelObtained: 1
        };
        updatedFoci.push(warriorBonusFocus);
      }
      
      // Apply expert bonus focus if applicable
      if (characterCreation.expertBonusFocus) {
        const expertBonusFocus = {
          ...characterCreation.expertBonusFocus,
          level: 1,
          levelObtained: 1
        };
        updatedFoci.push(expertBonusFocus);
      }
      
      onFociChange?.(updatedFoci);
    }
    
    // Clear character creation state
    setCharacterCreation({
      backgroundSkill: '',
      learningSkill1: '',
      learningSkill2: '',
      additionalSkill: '',
      selectionMethod: 'learning',
      growthLearningRolls: ['', '', ''],
      selectedFocus: null,
      warriorBonusFocus: null,
      expertBonusFocus: null
    });
    
    // Mark Level 1 as complete
    const newAdvancement = {
      ...advancement,
      levelOneComplete: true,
      appliedLevels: [...advancement.appliedLevels, 1]
    };
    onAdvancementChange?.(newAdvancement);
    
    alert('Level 1 character creation choices have been applied!');
  };

  // Check if Level 1 choices are ready to apply
  const canApplyLevelOneChoices = () => {
    if (!characterCreation.backgroundSkill) return false;
    if (!characterCreation.selectedFocus) return false;
    
    // Check warrior bonus focus requirement
    if (hasWarriorBonusFocus() && !characterCreation.warriorBonusFocus) return false;
    
    // Check expert bonus focus requirement
    if (hasExpertBonusFocus() && !characterCreation.expertBonusFocus) return false;
    
    if (characterCreation.selectionMethod === 'learning') {
      return characterCreation.learningSkill1 && characterCreation.learningSkill2;
    } else if (characterCreation.selectionMethod === 'growth') {
      return characterCreation.growthLearningRolls.filter(roll => roll).length >= 3;
    }
    
    return false;
  };

  // Higher Level Advancement Handlers
  const handleFocusChoice = (targetLevel, focusType) => {
    setFocusSelectionLevel(targetLevel);
    setFocusSelectionType(focusType);
    setIsFocusModalOpen(true);
  };
  
  // Handle focus selection from modal
  const handleFocusSelected = (selectedFocus) => {
    if (focusSelectionLevel === 1) {
      // Level 1 focus - save to character creation state for later application
      // Check if this is a bonus focus selection
      if (focusSelectionType === 'warrior-bonus') {
        setCharacterCreation(prev => ({
          ...prev,
          warriorBonusFocus: selectedFocus
        }));
      } else if (focusSelectionType === 'expert-bonus') {
        setCharacterCreation(prev => ({
          ...prev,
          expertBonusFocus: selectedFocus
        }));
      } else {
        // Regular focus selection
        setCharacterCreation(prev => ({
          ...prev,
          selectedFocus: selectedFocus
        }));
      }
    } else {
      // Higher level focus - apply immediately
      const newFocus = {
        ...selectedFocus,
        level: 1, // Always start at level 1
        levelObtained: focusSelectionLevel
      };
      
      // Add to current foci
      const updatedFoci = [...currentFoci, newFocus];
      onFociChange?.(updatedFoci);
      
      // Mark this level as having its focus choice applied
      const newAdvancement = {
        ...advancement,
        appliedLevels: [...(advancement.appliedLevels || []), focusSelectionLevel]
      };
      onAdvancementChange?.(newAdvancement);
    }
    
    // Close modal and reset selection state
    setIsFocusModalOpen(false);
    setFocusSelectionLevel(null);
    setFocusSelectionType(null);
  };

  // Check if a level has been applied
  const isLevelApplied = (targetLevel) => {
    return advancement.appliedLevels.includes(targetLevel);
  };

  // Check if Level 1 is complete
  const isLevelOneComplete = () => {
    return advancement.levelOneComplete;
  };



  return (
    <div className="advancement-section">
      <div className="hit-points-section">
        <h3>Hit Points</h3>
        <div className="hit-points-controls">
          <button 
            onClick={rollHitPoints}
            className="roll-hp-button"
            disabled={!selectedClass}
          >
            Roll Hit Points
          </button>
          <div className="hp-input-container">
            <label>Total HP:</label>
            <input
              type="number"
              value={hitPoints}
              onChange={(e) => onHitPointsChange(Math.max(1, parseInt(e.target.value) || 0))}
              min="1"
            />
          </div>
        </div>
        {selectedClass && (
          <p className="hit-dice-info">
            Current Hit Dice: {level}d6
            {(() => {
              // Calculate class modifier display
              let classModifier = '';
              if (selectedClass === 'warrior') {
                classModifier = ` +${level * 2}`;
              } else if (selectedClass === 'mage') {
                classModifier = ` -${level}`;
              } else if (selectedClass === 'expert') {
                classModifier = ''; // No modifier for expert
              } else if (selectedClass === 'adventurer') {
                switch (selectedAdventurerType) {
                  case 'warrior-expert':
                  case 'mage-warrior':
                    classModifier = ` +${level * 2}`;
                    break;
                  case 'expert-mage':
                    classModifier = ''; // No modifier for expert hybrid
                    break;
                  case 'dual-mage':
                    classModifier = ` -${level}`;
                    break;
                  default:
                    classModifier = '';
                }
              }
              return classModifier;
            })()}
            {getConstitutionModifier(constitution) !== 0 ? 
              ` ${getConstitutionModifier(constitution) > 0 ? '+' : ''}${getConstitutionModifier(constitution) * level} (CON)` : 
              ''}
          </p>
        )}
      </div>
      <div className="skill-management-section">
        <h3>Skill Point Management</h3>
        <div className="skill-points-display">
          <div className="points-info">
            <span className="points-label">Available:</span>
            <span className="points-value">{advancement.skillPointsAvailable || 0}</span>
          </div>
          <div className="points-info">
            <span className="points-label">Spent:</span>
            <span className="points-value">{advancement.skillPointsSpent || 0}</span>
          </div>
          <div className="points-info">
            <span className="points-label">Remaining:</span>
            <span className="points-value">{(advancement.skillPointsAvailable || 0) - (advancement.skillPointsSpent || 0)}</span>
          </div>
          {advancement.quickLearnerAvailable > 0 && (
            <>
              <div className="points-info quick-learner">
                <span className="points-label">Quick Learner Available:</span>
                <span className="points-value">{advancement.quickLearnerAvailable}</span>
              </div>
              <div className="points-info quick-learner">
                <span className="points-label">Quick Learner Spent:</span>
                <span className="points-value">{advancement.quickLearnerSpent || 0}</span>
              </div>
            </>
          )}
        </div>
        <div className="skill-management-actions">
          <button
            onClick={onSkillReset}
            className="reset-skills-btn"
            disabled={!advancement.skillPointsSpent && !advancement.quickLearnerSpent}
            title={!advancement.skillPointsSpent && !advancement.quickLearnerSpent ? 
              'No purchased skills to reset' : 
              'Reset all purchased skills and refund skill points'}
          >
            🔄 Reset Purchased Skills
          </button>
          <p className="reset-explanation">
            This will reset all purchased skills to refund your skill points. Skills from character creation, 
            class abilities, and magical traditions will be preserved.
          </p>
        </div>
      </div>

      <div className="level-xp-section">
      <div className="level-xp-section">
        <div className="advancement-style-selector">
          <label>Advancement Style:</label>
          <div className="advancement-options">
            <label>
              <input
                type="radio"
                name="advancementStyle"
                value="fast"
                checked={advancementStyle === 'fast'}
                onChange={(e) => handleAdvancementStyleChange(e.target.value)}
              />
              Fast Advancement
            </label>
            <label>
              <input
                type="radio"
                name="advancementStyle"
                value="slow"
                checked={advancementStyle === 'slow'}
                onChange={(e) => handleAdvancementStyleChange(e.target.value)}
              />
              Slow Advancement
            </label>
          </div>
        </div>

        <div className="level-container">
          <label>Character Level:</label>
          <input
            type="number"
            value={level}
            onChange={(e) => handleLevelChange(e.target.value)}
            min="1"
            max="10"
          />
        </div>

        <div className="xp-container">
          <div className="current-xp">
            <label>Current XP:</label>
            <input
              type="number"
              value={experiencePoints}
              onChange={(e) => handleXPChange(e.target.value)}
              min="0"
            />
          </div>
          <div className="next-level">
            <label>XP for Next Level:</label>
            <span>{getNextLevelXP()}</span>
          </div>
        </div>
      </div>

      <div className="level-progression">
        <h4>Character Progression</h4>
        {!selectedClass ? (
          <div className="no-class-message">
            Please select a class to view level progression.
          </div>
        ) : (
          <div className="levels-container">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(levelNum => {
              const levelData = getLevelProgression(levelNum);
              const isCurrentLevel = levelNum === level;
              const isUnlocked = levelNum <= level;
              const isFirstLevel = levelNum === 1;
              
              return (
                <div 
                  key={levelNum} 
                  className={`level-card ${isCurrentLevel ? 'current-level' : ''} ${!isUnlocked ? 'locked-level' : ''}`}
                >
                  <div className="level-header">
                    <h5>Level {levelNum}</h5>
                    {isCurrentLevel && <span className="current-badge">Current</span>}
                    {!isUnlocked && <span className="locked-badge">🔒</span>}
                  </div>
                  
                  <div className="level-content">
                    {/* Core Stats */}
                    <div className="level-stats">
                      <div className="stat-group">
                        <span className="stat-label">Attack Bonus:</span>
                        <span className="stat-value">+{levelData?.attackBonus || 0}</span>
                      </div>
                      
                      <div className="saves-group">
                        <span className="stat-label">Saves:</span>
                        <div className="saves-values">
                          <span title="Physical">Phys {levelData?.saves.physical || 16}+</span>
                          <span title="Evasion">Eva {levelData?.saves.evasion || 16}+</span>
                          <span title="Mental">Men {levelData?.saves.mental || 16}+</span>
                          <span title="Luck">Luck {levelData?.saves.luck || 16}+</span>
                        </div>
                      </div>
                      
                      {(levelData?.skillPoints || 0) > 0 && (
                        <div className="stat-group skill-points-group">
                          <span className="stat-label">Skill Points:</span>
                          <span className="stat-value skill-points">
                            {levelData.skillPoints} {isFirstLevel ? '(starting)' : ''}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Special Abilities and Foci */}
                    {(levelData?.specialAbilities.length > 0 || levelData?.fociPicks) && (
                      <div className="level-abilities">
                        <h6>Gained This Level:</h6>
                        <ul className="abilities-list">
                          {levelData.specialAbilities.map((ability, index) => (
                            <li key={index} className="ability-item">
                              {ability}
                            </li>
                          ))}
                          {levelData.fociPicks && (
                            <li className="ability-item foci-pick">
                              Choose Focus: {levelData.fociPicks}
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                    
                    {/* Level 1 Character Creation */}
                    {isFirstLevel && isUnlocked && (
                      <div className="level-choices">
                        <h6>Character Creation Choices:</h6>
                        {isLevelOneComplete() && (
                          <div className="level-complete-banner">
                            ✅ Level 1 character creation complete! All choices have been applied to your character.
                          </div>
                        )}
                        
                        {!isLevelOneComplete() && (
                          <>
                        {/* Free Background Skill */}
                        <div className="creation-choice-group">
                          <label className="choice-label">
                            Free Background Skill:
                            <span className="choice-description">Choose one skill at level 0 from your background</span>
                          </label>
                          <select
                            value={characterCreation.backgroundSkill}
                            onChange={(e) => handleCharacterCreationChange('backgroundSkill', e.target.value)}
                            className="skill-select"
                          >
                            <option value="">Select background skill...</option>
                            {ALL_SKILLS.map(skill => (
                              <option key={skill.name} value={skill.name}>
                                {skill.name} ({skill.defaultAttr.substring(0, 3).toUpperCase()})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Selection Method Choice */}
                        <div className="creation-choice-group">
                          <label className="choice-label">
                            Skill Selection Method:
                            <span className="choice-description">Choose how you want to determine your starting skills</span>
                          </label>
                          <div className="selection-method-options">
                            <label className="method-option">
                              <input
                                type="radio"
                                name="selectionMethod"
                                value="learning"
                                checked={characterCreation.selectionMethod === 'learning'}
                                onChange={(e) => handleSelectionMethodChange(e.target.value)}
                              />
                              <span>Learning Table (Choose 2 skills)</span>
                            </label>
                            <label className="method-option">
                              <input
                                type="radio"
                                name="selectionMethod"
                                value="growth"
                                checked={characterCreation.selectionMethod === 'growth'}
                                onChange={(e) => handleSelectionMethodChange(e.target.value)}
                              />
                              <span>Growth & Learning Tables (3 random rolls)</span>
                            </label>
                          </div>
                        </div>

                        {/* Learning Table Skills - Only show if learning method selected */}
                        {characterCreation.selectionMethod === 'learning' && (
                          <div className="creation-choice-group">
                            <label className="choice-label">
                              Learning Table Skills:
                              <span className="choice-description">Choose two skills from the learning table</span>
                            </label>
                            <div className="learning-skills-container">
                              <select
                                value={characterCreation.learningSkill1}
                                onChange={(e) => handleCharacterCreationChange('learningSkill1', e.target.value)}
                                className="skill-select"
                              >
                                <option value="">Select first learning skill...</option>
                                {getSkillsForLearningSelect('learningSkill1').map(skill => (
                                  <option key={skill.name} value={skill.name}>
                                    {skill.name} ({skill.defaultAttr.substring(0, 3).toUpperCase()})
                                  </option>
                                ))}
                              </select>
                              <select
                                value={characterCreation.learningSkill2}
                                onChange={(e) => handleCharacterCreationChange('learningSkill2', e.target.value)}
                                className="skill-select"
                              >
                                <option value="">Select second learning skill...</option>
                                {getSkillsForLearningSelect('learningSkill2').map(skill => (
                                  <option key={skill.name} value={skill.name}>
                                    {skill.name} ({skill.defaultAttr.substring(0, 3).toUpperCase()})
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}

                        {/* Growth & Learning Tables - Only show if growth method selected */}
                        {characterCreation.selectionMethod === 'growth' && (
                          <div className="creation-choice-group">
                            <label className="choice-label">
                              Growth & Learning Tables:
                              <span className="choice-description">Apply your three Growth & Learning table rolls</span>
                            </label>
                            <button 
                              type="button" 
                              className="choice-btn growth-learning-btn"
                              onClick={handleGrowthLearningModal}
                            >
                              📊 Configure Growth & Learning Rolls
                            </button>
                            {characterCreation.growthLearningRolls.some(roll => roll) && (
                              <div className="growth-rolls-preview">
                                <span className="preview-label">Current Rolls:</span>
                                {characterCreation.growthLearningRolls.map((roll, index) => 
                                  roll && (
                                    <span key={index} className="roll-preview">
                                      {getGrowthLearningOptions().find(opt => opt.value === roll)?.label || roll}
                                    </span>
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Additional Free Skill */}
                        <div className="creation-choice-group">
                          <label className="choice-label">
                            Additional Free Skill:
                            <span className="choice-description">Choose one additional skill to start with</span>
                          </label>
                          <select
                            value={characterCreation.additionalSkill}
                            onChange={(e) => handleCharacterCreationChange('additionalSkill', e.target.value)}
                            className="skill-select"
                          >
                            <option value="">Select additional skill...</option>
                            {getSkillsForAdditionalSelect().map(skill => (
                              <option key={skill.name} value={skill.name}>
                                {skill.name} ({skill.defaultAttr.substring(0, 3).toUpperCase()})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Selected Skills Summary */}
                        {(characterCreation.backgroundSkill || 
                          characterCreation.learningSkill1 || 
                          characterCreation.learningSkill2 || 
                          characterCreation.additionalSkill ||
                          characterCreation.growthLearningRolls.some(roll => roll)) && (
                          <div className="selected-skills-summary">
                            <h6>Character Creation Summary:</h6>
                            <ul className="selected-skills-list">
                              {characterCreation.backgroundSkill && (
                                <li className="selected-skill">
                                  <strong>{characterCreation.backgroundSkill}</strong> 
                                  <span className="skill-source">(Background - Level 0)</span>
                                </li>
                              )}
                              
                              {/* Learning Table Skills */}
                              {characterCreation.selectionMethod === 'learning' && (
                                <>
                                  {characterCreation.learningSkill1 && (
                                    <li className="selected-skill">
                                      <strong>{characterCreation.learningSkill1}</strong> 
                                      <span className="skill-source">(Learning Table)</span>
                                    </li>
                                  )}
                                  {characterCreation.learningSkill2 && (
                                    <li className="selected-skill">
                                      <strong>{characterCreation.learningSkill2}</strong> 
                                      <span className="skill-source">(Learning Table)</span>
                                    </li>
                                  )}
                                </>
                              )}
                              
                              {/* Growth & Learning Rolls */}
                              {characterCreation.selectionMethod === 'growth' && 
                                characterCreation.growthLearningRolls.map((roll, index) => 
                                  roll && (
                                    <li key={index} className="selected-skill">
                                      <strong>
                                        {getGrowthLearningOptions().find(opt => opt.value === roll)?.label || roll}
                                      </strong>
                                      <span className="skill-source">(Growth & Learning Roll {index + 1})</span>
                                    </li>
                                  )
                                )}
                              
                              {characterCreation.additionalSkill && (
                                <li className="selected-skill">
                                  <strong>{characterCreation.additionalSkill}</strong> 
                                  <span className="skill-source">(Additional Free Skill)</span>
                                </li>
                              )}
                            </ul>
                            
                            {/* Level 1 Focus Selection */}
                            <div className="level1-focus-section">
                              <h6>Level 1 Focus:</h6>
                              <p className="focus-description">
                                {selectedClass === 'warrior' && 'Warriors get one focus at level 1.'}
                                {selectedClass === 'expert' && 'Experts get one focus at level 1.'}
                                {selectedClass === 'mage' && 'Mages get one focus at level 1.'}
                                {selectedClass === 'adventurer' && 'Adventurers get one focus at level 1.'}
                              </p>
                              <button
                                type="button"
                                onClick={() => handleFocusChoice(1, 'any')}
                                className="choose-focus-btn"
                                disabled={isLevelOneComplete()}
                              >
                                {characterCreation.selectedFocus ? 
                                  `✓ Selected: ${characterCreation.selectedFocus.name}` : 
                                  'Choose Level 1 Focus'}
                              </button>
                            </div>
                            
                            {/* Warrior Bonus Focus Selection */}
                            {hasWarriorBonusFocus() && (
                              <div className="level1-focus-section bonus-focus-section">
                                <h6>Warrior Bonus Focus:</h6>
                                <p className="focus-description">
                                  {selectedClass === 'warrior' && 'Warriors get a bonus focus at level 1.'}
                                  {selectedClass === 'adventurer' && selectedAdventurerType === 'warrior-expert' && 
                                    'Warrior-Expert Adventurers get a warrior bonus focus at level 1.'}
                                  {selectedClass === 'adventurer' && selectedAdventurerType === 'mage-warrior' && 
                                    'Mage-Warrior Adventurers get a warrior bonus focus at level 1.'}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleFocusChoice(1, 'warrior-bonus')}
                                  className="choose-focus-btn bonus-focus-btn"
                                  disabled={isLevelOneComplete()}
                                >
                                  {characterCreation.warriorBonusFocus ? 
                                    `✓ Selected: ${characterCreation.warriorBonusFocus.name}` : 
                                    'Choose Warrior Bonus Focus'}
                                </button>
                              </div>
                            )}
                            
                            {/* Expert Bonus Focus Selection */}
                            {hasExpertBonusFocus() && (
                              <div className="level1-focus-section bonus-focus-section">
                                <h6>Expert Bonus Focus:</h6>
                                <p className="focus-description">
                                  {selectedClass === 'expert' && 'Experts get a bonus focus at level 1.'}
                                  {selectedClass === 'adventurer' && selectedAdventurerType === 'warrior-expert' && 
                                    'Warrior-Expert Adventurers get an expert bonus focus at level 1.'}
                                  {selectedClass === 'adventurer' && selectedAdventurerType === 'expert-mage' && 
                                    'Expert-Mage Adventurers get an expert bonus focus at level 1.'}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleFocusChoice(1, 'expert-bonus')}
                                  className="choose-focus-btn bonus-focus-btn"
                                  disabled={isLevelOneComplete()}
                                >
                                  {characterCreation.expertBonusFocus ? 
                                    `✓ Selected: ${characterCreation.expertBonusFocus.name}` : 
                                    'Choose Expert Bonus Focus'}
                                </button>
                              </div>
                            )}
                            
                            {/* Apply Choices Button */}
                            <div className="apply-choices-section">
                              <button
                                type="button"
                                onClick={applyLevelOneChoices}
                                disabled={!canApplyLevelOneChoices()}
                                className={`apply-choices-btn ${canApplyLevelOneChoices() ? 'ready' : 'disabled'}`}
                                title={canApplyLevelOneChoices() ? 
                                  'Apply all character creation choices to your character' : 
                                  'Complete all required choices before applying'}
                              >
                                🎯 Apply Character Creation Choices
                              </button>
                              {!canApplyLevelOneChoices() && (
                                <p className="apply-hint">
                                  Complete all required selections to apply your character creation choices.
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                        </>
                        )}
                      </div>
                    )}
                    
                    {/* Level-up choices for higher levels */}
                    {!isFirstLevel && isUnlocked && levelData?.fociPicks && (
                      <div className="level-choices">
                        <h6>Level-up Choices:</h6>
                        <div className="choice-buttons">
                          {levelData.fociPicks && (
                            <button 
                              className={`choice-btn ${isLevelApplied(levelNum) ? 'completed' : 'available'}`}
                              type="button"
                              onClick={() => handleFocusChoice(levelNum, levelData.fociPicks)}
                              disabled={isLevelApplied(levelNum)}
                              title={isLevelApplied(levelNum) ? 
                                'Focus has been chosen for this level' : 
                                `Choose a ${levelData.fociPicks} focus for level ${levelNum}`}
                            >
                              {isLevelApplied(levelNum) ? '✓ Focus Chosen' : `Choose ${levelData.fociPicks} Focus`}
                            </button>
                          )}
                        </div>
                        {isLevelApplied(levelNum) && (
                          <p className="level-complete-notice">
                            All choices for this level have been applied.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {selectedClass && (
          <div className="progression-notes">
            <h5>Class Information:</h5>
            <ul>
              <li><strong>Hit Die:</strong> Variable per level (shown in each level card)</li>
              <li><strong>Skill Points:</strong> 3 points per level (starting at level 2)</li>
              <li><strong>Level 1:</strong> Use character creation choices instead of skill points</li>
              <li><strong>Saves:</strong> Roll d20, meet or exceed the target number</li>
              <li><strong>Class Abilities:</strong> Gained at level 1</li>
              <li><strong>Foci:</strong> Chosen at levels shown in progression</li>
            </ul>
          </div>
        )}
      </div>

      {/* Growth & Learning Tables Modal */}
        {isGrowthLearningModalOpen && (
          <div className="modal-overlay">
            <div className="growth-learning-modal">
              <div className="modal-header">
                <h4>Growth & Learning Tables</h4>
                <button
                  type="button"
                  onClick={() => setIsGrowthLearningModalOpen(false)}
                  className="modal-close-btn"
                >
                  ×
                </button>
              </div>
              
              <div className="modal-content">
                <p className="modal-description">
                  Enter the results of your three Growth & Learning table rolls.
                  You can select skills (if not already known at level 1+) or attribute bonuses.
                </p>
                
                <div className="growth-rolls-container">
                  {[0, 1, 2].map(rollIndex => (
                    <div key={rollIndex} className="growth-roll-group">
                      <label className="roll-label">Roll {rollIndex + 1}:</label>
                      <select
                        value={characterCreation.growthLearningRolls[rollIndex]}
                        onChange={(e) => handleGrowthLearningRollChange(rollIndex, e.target.value)}
                        className="growth-roll-select"
                      >
                        <option value="">Select result...</option>
                        <optgroup label="Skills">
                          {getGrowthLearningOptions()
                            .filter(opt => opt.category === 'Skills')
                            .map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                        </optgroup>
                        <optgroup label="Attribute Bonuses">
                          {getGrowthLearningOptions()
                            .filter(opt => opt.category === 'Attributes')
                            .map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                        </optgroup>
                      </select>
                    </div>
                  ))}
                </div>
                
                <div className="modal-actions">
                  <button
                    type="button"
                    onClick={() => setIsGrowthLearningModalOpen(false)}
                    className="modal-btn modal-confirm-btn"
                  >
                    Apply Rolls
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCharacterCreation(prev => ({
                        ...prev,
                        growthLearningRolls: ['', '', '']
                      }));
                    }}
                    className="modal-btn modal-clear-btn"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Focus Selection Modal */}
      <FocusLibraryModal
        isOpen={isFocusModalOpen}
        onClose={() => {
          setIsFocusModalOpen(false);
          setFocusSelectionLevel(null);
          setFocusSelectionType(null);
        }}
        onSelect={handleFocusSelected}
      />
    </div>
  );
};

export default AdvancementSection;
