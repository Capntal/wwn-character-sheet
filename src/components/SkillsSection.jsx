import { useState } from 'react';
import './SkillsSection.css';
import FocusModal from './FocusModal';

// Skills with their default attribute associations
const SKILL_LIST = [
  { name: 'Administer', defaultAttr: 'wisdom' },
  { name: 'Connect', defaultAttr: 'charisma' },
  { name: 'Convince', defaultAttr: 'charisma' },
  { name: 'Craft', defaultAttr: 'intelligence' },
  { name: 'Exert', defaultAttr: 'constitution' },
  { name: 'Heal', defaultAttr: 'intelligence' },
  { name: 'Know', defaultAttr: 'intelligence' },
  { name: 'Lead', defaultAttr: 'charisma' },
  { name: 'Magic', defaultAttr: 'wisdom' },
  { name: 'Notice', defaultAttr: 'wisdom' },
  { name: 'Perform', defaultAttr: 'charisma' },
  { name: 'Pray', defaultAttr: 'wisdom' },
  { name: 'Punch', defaultAttr: 'strength' },
  { name: 'Ride', defaultAttr: 'dexterity' },
  { name: 'Sail', defaultAttr: 'dexterity' },
  { name: 'Shoot', defaultAttr: 'dexterity' },
  { name: 'Sneak', defaultAttr: 'dexterity' },
  { name: 'Survive', defaultAttr: 'wisdom' },
  { name: 'Trade', defaultAttr: 'charisma' },
  { name: 'Work', defaultAttr: 'strength' }
];

const ATTRIBUTES = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];

// Calculate attribute modifier based on WWN rules
const calculateAttrMod = (score) => {
  if (score <= 3) return -2;
  if (score <= 7) return -1;
  if (score <= 13) return 0;
  if (score <= 17) return 1;
  return 2;
};

const SkillsSection = ({ 
  attributes = {}, 
  skills: parentSkills = [], 
  foci: parentFoci = [],
  skillPoints: parentSkillPoints = { total: 0, used: 0 },
  characterLevel = 1,
  onSkillsChange,
  onFociChange,
  onSkillPointsChange
}) => {
  // Initialize skill points from parent or calculate if needed
  const [skillPoints, setSkillPoints] = useState(() => {
    if (parentSkillPoints.total === 0 && parentSkillPoints.used === 0 && parentSkills.length > 0) {
      // Calculate initial values if parent state is empty but skills exist
      const used = calculateSkillPointsFromArray(parentSkills);
      return {
        total: used,
        used: used
      };
    }
    return parentSkillPoints;
  });

  const calculateSkillPointsFromArray = (skillsArray) => {
    return skillsArray.reduce((total, skill) => {
      if (skill.level >= 0) {
        return total + (skill.level + 1);
      }
      return total;
    }, 0);
  };

  // Convert array format to object format for internal use
  const [skillsState, setSkillsState] = useState(() => {
    // Start with default skills
    const skillsObj = SKILL_LIST.reduce((acc, skill) => ({
      ...acc,
      [skill.name]: { 
        level: -1, 
        notes: '',
        selectedAttr: skill.defaultAttr
      }
    }), {});

    // Override with any existing skills from parent
    parentSkills.forEach(skill => {
      if (skillsObj[skill.name]) {
        skillsObj[skill.name] = {
          level: skill.level ?? -1,
          notes: skill.notes || '',
          selectedAttr: skill.selectedAttr || SKILL_LIST.find(s => s.name === skill.name)?.defaultAttr
        };
      }
    });

    return skillsObj;
  });

  // Initialize foci with parent data or empty array
  const [fociState, setFociState] = useState(parentFoci);
  const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);

  // Update parent state when skills change
  const setSkills = (updater) => {
    setSkillsState(prevSkills => {
      const newSkills = typeof updater === 'function' ? updater(prevSkills) : updater;
      
      // Calculate new skill points
      const used = calculateSkillPoints(newSkills);
      const newSkillPoints = {
        ...skillPoints,
        used: used,
        total: Math.max(skillPoints.total, used) // Increase total if needed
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
          selectedAttr: data.selectedAttr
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
    return Object.values(skills).reduce((total, skill) => {
      if (skill.level >= 0) {
        // Level-0 costs 1 point, Level-1 costs 2 points, etc.
        return total + (skill.level + 1);
      }
      return total;
    }, 0);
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
        </div>
        <div className="skills-grid">
          {SKILL_LIST.map(skill => {
            const currentSkill = skillsState[skill.name];
            const attrMod = calculateAttrMod(attributes[currentSkill.selectedAttr] || 10);
            const skillBonus = currentSkill.level >= 0 ? currentSkill.level + attrMod : attrMod - 1;
            
            return (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <label>{skill.name}</label>
                  <select
                    value={currentSkill.level}
                    onChange={(e) => handleSkillChange(skill.name, 'level', e.target.value)}
                    className={skillPoints.used > skillPoints.total ? 'points-exceeded' : ''}
                  >
                    {[-1, 0, 1, 2, 3, 4].map(level => (
                      <option key={level} value={level}>
                        {skillLevelToText(level)}
                      </option>
                    ))}
                  </select>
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
                  <div className="skill-bonus" title="Total Skill Check Bonus">
                    {skillBonus >= 0 ? `+${skillBonus}` : skillBonus}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Notes..."
                  value={currentSkill.notes || ''}
                  onChange={(e) => handleSkillChange(skill.name, 'notes', e.target.value)}
                  className="skill-notes"
                />
              </div>
            );
          })}
        </div>
      </section>

      <section className="foci-list">
        <h3>Foci</h3>
        {fociState.map((focus, index) => (
          <div key={`${focus.name}-${index}`} className="focus-item">
            <div className="focus-header">
              <div className="focus-name">{focus.name}</div>
              <div className="focus-level">Level {focus.level}</div>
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
