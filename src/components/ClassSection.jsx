import { useState } from 'react';
import './ClassSection.css';

const ClassSection = ({ selectedClass, setSelectedClass }) => {

  const classCharts = {
    warrior: {
      hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6+${(i + 1) * 2}`),
      attackBonus: Array.from({ length: 10 }, (_, i) => `+${i + 1}`),
      fociPicks: Array.from({ length: 10 }, (_, i) => {
        if (i === 0) return '1 Any, +1 Warrior';
        if ([1, 4, 6, 9].includes(i)) return '+1 Any';
        return '';
      }),
      abilities: ['Killing Blow', "Veteran's Luck"]
    },
    expert: {
      hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6`),
      attackBonus: ['+0', '+1', '+1', '+2', '+2', '+3', '+3', '+4', '+4', '+5'],
      fociPicks: Array.from({ length: 10 }, (_, i) => {
        if (i === 0) return '1 Any, +1 Expert';
        if ([1, 4, 6, 9].includes(i)) return '+1 Any';
        return '';
      }),
      abilities: ['Masterful Expertise', 'Quick Learner']
    },
    mage: {
      hitDice: Array.from({ length: 10 }, (_, i) => `${i + 1}d6-${i + 1}`),
      attackBonus: ['+0', '+0', '+0', '+0', '+1', '+1', '+1', '+1', '+1', '+2'],
      fociPicks: Array.from({ length: 10 }, (_, i) => {
        if (i === 0) return '1 Any';
        if ([1, 4, 6, 9].includes(i)) return '+1 Any';
        return '';
      }),
      abilities: ['Arcane Tradition']
    }
  };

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
      description: 'A blank slate for future implementation of mixed-class options.'
    }
  ];

  return (
    <div className="class-section">
      <div className="class-selection">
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
      </div>

      {selectedClass && selectedClass !== 'adventurer' && (
        <div className="class-details">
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
                  <td>{classCharts[selectedClass].hitDice[i]}</td>
                  <td>{classCharts[selectedClass].attackBonus[i]}</td>
                  <td>{classCharts[selectedClass].fociPicks[i] || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="class-abilities">
            <h4>Class Abilities</h4>
            <ul>
              {classCharts[selectedClass].abilities.map((ability, index) => (
                <li key={index}>{ability}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {selectedClass === 'adventurer' && (
        <div className="adventurer-note">
          <p>Adventurer class options will be implemented in a future update.</p>
        </div>
      )}
    </div>
  );
};

export default ClassSection;
