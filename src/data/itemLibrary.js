// Basic item library with generic items and WWN page references
// Items are organized by type for easy filtering

export const itemLibrary = {
  weapons: [
    {
      name: "Club",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d4",
        range: "Melee thrown 10'",
        cost: "Free"
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Greatclub",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d10",
        range: "Melee",
        cost: "1 sp",
        shock: {
          damage: "2",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Blackjack",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d4",
        range: "Melee",
        cost: "1 sp"
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Claw Blades",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee",
        cost: "10 sp",
        shock: {
          damage: "2",
          ac: "13"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Dagger",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d4",
        range: "Melee/Thrown 30'",
        cost: "3 sp",
        shock: {
          damage: "1",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Hand Axe",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee/Thrown 10'",
        cost: "10 sp",
        shock: {
          damage: "1",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "War Axe",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d10",
        range: "Melee",
        cost: "50 sp",
        shock: {
          damage: "3",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Longsword",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d8",
        range: "Melee",
        cost: "10 gp",
        shock: {
          damage: "2",
          ac: "13"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Greatsword",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d12",
        range: "Melee",
        cost: "25 gp",
        shock: {
          damage: "2",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Shortsword",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee",
        cost: "10 sp",
        shock: {
          damage: "2",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "War Hammer",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d8",
        range: "Melee",
        cost: "30 gp",
        shock: {
          damage: "1",
          ac: "18"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Great Hammer",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d10",
        range: "Melee",
        cost: "50 gp",
        shock: {
          damage: "2",
          ac: "18"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Halberd",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d10",
        range: "Melee",
        cost: "50 gp",
        shock: {
          damage: "2",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Light Spear",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee/Thrown 30'",
        cost: "3 sp",
        shock: {
          damage: "2",
          ac: "13"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Heavy Spear",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d10",
        range: "Melee",
        cost: "10 sp",
        shock: {
          damage: "2",
          ac: "15"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Mace",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee",
        cost: "15 gp",
        shock: {
          damage: "1",
          ac: "18"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Pike",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d8",
        range: "Melee",
        cost: "10 gp",
        shock: {
          damage: "1",
          ac: "18"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Staff",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "Melee",
        cost: "1 sp",
        shock: {
          damage: "1",
          ac: "13"
        }
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Longbow",
      type: "weapons",
      encumbrance: 2,
      properties: {
        damage: "1d8",
        range: "100'",
        cost: "20 sp",
        ammo: "Arrows"
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Shortbow",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d6",
        range: "50'",
        cost: "20 sp",
        ammo: "Arrows"
      },
      pageRef: "WWN p. 36-37"
    },
    {
      name: "Crossbow",
      type: "weapons",
      encumbrance: 1,
      properties: {
        damage: "1d10",
        range: "100'",
        cost: "10 sp",
        ammo: "Bolts"
      },
      pageRef: "WWN p. 36-37"
    }
  ],

  armor: [
    {
      name: "War Shirt",
      type: "armor",
      encumbrance: 0,
      properties: {
        ac: "11",
        cost: "5 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Buff Coat",
      type: "armor",
      encumbrance: 0,
      properties: {
        ac: "12",
        cost: "50 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Linothorax",
      type: "armor",
      encumbrance: 1,
      properties: {
        ac: "13",
        cost: "20 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "War Robe",
      type: "armor",
      encumbrance: 3,
      properties: {
        ac: "14",
        cost: "50 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Pieced Armor",
      type: "armor",
      encumbrance: 2,
      properties: {
        ac: "14",
        cost: "100 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Mail Shirt",
      type: "armor",
      encumbrance: 1,
      properties: {
        ac: "14",
        cost: "250 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Cuirass and Greaves",
      type: "armor",
      encumbrance: 2,
      properties: {
        ac: "15",
        cost: "250 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Scaled Armor",
      type: "armor",
      encumbrance: 3,
      properties: {
        ac: "16",
        cost: "500 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Mail Hauberk",
      type: "armor",
      encumbrance: 2,
      properties: {
        ac: "16",
        cost: "750 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Plate Armor",
      type: "armor",
      encumbrance: 2,
      properties: {
        ac: "17",
        cost: "1000 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Great Armor",
      type: "armor",
      encumbrance: 3,
      properties: {
        ac: "19",
        cost: "2000 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Grand Plate",
      type: "armor",
      encumbrance: 3,
      properties: {
        ac: "16",
        cost: "2000 sp"
      },
      pageRef: "WWN p. 35"
    },
    {
      name: "Shield",
      type: "armor",
      encumbrance: 1,
      properties: {
        ac: "+1",
        cost: "10 sp"
      },
      pageRef: "WWN p. 35"
    }
  ],

  gear: [
    {
      name: "Backpack",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "2 sp",
        capacity: "Reduces encumbrance of carried items"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Rope (50')",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "2 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Torch",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "2 cp",
        duration: "1 hour light"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Lantern",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "10 sp",
        fuel: "Oil flask (4 hour light)"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Oil Flask",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "1 sp",
        use: "Lantern fuel or weapon"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Rations (1 week)",
      type: "gear",
      encumbrance: 4,
      properties: {
        cost: "5 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Waterskin",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "1 sp",
        capacity: "1 gallon water"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Bedroll",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "2 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Blanket",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "5 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Crowbar",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "4 sp",
        use: "Force doors/containers"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Grappling Hook",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "5 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Hammer",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "2 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Pitons (10)",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "1 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Arrows (20)",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "2 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Boots",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "2 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Candle",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "1 cp",
        duration: "1 hour light"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Common Clothes",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "25 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Fine Clothes",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "100 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Noble Clothes",
      type: "gear",
      encumbrance: 2,
      properties: {
        cost: "500 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Cooking Utensils",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "4 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Firewood (1 bundle)",
      type: "gear",
      encumbrance: 4,
      properties: {
        cost: "2 cp",
        duration: "1 night's fire"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Metal Flask",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "3 sp",
        capacity: "1 pint liquid"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Healer's Pouch",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "5 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Hand Mirror",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "10 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Paper (10 sheet)",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "1 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Sack",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "1 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Shovel, pick, or similar tool",
      type: "gear",
      encumbrance: 2,
      properties: {
        cost: "4 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Tinder Box",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "1 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Writing Kit",
      type: "gear",
      encumbrance: 1,
      properties: {
        cost: "3 sp"
      },
      pageRef: "WWN p. 33"
    },
    {
      name: "Thieves' Tools",
      type: "gear",
      encumbrance: 0,
      properties: {
        cost: "25 gp",
        use: "Pick locks, disable traps"
      },
      pageRef: "WWN p. 33"
    }
  ],

  property: [
    {
      name: "Cart",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "50 sp",
        capacity: "Can carry large loads",
        requirement: "Draft animal needed"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Wagon",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "35 gp",
        capacity: "Large cargo capacity",
        requirement: "Draft animals needed"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Carriage",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "100 gp",
        capacity: "Passenger transport",
        requirement: "Horses needed"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Rowboat",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "50 gp",
        capacity: "2-4 passengers",
        use: "River/lake travel"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Sailing Ship (Merchant)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "5,000 sp",
        capacity: "Crew of 10-20",
        use: "Ocean travel"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Sailing Ship (Warship)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "50,000 sp",
        capacity: "Crew of 50-100",
        use: "Ocean travel"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Horse (Riding)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "200 sp",
        upkeep: "2 sp/day",
        use: "Personal mount"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Horse (War)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "2000 sp",
        upkeep: "2 sp/day",
        use: "Combat mount"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Mule",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "30 sp",
        upkeep: "1 sp/day",
        use: "Pack animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Ox",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "15 sp",
        upkeep: "1 sp/day",
        use: "Draft animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Chicken",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "5 cp",
        upkeep: "1 sp/day",
        use: "Farm animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Pig",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "3 sp",
        upkeep: "1 sp/day",
        use: "Farm animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Dog",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "20 sp",
        upkeep: "1 sp/day",
        use: "Guard animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Sheep or Goat",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "5 sp",
        upkeep: "1 sp/day",
        use: "Farm animal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Cottage",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "600 gp",
        size: "Small dwelling",
        upkeep: "Minimal"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "House (Town)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "1,200 gp",
        size: "Urban dwelling",
        upkeep: "Moderate"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Manor House",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "5,000 gp",
        size: "Large estate",
        upkeep: "High"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Shop/Workshop",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "2,000 gp",
        use: "Business premises",
        income: "Potential revenue"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Inn/Tavern",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "3,000 gp",
        use: "Hospitality business",
        income: "Regular revenue"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "Farmland (Acre)",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "100 gp",
        use: "Agricultural land",
        income: "Seasonal crop yield"
      },
      pageRef: "WWN p. 33-34"
    },
    {
      name: "City Lot",
      type: "property",
      encumbrance: 0,
      properties: {
        cost: "500 gp",
        use: "Urban building site",
        potential: "Development opportunity"
      },
      pageRef: "WWN p. 33-34"
    }
  ]
};

// Helper function to get all items of a specific type
export const getItemsByType = (type) => {
  return itemLibrary[type] || [];
};

// Helper function to get all items
export const getAllItems = () => {
  return Object.values(itemLibrary).flat();
};

// Helper function to search items by name
export const searchItems = (searchTerm) => {
  const allItems = getAllItems();
  return allItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
