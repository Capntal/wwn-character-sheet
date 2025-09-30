import { useState, useEffect } from 'react';
import './SkillsSection.css';
import FocusModal from './FocusModal';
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

const SkillsSection = ({ 
  attributes = {}, 
  skills: parentSkills = [], 
  foci: parentFoci = [],
  skillPoints: parentSkillPoints = { total: 0, used: 0, quickLearnerTotal: 0, quickLearnerUsed: 0 },
  characterLevel = 1,
  selectedClass = '',
  selectedAdventurerType = '',
  onSkillsChange,
  onFociChange,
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
  const getSkillPurchaseCost = (currentLevel) => {
    return onGetSkillPurchaseCost ? onGetSkillPurchaseCost(currentLevel) : currentLevel + 1;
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

  const calculateSkillPointsFromArray = (skillsArray) => {
    const regular = skillsArray
      .filter(skill => COMBAT_SKILLS.some(cs => cs.name === skill.name) && skill.level >= 0)
      .reduce((total, skill) => total + (skill.level + 1), 0) +
      skillsArray
      .filter(skill => NON_COMBAT_SKILLS.some(ncs => ncs.name === skill.name) && skill.level >= 0 && !skill.usedQuickLearner)
      .reduce((total, skill) => total + (skill.level + 1), 0);
    
    const quickLearner = skillsArray
      .filter(skill => NON_COMBAT_SKILLS.some(ncs => ncs.name === skill.name) && skill.level >= 0 && skill.usedQuickLearner)
      .reduce((total, skill) => total + (skill.level + 1), 0);
    
    return { regular, quickLearner };
  };

  // Initialize skill points from parent or calculate if needed
  const [skillPoints, setSkillPoints] = useState(() => {
    const calculateProperTotal = (level) => 4 + ((level - 1) * 3);
    const properTotal = calculateProperTotal(characterLevel);
    const quickLearnerTotal = hasQuickLearner() ? characterLevel : 0;
    
    if (parentSkillPoints.total === 0 && parentSkillPoints.used === 0 && parentSkills.length > 0) {
      // Calculate initial values if parent state is empty but skills exist
      const { regular, quickLearner } = calculateSkillPointsFromArray(parentSkills);
      return {
        total: properTotal,
        used: regular,
        quickLearnerTotal: quickLearnerTotal,
        quickLearnerUsed: quickLearner
      };
    }
    
    // Make sure we have the correct totals even if parent has wrong values
    return {
      ...parentSkillPoints,
      total: properTotal,
      quickLearnerTotal: quickLearnerTotal,
      quickLearnerUsed: parentSkillPoints.quickLearnerUsed || 0
    };
  });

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
          usedQuickLearner: skill.usedQuickLearner || false
        };
      }
    });

    return skillsObj;
  });

  // Initialize foci with parent data or empty array
  const [fociState, setFociState] = useState(parentFoci);
  const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);

  // Update skill points when character level changes
  useEffect(() => {
    const properTotal = calculateProperSkillPoints(characterLevel);
    const quickLearnerTotal = hasQuickLearner() ? characterLevel : 0;
    
    if (skillPoints.total !== properTotal || skillPoints.quickLearnerTotal !== quickLearnerTotal) {
      const newSkillPoints = {
        ...skillPoints,
        total: properTotal,
        quickLearnerTotal: quickLearnerTotal
      };
      setSkillPoints(newSkillPoints);
      onSkillPointsChange?.(newSkillPoints);
    }
  }, [characterLevel, selectedClass, selectedAdventurerType]);

  // Sync internal state when parent skills change (e.g., from tradition bonuses)
  useEffect(() => {
    setSkillsState(prevSkills => {
      const newSkillsObj = { ...prevSkills };
      
      // Update with any changes from parent
      parentSkills.forEach(skill => {
        if (newSkillsObj[skill.name]) {
          newSkillsObj[skill.name] = {
            level: skill.level ?? -1,
            notes: skill.notes || '',
            selectedAttr: skill.selectedAttr || getSkillDefaultAttribute(skill.name),
            usedQuickLearner: skill.usedQuickLearner || false
          };
        }
      });
      
      return newSkillsObj;
    });
  }, [parentSkills]);

  // Calculate proper skill points based on character level
  const calculateProperSkillPoints = (level) => {
    // Level 1: 4 points, then +3 points per additional level
    return 4 + ((level - 1) * 3);
  };

  // Update parent state when skills change
  const setSkills = (updater) => {
    setSkillsState(prevSkills => {
      const newSkills = typeof updater === 'function' ? updater(prevSkills) : updater;
      
      // Calculate new skill points
      const { regular, quickLearner } = calculateSkillPoints(newSkills);
      const properTotal = calculateProperSkillPoints(characterLevel);
      const quickLearnerTotal = hasQuickLearner() ? characterLevel : 0;
      
      const newSkillPoints = {
        ...skillPoints,
        used: regular,
        total: properTotal,
        quickLearnerUsed: quickLearner,
        quickLearnerTotal: quickLearnerTotal
      };
      
      // Update local skill points
      setSkillPoints(newSkillPoints);
      
      // Update parent skill points
      onSkillPointsChange?.(newSkillPoints);
      
      // Convert to array format and notify parent
      const skillsArray = Object.entries(newSkills)
        .filter(([_, data]) => data.level > -1) // Only include trained skills
        .map(([name, data]) => ({
          name,
          level: data.level,
          notes: data.notes,
          selectedAttr: data.selectedAttr,
          usedQuickLearner: data.usedQuickLearner
        }));
      onSkillsChange?.(skillsArray);
      return newSkills;
    });
  };

  // Update parent state when foci change
  const setFoci = (updater) => {
    setFociState(prevFoci => {
      const newFoci = typeof updater === 'function' ? updater(prevFoci) : updater;
      // Only include named foci when updating parent
      const validFoci = newFoci.filter(focus => focus.name.trim());
      onFociChange?.(validFoci);
      return newFoci;
    });
  };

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

  const calculateSkillPoints = (skills) => {
    const regular = Object.entries(skills)
      .filter(([name, skill]) => skill.level >= 0 && (
        COMBAT_SKILLS.some(cs => cs.name === name) || 
        (NON_COMBAT_SKILLS.some(ncs => ncs.name === name) && !skill.usedQuickLearner)
      ))
      .reduce((total, [_, skill]) => total + (skill.level + 1), 0);
    
    const quickLearner = Object.entries(skills)
      .filter(([name, skill]) => skill.level >= 0 && NON_COMBAT_SKILLS.some(ncs => ncs.name === name) && skill.usedQuickLearner)
      .reduce((total, [_, skill]) => total + (skill.level + 1), 0);
    
    return { regular, quickLearner };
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
            const skillFocusBonus = calculateFocusBonus(fociState, skill.name, null);
            const skillBonus = currentSkill.level >= 0 ? currentSkill.level + attrMod + skillFocusBonus : attrMod + skillFocusBonus - 1;
            const canUseQuickLearner = hasQuickLearner() && isNonCombat && currentSkill.level >= 0;
            const regularExceeded = skillPoints.used > skillPoints.total;
            const quickLearnerExceeded = skillPoints.quickLearnerUsed > skillPoints.quickLearnerTotal;
            const isExceeded = currentSkill.usedQuickLearner ? quickLearnerExceeded : regularExceeded;
            
            return (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <label>{skill.name}</label>
                  <div className="skill-level-display">
                    Level: {skillLevelToText(currentSkill.level)}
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
                    skillFocusBonus > 0 || attrFocusBonus > 0 
                      ? `Total: ${skillBonus >= 0 ? '+' : ''}${skillBonus} (Skill: ${currentSkill.level >= 0 ? currentSkill.level : 'untrained'}, Attr: ${attrMod}${attrFocusBonus > 0 ? ` (+${attrFocusBonus} focus)` : ''}${skillFocusBonus > 0 ? `, Skill Focus: +${skillFocusBonus}` : ''})`
                      : "Total Skill Check Bonus"
                  }>
                    {skillBonus >= 0 ? `+${skillBonus}` : skillBonus}
                    {(skillFocusBonus > 0 || attrFocusBonus > 0) && (
                      <span className="focus-bonus-indicator">*</span>
                    )}
                  </div>
                </div>
                <div className="skill-purchase-section">
                  {currentSkill.level < getMaxSkillLevel() && (
                    <div className="purchase-options">
                      <div className="purchase-cost">
                        Next Level Cost: {getSkillPurchaseCost(currentSkill.level + 1)} pts
                      </div>
                      <div className="purchase-buttons">
                        <button
                          className="purchase-btn regular-purchase"
                          onClick={() => purchaseSkillLevel(skill.name, currentSkill.level + 1, false)}
                          disabled={!canPurchaseSkillLevel(skill.name, currentSkill.level + 1)}
                          title={!canPurchaseSkillLevel(skill.name, currentSkill.level + 1) ? 
                            `Cannot purchase: ${currentSkill.level + 1 > getMaxSkillLevel() ? 'Character level too low' : 'Not enough skill points'}` : 
                            `Purchase level ${currentSkill.level + 1} for ${getSkillPurchaseCost(currentSkill.level + 1)} skill points`}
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
                (Level {characterLevel}: {characterLevel === 1 ? '4 base' : `4 base + ${(characterLevel - 1) * 3} for levels 2-${characterLevel}`})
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
        {fociState.map((focus, index) => (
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
            {focus.bonuses && Array.isArray(focus.bonuses) && focus.bonuses.length > 0 && (
              <div className="focus-bonuses">
                <strong>Bonuses:</strong>
                {focus.bonuses.map((bonus, bonusIndex) => (
                  <span key={bonusIndex} className="focus-bonus-item">
                    {bonus.type === 'skill' ? `${bonus.target}` : `${bonus.target.charAt(0).toUpperCase() + bonus.target.slice(1)}`} 
                    {(bonus.value || 0) >= 0 ? '+' : ''}{bonus.value || 0}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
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
    </div>
  );
};

export default SkillsSection;
