import { useMemo } from 'react';
import './CombatSection.css';

const calculateAttackBonus = (baseAttack, attribute, skills, combatSkill) => {
  // WWN Attack Bonus calculation
  const attrMod = (() => {
    if (attribute <= 3) return -2;
    if (attribute <= 7) return -1;
    if (attribute <= 13) return 0;
    if (attribute <= 17) return 1;
    return 2;
  })();
  
  // Get skill bonus - handle both array and object formats
  let skill;
  if (Array.isArray(skills)) {
    skill = skills.find(s => s.name === combatSkill);
  } else {
    skill = skills && skills[combatSkill];
  }
  
  let skillBonus = 0;
  if (skill) {
    // The skill bonus is just the skill level, not including attribute modifier
    // since attribute is already accounted for separately
    skillBonus = skill.level >= 0 ? skill.level : -1;
  }
  
  return baseAttack + attrMod + skillBonus;
};

const CombatSection = ({ 
  attributes = {},
  combatStats,
  weapons,
  hitPoints,
  skills = [],
  onCombatStatsChange,
  onWeaponsChange,
  selectedClass,
  characterLevel 
}) => {
  const handleCombatStatChange = (stat, value) => {
    const newStats = {
      ...combatStats,
      [stat]: parseInt(value) || 0
    };
    onCombatStatsChange(newStats);
  };

  const handleWeaponChange = (index, field, value, subField = null) => {
    const newWeapons = weapons.map((weapon, i) => {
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
    });
    onWeaponsChange(newWeapons);
  };

  const addWeapon = () => {
    const newWeapons = [...weapons, {
      name: '',
      damage: '',
      attribute: 'strength',
      combatSkill: 'Punch', // Default combat skill with proper capitalization
      shock: {
        damage: '',
        ac: ''
      },
      notes: ''
    }];
    onWeaponsChange(newWeapons);
  };

  const removeWeapon = (index) => {
    const newWeapons = weapons.filter((_, i) => i !== index);
    onWeaponsChange(newWeapons);
  };

  // Memoized attack bonus calculations that will update when dependencies change
  const weaponAttackBonuses = useMemo(() => {
    return weapons.map(weapon => 
      calculateAttackBonus(
        combatStats.baseAttackBonus,
        attributes[weapon.attribute] || 10,
        skills,
        weapon.combatSkill || 'Punch'
      )
    );
  }, [weapons, combatStats.baseAttackBonus, attributes, skills]);

  return (
    <div className="combat-section">
      <section className="combat-stats">
        <h3>Combat Statistics</h3>
        <div className="combat-stats-grid">
          <div>
            <label>Armor Class:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.armorClass}</span>
              <span className="stat-info">
                (10 base + {attributes.dexterity <= 3 ? -2 : attributes.dexterity <= 7 ? -1 : attributes.dexterity <= 13 ? 0 : attributes.dexterity <= 17 ? 1 : 2} DEX
                {combatStats.armorBonus > 0 && ` + ${combatStats.armorBonus} armor`}
                {combatStats.shieldBonus > 0 && ` + ${combatStats.shieldBonus} shield`}
                {combatStats.otherACBonus > 0 && ` + ${combatStats.otherACBonus} other`})
              </span>
            </div>
          </div>
          <div>
            <label>Base Attack Bonus:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.baseAttackBonus}</span>
              <span className="stat-info">
                (Level {characterLevel} {selectedClass ? selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1) : 'No Class'})
              </span>
            </div>
          </div>
          <div>
            <label>Melee Attack Bonus:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.meleeAttackBonus >= 0 ? `+${combatStats.meleeAttackBonus}` : combatStats.meleeAttackBonus}</span>
              <span className="stat-info">
                (Base {combatStats.baseAttackBonus} + STR {attributes.strength})
              </span>
            </div>
          </div>
          <div>
            <label>Ranged Attack Bonus:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.rangedAttackBonus >= 0 ? `+${combatStats.rangedAttackBonus}` : combatStats.rangedAttackBonus}</span>
              <span className="stat-info">
                (Base {combatStats.baseAttackBonus} + DEX {attributes.dexterity})
              </span>
            </div>
          </div>
          <div>
            <label>Initiative Modifier:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.initiative >= 0 ? `+${combatStats.initiative}` : combatStats.initiative}</span>
              <span className="stat-info">
                (Dexterity {attributes.dexterity}, modifier {combatStats.initiative >= 0 ? `+${combatStats.initiative}` : combatStats.initiative})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Armor Class Components Section */}
      <section className="ac-components">
        <h3>Armor Class Components</h3>
        <div className="ac-grid">
          <div>
            <label>Armor Bonus:</label>
            <input
              type="number"
              value={combatStats.armorBonus}
              onChange={(e) => onCombatStatsChange({
                ...combatStats,
                armorBonus: parseInt(e.target.value) || 0
              })}
              min="0"
            />
          </div>
          <div>
            <label>Shield Bonus:</label>
            <input
              type="number"
              value={combatStats.shieldBonus}
              onChange={(e) => onCombatStatsChange({
                ...combatStats,
                shieldBonus: parseInt(e.target.value) || 0
              })}
              min="0"
            />
          </div>
          <div>
            <label>Other Bonus:</label>
            <input
              type="number"
              value={combatStats.otherACBonus}
              onChange={(e) => onCombatStatsChange({
                ...combatStats,
                otherACBonus: parseInt(e.target.value) || 0
              })}
            />
          </div>
        </div>
      </section>

      {/* Health and Strain Section */}
      <section className="health-strain-section">
        <h3>Health & Strain</h3>
        <div className="health-strain-grid">
          <div>
            <label>Total HP:</label>
            <div className="calculated-stat">
              <span className="stat-value">{hitPoints || 0}</span>
              <span className="stat-info">
                (From Advancement Tab)
              </span>
            </div>
          </div>
          <div>
            <label>Damage:</label>
            <input
              type="number"
              value={combatStats.damage}
              onChange={(e) => onCombatStatsChange({
                ...combatStats,
                damage: parseInt(e.target.value) || 0
              })}
            />
          </div>
          <div>
            <label>System Strain:</label>
            <input
              type="number"
              value={combatStats.strain}
              onChange={(e) => onCombatStatsChange({
                ...combatStats,
                strain: parseInt(e.target.value) || 0
              })}
            />
          </div>
          <div>
            <label>Max System Strain:</label>
            <div className="calculated-stat">
              <span className="stat-value">{attributes.constitution || 10}</span>
              <span className="stat-info">
                (Constitution Score)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Add Saving Throws Section */}
      <div className="saving-throws">
        <h4>Saving Throws</h4>
        <div className="saves-grid">
          <div>
            <label>Physical Save:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.physicalSave}</span>
              <span className="stat-info">(16 - Level {characterLevel} - STR/CON)</span>
            </div>
          </div>
          <div>
            <label>Evasion Save:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.evasionSave}</span>
              <span className="stat-info">(16 - Level {characterLevel} - DEX/INT)</span>
            </div>
          </div>
          <div>
            <label>Mental Save:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.mentalSave}</span>
              <span className="stat-info">(16 - Level {characterLevel} - WIS/CON)</span>
            </div>
          </div>
          <div>
            <label>Luck Save:</label>
            <div className="calculated-stat">
              <span className="stat-value">{combatStats.luckSave}</span>
              <span className="stat-info">(16 - Level {characterLevel})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weapons Section */}
      <div className="weapons">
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
                <select
                  value={weapon.combatSkill || 'Punch'}
                  onChange={(e) => handleWeaponChange(index, 'combatSkill', e.target.value)}
                  className="weapon-skill"
                >
                  <option value="Magic">Magic</option>
                  <option value="Punch">Punch</option>
                  <option value="Shoot">Shoot</option>
                  <option value="Stab">Stab</option>
                </select>
                <div className="attack-bonus">
                  Attack Bonus: {
                    (weaponAttackBonuses[index] || 0) >= 0 ? '+' : ''
                  }
                  {weaponAttackBonuses[index] || 0}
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
      </div>
    </div>
  );
};

export default CombatSection;
