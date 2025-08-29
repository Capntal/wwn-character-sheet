import { useState } from 'react';
import './SpellsSection.css';

const SpellsSection = () => {
  const [magicType, setMagicType] = useState('none');
  const [tradition, setTradition] = useState('');
  const [preparedSpells, setPreparedSpells] = useState({
    total: 0,
    used: 0
  });

  const [spellLevels, setSpellLevels] = useState({
    1: { known: false, prepared: 0, max: 0 },
    2: { known: false, prepared: 0, max: 0 },
    3: { known: false, prepared: 0, max: 0 },
    4: { known: false, prepared: 0, max: 0 },
    5: { known: false, prepared: 0, max: 0 }
  });

  const [spellsList, setSpellsList] = useState([]);
  const [artsList, setArtsList] = useState([]);

  const handleMagicTypeChange = (type) => {
    setMagicType(type);
    // Reset spells/arts when changing type
    if (type === 'none') {
      setSpellsList([]);
      setArtsList([]);
    }
  };

  const updateSpellLevel = (level, field, value) => {
    setSpellLevels(prev => ({
      ...prev,
      [level]: {
        ...prev[level],
        [field]: field === 'known' ? value : parseInt(value) || 0
      }
    }));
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
    setSpellsList(prev => [...prev, newSpell]);
  };

  const updateSpell = (id, field, value) => {
    setSpellsList(prev => prev.map(spell =>
      spell.id === id
        ? { ...spell, [field]: field === 'level' || field === 'prepared' ? parseInt(value) || 0 : value }
        : spell
    ));
  };

  const removeSpell = (id) => {
    setSpellsList(prev => prev.filter(spell => spell.id !== id));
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
    setArtsList(prev => [...prev, newArt]);
  };

  const updateArt = (id, field, value) => {
    setArtsList(prev => prev.map(art =>
      art.id === id
        ? { ...art, [field]: field === 'commitment' ? parseInt(value) || 0 : value }
        : art
    ));
  };

  const removeArt = (id) => {
    setArtsList(prev => prev.filter(art => art.id !== id));
  };

  return (
    <div className="spells-section">
      <section className="magic-type">
        <h3>Magic Type</h3>
        <div className="magic-type-selector">
          <label>
            <input
              type="radio"
              name="magicType"
              value="none"
              checked={magicType === 'none'}
              onChange={(e) => handleMagicTypeChange(e.target.value)}
            />
            Non-Magical
          </label>
          <label>
            <input
              type="radio"
              name="magicType"
              value="full"
              checked={magicType === 'full'}
              onChange={(e) => handleMagicTypeChange(e.target.value)}
            />
            Full Mage
          </label>
          <label>
            <input
              type="radio"
              name="magicType"
              value="partial"
              checked={magicType === 'partial'}
              onChange={(e) => handleMagicTypeChange(e.target.value)}
            />
            Partial Mage
          </label>
        </div>
      </section>

      {magicType !== 'none' && (
        <section className="magic-details">
          <div className="tradition-input">
            <label>Magical Tradition:</label>
            <input
              type="text"
              value={tradition}
              onChange={(e) => setTradition(e.target.value)}
              placeholder="e.g., High Church, Necromancer, Elementalist..."
            />
          </div>

                              {(magicType === 'full' || magicType === 'partial') && (
            <>
              <div className="spell-slots">
                <h4>Spell Levels</h4>
                <div className="spell-levels-grid">
                  {Object.entries(spellLevels).map(([level, data]) => (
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
                  {spellsList.map(spell => (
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
                {artsList.map(art => (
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
