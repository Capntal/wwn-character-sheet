import { useState } from 'react';
import '../styles/components/sections/DetailsSection.css';

// Common WWN backgrounds
const BACKGROUND_OPTIONS = [
  'Artisan',
  'Barbarian',
  'Carter',
  'Courtesan',
  'Criminal',
  'Dilettante',
  'Entertainer',
  'Farmer',
  'Hunter',
  'Laborer',
  'Merchant',
  'Noble',
  'Nomad',
  'Official',
  'Peasant',
  'Physician',
  'Pilot',
  'Politician',
  'Priest',
  'Sailor',
  'Scholar',
  'Soldier',
  'Spacer',
  'Technician',
  'Thug',
  'Vagabond',
  'Worker',
  'Custom'
];

const DetailsSection = ({ character, setCharacter }) => {
  // Determine if current background is custom or from the list
  const isCustomBackground = character.background && !BACKGROUND_OPTIONS.slice(0, -1).includes(character.background);
  const [selectedBackground, setSelectedBackground] = useState(
    isCustomBackground ? 'Custom' : (character.background || '')
  );
  const [customBackground, setCustomBackground] = useState(
    isCustomBackground ? character.background : ''
  );

  const handleBackgroundChange = (value) => {
    setSelectedBackground(value);
    if (value !== 'Custom') {
      setCustomBackground('');
      setCharacter({...character, background: value});
    } else {
      // If switching to custom, keep the current custom value
      setCharacter({...character, background: customBackground});
    }
  };

  const handleCustomBackgroundChange = (value) => {
    setCustomBackground(value);
    if (selectedBackground === 'Custom') {
      setCharacter({...character, background: value});
    }
  };

  return (
    <div className="details-section">
      <section className="character-details">
        <h3>Character Details</h3>
        <div className="details-grid">
          <div className="detail-item">
            <label>Name:</label>
            <input
              type="text"
              value={character.name}
              onChange={(e) => setCharacter({...character, name: e.target.value})}
              placeholder="Character name"
            />
          </div>
          <div className="detail-item">
            <label>Background:</label>
            <div className="background-selection">
              <select
                value={selectedBackground}
                onChange={(e) => handleBackgroundChange(e.target.value)}
                className="background-select"
              >
                <option value="">Select a background...</option>
                {BACKGROUND_OPTIONS.map(bg => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
              {selectedBackground === 'Custom' && (
                <input
                  type="text"
                  value={customBackground}
                  onChange={(e) => handleCustomBackgroundChange(e.target.value)}
                  placeholder="Enter custom background"
                  className="custom-background-input"
                />
              )}
            </div>
          </div>
          <div className="detail-item">
            <label>Species:</label>
            <input
              type="text"
              value={character.species || ''}
              onChange={(e) => setCharacter({...character, species: e.target.value})}
              placeholder="Character species"
            />
          </div>
          <div className="detail-item">
            <label>Age:</label>
            <input
              type="text"
              value={character.age || ''}
              onChange={(e) => setCharacter({...character, age: e.target.value})}
              placeholder="Character age"
            />
          </div>
        </div>
      </section>

      <section className="physical-features">
        <h3>Physical Features</h3>
        <div className="details-grid">
          <div className="detail-item">
            <label>Height:</label>
            <input
              type="text"
              value={character.height || ''}
              onChange={(e) => setCharacter({...character, height: e.target.value})}
              placeholder="Character height"
            />
          </div>
          <div className="detail-item">
            <label>Weight:</label>
            <input
              type="text"
              value={character.weight || ''}
              onChange={(e) => setCharacter({...character, weight: e.target.value})}
              placeholder="Character weight"
            />
          </div>
          <div className="detail-item">
            <label>Hair:</label>
            <input
              type="text"
              value={character.hair || ''}
              onChange={(e) => setCharacter({...character, hair: e.target.value})}
              placeholder="Hair color/style"
            />
          </div>
          <div className="detail-item">
            <label>Eyes:</label>
            <input
              type="text"
              value={character.eyes || ''}
              onChange={(e) => setCharacter({...character, eyes: e.target.value})}
              placeholder="Eye color"
            />
          </div>
        </div>
      </section>

      <section className="character-description">
        <h3>Description & Notes</h3>
        <div className="description-area">
          <label>Character Description:</label>
          <textarea
            value={character.description || ''}
            onChange={(e) => setCharacter({...character, description: e.target.value})}
            placeholder="Additional details about your character's appearance, personality, or background..."
            rows={4}
          />
        </div>
      </section>
    </div>
  );
};

export default DetailsSection;
