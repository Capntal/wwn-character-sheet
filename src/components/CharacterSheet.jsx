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
  const [selectedAdventurerType, setSelectedAdventurerType] = useState('');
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
      used: 0,
      quickLearnerTotal: 0,
      quickLearnerUsed: 0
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
        },
        {
          id: 'property',
          name: 'Other Property',
          description: 'Property, vehicles, animals, and assets that do not affect encumbrance',
          items: []
        }
      ],
      encumbrance: {
        readiedItems: 0,
        readiedMax: 5, // Will be updated by useEffect based on Strength
        stowedItems: 0,
        stowedMax: 10  // Will be updated by useEffect based on Strength
      }
    },
    experience: 0,
    silver: 0,
    
    // Combat
    combatStats: {
      baseAttackBonus: 0,
      meleeAttackBonus: 0,
      rangedAttackBonus: 0,
      initiative: 0,
      strain: 0,
      maxStrain: 0,
      damage: 0,
      armorClass: 10,
      armorBonus: 0,
      shieldBonus: 0,
      otherACBonus: 0,
      physicalSave: 16,
      evasionSave: 16,
      mentalSave: 16,
      luckSave: 16,
      // Armor sync fields
      calculatedArmorBonus: 0,
      calculatedShieldBonus: 0,
      equippedArmor: [],
      equippedShields: [],
      manualArmorOverride: false,
      manualShieldOverride: false
    },
    weapons: [{
      name: '',
      damage: '',
      attribute: 'strength',
      combatSkill: 'Punch',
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

  // Automatically set magic type based on selected class and adventurer type
  useEffect(() => {
    if (!selectedClass) return; // Don't update if no class is selected

    // Clear adventurer type if not adventurer class
    if (selectedClass !== 'adventurer' && selectedAdventurerType) {
      setSelectedAdventurerType('');
    }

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
        // Handle adventurer sub-classes
        switch (selectedAdventurerType) {
          case 'warrior-expert':
            newMagicType = 'none';
            break;
          case 'expert-mage':
          case 'mage-warrior':
            newMagicType = 'partial';
            break;
          case 'dual-mage':
            newMagicType = 'full';
            break;
          default:
            // Don't update if no adventurer type is selected yet
            return;
        }
        break;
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
  }, [selectedClass, selectedAdventurerType]);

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
    const calculateBaseAttackBonus = (selectedClass, selectedAdventurerType, level) => {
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
        'warrior-expert': {
          name: 'Warrior/Expert',
          hitDie: 'd6',
          hitDieModifier: 2,
          attackBonus: [1, 2, 2, 3, 4, 5, 5, 6, 6, 7]
        },
        'expert-mage': {
          name: 'Expert/Mage',
          hitDie: 'd6',
          hitDieModifier: 0,
          attackBonus: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5]
        },
        'mage-warrior': {
          name: 'Mage/Warrior',
          hitDie: 'd6',
          hitDieModifier: 2,
          attackBonus: [1, 2, 2, 3, 4, 5, 5, 6, 6, 7]
        },
        'dual-mage': {
          name: 'Dual Mage',
          hitDie: 'd6',
          hitDieModifier: -2,
          attackBonus: [0, 0, 0, 0, 1, 1, 1, 1, 1, 2]
        }
      };

      // For adventurer class, use the sub-class data
      let classKey = selectedClass;
      if (selectedClass === 'adventurer' && selectedAdventurerType) {
        classKey = selectedAdventurerType;
      }

      const classInfo = classData[classKey];
      if (!classInfo) return 0;
      
      // Level is 1-based, but array is 0-based
      const bonusIndex = Math.min(level - 1, classInfo.attackBonus.length - 1);
      return classInfo.attackBonus[bonusIndex];
    };

    const newBaseAttackBonus = calculateBaseAttackBonus(selectedClass, selectedAdventurerType, characterLevel);
    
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
  }, [selectedClass, selectedAdventurerType, characterLevel]);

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

  // Add useEffect to automatically update melee attack bonus
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newMeleeAttackBonus = character.combatStats.baseAttackBonus + getModifier(character.strength);
    
    // Only update if the value has actually changed
    if (character.combatStats.meleeAttackBonus !== newMeleeAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          meleeAttackBonus: newMeleeAttackBonus
        }
      }));
    }
  }, [character.combatStats.baseAttackBonus, character.strength]);

  // Add useEffect to automatically update ranged attack bonus
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const newRangedAttackBonus = character.combatStats.baseAttackBonus + getModifier(character.dexterity);
    
    // Only update if the value has actually changed
    if (character.combatStats.rangedAttackBonus !== newRangedAttackBonus) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          rangedAttackBonus: newRangedAttackBonus
        }
      }));
    }
  }, [character.combatStats.baseAttackBonus, character.dexterity]);

  // Add useEffect to automatically update saving throws
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const strMod = getModifier(character.strength);
    const dexMod = getModifier(character.dexterity);
    const conMod = getModifier(character.constitution);
    const intMod = getModifier(character.intelligence);
    const wisMod = getModifier(character.wisdom);

    const newPhysicalSave = 16 - characterLevel - Math.max(strMod, conMod);
    const newEvasionSave = 16 - characterLevel - Math.max(dexMod, intMod);
    const newMentalSave = 16 - characterLevel - Math.max(wisMod, conMod);
    const newLuckSave = 16 - characterLevel;

    if (character.combatStats.physicalSave !== newPhysicalSave ||
        character.combatStats.evasionSave !== newEvasionSave ||
        character.combatStats.mentalSave !== newMentalSave ||
        character.combatStats.luckSave !== newLuckSave) {
      
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          physicalSave: newPhysicalSave,
          evasionSave: newEvasionSave,
          mentalSave: newMentalSave,
          luckSave: newLuckSave
        }
      }));
    }
  }, [characterLevel, character.strength, character.dexterity, character.constitution, character.intelligence, character.wisdom]);

  // Add useEffect to automatically update max system strain based on constitution
  useEffect(() => {
    const newMaxStrain = character.constitution;
    
    // Only update if the value has actually changed
    if (character.combatStats.maxStrain !== newMaxStrain) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          maxStrain: newMaxStrain
        }
      }));
    }
  }, [character.constitution]);

  // Add useEffect to automatically update armor class
  useEffect(() => {
    const getModifier = (value) => {
      if (value <= 3) return -2;
      if (value <= 7) return -1;
      if (value <= 13) return 0;
      if (value <= 17) return 1;
      return 2;
    };

    const dexModifier = getModifier(character.dexterity);
    
    // AC = 10 (base) + DEX modifier + armor bonus + shield bonus + other bonuses
    const newArmorClass = 10 + dexModifier + 
                         character.combatStats.armorBonus + 
                         character.combatStats.shieldBonus + 
                         character.combatStats.otherACBonus;
    
    // Only update if the value has actually changed
    if (character.combatStats.armorClass !== newArmorClass) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          armorClass: newArmorClass
        }
      }));
    }
  }, [character.dexterity, character.combatStats.armorBonus, character.combatStats.shieldBonus, character.combatStats.otherACBonus]);

  // Add useEffect to automatically update encumbrance limits based on Strength
  useEffect(() => {
    // WWN Encumbrance Rules:
    // Readied: Half of Strength score (rounded down)
    // Stowed: Full Strength score
    const newReadiedMax = Math.floor(character.strength / 2);
    const newStowedMax = character.strength;
    
    // Only update if the values have actually changed
    if (character.inventory.encumbrance.readiedMax !== newReadiedMax || 
        character.inventory.encumbrance.stowedMax !== newStowedMax) {
      setCharacter(prevChar => ({
        ...prevChar,
        inventory: {
          ...prevChar.inventory,
          encumbrance: {
            ...prevChar.inventory.encumbrance,
            readiedMax: newReadiedMax,
            stowedMax: newStowedMax
          }
        }
      }));
    }
  }, [character.strength]);

  // Add useEffect to sync weapons from inventory to combat section
  useEffect(() => {
    const inventoryWeapons = character.inventory.containers
      .flatMap(container => container.items)
      .filter(item => item.type === 'weapons');

    // Create combat weapons from inventory weapons
    const combatWeaponsFromInventory = inventoryWeapons.map(invWeapon => ({
      name: invWeapon.name,
      damage: invWeapon.damage || '',
      attribute: invWeapon.attribute || 'strength',
      combatSkill: invWeapon.combatSkill || 'Punch',
      shock: {
        damage: invWeapon.shock?.damage || '',
        ac: invWeapon.shock?.ac || ''
      },
      notes: invWeapon.notes || '',
      inventoryId: invWeapon.id, // Link to inventory item
      source: 'inventory'
    }));

    // Get manually added weapons (those without inventoryId)
    const manualWeapons = character.weapons.filter(weapon => !weapon.inventoryId);

    // Combine inventory weapons with manual weapons
    const allWeapons = [...combatWeaponsFromInventory, ...manualWeapons];

    // Only update if the weapons have actually changed
    if (JSON.stringify(character.weapons) !== JSON.stringify(allWeapons)) {
      setCharacter(prevChar => ({
        ...prevChar,
        weapons: allWeapons
      }));
    }
  }, [character.inventory.containers]);

  // Add useEffect to sync armor from inventory to combat stats
  useEffect(() => {
    const inventoryArmor = character.inventory.containers
      .flatMap(container => container.items)
      .filter(item => item.type === 'armor');

    // Calculate armor and shield bonuses from inventory
    let calculatedArmorBonus = 0;
    let calculatedShieldBonus = 0;
    const equippedArmor = [];
    const equippedShields = [];

    inventoryArmor.forEach(armor => {
      if (armor.name.toLowerCase().includes('shield')) {
        // Handle shields
        const shieldAC = armor.armorClass || armor.ac;
        if (shieldAC) {
          const acValue = parseInt(shieldAC.toString().replace(/\+/, '')) || 0;
          calculatedShieldBonus = Math.max(calculatedShieldBonus, acValue);
          equippedShields.push(armor.name);
        }
      } else {
        // Handle armor
        const armorAC = armor.armorClass || armor.ac;
        if (armorAC) {
          const acValue = parseInt(armorAC.toString()) || 0;
          // For armor, we want the AC - 10 to get the bonus (AC 15 = +5 bonus)
          const armorBonus = Math.max(0, acValue - 10);
          calculatedArmorBonus = Math.max(calculatedArmorBonus, armorBonus);
          equippedArmor.push(armor.name);
        }
      }
    });

    // Check if we need to update combat stats
    const needsUpdate = 
      character.combatStats.calculatedArmorBonus !== calculatedArmorBonus ||
      character.combatStats.calculatedShieldBonus !== calculatedShieldBonus ||
      JSON.stringify(character.combatStats.equippedArmor || []) !== JSON.stringify(equippedArmor) ||
      JSON.stringify(character.combatStats.equippedShields || []) !== JSON.stringify(equippedShields);

    if (needsUpdate) {
      setCharacter(prevChar => ({
        ...prevChar,
        combatStats: {
          ...prevChar.combatStats,
          calculatedArmorBonus,
          calculatedShieldBonus,
          equippedArmor,
          equippedShields,
          // If user hasn't manually set armor/shield bonus, use calculated values
          armorBonus: prevChar.combatStats.manualArmorOverride ? prevChar.combatStats.armorBonus : calculatedArmorBonus,
          shieldBonus: prevChar.combatStats.manualShieldOverride ? prevChar.combatStats.shieldBonus : calculatedShieldBonus
        }
      }));
    }
  }, [character.inventory.containers]);

  // Add the missing callback functions
  const handleCombatStatsChange = (newCombatStats) => {
    setCharacter(prev => ({
      ...prev,
      combatStats: newCombatStats
    }));
  };

  const handleWeaponsChange = (newWeapons) => {
    // Update weapons in combat section
    setCharacter(prev => ({
      ...prev,
      weapons: newWeapons
    }));

    // Also update corresponding inventory items for inventory-linked weapons
    const updatedContainers = character.inventory.containers.map(container => ({
      ...container,
      items: container.items.map(item => {
        if (item.type === 'weapons') {
          // Find corresponding combat weapon
          const combatWeapon = newWeapons.find(w => w.inventoryId === item.id);
          if (combatWeapon) {
            // Update inventory item with combat weapon changes
            return {
              ...item,
              damage: combatWeapon.damage,
              attribute: combatWeapon.attribute,
              combatSkill: combatWeapon.combatSkill,
              shock: combatWeapon.shock,
              notes: combatWeapon.notes
            };
          }
        }
        return item;
      })
    }));

    // Update inventory if any changes were made
    if (JSON.stringify(updatedContainers) !== JSON.stringify(character.inventory.containers)) {
      setCharacter(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          containers: updatedContainers
        }
      }));
    }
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
          selectedAdventurerType={selectedAdventurerType}
          characterLevel={characterLevel}
          foci={character.foci}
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
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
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
          hitPoints={character.hitPoints}
          skills={character.skills}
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
          selectedAdventurerType={selectedAdventurerType}
          level={characterLevel}
          wisdom={character.wisdom}
          onMagicChange={(magic) => setCharacter(prev => ({ ...prev, magic }))}
        />
      )
    },
    {
      id: 'class',
      label: 'Class',
      content: <ClassSection 
        selectedClass={selectedClass} 
        setSelectedClass={setSelectedClass}
        selectedAdventurerType={selectedAdventurerType}
        setSelectedAdventurerType={setSelectedAdventurerType}
      />
    },
    {
      id: 'advancement',
      label: 'Advancement',
      content: (
        <AdvancementSection 
          level={characterLevel} 
          onLevelChange={setCharacterLevel}
          selectedClass={selectedClass}
          selectedAdventurerType={selectedAdventurerType}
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
