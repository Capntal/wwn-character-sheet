import { memo } from 'react';
import './MainTab.css';

const MainTab = memo(({ character, setCharacter, selectedClass, characterLevel, setIsAttributeModalOpen }) => {
  const getModifier = (value) => {
    if (value <= 3) return -2;
    if (value <= 7) return -1;
    if (value <= 13) return 0;
    if (value <= 17) return 1;
    return 2;
  };

  return (
    <>
      <section className="basic-info">
        <h3>Basic Information</h3>
        <div className="info-grid">
          <div>
            <label>Name:</label>
            <span className="info-display">{character.name || 'Unnamed'}</span>
          </div>
          <div>
            <label>Class:</label>
            <span className="class-display">
              {selectedClass ? selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1) : 'None Selected'}
            </span>
          </div>
          <div>
            <label>Background:</label>
            <span className="info-display">{character.background || 'None'}</span>
          </div>
          <div>
            <label>Level:</label>
            <span className="level-display">{characterLevel}</span>
          </div>
        </div>
      </section>

      <section className="attributes">
        <div className="attributes-header">
          <h3>Attributes</h3>
          <button 
            className="roll-attributes-button"
            onClick={() => setIsAttributeModalOpen(true)}
          >
            Roll Attributes
          </button>
        </div>
        <div className="attributes-grid">
          {['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'].map((attr) => {
            const attrValue = character[attr.toLowerCase()];
            const modifier = getModifier(attrValue);
            
            return (
              <div key={attr} className="attribute-box">
                <label>{attr}</label>
                <div className="attribute-value-container">
                  <input
                    type="number"
                    value={attrValue}
                    onChange={(e) => setCharacter({
                      ...character,
                      [attr.toLowerCase()]: parseInt(e.target.value) || 0
                    })}
                  />
                  <div className="attribute-modifier">
                    {modifier >= 0 ? `+${modifier}` : modifier}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
});

export default MainTab;
