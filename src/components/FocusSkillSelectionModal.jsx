import React from 'react';
import '../styles/components/modals/FocusSkillSelectionModal.css';

const FocusSkillSelectionModal = ({ 
  isOpen, 
  onClose, 
  onSelect, 
  focus, 
  currentSelection 
}) => {
  if (!isOpen || !focus) return null;

  const handleSkillSelect = (skillName) => {
    onSelect(focus.name, skillName);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel focus-skill-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Select Skill for {focus.name}</h3>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
            &times;
          </button>
        </div>
        
        <div className="modal-body">
          <div className="focus-description">
            <p>{focus.description}</p>
            <div className="focus-details">
              <p><strong>Level 1:</strong> {focus.level1}</p>
              {focus.level2 && <p><strong>Level 2:</strong> {focus.level2}</p>}
            </div>
          </div>
          
          <div className="skill-selection-section">
            <h4>Choose one skill to gain:</h4>
            <div className="skill-options">
              {focus.skill.map(skillName => (
                <button
                  key={skillName}
                  type="button"
                  className={`skill-option-btn ${currentSelection === skillName ? 'selected' : ''}`}
                  onClick={() => handleSkillSelect(skillName)}
                >
                  {skillName}
                  {currentSelection === skillName && <span className="checkmark">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default FocusSkillSelectionModal;