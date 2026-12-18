import { useState } from 'react';
import '../styles/components/sections/ClassSection.css';
import { CLASS_DATA } from '../data/constants';

const ClassSection = ({ selectedClass, setSelectedClass, selectedAdventurerType, setSelectedAdventurerType }) => {

  const adventurerTypes = [
    {
      id: 'warrior-expert',
      name: 'Warrior/Expert',
      description: 'Combines martial prowess with professional skills and expertise.'
    },
    {
      id: 'expert-mage',
      name: 'Expert/Mage',
      description: 'Blends professional competence with arcane magical abilities.'
    },
    {
      id: 'mage-warrior',
      name: 'Mage/Warrior',
      description: 'Merges magical knowledge with combat training and martial skill.'
    },
    {
      id: 'dual-mage',
      name: 'Dual Mage',
      description: 'Focuses on mastering multiple magical traditions and arcane arts.'
    }
  ];

  const basicClasses = [
    {
      id: 'warrior',
      name: 'Warrior',
      description: 'Masters of combat and warfare, trained in the arts of violence and military skill.'
    },
    {
      id: 'expert',
      name: 'Expert',
      description: 'Skilled professionals and talented generalists, excelling through their broad capabilities.'
    },
    {
      id: 'mage',
      name: 'Mage',
      description: 'Wielders of supernatural powers, learned in the arts of magic.'
    },
    {
      id: 'adventurer',
      name: 'Adventurer',
      description: 'Multi-class characters that combine abilities from two different classes.'
    }
  ];

  return (
    <div className="class-section">
      <section className="class-selection">
        <h3>Character Class</h3>
        <div className="class-options">
          {basicClasses.map((classOption) => (
            <div 
              key={classOption.id}
              className={`class-card ${selectedClass === classOption.id ? 'selected' : ''}`}
              onClick={() => setSelectedClass(classOption.id)}
            >
              <div className="class-header">
                <h4>{classOption.name}</h4>
                <input
                  type="radio"
                  name="class"
                  value={classOption.id}
                  checked={selectedClass === classOption.id}
                  onChange={() => setSelectedClass(classOption.id)}
                />
              </div>
              <p className="class-description">{classOption.description}</p>
            </div>
          ))}
        </div>
      </section>

      {selectedClass && selectedClass !== 'adventurer' && (
        <section className="class-details">
          <table className="class-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>Hit Dice</th>
                <th>Attack Bonus</th>
                <th>Foci Picks</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }, (_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{CLASS_DATA[selectedClass].hitDice[i]}</td>
                  <td>{CLASS_DATA[selectedClass].attackBonus[i] >= 0 ? '+' : ''}{CLASS_DATA[selectedClass].attackBonus[i]}</td>
                  <td>{CLASS_DATA[selectedClass].fociPicks[i] || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="class-abilities">
            <h4>Class Abilities</h4>
            <ul>
              {CLASS_DATA[selectedClass].abilities.map((ability, index) => (
                <li key={index}>{ability}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {selectedClass === 'adventurer' && (
        <section className="adventurer-selection">
          <h3>Adventurer Type</h3>
          <div className="adventurer-options">
            {adventurerTypes.map((type) => (
              <div 
                key={type.id}
                className={`class-card ${selectedAdventurerType === type.id ? 'selected' : ''}`}
                onClick={() => setSelectedAdventurerType(type.id)}
              >
                <div className="class-header">
                  <h4>{type.name}</h4>
                  <input
                    type="radio"
                    name="adventurer-type"
                    value={type.id}
                    checked={selectedAdventurerType === type.id}
                    onChange={() => setSelectedAdventurerType(type.id)}
                  />
                </div>
                <p className="class-description">{type.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {selectedAdventurerType && (
        <section className="class-details">
          <table className="class-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>Hit Dice</th>
                <th>Attack Bonus</th>
                <th>Foci Picks</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }, (_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{CLASS_DATA[selectedAdventurerType].hitDice[i]}</td>
                  <td>{CLASS_DATA[selectedAdventurerType].attackBonus[i] >= 0 ? '+' : ''}{CLASS_DATA[selectedAdventurerType].attackBonus[i]}</td>
                  <td>{CLASS_DATA[selectedAdventurerType].fociPicks[i] || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="class-abilities">
            <h4>Class Abilities</h4>
            <ul>
              {CLASS_DATA[selectedAdventurerType].abilities.map((ability, index) => (
                <li key={index}>{ability}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {selectedClass === 'adventurer' && !selectedAdventurerType && (
        <div className="adventurer-note">
          <p>Please select an Adventurer type above to see class progression details.</p>
        </div>
      )}
    </div>
  );
};

export default ClassSection;
