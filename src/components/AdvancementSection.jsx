import { useState } from 'react';
import './AdvancementSection.css';

const AdvancementSection = ({ level, onLevelChange, selectedClass, hitPoints, onHitPointsChange, constitution }) => {
  const [experiencePoints, setExperiencePoints] = useState(0);
  const [advancementStyle, setAdvancementStyle] = useState('fast');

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
  const [unspentPoints, setUnspentPoints] = useState({
    attributes: level === 1 ? 4 : 0,
    skill: level === 1 ? 4 : 0,
    focus: level === 1 ? 2 : 0
  });
  const [growthChoices, setGrowthChoices] = useState([]);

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
    
    // Reset points to first level amounts if changing to level 1
    if (newLevelValue === 1) {
      setUnspentPoints({
        attributes: 4,
        skill: 4,
        focus: 2
      });
    }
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

  const addGrowthChoice = () => {
    const newChoice = {
      id: Date.now().toString(),
      level: level,
      choice: '',
      notes: ''
    };
    setGrowthChoices(prev => [...prev, newChoice]);
  };

  const updateGrowthChoice = (id, field, value) => {
    setGrowthChoices(prev => prev.map(choice =>
      choice.id === id ? { ...choice, [field]: value } : choice
    ));
  };

  const removeGrowthChoice = (id) => {
    setGrowthChoices(prev => prev.filter(choice => choice.id !== id));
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
            {selectedClass === 'warrior' ? ` +${level * 2}` : 
             selectedClass === 'mage' ? ` -${level}` : ''}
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

        <div className="unspent-points">
          <h4>Unspent Points</h4>
          {level === 1 && (
            <div className="first-level-note">
              First Level Character Points
            </div>
          )}
          <div className="points-grid">
            <div className="point-entry">
              <label>Attribute Points:</label>
              <input
                type="number"
                value={unspentPoints.attributes}
                onChange={(e) => setUnspentPoints(prev => ({
                  ...prev,
                  attributes: parseInt(e.target.value) || 0
                }))}
                min="0"
              />
            </div>
            <div className="point-entry">
              <label>Skill Points:</label>
              <input
                type="number"
                value={unspentPoints.skill}
                onChange={(e) => setUnspentPoints(prev => ({
                  ...prev,
                  skill: parseInt(e.target.value) || 0
                }))}
                min="0"
              />
            </div>
            <div className="point-entry">
              <label>Focus Points:</label>
              <input
                type="number"
                value={unspentPoints.focus}
                onChange={(e) => setUnspentPoints(prev => ({
                  ...prev,
                  focus: parseInt(e.target.value) || 0
                }))}
                min="0"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="growth-choices">
        <h4>Level Growth Choices</h4>
        <div className="growth-list">
          {growthChoices.map(choice => (
            <div key={choice.id} className="growth-entry">
              <div className="growth-header">
                <span className="growth-level">Level {choice.level}</span>
                <input
                  type="text"
                  value={choice.choice}
                  onChange={(e) => updateGrowthChoice(choice.id, 'choice', e.target.value)}
                  placeholder="Growth choice..."
                  className="growth-choice-input"
                />
                <button
                  type="button"
                  onClick={() => removeGrowthChoice(choice.id)}
                  className="remove-growth"
                >
                  ×
                </button>
              </div>
              <textarea
                value={choice.notes}
                onChange={(e) => updateGrowthChoice(choice.id, 'notes', e.target.value)}
                placeholder="Notes about this growth choice..."
                className="growth-notes"
              />
            </div>
          ))}
          <button type="button" onClick={addGrowthChoice} className="add-growth">
            Add Growth Choice
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvancementSection;
