import { useState, useCallback } from 'react';
import '../styles/components/modals/AttributeRollModal.css';

const AttributeRollModal = ({ isOpen, onClose, onSave, currentAttributes }) => {
  const [rolledScores, setRolledScores] = useState([]);
  const [useStandardArray, setUseStandardArray] = useState(false);
  const [assignments, setAssignments] = useState({
    strength: null,
    dexterity: null,
    constitution: null,
    intelligence: null,
    wisdom: null,
    charisma: null
  });
  const [fourteenOverrides, setFourteenOverrides] = useState({
    strength: false,
    dexterity: false,
    constitution: false,
    intelligence: false,
    wisdom: false,
    charisma: false
  });

  // Track which score indices are assigned
  const [assignedIndices, setAssignedIndices] = useState(new Set());

  const standardArray = [14, 12, 11, 10, 9, 7];

  const rollDice = useCallback(() => {
    const roll3d6 = () => {
      return Array(3).fill(0).map(() => Math.floor(Math.random() * 6) + 1)
        .reduce((sum, val) => sum + val, 0);
    };

    const newScores = Array(6).fill(0).map(() => roll3d6());
    setRolledScores(newScores);
    setUseStandardArray(false);
    // Reset assignments when new scores are rolled
    setAssignments({
      strength: null,
      dexterity: null,
      constitution: null,
      intelligence: null,
      wisdom: null,
      charisma: null
    });
    setAssignedIndices(new Set());
    setFourteenOverrides({
      strength: false,
      dexterity: false,
      constitution: false,
      intelligence: false,
      wisdom: false,
      charisma: false
    });
  }, []);

  const useStandardArrayScores = () => {
    setUseStandardArray(true);
    setRolledScores([]);
    // Reset assignments when switching to standard array
    setAssignments({
      strength: null,
      dexterity: null,
      constitution: null,
      intelligence: null,
      wisdom: null,
      charisma: null
    });
    setAssignedIndices(new Set());
    setFourteenOverrides({
      strength: false,
      dexterity: false,
      constitution: false,
      intelligence: false,
      wisdom: false,
      charisma: false
    });
  };

  const handleAssignment = (attribute, scoreData) => {
    const [scoreIndex, score] = scoreData ? scoreData.split(',').map(Number) : [null, null];
    
    // Remove old index from assigned indices if it exists
    const oldAssignmentIndex = Object.entries(assignments).find(
      ([attr, val]) => attr === attribute && val !== null
    )?.[1]?.split(',')[0];
    
    if (oldAssignmentIndex) {
      const newIndices = new Set(assignedIndices);
      newIndices.delete(Number(oldAssignmentIndex));
      setAssignedIndices(newIndices);
    }

    // Update assignments
    const newAssignments = { ...assignments };
    newAssignments[attribute] = scoreData;

    // Update assigned indices
    if (scoreIndex !== null) {
      setAssignedIndices(prev => new Set([...prev, scoreIndex]));
    }

    setAssignments(newAssignments);
  };

  const handleFourteenOverride = (attribute, isChecked) => {
    setFourteenOverrides(prev => {
      const newOverrides = { ...prev };
      
      // If checking this attribute, uncheck all others (only one can be 14)
      if (isChecked) {
        Object.keys(newOverrides).forEach(attr => {
          newOverrides[attr] = attr === attribute;
        });
      } else {
        newOverrides[attribute] = false;
      }
      
      return newOverrides;
    });
  };

  const handleSave = () => {
    // Only save if all attributes have been assigned
    if (Object.values(assignments).every(value => value !== null)) {
      const finalAssignments = {};
      Object.entries(assignments).forEach(([attr, value]) => {
        const baseScore = Number(value.split(',')[1]);
        // Apply 14 override only for rolled stats, not standard array
        const finalScore = (!useStandardArray && fourteenOverrides[attr]) ? 14 : baseScore;
        finalAssignments[attr] = finalScore;
      });
      onSave(finalAssignments);
      onClose();
    }
  };

  const getAvailableScores = () => {
    return useStandardArray ? standardArray : rolledScores;
  };

  const hasAnyScores = () => {
    return useStandardArray || rolledScores.length > 0;
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-panel attribute-roll-modal">
        <h3>Set Attributes</h3>
        
        <div className="scores-section">
          <div className="score-method-buttons">
            <button className="roll-button" onClick={rollDice}>
              Roll 3d6 × 6
            </button>
            <button className="array-button" onClick={useStandardArrayScores}>
              Use Standard Array
            </button>
          </div>
          
          {hasAnyScores() && (
            <div className="rolled-scores">
              <h4>Available Scores {useStandardArray ? '(Standard Array)' : '(Rolled)'}:</h4>
              <div className="scores-list">
                {getAvailableScores().map((score, index) => (
                  <span key={index} className="score">
                    {score}
                  </span>
                ))}
              </div>
              {!useStandardArray && (
                <p className="fourteen-note">
                  Note: You can set one attribute to 14 using the checkboxes below.
                </p>
              )}
            </div>
          )}
        </div>

        {hasAnyScores() && (
          <div className="attributes-assignment">
            <h4>Assign Scores:</h4>
            <div className="assignment-grid">
              {Object.keys(assignments).map(attribute => (
                <div key={attribute} className="attribute-assignment">
                  <label htmlFor={`score-${attribute}`}>{attribute.charAt(0).toUpperCase() + attribute.slice(1)}:</label>
                  <select
                    id={`score-${attribute}`}
                    value={assignments[attribute] || ''}
                    onChange={(e) => handleAssignment(attribute, e.target.value)}
                  >
                    <option value="">Select score...</option>
                    {getAvailableScores().map((score, index) => (
                      <option 
                        key={index} 
                        value={`${index},${score}`}
                        disabled={assignedIndices.has(index) && assignments[attribute] !== `${index},${score}`}
                      >
                        {score}
                      </option>
                    ))}
                  </select>
                  <div className="current-value-section">
                    <span className="current-value">
                      Current: {currentAttributes[attribute]}
                    </span>
                    {!useStandardArray && assignments[attribute] && (
                      <label className="fourteen-override">
                        <input
                          type="checkbox"
                          checked={fourteenOverrides[attribute]}
                          onChange={(e) => handleFourteenOverride(attribute, e.target.checked)}
                        />
                        <span>Set to 14</span>
                      </label>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="modal-buttons">
          <button 
            className="save-button"
            onClick={handleSave}
            disabled={!Object.values(assignments).every(value => value !== null)}
          >
            Accept Scores
          </button>
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttributeRollModal;
