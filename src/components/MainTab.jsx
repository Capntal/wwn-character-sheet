import { memo } from 'react';
import '../styles/components/ui/MainTab.css';

const MainTab = memo(({ character, setCharacter, selectedClass, selectedAdventurerType, characterLevel, foci = [], setIsAttributeModalOpen }) => {
  const getModifier = (value) => {
    if (value <= 3) return -2;
    if (value <= 7) return -1;
    if (value <= 13) return 0;
    if (value <= 17) return 1;
    return 2;
  };

  // Calculate total bonus from foci for an attribute
  const calculateFocusBonus = (attributeName) => {
    let totalBonus = 0;
    
    if (!Array.isArray(foci)) return totalBonus;
    
    foci.forEach(focus => {
      if (focus.bonuses && Array.isArray(focus.bonuses)) {
        focus.bonuses.forEach(bonus => {
          if (bonus.type === 'attribute' && bonus.target === attributeName) {
            totalBonus += bonus.value || 0;
          }
        });
      }
    });
    
    return totalBonus;
  };

  const getDisplayClassName = () => {
    if (!selectedClass) return 'None Selected';
    
    const className = selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1);
    
    if (selectedClass === 'adventurer' && selectedAdventurerType) {
      const adventurerTypeNames = {
        'warrior-expert': 'Warrior/Expert',
        'expert-mage': 'Expert/Mage',
        'mage-warrior': 'Mage/Warrior',
        'dual-mage': 'Dual Mage'
      };
      return `Adventurer (${adventurerTypeNames[selectedAdventurerType]})`;
    }
    
    return className;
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
              {getDisplayClassName()}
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
            const attrKey = attr.toLowerCase();
            const baseAttrValue = character[attrKey];
            const focusBonus = calculateFocusBonus(attrKey);
            const effectiveAttrValue = baseAttrValue + focusBonus;
            const modifier = getModifier(effectiveAttrValue);
            
            return (
              <div key={attr} className="attribute-box">
                <label htmlFor={`attribute-${attrKey}`}>{attr}</label>
                <div className="attribute-value-container">
                  <input
                    id={`attribute-${attrKey}`}
                    type="number"
                    inputMode="numeric"
                    value={baseAttrValue}
                    onChange={(e) => setCharacter({
                      ...character,
                      [attrKey]: parseInt(e.target.value) || 0
                    })}
                  />
                  {focusBonus > 0 && (
                    <div className="focus-bonus-display">
                      +{focusBonus} focus
                    </div>
                  )}
                  <div className="attribute-modifier" title={
                    focusBonus > 0 
                      ? `Total: ${effectiveAttrValue} (Base: ${baseAttrValue}, Focus: +${focusBonus})`
                      : `Total: ${effectiveAttrValue}`
                  }>
                    {modifier >= 0 ? `+${modifier}` : modifier}
                    {focusBonus > 0 && <span className="focus-indicator">*</span>}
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
