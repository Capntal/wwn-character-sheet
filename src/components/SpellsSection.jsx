import './SpellsSection.css';

const SpellsSection = ({ magic, selectedClass, onMagicChange }) => {
  const getMagicTypeFromClass = (classType) => {
    switch (classType) {
      case 'warrior':
      case 'expert':
        return 'Non-Magical';
      case 'mage':
        return 'Full Mage';
      case 'adventurer':
        return magic.magicType === 'full' ? 'Full Mage' : 
               magic.magicType === 'partial' ? 'Partial Mage' : 'Non-Magical';
      default:
        return 'Non-Magical';
    }
  };
  const handleMagicTypeChange = (type) => {
    let newMagic = {
      ...magic,
      magicType: type
    };
    
    // Reset spells/arts when changing type
    if (type === 'none') {
      newMagic = {
        ...newMagic,
        spells: [],
        arts: []
      };
    }
    onMagicChange(newMagic);
  };

  const updateTradition = (value) => {
    const newMagic = {
      ...magic,
      tradition: value
    };
    onMagicChange(newMagic);
  };

  const updateSpellLevel = (level, field, value) => {
    const newMagic = {
      ...magic,
      spellLevels: {
        ...magic.spellLevels,
        [level]: {
          ...magic.spellLevels[level],
          [field]: field === 'known' ? value : parseInt(value) || 0
        }
      }
    };
    onMagicChange(newMagic);
  };

  const addSpell = () => {
    const newSpell = {
      id: Date.now().toString(),
      name: '',
      level: 1,
      prepared: 0,
      description: '',
      castingTime: '',
      duration: '',
      range: '',
      save: '',
      notes: ''
    };
    const newMagic = {
      ...magic,
      spells: [...magic.spells, newSpell]
    };
    onMagicChange(newMagic);
  };

  const updateSpell = (id, field, value) => {
    const newMagic = {
      ...magic,
      spells: magic.spells.map(spell =>
        spell.id === id
          ? { ...spell, [field]: field === 'level' || field === 'prepared' ? parseInt(value) || 0 : value }
          : spell
      )
    };
    onMagicChange(newMagic);
  };

  const removeSpell = (id) => {
    const newMagic = {
      ...magic,
      spells: magic.spells.filter(spell => spell.id !== id)
    };
    onMagicChange(newMagic);
  };

  const addArt = () => {
    const newArt = {
      id: Date.now().toString(),
      name: '',
      commitment: 0,
      description: '',
      activation: '',
      duration: '',
      range: '',
      notes: ''
    };
    const newMagic = {
      ...magic,
      arts: [...magic.arts, newArt]
    };
    onMagicChange(newMagic);
  };

  const updateArt = (id, field, value) => {
    const newMagic = {
      ...magic,
      arts: magic.arts.map(art =>
        art.id === id
          ? { ...art, [field]: field === 'commitment' ? parseInt(value) || 0 : value }
          : art
      )
    };
    onMagicChange(newMagic);
  };

  const removeArt = (id) => {
    const newMagic = {
      ...magic,
      arts: magic.arts.filter(art => art.id !== id)
    };
    onMagicChange(newMagic);
  };

  return (
    <div className="spells-section">
      <section className="magic-type">
        <h3>Magic Type</h3>
        <div className="magic-type-display">
          <div className="magic-type-info">
            <strong>{getMagicTypeFromClass(selectedClass)}</strong>
            <span className="class-controlled-note">
              (Determined by class: {selectedClass ? selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1) : 'None'})
            </span>
          </div>
          {selectedClass === 'adventurer' && (
            <div className="magic-type-selector">
              <p>Adventurer may choose magic type:</p>
              <label>
                <input
                  type="radio"
                  name="magicType"
                  value="none"
                  checked={magic.magicType === 'none'}
                  onChange={(e) => handleMagicTypeChange(e.target.value)}
                />
                Non-Magical
              </label>
              <label>
                <input
                  type="radio"
                  name="magicType"
                  value="partial"
                  checked={magic.magicType === 'partial'}
                  onChange={(e) => handleMagicTypeChange(e.target.value)}
                />
                Partial Mage
              </label>
            </div>
          )}
        </div>
      </section>

      {magic.magicType !== 'none' && (
        <section className="magic-details">
          <div className="tradition-input">
            <label>Magical Tradition:</label>
            <input
              type="text"
              value={magic.tradition}
              onChange={(e) => updateTradition(e.target.value)}
              placeholder="e.g., High Church, Necromancer, Elementalist..."
            />
          </div>

          {(magic.magicType === 'full' || magic.magicType === 'partial') && (
            <>
              <div className="spell-slots">
                <h4>Spell Levels</h4>
                <div className="spell-levels-grid">
                  {Object.entries(magic.spellLevels).map(([level, data]) => (
                    <div key={level} className="spell-level">
                      <div className="spell-level-header">
                        <label>Level {level}</label>
                        <label className="known-checkbox">
                          <input
                            type="checkbox"
                            checked={data.known}
                            onChange={(e) => updateSpellLevel(level, 'known', e.target.checked)}
                          />
                          Known
                        </label>
                      </div>
                      {data.known && (
                        <div className="spell-slots-tracker">
                          <div className="spell-slot-input">
                            <label>Prepared:</label>
                            <input
                              type="number"
                              value={data.prepared}
                              onChange={(e) => updateSpellLevel(level, 'prepared', e.target.value)}
                              min="0"
                            />
                          </div>
                          <span>/</span>
                          <div className="spell-slot-input">
                            <label>Max:</label>
                            <input
                              type="number"
                              value={data.max}
                              onChange={(e) => updateSpellLevel(level, 'max', e.target.value)}
                              min="0"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="spells-list">
                  <h4>Spells</h4>
                  {magic.spells.map(spell => (
                    <div key={spell.id} className="spell-entry">
                      <input
                        type="text"
                        value={spell.name}
                        onChange={(e) => updateSpell(spell.id, 'name', e.target.value)}
                        placeholder="Spell name"
                        className="spell-name"
                      />
                      <div className="spell-header">
                        <select
                          value={spell.level}
                          onChange={(e) => updateSpell(spell.id, 'level', e.target.value)}
                          className="spell-level-select"
                        >
                          {[1, 2, 3, 4, 5].map(level => (
                            <option key={level} value={level}>Level {level}</option>
                          ))}
                        </select>
                        <div className="spell-prepared-container">
                          <label>Number of casts prepared:</label>
                          <input
                            type="number"
                            value={spell.prepared}
                            onChange={(e) => updateSpell(spell.id, 'prepared', e.target.value)}
                            className="spell-prepared"
                            min="0"
                            title="Times Prepared"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeSpell(spell.id)}
                          className="remove-spell"
                        >
                          ×
                        </button>
                      </div>
                      <div className="spell-details">
                        <div className="spell-stats">
                          <input
                            type="text"
                            value={spell.castingTime}
                            onChange={(e) => updateSpell(spell.id, 'castingTime', e.target.value)}
                            placeholder="Casting Time"
                            className="spell-stat"
                          />
                          <input
                            type="text"
                            value={spell.duration}
                            onChange={(e) => updateSpell(spell.id, 'duration', e.target.value)}
                            placeholder="Duration"
                            className="spell-stat"
                          />
                          <input
                            type="text"
                            value={spell.range}
                            onChange={(e) => updateSpell(spell.id, 'range', e.target.value)}
                            placeholder="Range"
                            className="spell-stat"
                          />
                          <input
                            type="text"
                            value={spell.save}
                            onChange={(e) => updateSpell(spell.id, 'save', e.target.value)}
                            placeholder="Save"
                            className="spell-stat"
                          />
                        </div>
                        <textarea
                          value={spell.description}
                          onChange={(e) => updateSpell(spell.id, 'description', e.target.value)}
                          placeholder="Spell description..."
                          className="spell-description"
                        />
                        <input
                          type="text"
                          value={spell.notes}
                          onChange={(e) => updateSpell(spell.id, 'notes', e.target.value)}
                          placeholder="Additional notes..."
                          className="spell-notes"
                        />
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={addSpell} className="add-spell">
                    Add Spell
                  </button>
                </div>
              </div>

              <div className="arts-list">
                <h4>Arts</h4>
                {magic.arts.map(art => (
                  <div key={art.id} className="art-entry">
                    <input
                      type="text"
                      value={art.name}
                      onChange={(e) => updateArt(art.id, 'name', e.target.value)}
                      placeholder="Art name"
                      className="art-name"
                    />
                    <div className="art-header">
                      <input
                        type="number"
                        value={art.commitment}
                        onChange={(e) => updateArt(art.id, 'commitment', e.target.value)}
                        className="art-commitment"
                        min="0"
                        title="Commitment Cost"
                      />
                      <button
                        type="button"
                        onClick={() => removeArt(art.id)}
                        className="remove-art"
                      >
                        ×
                      </button>
                    </div>
                    <div className="art-details">
                      <div className="art-stats">
                        <input
                          type="text"
                          value={art.activation}
                          onChange={(e) => updateArt(art.id, 'activation', e.target.value)}
                          placeholder="Activation Time"
                          className="art-stat"
                        />
                        <input
                          type="text"
                          value={art.duration}
                          onChange={(e) => updateArt(art.id, 'duration', e.target.value)}
                          placeholder="Duration"
                          className="art-stat"
                        />
                        <input
                          type="text"
                          value={art.range}
                          onChange={(e) => updateArt(art.id, 'range', e.target.value)}
                          placeholder="Range"
                          className="art-stat"
                        />
                      </div>
                      <textarea
                        value={art.description}
                        onChange={(e) => updateArt(art.id, 'description', e.target.value)}
                        placeholder="Art description..."
                        className="art-description"
                      />
                      <input
                        type="text"
                        value={art.notes}
                        onChange={(e) => updateArt(art.id, 'notes', e.target.value)}
                        placeholder="Additional notes..."
                        className="art-notes"
                      />
                    </div>
                  </div>
                ))}
                <button type="button" onClick={addArt} className="add-art">
                  Add Art
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
};

export default SpellsSection;
