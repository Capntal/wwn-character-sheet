import { useState, useCallback } from 'react';
import './AttributeRollModal.css';

const AttributeRollModal = ({ isOpen, onClose, onSave, currentAttributes }) => {
  const [rolledScores, setRolledScores] = useState([]);
  const [assignments, setAssignments] = useState({
    strength: null,
    dexterity: null,
    constitution: null,
    intelligence: null,
    wisdom: null,
    charisma: null
  });

  // Track which score indices are assigned
  const [assignedIndices, setAssignedIndices] = useState(new Set());

  const rollDice = useCallback(() => {
    const roll3d6 = () => {
      return Array(3).fill(0).map(() => Math.floor(Math.random() * 6) + 1)
        .reduce((sum, val) => sum + val, 0);
    };

    const newScores = Array(6).fill(0).map(() => roll3d6());
    setRolledScores(newScores);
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
  }, []);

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

  const handleSave = () => {
    // Only save if all attributes have been assigned
    if (Object.values(assignments).every(value => value !== null)) {
      const finalAssignments = {};
      Object.entries(assignments).forEach(([attr, value]) => {
        finalAssignments[attr] = Number(value.split(',')[1]);
      });
      onSave(finalAssignments);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="attribute-roll-modal">
        <h3>Roll Attributes</h3>
        
        <div className="scores-section">
          <button className="roll-button" onClick={rollDice}>
            Roll 3d6 × 6
          </button>
          {rolledScores.length > 0 && (
            <div className="rolled-scores">
              <h4>Available Scores:</h4>
              <div className="scores-list">
                {rolledScores.map((score, index) => (
                  <span key={index} className="score">
                    {score}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {rolledScores.length > 0 && (
          <div className="attributes-assignment">
            <h4>Assign Scores:</h4>
            <div className="attributes-grid">
              {Object.keys(assignments).map(attribute => (
                <div key={attribute} className="attribute-assignment">
                  <label>{attribute.charAt(0).toUpperCase() + attribute.slice(1)}:</label>
                  <select
                    value={assignments[attribute] || ''}
                    onChange={(e) => handleAssignment(attribute, e.target.value)}
                  >
                    <option value="">Select score...</option>
                    {rolledScores.map((score, index) => (
                      <option 
                        key={index} 
                        value={`${index},${score}`}
                        disabled={assignedIndices.has(index) && assignments[attribute] !== `${index},${score}`}
                      >
                        {score}
                      </option>
                    ))}
                  </select>
                  <span className="current-value">
                    Current: {currentAttributes[attribute]}
                  </span>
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
