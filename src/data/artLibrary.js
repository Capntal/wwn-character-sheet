//Library of WWN magical arts, organized by tradition

export const ART_LIBRARY = {
    highMagic: [
        {
            name: "Arcane Lexicon",
            description: "Read any non-encoded script for the scene.",
            commitment: "scene",
            activation: "1 Main action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Counter Magic",
            description: "Opposed Magic skill check to counter enemy spellcaster, once per round.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Empowered Sorcery",
            description: "Re-roll any variable die from spell effects, take preferred result.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Hang Sorcery",
            description: "Hold spell ready to trigger later as On Turn action, prevents other casting.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Inexorable Effect",
            description: "Force enemy to re-roll successful save and take worse result, once per scene.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Iron Resolution",
            description: "Physical save to resist spell disruption when injured in combat.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Preparatory Countermagic",
            description: "Become immune to your own prepared spells and their area effects.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Psychic Conversion",
            description: "Expend spell slot to remove 1 System Strain and heal 2 HP per level, once per day.",
            commitment: "none",
            activation: "On Turn action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Restrained Casting",
            description: "Cast High Magic spells silently without gestures.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Retain Sorcery",
            description: "Cast spell without using daily slot, once per day, delays next casting.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Sense Magic",
            description: "See magical energy, get one-sentence descriptions of effects, see in darkness.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Suppress Magic",
            description: "Suppress visible magical effect for 1d6+level rounds, as Extirpate Arcana spell.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Swift Casting",
            description: "Turn Main Action spell into On Turn action, once per scene.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Ward Allies",
            description: "Exclude up to 6 allies from your area-effect spells.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 67"
        },
        {
            name: "Wizard's Grandeur",
            description: "Stay clean, comfortable in any climate, sleep without shelter.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 67"
        }
    ],
    elementalMagic: [
        {
            name: "Elemental Resilience",
            description: "Immunity to mundane temperature extremes, half damage from magical fire/frost.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 68"
        },
        {
            name: "Elemental Sparks",
            description: "Conjure small amounts of elements for minor tricks, once per session utility.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 68"
        },
        {
            name: "Beckoned Deluge",
            description: "Conjure considerable amounts of water, drench large areas, extinguish flames, damage fire creatures.",
            commitment: "scene",
            activation: "Main Action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Earthsight",
            description: "See solid object outlines in darkness and peer through earth/stone.",
            commitment: "scene",
            activation: "On Turn action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Elemental Blast",
            description: "Hurl elemental force at distant targets, Magic skill attack for 1d6+level+mod damage.",
            commitment: "scene",
            activation: "Main Action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Flamesight",
            description: "See thermal gradients in darkness, optionally cast light from your eyes.",
            commitment: "indefinite",
            activation: "On Turn action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Pavis of Elements",
            description: "Conjure elemental barrier for +4 AC (max 18), lasts while Effort committed.",
            commitment: "indefinite",
            activation: "On Turn action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Petrifying Stare",
            description: "Target loses Move action for rounds, flyers land, swimmers sink. Physical save resists.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Rune of Destruction",
            description: "Place explosive rune on surface, triggers when approached for 2d6+level damage.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Steps of Air",
            description: "Grant flight to ally for rounds per level, or negate falling damage.",
            commitment: "scene",
            activation: "On Turn action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Stunning Shock",
            description: "Electrical bolt stuns metal-wearing/wet targets, lose Main Action (or Move on save).",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 68"
        },
        {
            name: "Thermal Shield",
            description: "Instantly negate one instance of fire or frost damage to any ally/object.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 68"
        }
    ],
    healers: [
        {
            name: "Healing Touch",
            description: "Heal 2d6+Heal skill damage to touched ally as Main Action, adds 1 System Strain.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Empowered Healer",
            description: "Add your level to all Healing Touch healing.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "Facile Healer",
            description: "Healing Touch no longer requires Effort commitment.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "Far Healer",
            description: "Use Healing Touch on visible targets within 10 feet per level.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "Final Repose",
            description: "Target takes Physical save penalty equal to Heal skill, dies if reduced to 0 HP.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Healer's Eye",
            description: "Detect diseases/poisons, see HP totals, detect living creatures in darkness.",
            commitment: "indefinite",
            activation: "On Turn action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Limb Restoration",
            description: "Regenerate missing limbs/organs, requires 8th level, maximizes System Strain.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Purge Ailment",
            description: "Cure poison/disease, revive poison victims within 6 minutes.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Refined Restoration",
            description: "You and 12 allies lose 2 System Strain from rest instead of 1.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "Revive the Fallen",
            description: "Revive recently dead (1 min/level), requires 8th level, maximizes System Strain.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Swift Healer",
            description: "Use Healing Touch as On Turn action, level times per day, once per scene per target.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "The Healer's Knife",
            description: "Use Healing Touch to inflict damage instead, requires Punch attack.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 81"
        },
        {
            name: "Tireless Vigor",
            description: "No need to eat/drink/breathe/sleep, regenerate 1 HP per hour.",
            commitment: "indefinite",
            activation: "On Turn action",
            pageRef: "WWN p. 81"
        },
        {
            name: "Vital Furnace",
            description: "Negate non-mortal damage just received, auto-stabilize at 0 HP.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 81"
        }
    ],
    necromancers: [
        {
            name: "Bonetalker",
            description: "See and communicate with undead, sense their thoughts, unintelligent undead won't attack.",
            commitment: "scene",
            activation: "On Turn action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Cold Flesh",
            description: "No sleep needed, max 2 Shock damage, AC 12 + half level.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 83"
        },
        {
            name: "Consume Life Energy",
            description: "Heal 1d6 per successful attack with consecrated weapons, up to damage dealt.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 83"
        },
        {
            name: "False Death",
            description: "Appear dead to examination, lose Main Actions but gain immunity to bodily needs.",
            commitment: "indefinite",
            activation: "Instant action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Gravesight",
            description: "See life energies and health conditions in darkness.",
            commitment: "indefinite",
            activation: "On Turn action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Keeper of the Gate",
            description: "Mortally Wounded within 20 ft/level die instantly or auto-stabilize (+1 System Strain).",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Life Bridge",
            description: "Transfer hit points between willing/helpless targets you're touching.",
            commitment: "day",
            activation: "Main Action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Master of Bones",
            description: "Undead roll saves twice vs your abilities, negate one undead attack per scene.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Red Harvest",
            description: "When intelligent creature dies within 50 ft, heal 1d6+level or +4 hit bonus.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 83"
        },
        {
            name: "Unaging",
            description: "Stop aging, immune to poison/disease, live 20% longer per level.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 83"
        },
        {
            name: "Uncanny Ichor",
            description: "Predators won't bite you, stabbing can't kill unless completely pincushioned.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 83"
        },
        {
            name: "Unliving Persistence",
            description: "Auto-stabilize when Mortally Wounded, can touch others to grant same benefit.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 83"
        }
    ],
    
    vowed: [
        {
            name: "Martial Style",
            description: "Hit die minimum 1d6, Expert Punch hit bonus, magic weapon at 3rd level.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Unarmed Might",
            description: "Increasing unarmed damage by level, add Punch skill to damage.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Unarmored Defense",
            description: "Base AC 13 + half level when unarmored and without shield.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Brutal Counter",
            description: "Free attack after enemy melee attempt, once per round per foe.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Faultless Awareness",
            description: "Cannot be surprised, wake from sleep to respond to peril.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Hurling Throw",
            description: "Throw target up to 10 feet prone after successful attack, Physical save negates.",
            commitment: "scene",
            activation: "Instant action",
            pageRef: "WWN p. 87"
        },
        {
            name: "The Inward Eye",
            description: "Mystical awareness equivalent to eyesight regardless of darkness or blindness.",
            commitment: "scene",
            activation: "On Turn action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Leap of the Heavens",
            description: "Leap full Move horizontally or half vertically, negate fall damage.",
            commitment: "scene",
            activation: "Move or Instant action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Master's Vigor",
            description: "Retain youthful vitality for full lifespan, regain 2 HP per hour.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Mob Justice",
            description: "Immunity to swarm attacks and Shock when fighting 2+ foes, disrupts spellcasting.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Nimble Ascent",
            description: "Move at full speed on walls, ceilings, and difficult terrain with one hand.",
            commitment: "scene",
            activation: "On Turn action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Purified Body",
            description: "Cure disease/poison or negate need for sleep/food/water/air for 24 hours.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Revivifying Breath",
            description: "Heal 1d6+level HP, works at 0 HP but uses all daily Effort, once per scene.",
            commitment: "day",
            activation: "On Turn action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Shattering Strike",
            description: "Full-round prep to shatter doors/walls, 1d12/level to immobilized creatures.",
            commitment: "day",
            activation: "Full round prep + Main action",
            pageRef: "WWN p. 87"
        },
        {
            name: "Style Weaponry",
            description: "Use Punch skill for hit rolls with three chosen weapon classes.",
            commitment: "none",
            activation: "Passive",
            pageRef: "WWN p. 87"
        },
        {
            name: "Unobtrusive Step",
            description: "Re-roll failed Sneak or impersonation skill check once per scene.",
            commitment: "day",
            activation: "Instant action",
            pageRef: "WWN p. 87"
        }
    ]
};