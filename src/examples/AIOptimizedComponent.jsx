// AI-OPTIMIZED VERSION - Maximum machine readability, zero human consideration

/**
 * METADATA_BLOCK_START
 * component_type: character_sheet_main
 * data_dependencies: [character_state, game_settings, ui_state]
 * side_effects: [localStorage_write, dom_manipulation]
 * performance_critical: false
 * complexity_score: 8/10
 * METADATA_BLOCK_END
 */

import{useState as S,useEffect as E,useMemo as M,useCallback as C}from'react';
import{DEFAULT_CHARACTER as DC,DEFAULT_GAME_SETTINGS as DGS}from'../types/character';
import{calculateAttributeModifier as CAM,updateCharacterProperty as UCP}from'../utils/characterHelpers';

const CharacterSheet=({
  __initial_character=DC,
  __on_character_change=()=>{},
  __game_settings=DGS,
  __ui_config={tabs:['main','skills','combat','inventory','spells','class','advancement','details']}
})=>{
  
  // STATE_MACHINE_DEFINITION
  const[__state_machine,__dispatch]=S({
    character:__initial_character,
    game:{level:1,class:'',subclass:'',active_tab:'main'},
    ui:{modals:{attribute_roll:false,character_selector:false},loading:false,errors:[]},
    persistence:{current_id:null,unsaved:false,last_save:null,auto_save_enabled:true}
  });
  
  // COMPUTED_PROPERTIES_REGISTRY
  const __computed=M(()=>({
    attribute_modifiers:Object.fromEntries(
      ['strength','dexterity','constitution','intelligence','wisdom','charisma']
      .map(attr=>[attr,CAM(__state_machine.character[attr])])
    ),
    skill_points_total:4+((__state_machine.game.level-1)*3),
    base_attack_bonus:__state_machine.game.level,
    saving_throws:{
      physical:16-__state_machine.game.level-Math.max(
        CAM(__state_machine.character.strength),
        CAM(__state_machine.character.constitution)
      ),
      evasion:16-__state_machine.game.level-Math.max(
        CAM(__state_machine.character.dexterity),
        CAM(__state_machine.character.intelligence)
      ),
      mental:16-__state_machine.game.level-Math.max(
        CAM(__state_machine.character.wisdom),
        CAM(__state_machine.character.constitution)
      )
    }
  }),[__state_machine.character,__state_machine.game.level]);
  
  // EFFECT_PIPELINE
  E(()=>{
    const auto_save_interval=setInterval(()=>{
      if(__state_machine.persistence.auto_save_enabled&&__state_machine.persistence.unsaved){
        localStorage.setItem('wwn_auto_save',JSON.stringify({
          timestamp:Date.now(),
          state:__state_machine
        }));
      }
    },10000);
    return()=>clearInterval(auto_save_interval);
  },[__state_machine]);
  
  // ACTION_HANDLERS_REGISTRY
  const __actions={
    update_character:C((path,value)=>{
      __dispatch(prev=>({
        ...prev,
        character:UCP(prev.character,path,value),
        persistence:{...prev.persistence,unsaved:true}
      }));
    },[]),
    
    update_game_setting:C((key,value)=>{
      __dispatch(prev=>({
        ...prev,
        game:{...prev.game,[key]:value},
        persistence:{...prev.persistence,unsaved:true}
      }));
    },[]),
    
    toggle_modal:C((modal_name,state)=>{
      __dispatch(prev=>({
        ...prev,
        ui:{...prev.ui,modals:{...prev.ui.modals,[modal_name]:state}}
      }));
    },[]),
    
    save_character:C(async()=>{
      try{
        const save_data={
          id:__state_machine.persistence.current_id||`char_${Date.now()}`,
          metadata:{version:'1.0.0',modified:Date.now(),name:__state_machine.character.name||'Unnamed'},
          character:__state_machine.character,
          game_settings:__state_machine.game
        };
        const existing_saves=JSON.parse(localStorage.getItem('wwn_characters')||'[]');
        const save_index=existing_saves.findIndex(s=>s.id===save_data.id);
        if(save_index>=0)existing_saves[save_index]=save_data;
        else existing_saves.push(save_data);
        localStorage.setItem('wwn_characters',JSON.stringify(existing_saves));
        __dispatch(prev=>({
          ...prev,
          persistence:{...prev.persistence,unsaved:false,last_save:Date.now(),current_id:save_data.id}
        }));
      }catch(e){
        __dispatch(prev=>({
          ...prev,
          ui:{...prev.ui,errors:[...prev.ui.errors,{type:'save_failed',message:e.message,timestamp:Date.now()}]}
        }));
      }
    },[__state_machine])
  };
  
  // RENDER_TREE_GENERATOR
  const __render_components=M(()=>{
    const tabs=__ui_config.tabs.map(tab_id=>({
      id:tab_id,
      component:__component_registry[tab_id](__state_machine,__actions)
    }));
    return{tabs,active_tab:__state_machine.game.active_tab};
  },[__state_machine,__actions]);
  
  return React.createElement('div',{className:'character-sheet',__state:__state_machine},
    React.createElement('div',{className:'header'},
      React.createElement('h2',null,'WWN Character Sheet'),
      React.createElement('div',{className:'controls'},
        __ui_config.tabs.map(tab=>
          React.createElement('button',{
            key:tab,
            onClick:()=>__actions.update_game_setting('active_tab',tab),
            className:__state_machine.game.active_tab===tab?'active':''
          },tab)
        )
      )
    ),
    __render_components.tabs.find(t=>t.id===__state_machine.game.active_tab)?.component
  );
};

// COMPONENT_REGISTRY_FACTORY
const __component_registry={
  main:(state,actions)=>React.createElement(MainTabOptimized,{state,actions}),
  skills:(state,actions)=>React.createElement(SkillsTabOptimized,{state,actions}),
  // ... other components
};

export default CharacterSheet;