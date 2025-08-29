import { useState } from 'react';
import './SkillsSection.css';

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

const SkillsSection = ({ attributes = {} }) => {
  const [skillPoints, setSkillPoints] = useState({
    total: 0,
    used: 0
  });

  const [skills, setSkills] = useState(
    SKILL_LIST.reduce((acc, skill) => ({
      ...acc,
      [skill.name]: { 
        level: -1, 
        notes: '',
        selectedAttr: skill.defaultAttr
      }
    }), {})
  );

  const [foci, setFoci] = useState([
    { name: '', level: 1, description: '' }
  ]);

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
      if (skill.level > 0) {
        return total + skill.level;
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
      
      // Update used skill points
      if (field === 'level') {
        const usedPoints = calculateSkillPoints(newSkills);
        setSkillPoints(prev => ({
          ...prev,
          used: usedPoints
        }));
      }
      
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
            <input
              type="number"
              value={skillPoints.total}
              onChange={(e) => setSkillPoints(prev => ({
                ...prev,
                total: parseInt(e.target.value) || 0
              }))}
            />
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
            const currentSkill = skills[skill.name];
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
                  value={currentSkill.notes}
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
        {foci.map((focus, index) => (
          <div key={index} className="focus-item">
            <div className="focus-header">
              <input
                type="text"
                placeholder="Focus Name"
                value={focus.name}
                onChange={(e) => updateFocus(index, 'name', e.target.value)}
                className="focus-name"
              />
              <select
                value={focus.level}
                onChange={(e) => updateFocus(index, 'level', e.target.value)}
                className="focus-level"
              >
                <option value={1}>Level 1</option>
                <option value={2}>Level 2</option>
              </select>
              <button 
                onClick={() => removeFocus(index)}
                className="remove-focus"
                type="button"
              >
                ×
              </button>
            </div>
            <textarea
              placeholder="Focus Description and Benefits..."
              value={focus.description}
              onChange={(e) => updateFocus(index, 'description', e.target.value)}
              className="focus-description"
            />
          </div>
        ))}
        <button 
          onClick={addFocus}
          className="add-focus"
          type="button"
        >
          Add Focus
        </button>
      </section>
    </div>
  );
};

export default SkillsSection;
