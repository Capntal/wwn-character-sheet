import { useState } from 'react';
import './CombatSection.css';

const calculateAttackBonus = (baseAttack, attribute) => {
  // WWN Attack Bonus calculation
  const attrMod = (() => {
    if (attribute <= 3) return -2;
    if (attribute <= 7) return -1;
    if (attribute <= 13) return 0;
    if (attribute <= 17) return 1;
    return 2;
  })();
  
  return baseAttack + attrMod;
};

const CombatSection = ({ attributes = {} }) => {
  const [combatStats, setCombatStats] = useState({
    baseAttackBonus: 0,
    initiative: 0,
    strain: 0,
    maxStrain: 0
  });

  const [weapons, setWeapons] = useState([
    { 
      name: '', 
      damage: '', 
      attribute: 'strength',
      shock: {
        damage: '',
        ac: ''
      },
      notes: '' 
    }
  ]);

  const handleCombatStatChange = (stat, value) => {
    setCombatStats(prev => ({
      ...prev,
      [stat]: parseInt(value) || 0
    }));
  };

  const handleWeaponChange = (index, field, value, subField = null) => {
    setWeapons(prev => prev.map((weapon, i) => {
      if (i !== index) return weapon;
      
      if (subField) {
        return {
          ...weapon,
          [field]: {
            ...weapon[field],
            [subField]: value
          }
        };
      }
      
      return {
        ...weapon,
        [field]: value
      };
    }));
  };

  const addWeapon = () => {
    setWeapons(prev => [...prev, {
      name: '',
      damage: '',
      attribute: 'strength',
      shock: {
        damage: '',
        ac: ''
      },
      notes: ''
    }]);
  };

  const removeWeapon = (index) => {
    setWeapons(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="combat-section">
      <section className="combat-stats">
        <h3>Combat Statistics</h3>
        <div className="combat-stats-grid">
          <div>
            <label>Base Attack Bonus:</label>
            <input
              type="number"
              value={combatStats.baseAttackBonus}
              onChange={(e) => handleCombatStatChange('baseAttackBonus', e.target.value)}
            />
          </div>
          <div>
            <label>Initiative:</label>
            <input
              type="number"
              value={combatStats.initiative}
              onChange={(e) => handleCombatStatChange('initiative', e.target.value)}
            />
          </div>
          <div>
            <label>Current Strain:</label>
            <input
              type="number"
              value={combatStats.strain}
              onChange={(e) => handleCombatStatChange('strain', e.target.value)}
            />
          </div>
          <div>
            <label>Max Strain:</label>
            <input
              type="number"
              value={combatStats.maxStrain}
              onChange={(e) => handleCombatStatChange('maxStrain', e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="weapons">
        <h3>Weapons</h3>
        {weapons.map((weapon, index) => (
          <div key={index} className="weapon-entry">
            <div className="weapon-header">
              <div className="weapon-name-attribute">
                <input
                  type="text"
                  placeholder="Weapon Name"
                  value={weapon.name}
                  onChange={(e) => handleWeaponChange(index, 'name', e.target.value)}
                  className="weapon-name"
                />
                <select
                  value={weapon.attribute}
                  onChange={(e) => handleWeaponChange(index, 'attribute', e.target.value)}
                  className="weapon-attribute"
                >
                  <option value="strength">Strength</option>
                  <option value="dexterity">Dexterity</option>
                </select>
                <div className="attack-bonus">
                  Attack Bonus: {
                    calculateAttackBonus(
                      combatStats.baseAttackBonus,
                      attributes[weapon.attribute] || 10
                    ) >= 0 ? '+' : ''
                  }
                  {calculateAttackBonus(
                    combatStats.baseAttackBonus,
                    attributes[weapon.attribute] || 10
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeWeapon(index)}
                className="remove-weapon"
              >
                ×
              </button>
            </div>
            
            <div className="weapon-details">
              <div>
                <label>Damage:</label>
                <input
                  type="text"
                  placeholder="e.g., 1d6"
                  value={weapon.damage}
                  onChange={(e) => handleWeaponChange(index, 'damage', e.target.value)}
                />
              </div>
              <div className="shock-damage">
                <label>Shock:</label>
                <div className="shock-inputs">
                  <input
                    type="text"
                    placeholder="Damage"
                    value={weapon.shock.damage}
                    onChange={(e) => handleWeaponChange(index, 'shock', e.target.value, 'damage')}
                  />
                  <input
                    type="text"
                    placeholder="AC"
                    value={weapon.shock.ac}
                    onChange={(e) => handleWeaponChange(index, 'shock', e.target.value, 'ac')}
                  />
                </div>
              </div>
            </div>
            
            <input
              type="text"
              placeholder="Special features, tags, or notes..."
              value={weapon.notes}
              onChange={(e) => handleWeaponChange(index, 'notes', e.target.value)}
              className="weapon-notes"
            />
          </div>
        ))}
        
        <button 
          type="button"
          onClick={addWeapon}
          className="add-weapon"
        >
          Add Weapon
        </button>
      </section>
    </div>
  );
};

export default CombatSection;
