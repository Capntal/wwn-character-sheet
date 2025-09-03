import { useState, useEffect } from 'react';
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
    skillPoints: {
      total: 0,
      used: 0
    },
    
    // Equipment and Resources
    inventory: {
      currency: {
        silver: 0,
        gold: 0,
        other: []
      },
      containers: [
        {
          id: 'readied',
          name: 'Readied Items',
          description: 'Quickly accessible items that count toward Readied encumbrance',
          items: []
        },
        {
          id: 'stowed',
          name: 'Stowed Items',
          description: 'Items in backpack or bags that count toward Stowed encumbrance',
          items: []
        }
      ],
      encumbrance: {
        readiedItems: 0,
        readiedMax: 4,
        stowedItems: 0,
        stowedMax: 10
      }
    },
    experience: 0,
    silver: 0,
    
    // Combat
    combatStats: {
      baseAttackBonus: 0,
      initiative: 0,
      strain: 0,
      maxStrain: 0
    },
    weapons: [{
      name: '',
      damage: '',
      attribute: 'strength',
      shock: {
        damage: '',
        ac: ''
      },
      notes: ''
    }],
    
    // Magic
    magic: {
      magicType: 'none',
      tradition: '',
      spellLevels: {
        1: { known: false, prepared: 0, max: 0 },
        2: { known: false, prepared: 0, max: 0 },
        3: { known: false, prepared: 0, max: 0 },
        4: { known: false, prepared: 0, max: 0 },
        5: { known: false, prepared: 0, max: 0 }
      },
      spells: [],
      arts: []
    },
  });

  // Automatically set magic type based on selected class
  useEffect(() => {
    if (!selectedClass) return; // Don't update if no class is selected

    let newMagicType = 'none';
    
    switch (selectedClass) {
      case 'warrior':
      case 'expert':
        newMagicType = 'none';
        break;
      case 'mage':
        newMagicType = 'full';
        break;
      case 'adventurer':
        // Keep current magic type for adventurer (partial mage option)
        return;
      default:
        newMagicType = 'none';
    }

    // Only update if the magic type is different
    setCharacter(prev => {
      if (prev.magic.magicType !== newMagicType) {
        return {
          ...prev,
          magic: {
            ...prev.magic,
            magicType: newMagicType,
            // Reset spells and arts when changing magic type
            ...(newMagicType === 'none' && {
              spells: [],
              arts: [],
              tradition: ''
            })
          }
        };
      }
      return prev;
    });
  }, [selectedClass]);

  // Automatically calculate skill points based on level
  useEffect(() => {
    const calculateSkillPoints = (level) => {
      // Level 1: 4 points, then +3 points per additional level
      return 4 + ((level - 1) * 3);
    };

    const newTotal = calculateSkillPoints(characterLevel);
    
    setCharacter(prev => {
      if (prev.skillPoints.total !== newTotal) {
        return {
          ...prev,
          skillPoints: {
            ...prev.skillPoints,
            total: newTotal
          }
        };
      }
      return prev;
    });
  }, [characterLevel]);

  // Remove this duplicate function since it's now only used in the useEffect above
  // const calculateBaseAttackBonus = (selectedClass, level) => { ... }

  // Add useEffect to automatically update base attack bonus when class or level changes
  useEffect(() => {
    const calculateBaseAttackBonus = (selectedClass, level) => {
      if (!selectedClass || level < 1) return 0;
      
      // Get the class data - all classes use d6, but with different modifiers
      const classData = {
        warrior: {
          name: 'Warrior',
          hitDie: 'd6',
          hitDieModifier: 2, // d6+2 per level
          attackBonus: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        },
        expert: {
          name: 'Expert', 
          hitDie: 'd6',
          hitDieModifier: 0, // d6+0 per level
          attackBonus: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5]
        },
        mage: {
          name: 'Mage',
          hitDie: 'd6',
          hitDieModifier: -2, // d6-2 per level (minimum 1)
          attackBonus: [0, 0, 0, 0, 1, 1, 1, 1, 1, 2]
        },
        adventurer: {
          name: 'Adventurer',
          hitDie: 'd6',
          hitDieModifier: 1, // d6+1 per level
          attackBonus: [0, 1, 2, 2, 3, 4, 4, 5, 6, 6]
        }
      };

      const classInfo = classData[selectedClass];
      if (!classInfo) return 0;
      
      // Level is 1-based, but array is 0-based
      const bonusIndex = Math.min(level - 1, classInfo.attackBonus.length - 1);
      return classInfo.attackBonus[bonusIndex];
    };

    const newBaseAttackBonus = calculateBaseAttackBonus(selectedClass, characterLevel);
    
    // Only update if the value has actually changed
    if (character.combatStats.baseAttackBonus !== newBaseAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          baseAttackBonus: newBaseAttackBonus
        }
      }));
    }
  }, [selectedClass, characterLevel]);

  // Add useEffect to automatically update initiative based on dexterity modifier
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newInitiative = getModifier(character.dexterity);
    
    // Only update if the value has actually changed
    if (character.combatStats.initiative !== newInitiative) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          initiative: newInitiative
        }
      }));
    }
  }, [character.dexterity]);

  // Add the missing callback functions
  const handleCombatStatsChange = (newCombatStats) => {
    setCharacter(prev => ({
      ...prev,
      combatStats: newCombatStats
    }));
  };

  const handleWeaponsChange = (newWeapons) => {
    setCharacter(prev => ({
      ...prev,
      weapons: newWeapons
    }));
  };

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
          skillPoints={character.skillPoints}
          characterLevel={characterLevel}
          onSkillsChange={(skills) => setCharacter(prev => ({ ...prev, skills }))}
          onFociChange={(foci) => setCharacter(prev => ({ ...prev, foci }))}
          onSkillPointsChange={(skillPoints) => setCharacter(prev => ({ ...prev, skillPoints }))}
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
          combatStats={character.combatStats}
          weapons={character.weapons}
          onCombatStatsChange={handleCombatStatsChange}
          onWeaponsChange={handleWeaponsChange}
          selectedClass={selectedClass}
          characterLevel={characterLevel}
        />
      )
    },
    {
      id: 'inventory',
      label: 'Inventory',
      content: (
        <InventorySection
          inventory={character.inventory}
          onInventoryChange={(inventory) => setCharacter(prev => ({ ...prev, inventory }))}
        />
      )
    },
    {
      id: 'spells',
      label: 'Magic',
      content: (
        <SpellsSection
          magic={character.magic}
          selectedClass={selectedClass}
          level={characterLevel}
          wisdom={character.wisdom}
          onMagicChange={(magic) => setCharacter(prev => ({ ...prev, magic }))}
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
