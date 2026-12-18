import { useMemo, useEffect, useState } from 'react';
import '../styles/components/sections/SpellsSection.css';
import SpellModal from './SpellModal';
import ArtModal from './ArtModal';
import { 
  MAGIC_TYPES, 
  getMagicTypeFromClass, 
  MAGICAL_TRADITIONS, 
  getAvailableTraditions,
  getAvailablePartialTraditions,
  calculateMaxEffort,
  calculateTraditionEffort,
  calculateDualTraditionEffort,
  EFFORT_COMMITMENT_TYPES,
  TRADITION_TYPES,
  applyTraditionBonusSkills,
  removeTraditionBonusSkills,
  getSelectedTraditionIds,
  NON_COMBAT_SKILLS
} from '../data/constants';

const SpellsSection = ({ magic, selectedClass, selectedAdventurerType, level, wisdom, character, onMagicChange, onAutomaticMagicChange, onSkillsChange }) => {
  
  // Modal state management
  const [isSpellModalOpen, setIsSpellModalOpen] = useState(false);
  const [isArtModalOpen, setIsArtModalOpen] = useState(false);
  const [editingSpell, setEditingSpell] = useState(null);
  const [editingArt, setEditingArt] = useState(null);
  
  // State for tradition bonus skills (for Vowed tradition)
  const [traditionBonusSkills, setTraditionBonusSkills] = useState(magic.traditionBonusSkills || {});
  
  // Helper function to get tradition IDs for spell library filtering
  const getCurrentTraditionIds = () => {
    const traditions = [];
    
    if (magic.magicType === 'full' && magic.traditionMode === 'dual') {
      // Dual traditions
      if (magic.dualTraditions?.first) {
        traditions.push(magic.dualTraditions.first);
      }
      if (magic.dualTraditions?.second) {
        traditions.push(magic.dualTraditions.second);
      }
    } else if (magic.tradition) {
      // Single tradition
      traditions.push(magic.tradition);
    }
    
    return traditions;
  };
  const getEffortSkillName = (tradition) => {
    if (tradition.effortSkill === 'selectable') {
      return magic.traditionSkills?.[tradition.id] || 'Magic (select skill)';
    }
    return tradition.effortSkill;
  };

  // Helper function to handle effort commitment changes
  const handleEffortCommitment = (commitmentType, value, traditionId = null) => {
    const numValue = parseInt(value) || 0;
    
    if (traditionId) {
      // Dual tradition effort commitment
      const tradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === traditionId);
      if (!tradition) return;
      
      // Get current effort pools
      const effortPools = typeof currentEffort === 'object' ? currentEffort : {};
      const currentPool = effortPools[traditionId];
      if (!currentPool) return;
      
      // Calculate current total committed for this tradition
      const currentCommitted = (currentPool.committed?.scene || 0) + 
                              (currentPool.committed?.day || 0) + 
                              (currentPool.committed?.indefinite || 0);
      
      // Calculate what the new total would be
      const otherCommitted = currentCommitted - (currentPool.committed?.[commitmentType] || 0);
      const newTotal = otherCommitted + numValue;
      
      // Prevent over-commitment
      if (newTotal > currentPool.max) return;
      
      // Update dual tradition effort
      onMagicChange({
        ...magic,
        dualEffortPools: {
          ...magic.dualEffortPools,
          [traditionId]: {
            ...currentPool,
            committed: {
              ...currentPool.committed,
              [commitmentType]: numValue
            }
          }
        }
      });
    } else {
      // Single tradition effort commitment
      const maxEffort = typeof currentEffort === 'number' ? currentEffort : 0;
      
      // Calculate current total committed
      const currentCommitted = (magic.effort?.committed?.scene || 0) + 
                              (magic.effort?.committed?.day || 0) + 
                              (magic.effort?.committed?.indefinite || 0);
      
      // Calculate what the new total would be
      const otherCommitted = currentCommitted - (magic.effort?.committed?.[commitmentType] || 0);
      const newTotal = otherCommitted + numValue;
      
      // Prevent over-commitment
      if (newTotal > maxEffort) return;
      
      // Update single tradition effort
      onMagicChange({
        ...magic,
        effort: {
          ...magic.effort,
          committed: {
            ...magic.effort?.committed,
            [commitmentType]: numValue
          }
        }
      });
    }
  };
  
  // Calculate current effort based on character stats
  const currentEffort = useMemo(() => {
    if (!character || magic.magicType === 'none') return 0;
    
    // Handle dual traditions for full mages
    if (magic.magicType === 'full' && magic.traditionMode === 'dual' && 
        magic.dualTraditions?.first && magic.dualTraditions?.second) {
      const firstTradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === magic.dualTraditions.first);
      const secondTradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === magic.dualTraditions.second);
      
      if (firstTradition && secondTradition) {
        return calculateDualTraditionEffort(character, [firstTradition, secondTradition], magic.traditionSkills);
      }
    }
    
    // Single tradition effort calculation
    if (magic.tradition) {
      const tradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === magic.tradition);
      if (tradition) {
        return calculateTraditionEffort(
          character, 
          magic.magicType, 
          tradition, 
          magic.traditionSkills?.[tradition.id]
        );
      }
    }
    
    // Fallback to legacy calculation if no tradition selected
    return calculateMaxEffort(character, magic.magicType);
  }, [character, magic.magicType, magic.traditionMode, magic.dualTraditions, magic.tradition, magic.traditionSkills]);

  // Auto-initialize dual effort pools when dual traditions are selected
  useEffect(() => {
    if (magic.magicType === 'full' && magic.traditionMode === 'dual' && 
        magic.dualTraditions?.first && magic.dualTraditions?.second) {
      
      const firstTradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === magic.dualTraditions.first);
      const secondTradition = Object.values(MAGICAL_TRADITIONS).find(t => t.id === magic.dualTraditions.second);
      
      if (firstTradition && secondTradition && 
          (!magic.dualEffortPools?.[firstTradition.id] || !magic.dualEffortPools?.[secondTradition.id])) {
        
        const freshPools = calculateDualTraditionEffort(character, [firstTradition, secondTradition], magic.traditionSkills);
        
        onAutomaticMagicChange({
          ...magic,
          dualEffortPools: {
            ...magic.dualEffortPools,
            ...freshPools
          }
        });
      }
    }
  }, [magic.dualTraditions, magic.magicType, magic.traditionMode, character, magic.traditionSkills]);

  // Sync tradition bonus skills state with magic state
  useEffect(() => {
    if (magic.traditionBonusSkills && Object.keys(magic.traditionBonusSkills).length > 0) {
      setTraditionBonusSkills(magic.traditionBonusSkills);
    }
  }, [magic.traditionBonusSkills]);
  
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
    // Get previous and new tradition selections
    const previousTraditions = getSelectedTraditionIds(magic);
    
    const newMagic = {
      ...magic,
      tradition: value
    };
    
    const newTraditions = getSelectedTraditionIds(newMagic);
    
    // Handle tradition bonus skills
    if (onSkillsChange && character.skills) {
      // Remove bonus skills from traditions no longer selected
      const removedTraditions = previousTraditions.filter(id => !newTraditions.includes(id));
      let updatedSkills = character.skills;
      
      if (removedTraditions.length > 0) {
        updatedSkills = removeTraditionBonusSkills(updatedSkills, removedTraditions, traditionBonusSkills);
      }
      
      // Add bonus skills for newly selected traditions
      const addedTraditions = newTraditions.filter(id => !previousTraditions.includes(id));
      if (addedTraditions.length > 0) {
        updatedSkills = applyTraditionBonusSkills(updatedSkills, addedTraditions, traditionBonusSkills);
      }
      
      // Update skills if they changed
      if (updatedSkills !== character.skills) {
        onSkillsChange(updatedSkills);
      }
    }
    
    onMagicChange(newMagic);
  };

  const updateDualTraditionFirst = (value) => {
    // Get previous and new tradition selections
    const previousTraditions = getSelectedTraditionIds(magic);
    
    const newMagic = {
      ...magic,
      dualTraditions: {
        ...magic.dualTraditions,
        first: value
      }
    };
    
    const newTraditions = getSelectedTraditionIds(newMagic);
    
    // Handle tradition bonus skills
    if (onSkillsChange && character.skills) {
      // Remove bonus skills from traditions no longer selected
      const removedTraditions = previousTraditions.filter(id => !newTraditions.includes(id));
      let updatedSkills = character.skills;
      
      if (removedTraditions.length > 0) {
        updatedSkills = removeTraditionBonusSkills(updatedSkills, removedTraditions, traditionBonusSkills);
      }
      
      // Add bonus skills for newly selected traditions
      const addedTraditions = newTraditions.filter(id => !previousTraditions.includes(id));
      if (addedTraditions.length > 0) {
        updatedSkills = applyTraditionBonusSkills(updatedSkills, addedTraditions, traditionBonusSkills);
      }
      
      // Update skills if they changed
      if (updatedSkills !== character.skills) {
        onSkillsChange(updatedSkills);
      }
    }
    
    onMagicChange(newMagic);
  };

  const updateDualTraditionSecond = (value) => {
    // Get previous and new tradition selections
    const previousTraditions = getSelectedTraditionIds(magic);
    
    const newMagic = {
      ...magic,
      dualTraditions: {
        ...magic.dualTraditions,
        second: value
      }
    };
    
    const newTraditions = getSelectedTraditionIds(newMagic);
    
    // Handle tradition bonus skills
    if (onSkillsChange && character.skills) {
      // Remove bonus skills from traditions no longer selected
      const removedTraditions = previousTraditions.filter(id => !newTraditions.includes(id));
      let updatedSkills = character.skills;
      
      if (removedTraditions.length > 0) {
        updatedSkills = removeTraditionBonusSkills(updatedSkills, removedTraditions, traditionBonusSkills);
      }
      
      // Add bonus skills for newly selected traditions
      const addedTraditions = newTraditions.filter(id => !previousTraditions.includes(id));
      if (addedTraditions.length > 0) {
        updatedSkills = applyTraditionBonusSkills(updatedSkills, addedTraditions, traditionBonusSkills);
      }
      
      // Update skills if they changed
      if (updatedSkills !== character.skills) {
        onSkillsChange(updatedSkills);
      }
    }
    
    onMagicChange(newMagic);
  };

  const updateTraditionBonusSkill = (traditionId, skillName) => {
    const newTraditionBonusSkills = {
      ...traditionBonusSkills,
      [traditionId]: skillName
    };
    
    setTraditionBonusSkills(newTraditionBonusSkills);
    
    // Update the magic state to persist this choice
    onMagicChange({
      ...magic,
      traditionBonusSkills: newTraditionBonusSkills
    });
    
    // Apply the bonus skill change immediately
    if (onSkillsChange && character.skills) {
      // Remove the old bonus skill if there was one
      let updatedSkills = character.skills;
      const oldSkill = traditionBonusSkills[traditionId];
      if (oldSkill) {
        updatedSkills = removeTraditionBonusSkills(updatedSkills, [traditionId], { [traditionId]: oldSkill });
      }
      
      // Add the new bonus skill
      if (skillName) {
        updatedSkills = applyTraditionBonusSkills(updatedSkills, [traditionId], { [traditionId]: skillName });
      }
      
      onSkillsChange(updatedSkills);
    }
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

  // Calculate spell preparation values based on tradition, magic type, and level
  const getSpellPreparationData = () => {
    const characterLevel = level || 1;
    
    // Get current traditions
    let traditions = [];
    if (magic.magicType === 'full' && magic.traditionMode === 'dual') {
      if (magic.dualTraditions?.first) traditions.push(magic.dualTraditions.first);
      if (magic.dualTraditions?.second) traditions.push(magic.dualTraditions.second);
    } else if (magic.tradition) {
      traditions.push(magic.tradition);
    }
    
    if (traditions.length === 0) return null;
    
    // Determine if this is a dual partial mage situation
    const isDualPartialMage = magic.magicType === 'full' && magic.traditionMode === 'dual' && traditions.length === 2;
    
    // Get the appropriate progression data
    let spellData = null;
    
    if (isDualPartialMage) {
      // Use dual partial mage progression
      const progressions = {
        1: { maxLevel: 1, castsPerDay: 1, prepared: 3 },
        2: { maxLevel: 1, castsPerDay: 1, prepared: 4 },
        3: { maxLevel: 1, castsPerDay: 2, prepared: 5 },
        4: { maxLevel: 2, castsPerDay: 2, prepared: 6 },
        5: { maxLevel: 2, castsPerDay: 2, prepared: 8 },
        6: { maxLevel: 2, castsPerDay: 3, prepared: 9 },
        7: { maxLevel: 3, castsPerDay: 3, prepared: 10 },
        8: { maxLevel: 3, castsPerDay: 4, prepared: 12 },
        9: { maxLevel: 3, castsPerDay: 4, prepared: 13 },
        10: { maxLevel: 4, castsPerDay: 5, prepared: 15 }
      };
      spellData = progressions[characterLevel] || progressions[1];
    } else {
      // Single tradition - get the specific progression
      const traditionId = traditions[0];
      
      // Define all progressions
      const progressions = {
        // Full High Mage
        'high-mage-full': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 2 },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 3 },
          3: { maxLevel: 2, castsPerDay: 2, prepared: 4, arts: 3 },
          4: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 4 },
          5: { maxLevel: 3, castsPerDay: 3, prepared: 6, arts: 4 },
          6: { maxLevel: 3, castsPerDay: 3, prepared: 7, arts: 5 },
          7: { maxLevel: 4, castsPerDay: 4, prepared: 8, arts: 5 },
          8: { maxLevel: 4, castsPerDay: 4, prepared: 9, arts: 6 },
          9: { maxLevel: 5, castsPerDay: 5, prepared: 10, arts: 6 },
          10: { maxLevel: 5, castsPerDay: 6, prepared: 12, arts: 7 }
        },
        // Partial High Mage
        'high-mage-partial': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 2, arts: 1 },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 2 },
          3: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 3 },
          4: { maxLevel: 1, castsPerDay: 2, prepared: 4, arts: 3 },
          5: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 3 },
          6: { maxLevel: 2, castsPerDay: 3, prepared: 6, arts: 4 },
          7: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 4 },
          8: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 4 },
          9: { maxLevel: 3, castsPerDay: 4, prepared: 8, arts: 5 },
          10: { maxLevel: 3, castsPerDay: 4, prepared: 9, arts: 5 }
        },
        // Full Elementalist
        'elementalist-full': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 'Elemental Sparks and Elemental Resilience plus 1 more' },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 'Elemental Sparks and Elemental Resilience plus 2 more' },
          3: { maxLevel: 2, castsPerDay: 2, prepared: 4, arts: 'Elemental Sparks and Elemental Resilience plus 2 more' },
          4: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 'Elemental Sparks and Elemental Resilience plus 3 more' },
          5: { maxLevel: 3, castsPerDay: 3, prepared: 6, arts: 'Elemental Sparks and Elemental Resilience plus 3 more' },
          6: { maxLevel: 3, castsPerDay: 3, prepared: 7, arts: 'Elemental Sparks and Elemental Resilience plus 4 more' },
          7: { maxLevel: 4, castsPerDay: 4, prepared: 8, arts: 'Elemental Sparks and Elemental Resilience plus 4 more' },
          8: { maxLevel: 4, castsPerDay: 4, prepared: 9, arts: 'Elemental Sparks and Elemental Resilience plus 5 more' },
          9: { maxLevel: 5, castsPerDay: 5, prepared: 10, arts: 'Elemental Sparks and Elemental Resilience plus 5 more' },
          10: { maxLevel: 5, castsPerDay: 6, prepared: 12, arts: 'Elemental Sparks and Elemental Resilience plus 6 more' }
        },
        // Partial Elementalist
        'elementalist-partial': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 2, arts: 'Elemental Sparks and Elemental Resilience plus 1 more' },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 'Elemental Sparks and Elemental Resilience plus 1 more' },
          3: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 'Elemental Sparks and Elemental Resilience plus 2 more' },
          4: { maxLevel: 1, castsPerDay: 2, prepared: 4, arts: 'Elemental Sparks and Elemental Resilience plus 2 more' },
          5: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 'Elemental Sparks and Elemental Resilience plus 2 more' },
          6: { maxLevel: 2, castsPerDay: 3, prepared: 6, arts: 'Elemental Sparks and Elemental Resilience plus 3 more' },
          7: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 'Elemental Sparks and Elemental Resilience plus 3 more' },
          8: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 'Elemental Sparks and Elemental Resilience plus 3 more' },
          9: { maxLevel: 3, castsPerDay: 4, prepared: 8, arts: 'Elemental Sparks and Elemental Resilience plus 4 more' },
          10: { maxLevel: 3, castsPerDay: 4, prepared: 9, arts: 'Elemental Sparks and Elemental Resilience plus 4 more' }
        },
        // Full Necromancer (same as High Mage)
        'necromancer-full': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 1 },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 2 },
          3: { maxLevel: 2, castsPerDay: 2, prepared: 4, arts: 2 },
          4: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 3 },
          5: { maxLevel: 3, castsPerDay: 3, prepared: 6, arts: 3 },
          6: { maxLevel: 3, castsPerDay: 3, prepared: 7, arts: 4 },
          7: { maxLevel: 4, castsPerDay: 4, prepared: 8, arts: 4 },
          8: { maxLevel: 4, castsPerDay: 4, prepared: 9, arts: 5 },
          9: { maxLevel: 5, castsPerDay: 5, prepared: 10, arts: 5 },
          10: { maxLevel: 5, castsPerDay: 6, prepared: 12, arts: 6 }
        },
        // Partial Necromancer
        'necromancer-partial': {
          1: { maxLevel: 1, castsPerDay: 1, prepared: 2, arts: 1 },
          2: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 1 },
          3: { maxLevel: 1, castsPerDay: 1, prepared: 3, arts: 2 },
          4: { maxLevel: 1, castsPerDay: 2, prepared: 4, arts: 2 },
          5: { maxLevel: 2, castsPerDay: 2, prepared: 5, arts: 2 },
          6: { maxLevel: 2, castsPerDay: 3, prepared: 6, arts: 3 },
          7: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 3 },
          8: { maxLevel: 2, castsPerDay: 3, prepared: 7, arts: 3 },
          9: { maxLevel: 3, castsPerDay: 4, prepared: 8, arts: 4 },
          10: { maxLevel: 3, castsPerDay: 4, prepared: 9, arts: 4 }
        }
      };
      
      // Determine the progression key
      let progressionKey = '';
      if (traditionId === 'high-mage') {
        progressionKey = magic.magicType === 'full' ? 'high-mage-full' : 'high-mage-partial';
      } else if (traditionId === 'elementalist') {
        progressionKey = magic.magicType === 'full' ? 'elementalist-full' : 'elementalist-partial';
      } else if (traditionId === 'necromancer') {
        progressionKey = magic.magicType === 'full' ? 'necromancer-full' : 'necromancer-partial';
      }
      
      if (progressionKey && progressions[progressionKey]) {
        spellData = progressions[progressionKey][characterLevel] || progressions[progressionKey][1];
      }
    }
    
    return spellData;
  };

  const addSpell = () => {
    setEditingSpell(null);
    setIsSpellModalOpen(true);
  };

  const editSpell = (spell) => {
    setEditingSpell(spell);
    setIsSpellModalOpen(true);
  };

  const handleSpellAccept = (spell) => {
    if (editingSpell) {
      // Update existing spell
      const newMagic = {
        ...magic,
        spells: magic.spells.map(s => s.id === spell.id ? spell : s)
      };
      onMagicChange(newMagic);
    } else {
      // Add new spell
      const newMagic = {
        ...magic,
        spells: [...magic.spells, spell]
      };
      onMagicChange(newMagic);
    }
    setIsSpellModalOpen(false);
    setEditingSpell(null);
  };

  const removeSpell = (id) => {
    const newMagic = {
      ...magic,
      spells: magic.spells.filter(spell => spell.id !== id)
    };
    onMagicChange(newMagic);
  };

  const addArt = () => {
    setEditingArt(null);
    setIsArtModalOpen(true);
  };

  const editArt = (art) => {
    setEditingArt(art);
    setIsArtModalOpen(true);
  };

  const handleArtAccept = (art) => {
    if (editingArt) {
      // Update existing art
      const newMagic = {
        ...magic,
        arts: magic.arts.map(a => a.id === art.id ? art : a)
      };
      onMagicChange(newMagic);
    } else {
      // Add new art
      const newMagic = {
        ...magic,
        arts: [...magic.arts, art]
      };
      onMagicChange(newMagic);
    }
    setIsArtModalOpen(false);
    setEditingArt(null);
  };

  const removeArt = (id) => {
    const newMagic = {
      ...magic,
      arts: magic.arts.filter(art => art.id !== id)
    };
    onMagicChange(newMagic);
  };

  // Spell preparation management functions
  const prepareSpell = (spellId) => {
    const spellData = getSpellPreparationData();
    if (!spellData) return;

    // Find the spell to check its level
    const spell = magic.spells.find(s => s.id === spellId);
    if (!spell) return;

    // Check if spell level is too high for character
    if (spell.level > spellData.maxLevel) {
      alert(`Cannot prepare level ${spell.level} spells. Your maximum spell level is ${spellData.maxLevel}.`);
      return;
    }

    const currentPrepared = magic.preparedSpells || [];
    if (currentPrepared.length >= spellData.prepared) {
      alert(`Cannot prepare more than ${spellData.prepared} spells at a time.`);
      return;
    }

    if (currentPrepared.includes(spellId)) {
      return; // Already prepared
    }

    const newMagic = {
      ...magic,
      preparedSpells: [...currentPrepared, spellId]
    };
    onMagicChange(newMagic);
  };

  const unprepareSpell = (spellId) => {
    const currentPrepared = magic.preparedSpells || [];
    const newMagic = {
      ...magic,
      preparedSpells: currentPrepared.filter(id => id !== spellId)
    };
    onMagicChange(newMagic);
  };

  const castSpell = (spellId) => {
    const spellData = getSpellPreparationData();
    if (!spellData) return;

    const currentDailyCasts = magic.dailyCasts || 0;
    if (currentDailyCasts >= spellData.castsPerDay) {
      alert(`Cannot cast more than ${spellData.castsPerDay} spells per day.`);
      return;
    }

    // Only increment daily casts, keep spell in prepared list
    const newMagic = {
      ...magic,
      dailyCasts: currentDailyCasts + 1
    };
    onMagicChange(newMagic);
  };

  const takeRest = () => {
    const newMagic = {
      ...magic,
      preparedSpells: [],
      dailyCasts: 0
    };
    onMagicChange(newMagic);
  };

  const isSpellPrepared = (spellId) => {
    const currentPrepared = magic.preparedSpells || [];
    return currentPrepared.includes(spellId);
  };

  const canPrepareSpell = (spell) => {
    const spellData = getSpellPreparationData();
    if (!spellData) return false;
    return spell.level <= spellData.maxLevel;
  };

  return (
    <div className="spells-section">
      <section className="magic-type">
        <h3>Magic Type</h3>
        <div className="magic-type-display">
          <div className="magic-type-info">
            <strong>{getMagicTypeFromClass(selectedClass, selectedAdventurerType)}</strong>
            <span className="class-controlled-note">
              (Determined by class: {selectedClass === 'adventurer' && selectedAdventurerType ? 
                `Adventurer (${selectedAdventurerType.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('/')})` :
                selectedClass ? selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1) : 'None'})
            </span>
          </div>
        </div>
      </section>

      {magic.magicType !== 'none' && (
        <section className="magic-details">
          {magic.magicType === 'full' && (
            <div className="tradition-mode-selection">
              <h4>Tradition Selection</h4>
              <div className="tradition-mode-options">
                <label className="tradition-mode-option">
                  <input
                    type="radio"
                    name="traditionMode"
                    value="single"
                    checked={magic.traditionMode !== 'dual'}
                    onChange={() => onMagicChange({
                      ...magic,
                      traditionMode: 'single',
                      tradition: '',
                      dualTraditions: { first: '', second: '' }
                    })}
                  />
                  Single Tradition (Full)
                </label>
                <label className="tradition-mode-option">
                  <input
                    type="radio"
                    name="traditionMode"
                    value="dual"
                    checked={magic.traditionMode === 'dual'}
                    onChange={() => onMagicChange({
                      ...magic,
                      traditionMode: 'dual',
                      tradition: '',
                      dualTraditions: { first: '', second: '' }
                    })}
                  />
                  Two Partial Traditions
                </label>
              </div>
            </div>
          )}
          
          <div className="tradition-selection">
            {magic.magicType === 'full' && magic.traditionMode === 'dual' ? (
              <div className="dual-tradition-selection">
                <h4>Select Two Partial Traditions:</h4>
                <div className="dual-tradition-dropdowns">
                  <div className="tradition-dropdown-container">
                    <label>First Tradition:</label>
                    <select
                      value={magic.dualTraditions?.first || ''}
                      onChange={(e) => updateDualTraditionFirst(e.target.value)}
                      className="tradition-dropdown"
                    >
                      <option value="">Select first tradition...</option>
                      {getAvailablePartialTraditions().map(tradition => (
                        <option key={tradition.id} value={tradition.id}>
                          {tradition.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="tradition-dropdown-container">
                    <label>Second Tradition:</label>
                    <select
                      value={magic.dualTraditions?.second || ''}
                      onChange={(e) => updateDualTraditionSecond(e.target.value)}
                      className="tradition-dropdown"
                      disabled={!magic.dualTraditions?.first}
                    >
                      <option value="">Select second tradition...</option>
                      {getAvailablePartialTraditions()
                        .filter(t => t.id !== magic.dualTraditions?.first)
                        .map(tradition => (
                          <option key={tradition.id} value={tradition.id}>
                            {tradition.name}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="single-tradition-selection">
                <label>Magical Tradition:</label>
                <select
                  value={magic.tradition}
                  onChange={(e) => updateTradition(e.target.value)}
                  className="tradition-dropdown"
                >
                  <option value="">Select a tradition...</option>
                  {getAvailableTraditions(magic.magicType).map(tradition => (
                    <option key={tradition.id} value={tradition.id}>
                      {tradition.name} ({tradition.type})
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            {/* Tradition Details Section */}
            {magic.magicType === 'full' && magic.traditionMode === 'dual' ? (
              // Dual Tradition Details
              magic.dualTraditions?.first && magic.dualTraditions?.second && (() => {
                const firstTradition = Object.values(MAGICAL_TRADITIONS).find(
                  t => t.id === magic.dualTraditions.first
                );
                const secondTradition = Object.values(MAGICAL_TRADITIONS).find(
                  t => t.id === magic.dualTraditions.second
                );
                
                if (!firstTradition || !secondTradition) return null;
                
                // Get dual effort pools - use stored pools if available, otherwise calculate fresh
                let effortPools = magic.dualEffortPools;
                
                // If no stored pools or they're outdated, calculate fresh ones
                if (!effortPools || 
                    !effortPools[firstTradition.id] || 
                    !effortPools[secondTradition.id]) {
                  effortPools = typeof currentEffort === 'object' ? currentEffort : null;
                }
                
                const firstEffortPool = effortPools?.[firstTradition.id];
                const secondEffortPool = effortPools?.[secondTradition.id];
                
                return (
                  <div className="dual-tradition-details">
                    <div className="tradition-details-container">
                      <div className="tradition-details">
                        <div className="tradition-info">
                          <h5>{firstTradition.name}</h5>
                          <p className="tradition-description">
                            {firstTradition.description}
                          </p>
                          <div className="tradition-specs">
                            <div className="spell-access">
                              <strong>Spell Access:</strong> {firstTradition.spellAccess}
                            </div>
                            <div className="special-rules">
                              <strong>Special Rules:</strong> {firstTradition.specialRules}
                            </div>
                            {firstTradition.effortSkill === 'selectable' && (
                              <div className="skill-selection">
                                <label>
                                  <strong>Effort Skill:</strong>
                                  <select
                                    value={magic.traditionSkills?.[firstTradition.id] || ''}
                                    onChange={(e) => onMagicChange({
                                      ...magic,
                                      traditionSkills: {
                                        ...magic.traditionSkills,
                                        [firstTradition.id]: e.target.value
                                      }
                                    })}
                                    className="skill-dropdown"
                                  >
                                    <option value="">Choose skill...</option>
                                    {character.skills?.map(skill => (
                                      <option key={skill.name} value={skill.name}>
                                        {skill.name} ({skill.level >= 0 ? skill.level : 0})
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              </div>
                            )}
                            {firstTradition.effortSkill !== 'selectable' && (
                              <div className="skill-display">
                                <strong>Effort Skill:</strong> {firstTradition.effortSkill}
                              </div>
                            )}
                            
                            {/* First Tradition Bonus Skill Section */}
                            {firstTradition.bonusSkill === 'selectable' && (
                              <div className="skill-selection">
                                <label>
                                  <strong>Tradition Bonus Skill:</strong>
                                  <select
                                    value={traditionBonusSkills[firstTradition.id] || ''}
                                    onChange={(e) => updateTraditionBonusSkill(firstTradition.id, e.target.value)}
                                    className="skill-dropdown"
                                  >
                                    <option value="">Choose non-combat skill...</option>
                                    {NON_COMBAT_SKILLS.map(skill => (
                                      <option key={skill.name} value={skill.name}>
                                        {skill.name}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              </div>
                            )}
                            {firstTradition.bonusSkill !== 'selectable' && firstTradition.bonusSkill && (
                              <div className="skill-display">
                                <strong>Tradition Bonus Skill:</strong> {firstTradition.bonusSkill} (+1)
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="effort-tracking">
                          <h6>Effort Pool - {firstTradition.name}</h6>
                          <div className="effort-summary">
                            <span className="effort-total">
                              Total: {firstEffortPool?.max || 0} points
                            </span>
                            <span className="effort-formula">
                              (1 + {getEffortSkillName(firstTradition)} skill + higher of INT/CHA mod)
                            </span>
                          </div>
                          
                          <div className="effort-commitments">
                            <h6>Committed Effort</h6>
                            <div className="commitment-types">
                              <div className="commitment-type">
                                <label>Scene:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={firstEffortPool?.max || 0}
                                  value={firstEffortPool?.committed?.scene || 0}
                                  onChange={(e) => handleEffortCommitment('scene', e.target.value, firstTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                              <div className="commitment-type">
                                <label>Day:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={firstEffortPool?.max || 0}
                                  value={firstEffortPool?.committed?.day || 0}
                                  onChange={(e) => handleEffortCommitment('day', e.target.value, firstTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                              <div className="commitment-type">
                                <label>Indefinite:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={firstEffortPool?.max || 0}
                                  value={firstEffortPool?.committed?.indefinite || 0}
                                  onChange={(e) => handleEffortCommitment('indefinite', e.target.value, firstTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                            </div>
                            <div className="available-effort">
                              Available: {(firstEffortPool?.max || 0) - 
                                ((firstEffortPool?.committed?.scene || 0) + 
                                 (firstEffortPool?.committed?.day || 0) + 
                                 (firstEffortPool?.committed?.indefinite || 0))} points
                            </div>
                            
                            <div className="effort-controls">
                              <button 
                                type="button"
                                onClick={() => onMagicChange({
                                  ...magic,
                                  dualEffortPools: {
                                    ...magic.dualEffortPools,
                                    [firstTradition.id]: {
                                      ...firstEffortPool,
                                      committed: { scene: 0, day: 0, indefinite: 0 }
                                    }
                                  }
                                })}
                                className="reclaim-btn reclaim-all"
                                disabled={!firstEffortPool}
                              >
                                Reclaim All
                              </button>
                              <button 
                                type="button"
                                onClick={() => onMagicChange({
                                  ...magic,
                                  dualEffortPools: {
                                    ...magic.dualEffortPools,
                                    [firstTradition.id]: {
                                      ...firstEffortPool,
                                      committed: {
                                        ...firstEffortPool?.committed,
                                        scene: 0
                                      }
                                    }
                                  }
                                })}
                                className="reclaim-btn reclaim-scene"
                                disabled={!firstEffortPool}
                              >
                                Reclaim Scene
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="tradition-details">
                        <div className="tradition-info">
                          <h5>{secondTradition.name}</h5>
                          <p className="tradition-description">
                            {secondTradition.description}
                          </p>
                          <div className="tradition-specs">
                            <div className="spell-access">
                              <strong>Spell Access:</strong> {secondTradition.spellAccess}
                            </div>
                            <div className="special-rules">
                              <strong>Special Rules:</strong> {secondTradition.specialRules}
                            </div>
                            {secondTradition.effortSkill === 'selectable' && (
                              <div className="skill-selection">
                                <label>
                                  <strong>Effort Skill:</strong>
                                  <select
                                    value={magic.traditionSkills?.[secondTradition.id] || ''}
                                    onChange={(e) => onMagicChange({
                                      ...magic,
                                      traditionSkills: {
                                        ...magic.traditionSkills,
                                        [secondTradition.id]: e.target.value
                                      }
                                    })}
                                    className="skill-dropdown"
                                  >
                                    <option value="">Choose skill...</option>
                                    {character.skills?.map(skill => (
                                      <option key={skill.name} value={skill.name}>
                                        {skill.name} ({skill.level >= 0 ? skill.level : 0})
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              </div>
                            )}
                            {secondTradition.effortSkill !== 'selectable' && (
                              <div className="skill-display">
                                <strong>Effort Skill:</strong> {secondTradition.effortSkill}
                              </div>
                            )}
                            
                            {/* Second Tradition Bonus Skill Section */}
                            {secondTradition.bonusSkill === 'selectable' && (
                              <div className="skill-selection">
                                <label>
                                  <strong>Tradition Bonus Skill:</strong>
                                  <select
                                    value={traditionBonusSkills[secondTradition.id] || ''}
                                    onChange={(e) => updateTraditionBonusSkill(secondTradition.id, e.target.value)}
                                    className="skill-dropdown"
                                  >
                                    <option value="">Choose non-combat skill...</option>
                                    {NON_COMBAT_SKILLS.map(skill => (
                                      <option key={skill.name} value={skill.name}>
                                        {skill.name}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              </div>
                            )}
                            {secondTradition.bonusSkill !== 'selectable' && secondTradition.bonusSkill && (
                              <div className="skill-display">
                                <strong>Tradition Bonus Skill:</strong> {secondTradition.bonusSkill} (+1)
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="effort-tracking">
                          <h6>Effort Pool - {secondTradition.name}</h6>
                          <div className="effort-summary">
                            <span className="effort-total">
                              Total: {secondEffortPool?.max || 0} points
                            </span>
                            <span className="effort-formula">
                              (1 + {getEffortSkillName(secondTradition)} skill + higher of INT/CHA mod)
                            </span>
                          </div>
                          
                          <div className="effort-commitments">
                            <h6>Committed Effort</h6>
                            <div className="commitment-types">
                              <div className="commitment-type">
                                <label>Scene:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={secondEffortPool?.max || 0}
                                  value={secondEffortPool?.committed?.scene || 0}
                                  onChange={(e) => handleEffortCommitment('scene', e.target.value, secondTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                              <div className="commitment-type">
                                <label>Day:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={secondEffortPool?.max || 0}
                                  value={secondEffortPool?.committed?.day || 0}
                                  onChange={(e) => handleEffortCommitment('day', e.target.value, secondTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                              <div className="commitment-type">
                                <label>Indefinite:</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={secondEffortPool?.max || 0}
                                  value={secondEffortPool?.committed?.indefinite || 0}
                                  onChange={(e) => handleEffortCommitment('indefinite', e.target.value, secondTradition.id)}
                                  className="effort-input"
                                />
                              </div>
                            </div>
                            <div className="available-effort">
                              Available: {(secondEffortPool?.max || 0) - 
                                ((secondEffortPool?.committed?.scene || 0) + 
                                 (secondEffortPool?.committed?.day || 0) + 
                                 (secondEffortPool?.committed?.indefinite || 0))} points
                            </div>
                            
                            <div className="effort-controls">
                              <button 
                                type="button"
                                onClick={() => onMagicChange({
                                  ...magic,
                                  dualEffortPools: {
                                    ...magic.dualEffortPools,
                                    [secondTradition.id]: {
                                      ...secondEffortPool,
                                      committed: { scene: 0, day: 0, indefinite: 0 }
                                    }
                                  }
                                })}
                                className="reclaim-btn reclaim-all"
                                disabled={!secondEffortPool}
                              >
                                Reclaim All
                              </button>
                              <button 
                                type="button"
                                onClick={() => onMagicChange({
                                  ...magic,
                                  dualEffortPools: {
                                    ...magic.dualEffortPools,
                                    [secondTradition.id]: {
                                      ...secondEffortPool,
                                      committed: {
                                        ...secondEffortPool?.committed,
                                        scene: 0
                                      }
                                    }
                                  }
                                })}
                                className="reclaim-btn reclaim-scene"
                                disabled={!secondEffortPool}
                              >
                                Reclaim Scene
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              // Single Tradition Details
              magic.tradition && (() => {
                const selectedTradition = Object.values(MAGICAL_TRADITIONS).find(
                  t => t.id === magic.tradition
                );
                return selectedTradition ? (
                  <div className="tradition-details">
                    <div className="tradition-info">
                      <h5>{selectedTradition.name}</h5>
                      <p className="tradition-description">
                        {selectedTradition.description}
                      </p>
                      <div className="tradition-specs">
                        <div className="spell-access">
                          <strong>Spell Access:</strong> {selectedTradition.spellAccess}
                        </div>
                        <div className="special-rules">
                          <strong>Special Rules:</strong> {selectedTradition.specialRules}
                        </div>
                        {selectedTradition.effortSkill === 'selectable' && (
                          <div className="skill-selection">
                            <label>
                              <strong>Effort Skill:</strong>
                              <select
                                value={magic.traditionSkills?.[selectedTradition.id] || ''}
                                onChange={(e) => onMagicChange({
                                  ...magic,
                                  traditionSkills: {
                                    ...magic.traditionSkills,
                                    [selectedTradition.id]: e.target.value
                                  }
                                })}
                                className="skill-dropdown"
                              >
                                <option value="">Choose skill...</option>
                                {character.skills?.map(skill => (
                                  <option key={skill.name} value={skill.name}>
                                    {skill.name} ({skill.level >= 0 ? skill.level : 0})
                                  </option>
                                ))}
                              </select>
                            </label>
                          </div>
                        )}
                        {selectedTradition.effortSkill !== 'selectable' && (
                          <div className="skill-display">
                            <strong>Effort Skill:</strong> {selectedTradition.effortSkill}
                          </div>
                        )}
                        
                        {/* Bonus Skill Section */}
                        {selectedTradition.bonusSkill === 'selectable' && (
                          <div className="skill-selection">
                            <label>
                              <strong>Tradition Bonus Skill:</strong>
                              <select
                                value={traditionBonusSkills[selectedTradition.id] || ''}
                                onChange={(e) => updateTraditionBonusSkill(selectedTradition.id, e.target.value)}
                                className="skill-dropdown"
                              >
                                <option value="">Choose non-combat skill...</option>
                                {NON_COMBAT_SKILLS.map(skill => (
                                  <option key={skill.name} value={skill.name}>
                                    {skill.name}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </div>
                        )}
                        {selectedTradition.bonusSkill !== 'selectable' && selectedTradition.bonusSkill && (
                          <div className="skill-display">
                            <strong>Tradition Bonus Skill:</strong> {selectedTradition.bonusSkill} (+1)
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Effort Tracking Section */}
                    <div className="effort-tracking">
                      <h6>Effort Pool</h6>
                      <div className="effort-summary">
                        <span className="effort-total">
                          Total: {typeof currentEffort === 'number' ? currentEffort : 0} points
                        </span>
                        <span className="effort-formula">
                          (1 + {getEffortSkillName(selectedTradition)} skill + higher of INT/CHA mod{magic.magicType === 'partial' ? ' - 1' : ''})
                        </span>
                      </div>
                      
                      <div className="effort-commitments">
                        <h6>Committed Effort</h6>
                        <div className="commitment-types">
                          <div className="commitment-type">
                            <label>Scene:</label>
                            <input 
                              type="number" 
                              min="0" 
                              max={typeof currentEffort === 'number' ? currentEffort : 0}
                              value={magic.effort?.committed?.scene || 0}
                              onChange={(e) => handleEffortCommitment('scene', e.target.value)}
                              className="effort-input"
                            />
                          </div>
                          <div className="commitment-type">
                            <label>Day:</label>
                            <input 
                              type="number" 
                              min="0" 
                              max={typeof currentEffort === 'number' ? currentEffort : 0}
                              value={magic.effort?.committed?.day || 0}
                              onChange={(e) => handleEffortCommitment('day', e.target.value)}
                              className="effort-input"
                            />
                          </div>
                          <div className="commitment-type">
                            <label>Indefinite:</label>
                            <input 
                              type="number" 
                              min="0" 
                              max={typeof currentEffort === 'number' ? currentEffort : 0}
                              value={magic.effort?.committed?.indefinite || 0}
                              onChange={(e) => handleEffortCommitment('indefinite', e.target.value)}
                              className="effort-input"
                            />
                          </div>
                        </div>
                        <div className="available-effort">
                          Available: {(typeof currentEffort === 'number' ? currentEffort : 0) - 
                            ((magic.effort?.committed?.scene || 0) + 
                             (magic.effort?.committed?.day || 0) + 
                             (magic.effort?.committed?.indefinite || 0))} points
                        </div>
                        
                        <div className="effort-controls">
                          <button 
                            type="button"
                            onClick={() => onMagicChange({
                              ...magic,
                              effort: {
                                ...magic.effort,
                                committed: { scene: 0, day: 0, indefinite: 0 }
                              }
                            })}
                            className="reclaim-btn reclaim-all"
                          >
                            Reclaim All Effort
                          </button>
                          <button 
                            type="button"
                            onClick={() => onMagicChange({
                              ...magic,
                              effort: {
                                ...magic.effort,
                                committed: {
                                  ...magic.effort?.committed,
                                  scene: 0
                                }
                              }
                            })}
                            className="reclaim-btn reclaim-scene"
                          >
                            Reclaim Scene Effort
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null;
              })()
            )}
          </div>

          {(magic.magicType === 'full' || magic.magicType === 'partial') && (
            <>
              {(() => {
                const spellData = getSpellPreparationData();
                
                if (!spellData) {
                  return (
                    <div className="spell-preparation">
                      <h4>Spell Preparation</h4>
                      <div className="no-tradition-message">
                        Select a magical tradition to see spell preparation details.
                      </div>
                    </div>
                  );
                }
                
                const currentPrepared = magic.preparedSpells || [];
                const currentCasts = magic.dailyCasts || 0;
                const preparedSpellObjects = magic.spells.filter(spell => 
                  currentPrepared.includes(spell.id)
                );

                return (
                  <div className="spell-preparation">
                    <div className="spell-preparation-header">
                      <h4>Spell Preparation (Level {level || 1})</h4>
                      <button 
                        type="button" 
                        onClick={takeRest}
                        className="rest-button"
                        title="Take a full rest to restore all spell slots and clear prepared spells"
                      >
                        🛌 Rest
                      </button>
                    </div>
                    
                    <div className="spell-preparation-stats">
                      <div className="spell-prep-stat">
                        <label>Prepared Spells:</label>
                        <span className="stat-value">{currentPrepared.length} / {spellData.prepared}</span>
                      </div>
                      <div className="spell-prep-stat">
                        <label>Daily Casts Used:</label>
                        <span className="stat-value">{currentCasts} / {spellData.castsPerDay}</span>
                      </div>
                      <div className="spell-prep-stat">
                        <label>Max Spell Level:</label>
                        <span className="stat-value">{spellData.maxLevel}</span>
                      </div>
                    </div>

                    <div className="prepared-spells-section">
                      <h5>Prepared Spells</h5>
                      {preparedSpellObjects.length === 0 ? (
                        <div className="no-prepared-spells">
                          No spells prepared. Use the prepare buttons (📕→📖) next to spells in your spell list to prepare them.
                        </div>
                      ) : (
                        <div className="prepared-spells-list">
                          {preparedSpellObjects.map(spell => (
                            <div key={spell.id} className="prepared-spell-entry">
                              <div className="prepared-spell-info">
                                <span className="prepared-spell-name">{spell.name}</span>
                                <span className="prepared-spell-level">Level {spell.level}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => castSpell(spell.id)}
                                className="cast-spell-button"
                                disabled={currentCasts >= spellData.castsPerDay}
                                title="Cast this spell (uses daily cast, spell remains prepared)"
                              >
                                ✨ Cast
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="spell-preparation-notes">
                      <h5>Rules:</h5>
                      <ul>
                        <li>Prepare up to {spellData.prepared} spells from your known spells</li>
                        <li>Cast up to {spellData.castsPerDay} spell{spellData.castsPerDay !== 1 ? 's' : ''} per day</li>
                        <li>Spells remain prepared after casting</li>
                        <li>Rest to restore daily casts and optionally clear prepared spells</li>
                      </ul>
                    </div>
                  </div>
                );
              })()}

              <div className="spells-list">
                  <h4>Spells</h4>
                  {magic.spells.map(spell => (
                    <div key={spell.id} className={`spell-entry ${!canPrepareSpell(spell) ? 'spell-too-high-level' : ''}`}>
                      <div className="spell-header">
                        <span className="spell-name">{spell.name || 'Untitled Spell'}</span>
                        <div className="spell-info">
                          <span className={`spell-level ${!canPrepareSpell(spell) ? 'level-too-high' : ''}`}>
                            Level {spell.level}
                            {!canPrepareSpell(spell) && ' (Too High)'}
                          </span>
                          {spell.prepared && (
                            <span className="spell-prepared">Prepared</span>
                          )}
                        </div>
                        <div className="spell-actions">
                          {isSpellPrepared(spell.id) ? (
                            <button
                              type="button"
                              onClick={() => unprepareSpell(spell.id)}
                              className="unprepare-spell"
                              title="Unprepare Spell"
                            >
                              📖→📕
                            </button>
                          ) : canPrepareSpell(spell) ? (
                            <button
                              type="button"
                              onClick={() => prepareSpell(spell.id)}
                              className="prepare-spell"
                              title="Prepare Spell"
                            >
                              📕→📖
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="prepare-spell-disabled"
                              title={`Cannot prepare level ${spell.level} spells. Maximum spell level: ${getSpellPreparationData()?.maxLevel || 'N/A'}`}
                              disabled
                            >
                              🚫
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => editSpell(spell)}
                            className="edit-spell"
                            title="Edit Spell"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            onClick={() => removeSpell(spell.id)}
                            className="remove-spell"
                            title="Remove Spell"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                      {spell.description && (
                        <div className="spell-description">{spell.description}</div>
                      )}
                      <div className="spell-stats">
                        {spell.castingTime && <span>Casting: {spell.castingTime}</span>}
                        {spell.duration && <span>Duration: {spell.duration}</span>}
                        {spell.range && <span>Range: {spell.range}</span>}
                        {spell.save && <span>Save: {spell.save}</span>}
                      </div>
                      {spell.notes && (
                        <div className="spell-notes">Notes: {spell.notes}</div>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={addSpell} className="add-spell">
                    Add Spell
                  </button>
                </div>

              <div className="spells-section-arts-list">
                <h4>Arts</h4>
                {magic.arts.map(art => (
                  <div key={art.id} className="art-entry">
                    <div className="art-header">
                      <span className="art-name">{art.name || 'Untitled Art'}</span>
                      <div className="art-info">
                        <span className="art-commitment">
                          {art.commitment === 'instant' && 'Effort'}
                          {art.commitment === 'scene' && 'Effort (Scene)'}
                          {art.commitment === 'day' && 'Effort (Day)'}
                        </span>
                      </div>
                      <div className="art-actions">
                        <button
                          type="button"
                          onClick={() => editArt(art)}
                          className="edit-art"
                          title="Edit Art"
                        >
                          ✏️
                        </button>
                        <button
                          type="button"
                          onClick={() => removeArt(art.id)}
                          className="remove-art"
                          title="Remove Art"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    {art.description && (
                      <div className="art-description">{art.description}</div>
                    )}
                    <div className="art-stats">
                      {art.activation && <span>Activation: {art.activation}</span>}
                      {art.duration && <span>Duration: {art.duration}</span>}
                      {art.range && <span>Range: {art.range}</span>}
                    </div>
                    {art.notes && (
                      <div className="art-notes">Notes: {art.notes}</div>
                    )}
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
      
      {/* Spell Modal */}
      <SpellModal
        isOpen={isSpellModalOpen}
        onClose={() => {
          setIsSpellModalOpen(false);
          setEditingSpell(null);
        }}
        onAccept={handleSpellAccept}
        editingSpell={editingSpell}
        selectedTraditions={getCurrentTraditionIds()}
      />
      
      {/* Art Modal */}
      <ArtModal
        isOpen={isArtModalOpen}
        onClose={() => {
          setIsArtModalOpen(false);
          setEditingArt(null);
        }}
        onAccept={handleArtAccept}
        editingArt={editingArt}
        selectedTraditions={getCurrentTraditionIds()}
      />
    </div>
  );
};

export default SpellsSection;
