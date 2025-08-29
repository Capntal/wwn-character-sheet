import { useState } from 'react';
import './CharacterSheet.css';
import MainTab from './MainTab';
import SkillsSection from './SkillsSection';
import TabSystem from './TabSystem';
import CombatSection from './CombatSection';
import InventorySection from './InventorySection';
import SpellsSection from './SpellsSection';
import AdvancementSection from './AdvancementSection';
import AttributeRollModal from './AttributeRollModal';
import ClassSection from './ClassSection';
import DetailsSection from './DetailsSection';

const CharacterSheet = () => {
  const [activeTab, setActiveTab] = useState('main');
  const [characterLevel, setCharacterLevel] = useState(1);
  const [isAttributeModalOpen, setIsAttributeModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [character, setCharacter] = useState({
    // Basic Info
    name: '',
    background: '',
    species: '',
    age: '',
    
    // Physical Features
    height: '',
    weight: '',
    hair: '',
    eyes: '',
    description: '',
    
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
    
    // Magic
    spells: [],
  });

  const tabs = [
    {
      id: 'main',
      label: 'Main',
      content: (
        <MainTab 
          character={character}
          setCharacter={setCharacter}
          selectedClass={selectedClass}
          characterLevel={characterLevel}
          setIsAttributeModalOpen={setIsAttributeModalOpen}
        />
      )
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
          skills={character.skills}
          foci={character.foci}
          onSkillsChange={(skills) => setCharacter(prev => ({ ...prev, skills }))}
          onFociChange={(foci) => setCharacter(prev => ({ ...prev, foci }))}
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
          armorClass={character.armorClass}
          hitPoints={character.hitPoints}
          savingThrows={character.savingThrows}
          onArmorClassChange={(ac) => setCharacter(prev => ({ ...prev, armorClass: ac }))}
          onHitPointsChange={(hp) => setCharacter(prev => ({ ...prev, hitPoints: hp }))}
          onSavingThrowsChange={(st) => setCharacter(prev => ({ ...prev, savingThrows: st }))}
        />
      )
    },
    {
      id: 'inventory',
      label: 'Inventory',
      content: (
        <InventorySection
          inventory={character.inventory}
          silver={character.silver}
          onInventoryChange={(inventory) => setCharacter(prev => ({ ...prev, inventory }))}
          onSilverChange={(silver) => setCharacter(prev => ({ ...prev, silver }))}
        />
      )
    },
    {
      id: 'spells',
      label: 'Magic',
      content: (
        <SpellsSection
          spells={character.spells || []}
          selectedClass={selectedClass}
          level={characterLevel}
          wisdom={character.wisdom}
          onSpellsChange={(spells) => setCharacter(prev => ({ ...prev, spells }))}
        />
      )
    },
    {
      id: 'class',
      label: 'Class',
      content: <ClassSection selectedClass={selectedClass} setSelectedClass={setSelectedClass} />
    },
    {
      id: 'advancement',
      label: 'Advancement',
      content: (
        <AdvancementSection 
          level={characterLevel} 
          onLevelChange={setCharacterLevel}
          selectedClass={selectedClass}
          hitPoints={character.hitPoints}
          experience={character.experience}
          onHitPointsChange={(hp) => setCharacter(prev => ({ ...prev, hitPoints: hp }))}
          onExperienceChange={(exp) => setCharacter(prev => ({ ...prev, experience: exp }))}
          constitution={character.constitution}
        />
      )
    },
    {
      id: 'details',
      label: 'Details',
      content: (
        <DetailsSection
          character={character}
          setCharacter={setCharacter}
        />
      )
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
            ...newAttributes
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
