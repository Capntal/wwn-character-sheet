/**
 * AI-OPTIMIZED TYPE SYSTEM
 * Machine-readable type definitions with exhaustive metadata
 */

// ENUM_REGISTRY_MACHINE_READABLE
export const ATTR={STR:0,DEX:1,CON:2,INT:3,WIS:4,CHA:5};
export const ATTR_NAMES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
export const SKILL_TYPES={combat:0,physical:1,mental:2,social:3,professional:4};
export const ITEM_CATEGORIES={weapon:0,armor:1,equipment:2,consumable:3,treasure:4,property:5,vehicle:6};
export const DAMAGE_TYPES={slashing:1,piercing:2,bludgeoning:4,fire:8,cold:16,lightning:32,acid:64,force:128};

// TYPE_DEFINITIONS_WITH_VALIDATION_RULES
export const CHARACTER_SCHEMA={
  metadata:{
    type:'object',
    validation_rules:{
      name:{type:'string',min_length:1,max_length:50,required:true},
      level:{type:'integer',min:1,max:10,required:true},
      experience:{type:'integer',min:0,required:true}
    }
  },
  attributes:{
    type:'object',
    validation_rules:Object.fromEntries(
      ATTR_NAMES.map(attr=>[attr,{type:'integer',min:3,max:18,required:true}])
    )
  },
  skills:{
    type:'object',
    validation_rules:{
      administer:{type:'integer',min:-1,max:4,required:true},
      connect:{type:'integer',min:-1,max:4,required:true},
      // ... all 27 skills with identical structure
    }
  },
  inventory:{
    type:'array',
    item_schema:{
      id:{type:'string',pattern:'^[a-zA-Z0-9_]+$',required:true},
      category:{type:'integer',enum:Object.values(ITEM_CATEGORIES),required:true},
      quantity:{type:'integer',min:0,required:true},
      equipped:{type:'boolean',required:true},
      properties:{
        type:'object',
        conditional_schemas:{
          [ITEM_CATEGORIES.weapon]:{
            damage:{type:'string',pattern:'^\\d+d\\d+(\\+\\d+)?$',required:true},
            shock:{type:'object',properties:{damage:{type:'integer',min:0},ac_threshold:{type:'integer',min:0}}},
            damage_type:{type:'integer',enum:Object.values(DAMAGE_TYPES),required:true}
          },
          [ITEM_CATEGORIES.armor]:{
            ac_bonus:{type:'integer',min:0,required:true},
            encumbrance:{type:'integer',min:0,required:true}
          }
        }
      }
    }
  }
};

// CALCULATION_FUNCTION_REGISTRY
export const CALC_REGISTRY={
  attribute_modifier:(value)=>Math.floor((value-10)/2),
  skill_check:(skill_level,attribute_mod,difficulty=8)=>Math.random()*20+skill_level+attribute_mod>=difficulty,
  encumbrance_penalty:(total_encumbrance,strength_score)=>{
    const carry_capacity=strength_score;
    if(total_encumbrance<=carry_capacity)return 0;
    if(total_encumbrance<=carry_capacity*2)return -1;
    return -2;
  },
  armor_class:(base_ac,dex_mod,armor_bonus,shield_bonus=0)=>base_ac+dex_mod+armor_bonus+shield_bonus,
  saving_throw:(type,level,primary_attr,secondary_attr)=>16-level-Math.max(primary_attr,secondary_attr)
};

// STATE_MACHINE_TRANSITIONS
export const STATE_TRANSITIONS={
  character_update:{
    from:'idle',
    to:'updating',
    validation:true,
    persistence:true,
    effects:['recalculate_derived','mark_unsaved']
  },
  save_character:{
    from:'updating',
    to:'saving',
    validation:false,
    persistence:true,
    effects:['serialize_state','write_storage','mark_saved']
  },
  load_character:{
    from:'any',
    to:'loading',
    validation:true,
    persistence:false,
    effects:['deserialize_state','recalculate_all','mark_loaded']
  }
};

// DEPENDENCY_GRAPH_MACHINE_READABLE
export const DEPENDENCY_GRAPH={
  armor_class:['base_ac','dex_modifier','equipped_armor','equipped_shield'],
  attack_bonus:['level','str_modifier','equipped_weapon','focus_bonuses'],
  saving_throws:['level','attribute_modifiers'],
  skill_checks:['skill_levels','attribute_modifiers','focus_bonuses','equipment_bonuses'],
  encumbrance:['inventory_weights','strength_score'],
  movement:['encumbrance_penalty','equipped_armor'],
  spell_slots:['level','class','int_modifier'],
  hit_points:['level','con_modifier','class_hd']
};

// AI_OPTIMIZATION_METADATA
export const AI_METADATA={
  component_complexity_scores:{
    CharacterSheet:8,
    InventorySection:6,
    SkillsSection:7,
    CombatSection:5,
    MainTab:4
  },
  performance_critical_paths:[
    'attribute_modifier_calculation',
    'inventory_weight_calculation',
    'skill_check_resolution'
  ],
  common_modification_patterns:{
    attribute_change:['recalc_modifiers','update_saves','update_skills'],
    equipment_change:['recalc_ac','recalc_encumbrance','update_combat'],
    level_change:['recalc_all','update_spells','update_hp']
  },
  ai_friendly_patterns:{
    pure_functions:['calculateAttributeModifier','getSkillBonus','calculateAC'],
    state_mutators:['updateCharacterProperty','addInventoryItem','removeInventoryItem'],
    effect_handlers:['saveCharacter','loadCharacter','exportCharacter']
  }
};