import { useState, useEffect, useRef } from 'react';
import '../styles/components/sections/SkillsSection.css';
import FocusModal from './FocusModal';
import FocusSkillSelectionModal from './FocusSkillSelectionModal';
import { calculateAttributeModifier } from '../hooks/useWWNCalculations';
import { 
  COMBAT_SKILLS, 
  NON_COMBAT_SKILLS, 
  ALL_SKILLS, 
  ATTRIBUTES,
  SKILL_NAMES,
  getSkillDefaultAttribute,
  isCombatSkill
} from '../data/constants';
import { FOCI_LIBRARY } from '../data/fociLibrary';

// Calculate total bonus from foci for a skill or attribute
const calculateFocusBonus = (foci, skillName, attributeName) => {
  let totalBonus = 0;
  
  if (!Array.isArray(foci)) return totalBonus;
  
  foci.forEach(focus => {
    if (focus.bonuses && Array.isArray(focus.bonuses)) {
      focus.bonuses.forEach(bonus => {
        if (bonus.type === 'skill' && bonus.target === skillName) {
          totalBonus += bonus.value || 0;
        } else if (bonus.type === 'attribute' && bonus.target === attributeName) {
          totalBonus += bonus.value || 0;
        }
      });
    }
  });
  
  return totalBonus;
};

// Calculate Polymath virtual bonus for a skill
const calculatePolymathBonus = (foci, skillName, skillLevel) => {
  if (!Array.isArray(foci)) return 0;
  
  let polymathBonus = 0;
  
  foci.forEach(focus => {
    if (focus.name === 'Polymath' && focus.skill && focus.skill.includes(skillName)) {
      // Polymath provides a minimum virtual level, not added to actual level
      // Level 1: minimum level-0 (0 bonus)
      // Level 2: minimum level-1 (+1 bonus)
      const polymathLevel = focus.level || 1;
      const minimumLevel = polymathLevel - 1; // Level 1 = 0, Level 2 = 1
      
      // Only apply Polymath bonus if skill level is below the minimum
      if (skillLevel < minimumLevel) {
        polymathBonus = minimumLevel - skillLevel;
      }
    }
  });
  
  return polymathBonus;
};

const SkillsSection = ({ 
  attributes = {}, 
  skills: parentSkills = [], 
  foci: parentFoci = [],
  focusSkillSelections = {},
  skillPoints: parentSkillPoints = { total: 0, used: 0, quickLearnerTotal: 0, quickLearnerUsed: 0 },
  characterLevel = 1,
  selectedClass = '',
  selectedAdventurerType = '',
  onSkillsChange,
  onFociChange,
  onFocusSkillSelection,
  onSkillPointsChange,
  // Skill purchase system props
  onPurchaseSkillLevel,
  onGetSkillPurchaseCost,
  onCanPurchaseSkillLevel,
  onGetMaxSkillLevel
}) => {
  // Check if character has Quick Learner ability
  const hasQuickLearner = () => {
    if (selectedClass === 'expert') return true;
    if (selectedClass === 'adventurer' && (selectedAdventurerType === 'warrior-expert' || selectedAdventurerType === 'expert-mage')) return true;
    return false;
  };

  // Skill Purchase System Functions
  const getSkillPurchaseCost = (currentLevel, skillName = null) => {
    return onGetSkillPurchaseCost ? onGetSkillPurchaseCost(currentLevel, skillName) : currentLevel + 1;
  };

  const getMaxSkillLevel = () => {
    return onGetMaxSkillLevel ? onGetMaxSkillLevel(characterLevel) : 1;
  };

  const canPurchaseSkillLevel = (skillName, targetLevel) => {
    if (onCanPurchaseSkillLevel) {
      const availableRegular = skillPoints.total - skillPoints.used;
      const availableQuickLearner = skillPoints.quickLearnerTotal - skillPoints.quickLearnerUsed;
      return onCanPurchaseSkillLevel(skillName, targetLevel, parentSkills, availableRegular);
    }
    return false;
  };

  const canPurchaseWithQuickLearner = (skillName, targetLevel) => {
    if (!hasQuickLearner() || !onCanPurchaseSkillLevel) return false;
    const availableQuickLearner = skillPoints.quickLearnerTotal - skillPoints.quickLearnerUsed;
    const isNonCombat = NON_COMBAT_SKILLS.some(skill => skill.name === skillName);
    return isNonCombat && onCanPurchaseSkillLevel(skillName, targetLevel, parentSkills, availableQuickLearner);
  };

  const purchaseSkillLevel = (skillName, targetLevel, useQuickLearner = false) => {
    if (onPurchaseSkillLevel) {
      onPurchaseSkillLevel(skillName, targetLevel, useQuickLearner);
    }
  };



  // Use skill points directly from parent (advancement system)
  const skillPoints = parentSkillPoints;

  // Convert array format to object format for internal use
  const [skillsState, setSkillsState] = useState(() => {
    // Start with default skills
    const skillsObj = ALL_SKILLS.reduce((acc, skill) => ({
      ...acc,
      [skill.name]: { 
        level: -1, 
        notes: '',
        selectedAttr: skill.defaultAttr,
        usedQuickLearner: false
      }
    }), {});

    // Override with any existing skills from parent
    parentSkills.forEach(skill => {
      if (skillsObj[skill.name]) {
        skillsObj[skill.name] = {
          level: skill.level ?? -1,
          notes: skill.notes || '',
          selectedAttr: skill.selectedAttr || getSkillDefaultAttribute(skill.name),
          usedQuickLearner: skill.usedQuickLearner || false,
          source: skill.source || 'manual' // Preserve source information
        };
      }
    });

    return skillsObj;
  });

  // Initialize foci with parent data or empty array
  const [fociState, setFociState] = useState(parentFoci);
  
  // Sync foci state when parent foci change
  useEffect(() => {
    setFociState(parentFoci);
  }, [parentFoci]);
  const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);
  const [isSkillSelectionModalOpen, setIsSkillSelectionModalOpen] = useState(false);
  const [focusForSkillSelection, setFocusForSkillSelection] = useState(null);

  // Skill points are now used directly from parent (advancement system)

  // Sync internal state when parent skills change (e.g., from tradition bonuses)
  useEffect(() => {
    setSkillsState(prevSkills => {
      const newSkillsObj = { ...prevSkills };
      
      // Update with any changes from parent, including new skills
      parentSkills.forEach(skill => {
        newSkillsObj[skill.name] = {
          level: skill.level ?? -1,
          notes: skill.notes || '',
          selectedAttr: skill.selectedAttr || getSkillDefaultAttribute(skill.name),
          usedQuickLearner: skill.usedQuickLearner || false,
          source: skill.source || 'manual' // Preserve source information
        };
      });
      
      return newSkillsObj;
    });
  }, [parentSkills]);

  // Update parent state when skills change
  const setSkills = (updater) => {
    setSkillsState(prevSkills => {
      const newSkills = typeof updater === 'function' ? updater(prevSkills) : updater;
      
      // Convert to array format and notify parent
      const skillsArray = Object.entries(newSkills)
        .filter(([_, data]) => data.level > -1) // Only include trained skills
        .map(([name, data]) => ({
          name,
          level: data.level,
          notes: data.notes,
          selectedAttr: data.selectedAttr,
          usedQuickLearner: data.usedQuickLearner,
          source: data.source || 'manual' // Preserve source tracking
        }));
      onSkillsChange?.(skillsArray);
      return newSkills;
    });
  };

  // Update parent state when foci change
  const setFoci = (updater) => {
    setFociState(prevFoci => {
      const newFoci = typeof updater === 'function' ? updater(prevFoci) : updater;
      return newFoci;
    });
  };

  // Notify parent when foci change (in useEffect to avoid setState during render)
  const prevFociRef = useRef();
  useEffect(() => {
    const validFoci = fociState.filter(focus => focus.name.trim());
    
    // Only call onFociChange if foci actually changed (comparing serialized data)
    const currentFociString = JSON.stringify(validFoci);
    const prevFociString = JSON.stringify(prevFociRef.current || []);
    
    if (currentFociString !== prevFociString) {
      prevFociRef.current = validFoci;
      onFociChange?.(validFoci);
    }
  }, [fociState]); // Removed onFociChange from dependencies to prevent infinite loop

  const skillLevelToText = (level) => {
    switch (level) {
      case -1: return 'Untrained (-1)';
      case 0: return 'Level-0';
      case 1: return 'Level-1';
      case 2: return 'Level-2';
      case 3: return 'Level-3';
      case 4: return 'Level-4';
      default: return `Level-${level}`;
    }
  };



  const handleSkillChange = (skillName, field, value) => {
    setSkills(prev => {
      const newSkills = {
        ...prev,
        [skillName]: {
          ...prev[skillName],
          [field]: field === 'level' ? parseInt(value) : value
        }
      };
      
      return newSkills;
    });
  };

  const toggleQuickLearnerUse = (skillName) => {
    setSkills(prev => ({
      ...prev,
      [skillName]: {
        ...prev[skillName],
        usedQuickLearner: !prev[skillName].usedQuickLearner
      }
    }));
  };

  const addFocus = () => {
    setFoci(prev => [...prev, { name: '', level: 1, description: '' }]);
  };

  const updateFocus = (index, field, value) => {
    setFoci(prev => prev.map((focus, i) => 
      i === index 
        ? { ...focus, [field]: field === 'level' ? parseInt(value) : value }
        : focus
    ));
  };

  const removeFocus = (index) => {
    setFoci(prev => prev.filter((_, i) => i !== index));
  };

  const updateFocusLevel = (index, newLevel) => {
    setFoci(prev => prev.map((focus, i) => 
      i === index ? { ...focus, level: newLevel } : focus
    ));
  };

  const focusHasLevel2 = (focusName) => {
    const libraryFocus = FOCI_LIBRARY.find(f => f.name === focusName);
    return libraryFocus && libraryFocus.level2;
  };

  const renderSkillGroup = (skills, groupName) => {
    const isNonCombat = groupName === 'Non-Combat Skills';
    
    return (
      <div className="skill-group">
        <h4 className="skill-group-title">{groupName}</h4>
        <div className="skills-grid">
          {skills.map(skill => {
            const currentSkill = skillsState[skill.name];
            const baseAttrScore = attributes[currentSkill.selectedAttr] || 10;
            const attrFocusBonus = calculateFocusBonus(fociState, null, currentSkill.selectedAttr);
            const effectiveAttrScore = baseAttrScore + attrFocusBonus;
            const attrMod = calculateAttributeModifier(effectiveAttrScore);
            
            // Calculate Polymath virtual bonus (replaces skill level if higher)
            const polymathBonus = calculatePolymathBonus(fociState, skill.name, currentSkill.level);
            
            // Effective skill level is the higher of actual level or Polymath's minimum level
            const effectiveSkillLevel = polymathBonus > 0 ? currentSkill.level + polymathBonus : currentSkill.level;
            
            // Don't double-apply skill bonuses - new system already incorporates them into skill level
            // Only use old system for display bonuses that don't affect actual skill level
            const skillFocusBonus = currentSkill.source === 'focus_bonus' ? 0 : calculateFocusBonus(fociState, skill.name, null);
            const skillBonus = effectiveSkillLevel >= 0 ? effectiveSkillLevel + attrMod + skillFocusBonus : attrMod + skillFocusBonus - 1;
            const canUseQuickLearner = hasQuickLearner() && isNonCombat && currentSkill.level >= 0;
            const regularExceeded = skillPoints.used > skillPoints.total;
            const quickLearnerExceeded = skillPoints.quickLearnerUsed > skillPoints.quickLearnerTotal;
            const isExceeded = currentSkill.usedQuickLearner ? quickLearnerExceeded : regularExceeded;
            
            return (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <label>
                    {skill.name}
                    {currentSkill.source === 'focus_bonus' && (
                      <span className="focus-enhanced" title="Level gained from focus (acts as free skill points)">🎯</span>
                    )}
                    {currentSkill.focusDiscount && currentSkill.focusDiscount > 0 && (
                      <span className="focus-discount" title={`${currentSkill.focusDiscount} point discount available for future purchases`}>💰</span>
                    )}
                    {polymathBonus > 0 && (
                      <span className="polymath-bonus" title={`Polymath provides +${polymathBonus} virtual bonus (skill treated as level ${effectiveSkillLevel} for checks only)`}>📚</span>
                    )}
                  </label>
                  <div className="skill-level-display">
                    Level: {skillLevelToText(currentSkill.level)}
                    {polymathBonus > 0 && (
                      <span className="polymath-virtual" title="Virtual level from Polymath"> (effective: {skillLevelToText(effectiveSkillLevel)})</span>
                    )}
                  </div>
                </div>
                <div className="skill-details">
                  <select
                    value={currentSkill.selectedAttr}
                    onChange={(e) => handleSkillChange(skill.name, 'selectedAttr', e.target.value)}
                    className="attribute-select"
                  >
                    {ATTRIBUTES.map(attr => (
                      <option key={attr} value={attr}>
                        {attr.charAt(0).toUpperCase() + attr.slice(1)}
                      </option>
                    ))}
                  </select>
                  <div className="skill-bonus" title={
                    skillFocusBonus > 0 || attrFocusBonus > 0 || polymathBonus > 0
                      ? `Total: ${skillBonus >= 0 ? '+' : ''}${skillBonus} (Skill: ${currentSkill.level >= 0 ? currentSkill.level : 'untrained'}${polymathBonus > 0 ? ` +${polymathBonus} Polymath` : ''}, Attr: ${attrMod}${attrFocusBonus > 0 ? ` (+${attrFocusBonus} focus)` : ''}${skillFocusBonus > 0 ? `, Skill Focus: +${skillFocusBonus}` : ''})`
                      : "Total Skill Check Bonus"
                  }>
                    {skillBonus >= 0 ? `+${skillBonus}` : skillBonus}
                    {(skillFocusBonus > 0 || attrFocusBonus > 0 || polymathBonus > 0) && (
                      <span className="focus-bonus-indicator">*</span>
                    )}
                  </div>
                </div>
                <div className="skill-purchase-section">
                  {currentSkill.level < getMaxSkillLevel() && (
                    <div className="purchase-options">
                      <div className="purchase-cost">
                        Next Level Cost: {getSkillPurchaseCost(currentSkill.level + 1, skill.name)} pts
                        {currentSkill.focusDiscount && currentSkill.focusDiscount > 0 && (
                          <span className="focus-discount-info" title="Focus discount applied">
                            {' '}(base: {(currentSkill.level + 1) + 1}, -{Math.min(currentSkill.focusDiscount, (currentSkill.level + 1) + 1 - 1)} focus discount)
                          </span>
                        )}
                      </div>
                      <div className="purchase-buttons">
                        <button
                          className="purchase-btn regular-purchase"
                          onClick={() => purchaseSkillLevel(skill.name, currentSkill.level + 1, false)}
                          disabled={!canPurchaseSkillLevel(skill.name, currentSkill.level + 1)}
                          title={!canPurchaseSkillLevel(skill.name, currentSkill.level + 1) ? 
                            `Cannot purchase: ${currentSkill.level + 1 > getMaxSkillLevel() ? 'Character level too low' : 'Not enough skill points'}` : 
                            `Purchase level ${currentSkill.level + 1} for ${getSkillPurchaseCost(currentSkill.level + 1, skill.name)} skill points`}
                        >
                          Buy Level {currentSkill.level + 1}
                        </button>
                        {canUseQuickLearner && canPurchaseWithQuickLearner(skill.name, currentSkill.level + 1) && (
                          <button
                            className="purchase-btn quick-learner-purchase"
                            onClick={() => purchaseSkillLevel(skill.name, currentSkill.level + 1, true)}
                            title={`Purchase level ${currentSkill.level + 1} using Quick Learner point`}
                          >
                            Buy w/ Quick Learner
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {currentSkill.level >= getMaxSkillLevel() && (
                    <div className="max-level-indicator">
                      Maximum level for character level {characterLevel}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="skills-section">
      <section className="skills-list">
        <h3>Skills</h3>
        <div className="skill-points-tracker">
          <div className="skill-points-info">
            <label>Total Skill Points:</label>
            <div className="skill-points-calculation">
              <span className="skill-points-total">{skillPoints.total}</span>
              <span className="skill-points-formula">
                (From advancement tab - includes level progression and character creation)
              </span>
            </div>
          </div>
          <div className="skill-points-info">
            <label>Points Used:</label>
            <span className={skillPoints.used > skillPoints.total ? 'points-exceeded' : ''}>
              {skillPoints.used}
            </span>
          </div>
          <div className="skill-points-info">
            <label>Points Remaining:</label>
            <span className={skillPoints.used > skillPoints.total ? 'points-exceeded' : ''}>
              {skillPoints.total - skillPoints.used}
            </span>
          </div>
          
          {hasQuickLearner() && (
            <>
              <div className="skill-points-info quick-learner">
                <label>Quick Learner Points (Non-Combat Only):</label>
                <div className="skill-points-calculation">
                  <span className="skill-points-total">{skillPoints.quickLearnerTotal}</span>
                  <span className="skill-points-formula">
                    (Level {characterLevel}: 1 per level)
                  </span>
                </div>
              </div>
              <div className="skill-points-info quick-learner">
                <label>Quick Learner Used:</label>
                <span className={skillPoints.quickLearnerUsed > skillPoints.quickLearnerTotal ? 'points-exceeded' : ''}>
                  {skillPoints.quickLearnerUsed}
                </span>
              </div>
              <div className="skill-points-info quick-learner">
                <label>Quick Learner Remaining:</label>
                <span className={skillPoints.quickLearnerUsed > skillPoints.quickLearnerTotal ? 'points-exceeded' : ''}>
                  {skillPoints.quickLearnerTotal - skillPoints.quickLearnerUsed}
                </span>
              </div>
            </>
          )}
        </div>
        
        {renderSkillGroup(COMBAT_SKILLS, 'Combat Skills')}
        {renderSkillGroup(NON_COMBAT_SKILLS, 'Non-Combat Skills')}
      </section>

      <section className="foci-list">
        <h3>Foci</h3>
        {fociState.map((focus, index) => {
          // Get focus data from library for skill information
          const focusData = FOCI_LIBRARY.find(f => f.name === focus.name);
          const hasMultipleSkills = focusData?.skill && focusData.skill.length > 1;
          const selectedSkill = focusSkillSelections[focus.name];
          
          return (
            <div key={`${focus.name}-${index}`} className="focus-item">
              <div className="focus-header">
                <div className="focus-name">{focus.name}</div>
                <div className="focus-level-controls">
                  {focusHasLevel2(focus.name) ? (
                    <select
                      value={focus.level}
                      onChange={(e) => updateFocusLevel(index, parseInt(e.target.value))}
                      className="focus-level-select"
                      title="Change Focus Level"
                    >
                      <option value={1}>Level 1</option>
                      <option value={2}>Level 2</option>
                    </select>
                  ) : (
                    <div className="focus-level">Level {focus.level}</div>
                  )}
                </div>
                <button 
                  onClick={() => removeFocus(index)}
                  className="remove-focus"
                  type="button"
                  title="Remove Focus"
                >
                  ×
                </button>
              </div>
              <div className="focus-description">
                {focus.description}
              </div>
              
              {/* Skill Selection Section */}
              {focusData?.skill && (
                <div className="focus-skill-section">
                  {focusData.name === 'Polymath' ? (
                    <div className="focus-skill-selection">
                      <div className="focus-skill-info">
                        <strong>Virtual Bonus:</strong> All non-combat skills treated as minimum level-{focus.level - 1} for skill checks only
                      </div>
                      <div className="skill-selection-header">
                        <strong>Real Skill Selection:</strong>
                        {selectedSkill ? (
                          <span className="selected-skill">
                            {selectedSkill} 
                            <button 
                              type="button"
                              className="change-skill-btn"
                              onClick={() => {
                                setFocusForSkillSelection(focusData);
                                setIsSkillSelectionModalOpen(true);
                              }}
                            >
                              Change
                            </button>
                          </span>
                        ) : (
                          <button 
                            type="button"
                            className="select-skill-btn"
                            onClick={() => {
                              setFocusForSkillSelection(focusData);
                              setIsSkillSelectionModalOpen(true);
                            }}
                          >
                            Select Skill for Real Increase
                          </button>
                        )}
                      </div>
                      {!selectedSkill && (
                        <div className="skill-selection-note">
                          Choose one skill from the list to receive an actual skill level increase
                        </div>
                      )}
                    </div>
                  ) : focusData.skill.length === 1 ? (
                    <div className="focus-skill-info">
                      <strong>Skill Granted:</strong> {focusData.skill[0]}
                    </div>
                  ) : hasMultipleSkills ? (
                    <div className="focus-skill-selection">
                      <div className="skill-selection-header">
                        <strong>Skill Selection:</strong>
                        {selectedSkill ? (
                          <span className="selected-skill">
                            {selectedSkill} 
                            <button 
                              type="button"
                              className="change-skill-btn"
                              onClick={() => {
                                setFocusForSkillSelection(focusData);
                                setIsSkillSelectionModalOpen(true);
                              }}
                            >
                              Change
                            </button>
                          </span>
                        ) : (
                          <button 
                            type="button"
                            className="select-skill-btn"
                            onClick={() => {
                              setFocusForSkillSelection(focusData);
                              setIsSkillSelectionModalOpen(true);
                            }}
                          >
                            Select Skill
                          </button>
                        )}
                      </div>
                      {!selectedSkill && (
                        <div className="skill-selection-note">
                          Choose one skill from: {focusData.skill.join(', ')}
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
        <button 
          onClick={() => setIsFocusModalOpen(true)}
          className="add-focus"
          type="button"
        >
          Add Focus
        </button>
      </section>

      <FocusModal
        isOpen={isFocusModalOpen}
        onClose={() => setIsFocusModalOpen(false)}
        onAccept={(newFocus) => {
          setFoci(prev => [...prev, newFocus]);
          setIsFocusModalOpen(false);
        }}
      />
      
      <FocusSkillSelectionModal
        isOpen={isSkillSelectionModalOpen}
        onClose={() => {
          setIsSkillSelectionModalOpen(false);
          setFocusForSkillSelection(null);
        }}
        onSelect={onFocusSkillSelection}
        focus={focusForSkillSelection}
        currentSelection={focusForSkillSelection ? focusSkillSelections[focusForSkillSelection.name] : null}
      />
    </div>
  );
};

export default SkillsSection;
