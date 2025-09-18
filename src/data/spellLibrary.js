// Library of spells for WWN with page references
// Spells are organized by tradition and level

export const spellLibrary = {
    highMagic: {
        level1: [
            {
                name: "Apprehending the Arcane Form",
                snippet: "See magic for 15 minutes per level, while also seeing in the dark.",
                properties: {
                    duration: "15 minutes per character level",
                    range: "Self",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Cognitive Supersession of the Inferior Orders",
                snippet: "Telepathically bond with an animal, which obeys but won\’t fight.",
                properties: {
                    duration: "Indefinite until ended",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "The Coruscating Coffin",
                snippet: "Do 1d8 dmg/level to a visible target, save for half. 1 HD foes die.",
                properties: {
                    duration: "Instantaneous",
                    range: "Visible within 100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves",
                    damage: "1d8 per caster level"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Damnation of the Sense",
                snippet: "Take control of one sense of a target for a scene on a failed save.",
                properties: {
                    duration: "Duration of the scene",
                    range: "Visible within 200 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Decree of Ligneous Dissolution",
                snippet: "Destroy all non-magic plant-derived matter in the target area.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves",
                    damage: "1d10 per caster level"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "The Excellent Transpicuous Transformation",
                snippet: "Turn one target per level invisible for an hour per caster level.",
                properties: {
                    duration: "1 hour per caster level",
                    range: "Visible within 100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "Imperceptible Cerebral Divulgence",
                snippet: "Detect a target\’s surface thoughts and get answers to questions.",
                properties: {
                    duration: "Duration of the scene",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "The Long Amber Moment",
                snippet: "Put a willing creature into temporary invulnerable stasis.",
                properties: {
                    duration: "Up to 1 day per caster level",
                    range: "Touch",
                    castingTime: "On turn action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Phantasmal Mimesis",
                snippet: "Create an independently-functional illusion in the target area.",
                properties: {
                    duration: "Indefinite until ended",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "Velocitous Imbuement",
                snippet: "Augment the movement speed and options of one target/level.",
                properties: {
                    duration: "1 minute",
                    range: "100 feet",
                    castingTime: "On turn action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 74"
            },
            {
                name: "Wardpact Invocation",
                snippet: "Make a target partially weapon-immune or make a weapon useless.",
                properties: {
                    duration: "1 round per 2 caster levels, rounded up",
                    range: "200 feet",
                    castingTime: "On turn action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 75"
            },
            {
                name: "The Wind of the Final Repose",
                snippet: "Put living targets of 4 HD or less to sleep within the area of effect.",
                properties: {
                    duration: "Until awakened or end of scene",
                    range: "200 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 75"
            }
        ],
        level2: [
            {
                name: "Calculation of the Evoked Servitor",
                snippet: "Summon a magical familiar that can\’t fight, but obeys all other orders.",
                properties: {
                    duration: "Indefinite until ended or dawn",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Casting Forth the Inner Eye",
                snippet: "Scry a distant location through a luminous or reflective surface.",
                properties: {
                    duration: "Until ended",
                    range: "100 feet or previously visited location",
                    castingTime: "1 Main action",
                    savingThrow: "Mental alerts"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Conjunction of the Inexorable Step",
                snippet: "Teleport a creature or loose object to a visible non-dangerous place.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Mental counters"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Decree of Lithic Dissolution",
                snippet: "Destroy all non-magic stone, earth or non-metal minerals in an area.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves",
                    damage: "1d10 per caster level"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "Extirpate Arcana",
                snippet: "Dispel magic in a twenty-foot radius on the target point.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet per level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "The Inexorable Imputation",
                snippet: "Make a statement; listeners believe it unless impossible or abhorrent.",
                properties: {
                    duration: "1 hour per caster level",
                    range: "40 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Jade Palanquin of the Faceless God",
                snippet: "Summon a floating palanquin that can bear heavy burdens.",
                properties: {
                    duration: "Until dusk, dawn, or the statue is struck or insulted",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Mantle of Disjecting Dissection",
                snippet: "A willing target is mantled in blades, harming those who get close.",
                properties: {
                    duration: "Until the end of the scene",
                    range: "30 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Evasion negates",
                    damage: "1d6 plus caster level"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Prudentially Transient Abnegation of Life",
                snippet: "A willing target at zero hit points appears to die, but later revives.",
                properties: {
                    duration: "2 hours",
                    range: "Self or Visible ally",
                    castingTime: "1 Instant action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "Resounding Temporal Echo ",
                snippet: "Give targets an extra Main Action for a short time for System Strain.",
                properties: {
                    duration: "1d4+1 rounds",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "The Verdant Vallation",
                snippet: "Create a solid wall of plant life; it persists if planted in good earth",
                properties: {
                    duration: "1 hour per caster level",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 75"
            },
            {
                name: "Visitation of the Clement Clime",
                snippet: "You and three allies/level become immune to natural heat or cold.",
                properties: {
                    duration: "1 hour per caster level",
                    range: "Self and allies",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 75"
            }
        ],
        level3: [
            {
                name: "Adopt the Simulacular Visage",
                snippet: "Transform a target into a chosen humanoid shape until the next dawn.",
                properties: {
                    duration: "Until the next dawn",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Conjunct the Vital Viscera",
                snippet: "Merge living creatures to share hit points or body parts.",
                properties: {
                    duration: "1 hour",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Exhalation of Congelating Cold",
                snippet: "Freeze a target area, doing 1d6 dmg/two caster levels, with save.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet per level",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves",
                    damage: "1d6 per 2 caster levels"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "Foresightful Apprehension ",
                snippet: "Divine the most likely outcome of an action in the next five minutes.",
                properties: {
                    duration: "Instantaneous",
                    range: "Self",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "Glass Chimes of the Bamboo Terrace",
                snippet: "Summon chimes for long-distance messages or 3d6 area damage.",
                properties: {
                    duration: "Until shattered or end of scene",
                    range: "10 miles per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None",
                    damage: "3d6"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "The Howl of Light",
                snippet: "Cause an explosion doing 1d8 dmg/level in a large area, with save.",
                properties: {
                    duration: "Instantaneous",
                    range: "50 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Evasion halves",
                    damage: "1d8 per caster level"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "Phobic Storm",
                snippet: "Terrify foes within forty feet, forcing Morale checks and damage",
                properties: {
                    duration: "1 round per caster level",
                    range: "40 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "Scorn the Fetters of Earth",
                snippet: "You and an ally per level can briefly move through the air.",
                properties: {
                    duration: "Until end of the scene",
                    range: "Self or Visible ally",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 74"
            },
            {
                name: "The Torment of Tumefaction",
                snippet: "Curse a foe with hideous disfigurements that hurt them if they act.",
                properties: {
                    duration: "Until dispelled or end of scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 74"
            },
            {
                name: "Touch of Elucidating Intangibility",
                snippet: "Touch a barrier to see through it or make it briefly intangible.",
                properties: {
                    duration: "1 round per caster level",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 74"
            },
            {
                name: "Vallation of Specified Exclusion",
                snippet: "Draw a line that bars targets of a particular obvious type or kind.",
                properties: {
                    duration: "1 hour per caster level",
                    range: "Prepared Line",
                    castingTime: "1 Main action, 1 Move action to prepare line",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 74"
            }
        ],
        level4: [
            {
                name: "Calculation of the Phantasmal Eidolon",
                snippet: "Summon an obedient magical servitor that can fight for the caster.",
                properties: {
                    duration: "Until destroyed or dawn",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Contingent Excision of Arcana",
                snippet: "Cast the spell to later dispel magic as an Instant action once.",
                properties: {
                    duration: "Until used",
                    range: "Visible within 100 feet per level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Disjunctive Temporal Reversion",
                snippet: "The target can redo their current round\’s actions; can cast Instantly",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet",
                    castingTime: "Instant action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "Evert the Inwardness ",
                snippet: "Summon contents from a container or viscera from a living creature",
                properties: {
                    duration: "Instantaneous",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "The Grinding Geas",
                snippet: "Bind a target to obey a command or suffer a terminal disease",
                properties: {
                    duration: "Until dispelled",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 71"
            },
            {
                name: "Obnubilation of the Will",
                snippet: "A helpless target is made an intelligent slave to the caster\’s will.",
                properties: {
                    duration: "Until dispelled",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Ochre Sigil of Juxtaposition",
                snippet: "Swap targets between a current place and a distant prepared one.",
                properties: {
                    duration: "1 day",
                    range: "1 mile",
                    castingTime: "1 Main action per step",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "Pierce the Pallid Gate",
                snippet: "Create a short-ranged gate between two near known locations.",
                properties: {
                    duration: "1 round per caster level",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            },
            {
                name: "Sigil of Aeolian Auctoritas",
                snippet: "Create a blast of air or control weather in the nearby area.",
                properties: {
                    duration: "Instantaneous (blast) or 1 hour per caster level (weather)",
                    range: "Self (blast) or quarter mile radius (weather)",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates",
                    damage: "1d6 (blast)"
                },
                pageRef: "WWN p. 74"
            }
        ],
        level5: [
            {
                name: "Abdication of Temporal Presence",
                snippet: "Stop time for 1d4+1 rounds, though you can\’t affect the world.",
                properties: {
                    duration: "1d4 + 1 rounds",
                    range: "Self",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "Banishment to the Black Glass Labyrinth",
                snippet: "Exile targets to an extradimensional prison-maze for a time.",
                properties: {
                    duration: "Until ended",
                    range: "Visible within 300 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 68"
            },
            {
                name: "The Dazzling Prismatic Hemicycle",
                snippet: "Blast targets in a 100 foot cone to inflict random gruesome effects.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 foot cone",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 69"
            },
            {
                name: "Deluge of Hell",
                snippet: "Do 1d8 dmg/level in a huge area, but risk taking a quarter of it.",
                properties: {
                    duration: "Instantaneous",
                    range: "Visible within 3000 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical halves",
                    damage: "1d8 per caster level"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "The Earth as Clay",
                snippet: "Mold and shape natural stone and earth in a very large area.",
                properties: {
                    duration: "1 hour",
                    range: "300 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 70"
            },
            {
                name: "Invocation of the Invincible Citadel",
                snippet: "Create a force-shield bubble as an Instant action.",
                properties: {
                    duration: "Until exited",
                    range: "Self",
                    castingTime: "1 Instant action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 72"
            },
            {
                name: "Open the High Road",
                snippet: "Create a temporary gate to a prepared distant target point.",
                properties: {
                    duration: "1 minute per caster level",
                    range: "100 miles per caster level",
                    castingTime: "1 hour",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 73"
            }

        ]
    },
    elementalistNewMagic: {
        level1: [
            {
                name: "Aqueous Harmony",
                snippet: "Breathe and move freely in water, and ignore penalties from it.",
                properties: {
                    duration: "1 hour per caster level outside of water",
                    range: "Self and allies",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Flame Scrying",
                snippet: "Become aware of flames within 30 feet, and see through them.",
                properties: {
                    duration: "Until ended",
                    range: "thirty feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Elemental Favor",
                snippet: "Reshape a 10-foot cube of earth, stone, water, flame, or air within range.",
                properties: {
                    duration: "Until the end of the scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Elemental Spy",
                snippet: "Enchant a small amount of an element to see and listen through it.",
                properties: {
                    duration: "1 day per caster level",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            }
        ],
        level2: [
            {
                name: "Boreal Wings",
                snippet: "Give an ally the ability to fly for a short time.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible within 100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "The Burrower Below",
                snippet: "Create a tunnel through earth and stone.",
                properties: {
                    duration: "Instantaneous",
                    range: "20 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Flame Without End",
                snippet: "Create a persistent flame that does not extinguish.",
                properties: {
                    duration: "Until dispelled",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Pact of Stone and Sea",
                snippet: "Make a target immune to non-magical fire, water, earth, or wind.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            }
        ],
        level3: [
            {
                name: "Elemental Vallation",
                snippet: "Create a barrier of elemental energy.",
                properties: {
                    duration: "Until end of scene",
                    range: "200 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 78"
            },
            {
                name: "Like The Stones",
                snippet: "Charge your body with the qualities of fire, water, earth, or air.",
                properties: {
                    duration: "Until end of scene",
                    range: "Self",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 79"
            },
            {
                name: "Wind Walking",
                snippet: "Transform the target into a misty cloud, moving through the air.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 79"
            }
        ],
        level4: [
            {
                name: "Calcifying Scourge",
                snippet: "Inflict a curse that hardens the target's body or turns it to stone.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical reduces",
                },
                pageRef: "WWN p. 79"
            },
            {
                name: "Elemental Guardian",
                snippet: "Summon a guardian made of elemental energy.",
                properties: {
                    duration: "Until destroyed or dawn",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 79"
            }
        ],
        level5: [
            {
                name: "Fury of the Elements",
                snippet: "A cataclysmic storm of elemental energy devastates the area.",
                properties: {
                    duration: "1d6 rounds",
                    range: "200 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "None",
                    damage: "10d6"
                },
                pageRef: "WWN p. 79"
            },
            {
                name: "Tremors of the Depths",
                snippet: "Create a localized earthquake.",
                properties: {
                    duration: "5-10 minutes",
                    range: "Visible",
                    castingTime: "1 Main action, with 5 minute buildup",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 79"
            }
        ]
    },
    necromancerNewMagic: {
        level1: [
            {
                name: "Command the Dead",
                snippet: "Control the actions of the undead.",
                properties: {
                    duration: "Instantaneous",
                    range: "Visible within 100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Mental negates"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Query the Skull",
                snippet: "Speak with the dead.",
                properties: {
                    duration: "Instantaneous",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Smite the Dead",
                snippet: "Strike down the undead with a dispelling blast.",
                properties: {
                    duration: "Instantaneous",
                    range: "100 feet per caster level",
                    castingTime: "1 Main action",
                    savingThrow: "Physical reduces",
                    damage: "1d10 per caster level"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Terrible Liveliness",
                snippet: "Infuse a corpse with a semblance of life.",
                properties: {
                    duration: "Until dispelled or ended",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 84"
            }
        ],
        level2: [
            {
                name: "Augment Mortal Vitality",
                snippet: "Enhance the life force of a living creature.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Enfeebling Wave",
                snippet: "A wave of negative energy saps the strength of living creatures.",
                properties: {
                    duration: "Until end of scene",
                    range: "30 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Final Death",
                snippet: "Curse a living target to be unable to regain hit points and die instantly if it drops to 0 hit points.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 84"
            },
            {
                name: "Raise Corpse",
                snippet: "Animate a corpse to serve you.",
                properties: {
                    duration: "Until destroyed",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 84"
            }
        ],
        level3: [
            {
                name: "Compel Flesh",
                snippet: "Control the body of the undead or living creatures.",
                properties: {
                    duration: "Until end of scene",
                    range: "Visible within 100 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 85"
            },
            {
                name: "Festering Corpse",
                snippet: "Cause a living target to gain qualities of a corpse.",
                properties: {
                    duration: "Until ended",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "Physical negates"
                },
                pageRef: "WWN p. 85"
            },
            {
                name: "Forgetting the Grave",
                snippet: "Make a creature temporarily unable to die.",
                properties: {
                    duration: "1 round per caster level",
                    range: "Visible",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 85"
            },
            {
                name: "Merge Souls",
                snippet: "Cause two willing targets to share senses, thoughts, and hit points.",
                properties: {
                    duration: "Until daybreak",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 85"
            },
        ],
        level4: [
            {
                name: "Boneshaper",
                snippet: "Reshape the body of an undead or living creature.",
                properties: {
                    duration: "Until dispelled",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 85"
            },
            {
                name: "Raise Grave Knight",
                snippet: "Animate a powerful undead warrior to serve you.",
                properties: {
                    duration: "Until destroyed",
                    range: "Touch",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 85"
            }
        ],
        level5: [
            {
                name: "Call of the Tomb",
                snippet: "Remove all special defenses, guarantee hits, maximize damage to all in area.",
                properties: {
                    duration: "Instantaneous",
                    range: "40 feet",
                    castingTime: "1 Main action",
                    savingThrow: "Physical shortens duration"
                },
                pageRef: "WWN p. 85"
            },
            {
                name: "Everlasting",
                snippet: "Imbue allies with unquenchable life force, preventing them from going below 1 hit point.",
                properties: {
                    duration: "5 rounds",
                    range: "50 feet",
                    castingTime: "1 Main action",
                    savingThrow: "None"
                },
                pageRef: "WWN p. 85"
            }
        ]

    }
};