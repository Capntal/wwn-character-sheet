import { useState } from 'react';
import './AdvancementSection.css';
import { ALL_SKILLS } from '../data/constants';

// WWN Class Progression Tables
const CLASS_PROGRESSIONS = {
  warrior: {
    name: 'Warrior',
    hitDie: 'd6+2',
    attackBonus: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    saves: {
      physical: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
      evasion: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
      mental: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
      luck: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5]
    },
    skillPoints: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1], // Level 0 is starting points, then per level
    specialAbilities: {
      1: ['Veteran\'s Luck - reroll one failed saving throw per day'],
      2: ['Killing Blow - instantly kill enemies with 1 HD or less on successful attack'],
      5: ['Die Hard - survive at 0 HP until end of scene'],
      7: ['Alert - cannot be surprised, act first in combat'],
      10: ['Immortal Warrior - come back from death once per campaign']
    }
  },
  expert: {
    name: 'Expert',
    hitDie: 'd6',
    attackBonus: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5],
    saves: {
      physical: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
      evasion: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
      mental: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
      luck: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6]
    },
    skillPoints: [4, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    specialAbilities: {
      1: ['Masterful Expertise - gain expertise dice for skill checks'],
      2: ['Choose Focus'],
      4: ['Choose Focus'],
      7: ['Choose Focus'],
      10: ['Choose Focus']
    }
  },
  mage: {
    name: 'Mage',
    hitDie: 'd6-1',
    attackBonus: [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3],
    saves: {
      physical: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
      evasion: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6],
      mental: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5],
      luck: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6]
    },
    skillPoints: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    specialAbilities: {
      1: ['Spell casting (see magic section)'],
      2: ['Choose Focus'],
      5: ['Choose Focus'],
      8: ['Choose Focus']
    }
  },
  adventurer: {
    'warrior-expert': {
      name: 'Warrior/Expert',
      hitDie: 'd6+2',
      attackBonus: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
      saves: {
        physical: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        evasion: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        mental: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9],
        luck: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8]
      },
      skillPoints: [3, 1, 2, 1, 2, 1, 2, 1, 2, 1],
      specialAbilities: {
        1: ['Veteran\'s Luck (reroll save) OR Choose Focus'],
        3: ['Choose Focus'],
        6: ['Choose Focus'],
        9: ['Choose Focus']
      }
    },
    'expert-mage': {
      name: 'Expert/Mage',
      hitDie: 'd6',
      attackBonus: [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3],
      saves: {
        physical: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9],
        evasion: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        mental: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        luck: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9]
      },
      skillPoints: [3, 1, 2, 1, 2, 1, 2, 1, 2, 1],
      specialAbilities: {
        1: ['Partial Magic OR Choose Focus'],
        3: ['Choose Focus'],
        6: ['Choose Focus'],
        9: ['Choose Focus']
      }
    },
    'mage-warrior': {
      name: 'Mage/Warrior',
      hitDie: 'd6+2',
      attackBonus: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5],
      saves: {
        physical: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        evasion: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        mental: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        luck: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8]
      },
      skillPoints: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      specialAbilities: {
        1: ['Partial Magic OR Veteran\'s Luck'],
        4: ['Choose Focus'],
        8: ['Choose Focus']
      }
    },
    'dual-mage': {
      name: 'Dual Mage',
      hitDie: 'd6-1',
      attackBonus: [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3],
      saves: {
        physical: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9],
        evasion: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9],
        mental: [15, 14, 14, 13, 12, 12, 11, 10, 10, 9, 8],
        luck: [16, 15, 15, 14, 13, 13, 12, 11, 11, 10, 9]
      },
      skillPoints: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      specialAbilities: {
        1: ['Dual Tradition Magic'],
        3: ['Choose Focus'],
        6: ['Choose Focus'],
        9: ['Choose Focus']
      }
    }
  }
};

const AdvancementSection = ({ level, onLevelChange, selectedClass, selectedAdventurerType, hitPoints, onHitPointsChange, constitution }) => {
  const [experiencePoints, setExperiencePoints] = useState(0);
  const [advancementStyle, setAdvancementStyle] = useState('fast');
  
  // Level 1 Character Creation State
  const [characterCreation, setCharacterCreation] = useState({
    backgroundSkill: '',
    learningSkill1: '',
    learningSkill2: ''
  });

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
    
    if (selectedClass === 'adventurer') {
      return selectedAdventurerType ? CLASS_PROGRESSIONS.adventurer[selectedAdventurerType] : null;
    }
    
    return CLASS_PROGRESSIONS[selectedClass];
  };

  const getLevelProgression = (targetLevel) => {
    const progression = getClassProgression();
    if (!progression) return null;

    const levelIndex = targetLevel - 1; // Convert to 0-based index
    
    return {
      level: targetLevel,
      attackBonus: progression.attackBonus[targetLevel] || 0,
      saves: {
        physical: progression.saves.physical[targetLevel] || 16,
        evasion: progression.saves.evasion[targetLevel] || 16,
        mental: progression.saves.mental[targetLevel] || 16,
        luck: progression.saves.luck[targetLevel] || 16
      },
      skillPoints: progression.skillPoints[levelIndex] || 0,
      specialAbilities: progression.specialAbilities[targetLevel] || [],
      hitDie: progression.hitDie
    };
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
      characterCreation.learningSkill2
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
      skill.name !== otherLearningSkill
    );
  };

  const handleGrowthLearningModal = () => {
    // Placeholder for future modal implementation
    alert('Growth & Learning Tables modal will be implemented in a future update.');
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
                    
                    {/* Special Abilities */}
                    {levelData?.specialAbilities.length > 0 && (
                      <div className="level-abilities">
                        <h6>Gained This Level:</h6>
                        <ul className="abilities-list">
                          {levelData.specialAbilities.map((ability, index) => (
                            <li key={index} className="ability-item">
                              {ability}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Level 1 Character Creation */}
                    {isFirstLevel && isUnlocked && (
                      <div className="level-choices">
                        <h6>Character Creation Choices:</h6>
                        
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

                        {/* Learning Table Skills */}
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

                        {/* Growth & Learning Tables */}
                        <div className="creation-choice-group">
                          <label className="choice-label">
                            Growth & Learning Tables:
                            <span className="choice-description">Roll three times on growth/learning tables (optional)</span>
                          </label>
                          <button 
                            type="button" 
                            className="choice-btn growth-learning-btn"
                            onClick={handleGrowthLearningModal}
                          >
                            📊 Open Growth & Learning Tables
                          </button>
                        </div>

                        {/* Selected Skills Summary */}
                        {(characterCreation.backgroundSkill || characterCreation.learningSkill1 || characterCreation.learningSkill2) && (
                          <div className="selected-skills-summary">
                            <h6>Selected Skills Summary:</h6>
                            <ul className="selected-skills-list">
                              {characterCreation.backgroundSkill && (
                                <li className="selected-skill">
                                  <strong>{characterCreation.backgroundSkill}</strong> 
                                  <span className="skill-source">(Background - Level 0)</span>
                                </li>
                              )}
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
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Level-up choices for higher levels */}
                    {!isFirstLevel && isUnlocked && levelData?.specialAbilities.some(ability => ability.includes('Choose')) && (
                      <div className="level-choices">
                        <h6>Level-up Choices:</h6>
                        <div className="choice-buttons">
                          {levelData.specialAbilities
                            .filter(ability => ability.includes('Choose'))
                            .map((choice, index) => (
                              <button key={index} className="choice-btn" type="button">
                                {choice}
                              </button>
                            ))}
                          {(levelData?.skillPoints || 0) > 0 && (
                            <button className="choice-btn" type="button">
                              Spend {levelData.skillPoints} Skill Points
                            </button>
                          )}
                        </div>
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
              <li><strong>Hit Die:</strong> {getClassProgression()?.hitDie} per level</li>
              <li><strong>Skill Points:</strong> Used for increasing skills, learning new skills, or gaining foci</li>
              <li><strong>Saves:</strong> Roll d20, meet or exceed the target number</li>
              <li><strong>Special Abilities:</strong> Gained automatically at the specified levels</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancementSection;
