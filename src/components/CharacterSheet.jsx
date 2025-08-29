import { useState } from 'react';
import './CharacterSheet.css';
import SkillsSection from './SkillsSection';
import TabSystem from './TabSystem';
import CombatSection from './CombatSection';
import InventorySection from './InventorySection';
import SpellsSection from './SpellsSection';
import AdvancementSection from './AdvancementSection';
import AttributeRollModal from './AttributeRollModal';
import ClassSection from './ClassSection';

const CharacterSheet = () => {
  const [activeTab, setActiveTab] = useState('main');
  const [characterLevel, setCharacterLevel] = useState(1);
  const [isAttributeModalOpen, setIsAttributeModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [character, setCharacter] = useState({
    // Basic Info
    name: '',
    background: '',
    
    // Attributes
    strength: 10,
    dexterity: 10,
    constitution: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10,
    
    // Core Stats
    hitPoints: 0,
    armorClass: 10,
    savingThrows: {
      physical: 15,
      evasion: 15,
      mental: 15,
    },
    
    // Skills and Foci
    skills: [],
    foci: [],
    
    // Equipment and Resources
    inventory: [],
    experience: 0,
    silver: 0,
  });

  const MainTab = () => (
    <>
      <section className="basic-info">
        <h3>Basic Information</h3>
        <div className="info-grid">
          <div>
            <label>Name:</label>
            <input
              type="text"
              value={character.name}
              onChange={(e) => setCharacter({...character, name: e.target.value})}
            />
          </div>
          <div>
            <label>Class:</label>
            <span className="class-display">{selectedClass ? selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1) : 'None Selected'}</span>
          </div>
          <div>
            <label>Background:</label>
            <input
              type="text"
              value={character.background}
              onChange={(e) => setCharacter({...character, background: e.target.value})}
            />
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
            const modifier = (() => {
              if (attrValue <= 3) return -2;
              if (attrValue <= 7) return -1;
              if (attrValue <= 13) return 0;
              if (attrValue <= 17) return 1;
              return 2;
            })();
            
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

      <section className="core-stats">
        <h3>Core Stats</h3>
        <div className="stats-grid">
          <div>
            <label>Hit Points:</label>
            <input
              type="number"
              value={character.hitPoints}
              onChange={(e) => setCharacter({...character, hitPoints: parseInt(e.target.value)})}
            />
          </div>
          <div>
            <label>Armor Class:</label>
            <input
              type="number"
              value={character.armorClass}
              onChange={(e) => setCharacter({...character, armorClass: parseInt(e.target.value)})}
            />
          </div>
        </div>
        
        <div className="saving-throws">
          <h4>Saving Throws</h4>
          <div className="saves-grid">
            {Object.entries(character.savingThrows).map(([save, value]) => (
              <div key={save}>
                <label>{save.charAt(0).toUpperCase() + save.slice(1)}:</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setCharacter({
                    ...character,
                    savingThrows: {
                      ...character.savingThrows,
                      [save]: parseInt(e.target.value)
                    }
                  })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const tabs = [
    {
      id: 'main',
      label: 'Main',
      content: <MainTab />
    },
    {
      id: 'skills',
      label: 'Skills & Foci',
      content: (
        <SkillsSection 
          attributes={{
            strength: character.strength,
            dexterity: character.dexterity,
            constitution: character.constitution,
            intelligence: character.intelligence,
            wisdom: character.wisdom,
            charisma: character.charisma
          }}
        />
      )
    },
    {
      id: 'combat',
      label: 'Combat',
      content: (
        <CombatSection
          attributes={{
            strength: character.strength,
            dexterity: character.dexterity,
            constitution: character.constitution,
            intelligence: character.intelligence,
            wisdom: character.wisdom,
            charisma: character.charisma
          }}
        />
      )
    },
    {
      id: 'inventory',
      label: 'Inventory',
      content: <InventorySection />
    },
    {
      id: 'spells',
      label: 'Magic',
      content: <SpellsSection />
    },
    {
      id: 'class',
      label: 'Class',
      content: <ClassSection selectedClass={selectedClass} setSelectedClass={setSelectedClass} />
    },
    {
      id: 'advancement',
      label: 'Advancement',
      content: <AdvancementSection 
        level={characterLevel} 
        onLevelChange={setCharacterLevel}
        selectedClass={selectedClass}
        hitPoints={character.hitPoints}
        onHitPointsChange={(hp) => setCharacter({...character, hitPoints: hp})}
        constitution={character.constitution}
      />
    }
  ];

  return (
    <div className="character-sheet">
      <h2>WWN Character Sheet</h2>
      <TabSystem
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <AttributeRollModal
        isOpen={isAttributeModalOpen}
        onClose={() => setIsAttributeModalOpen(false)}
        onSave={(newAttributes) => {
          setCharacter({
            ...character,
            strength: newAttributes.strength,
            dexterity: newAttributes.dexterity,
            constitution: newAttributes.constitution,
            intelligence: newAttributes.intelligence,
            wisdom: newAttributes.wisdom,
            charisma: newAttributes.charisma
          });
        }}
        currentAttributes={{
          strength: character.strength,
          dexterity: character.dexterity,
          constitution: character.constitution,
          intelligence: character.intelligence,
          wisdom: character.wisdom,
          charisma: character.charisma
        }}
      />
    </div>
  );
};

export default CharacterSheet;
