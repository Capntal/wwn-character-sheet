// Library of spells for WWN with page references
// Spells are organized by tradition and level

export const spellLibrary = {
    highMagic: [
        {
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
            ],
            level3: [

            ],
            level4: [

            ],
            level5: [

            ]
        }
    ]
};