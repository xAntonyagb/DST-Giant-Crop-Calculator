/* ============================================================================
 * DST Farming Calculator — Core Crops, Seasons, Nutrients & Mechanics Data
 * Auto-generated from verified wiki_assets_and_mechanics.json & meta_extracted.json
 * Pure ES6+ IIFE (file:// and HTTP safe, Node.js test compatible)
 * ============================================================================ */
(function (root) {
  'use strict';

  var DSTFarm = (root.DSTFarm = root.DSTFarm || {});

  DSTFarm.SEASON_LIST = ["autumn","winter","spring","summer"];

  DSTFarm.SEASONS = {
  "autumn": {
    "id": "autumn",
    "namePt": "Autumn",
    "nameEn": "Autumn",
    "shortPt": "Aut",
    "color": "#D97724",
    "iconUrl": "assets/wiki/Autumn_Icon.png",
    "fallbackGlyph": "AU"
  },
  "winter": {
    "id": "winter",
    "namePt": "Winter",
    "nameEn": "Winter",
    "shortPt": "Win",
    "color": "#5B9BD5",
    "iconUrl": "assets/wiki/Winter_Icon.png",
    "fallbackGlyph": "IN"
  },
  "spring": {
    "id": "spring",
    "namePt": "Spring",
    "nameEn": "Spring",
    "shortPt": "Spr",
    "color": "#6BBF59",
    "iconUrl": "assets/wiki/Spring_Icon.png",
    "fallbackGlyph": "PR"
  },
  "summer": {
    "id": "summer",
    "namePt": "Summer",
    "nameEn": "Summer",
    "shortPt": "Sum",
    "color": "#D65238",
    "iconUrl": "assets/wiki/Summer_Icon.png",
    "fallbackGlyph": "SU"
  }
};

  DSTFarm.NUTRIENTS = {
  "G": {
    "key": "G",
    "id": "growth_formula",
    "namePt": "Growth Formula",
    "shortPt": "Formula",
    "nameEn": "Growth Formula",
    "color": "#4CC990",
    "iconUrl": "assets/wiki/Growth_Formula_Nutrient.png",
    "itemIconUrl": "assets/wiki/Super_Growth_Formula.png"
  },
  "C": {
    "key": "C",
    "id": "compost",
    "namePt": "Compost",
    "shortPt": "Compost",
    "nameEn": "Compost",
    "color": "#D49442",
    "iconUrl": "assets/wiki/Compost_Nutrient.png",
    "itemIconUrl": "assets/wiki/Rot.png"
  },
  "M": {
    "key": "M",
    "id": "manure",
    "namePt": "Manure",
    "shortPt": "Manure",
    "nameEn": "Manure",
    "color": "#C67152",
    "iconUrl": "assets/wiki/Manure_Nutrient.png",
    "itemIconUrl": "assets/wiki/Manure.png"
  }
};

  DSTFarm.CROPS = {
  "asparagus": {
    "id": "asparagus",
    "namePt": "Asparagus",
    "foodType": "vegetable",
    "shortPt": "Asparagus",
    "nameEn": "Asparagus",
    "aliases": [
      "Aspargo"
    ],
    "seedNamePt": "Tubular Seeds",
    "seedNameEn": "Tubular Seeds",
    "preferredSeasons": [
      "winter",
      "spring"
    ],
    "seedChanceBySeason": {
      "autumn": 2.7,
      "winter": 6.6,
      "spring": 5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": 2,
      "C": -4,
      "M": 2
    },
    "arrows": {
      "G": 1,
      "C": -2,
      "M": 1
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Asparagus.png",
      "giant": "assets/wiki/Giant_Asparagus.png",
      "seed": "assets/wiki/Tubular_Seeds.png"
    },
    "accentColor": "#6B9B4B",
    "monogram": "AS"
  },
  "carrot": {
    "id": "carrot",
    "namePt": "Carrot",
    "foodType": "vegetable",
    "shortPt": "Carrot",
    "nameEn": "Carrot",
    "aliases": [
      "Cenoura"
    ],
    "seedNamePt": "Oblong Seeds",
    "seedNameEn": "Oblong Seeds",
    "preferredSeasons": [
      "autumn",
      "winter",
      "spring"
    ],
    "seedChanceBySeason": {
      "autumn": 13.2,
      "winter": 16.4,
      "spring": 12.4,
      "summer": 7.9
    },
    "nutrientsPerStage": {
      "G": -4,
      "C": 2,
      "M": 2
    },
    "arrows": {
      "G": -2,
      "C": 1,
      "M": 1
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Carrot.png",
      "giant": "assets/wiki/Giant_Carrots.png",
      "seed": "assets/wiki/Oblong_Seeds.png"
    },
    "accentColor": "#E07828",
    "monogram": "CN"
  },
  "corn": {
    "id": "corn",
    "namePt": "Corn",
    "foodType": "vegetable",
    "shortPt": "Corn",
    "nameEn": "Corn",
    "aliases": [
      "Milho"
    ],
    "seedNamePt": "Clustered Seeds",
    "seedNameEn": "Clustered Seeds",
    "preferredSeasons": [
      "autumn",
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 13.2,
      "winter": 8.2,
      "spring": 12.4,
      "summer": 15.7
    },
    "nutrientsPerStage": {
      "G": 2,
      "C": -4,
      "M": 2
    },
    "arrows": {
      "G": 1,
      "C": -2,
      "M": 1
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Corn.png",
      "giant": "assets/wiki/Giant_Corn.png",
      "seed": "assets/wiki/Clustered_Seeds.png"
    },
    "accentColor": "#E3B63B",
    "monogram": "MI"
  },
  "dragon_fruit": {
    "id": "dragon_fruit",
    "namePt": "Dragon Fruit",
    "foodType": "fruit",
    "shortPt": "Dragon Fruit",
    "nameEn": "Dragon Fruit",
    "aliases": [
      "Dragonfruit",
      "Fruta do Dragão",
      "Pitaia"
    ],
    "seedNamePt": "Bulbous Seeds",
    "seedNameEn": "Bulbous Seeds",
    "preferredSeasons": [
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 1.4,
      "winter": 1.7,
      "spring": 2.5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": 4,
      "C": 4,
      "M": -8
    },
    "arrows": {
      "G": 2,
      "C": 2,
      "M": -4
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.02,
      "tier": "medium",
      "labelPt": "Medium"
    },
    "icons": {
      "normal": "assets/wiki/Dragon_Fruit.png",
      "giant": "assets/wiki/Giant_Dragon_Fruit.png",
      "seed": "assets/wiki/Bulbous_Seeds.png"
    },
    "accentColor": "#D44B7A",
    "monogram": "PA"
  },
  "durian": {
    "id": "durian",
    "namePt": "Durian",
    "foodType": "fruit",
    "shortPt": "Durian",
    "nameEn": "Durian",
    "aliases": [
      "Duriao",
      "Durião"
    ],
    "seedNamePt": "Brittle Seed Pods",
    "seedNameEn": "Brittle Seed Pods",
    "preferredSeasons": [
      "spring"
    ],
    "seedChanceBySeason": {
      "autumn": 1.4,
      "winter": 1.7,
      "spring": 2.5,
      "summer": 1.6
    },
    "nutrientsPerStage": {
      "G": 4,
      "C": -8,
      "M": 4
    },
    "arrows": {
      "G": 2,
      "C": -4,
      "M": 2
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Durian.png",
      "giant": "assets/wiki/Giant_Durian.png",
      "seed": "assets/wiki/Brittle_Seed_Pods.png"
    },
    "accentColor": "#8C9942",
    "monogram": "DU"
  },
  "eggplant": {
    "id": "eggplant",
    "namePt": "Eggplant",
    "foodType": "vegetable",
    "shortPt": "Eggplant",
    "nameEn": "Eggplant",
    "aliases": [
      "Berinjela"
    ],
    "seedNamePt": "Swirly Seeds",
    "seedNameEn": "Swirly Seeds",
    "preferredSeasons": [
      "autumn",
      "spring"
    ],
    "seedChanceBySeason": {
      "autumn": 5.3,
      "winter": 3.3,
      "spring": 5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": 2,
      "C": 2,
      "M": -4
    },
    "arrows": {
      "G": 1,
      "C": 1,
      "M": -2
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.02,
      "tier": "medium",
      "labelPt": "Medium"
    },
    "icons": {
      "normal": "assets/wiki/Eggplant.png",
      "giant": "assets/wiki/Giant_Eggplant.png",
      "seed": "assets/wiki/Swirly_Seeds.png"
    },
    "accentColor": "#7E5299",
    "monogram": "BE"
  },
  "garlic": {
    "id": "garlic",
    "namePt": "Garlic",
    "foodType": "vegetable",
    "shortPt": "Garlic",
    "nameEn": "Garlic",
    "aliases": [
      "Alho"
    ],
    "seedNamePt": "Seed Pods",
    "seedNameEn": "Seed Pods",
    "preferredSeasons": [
      "autumn",
      "winter",
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 2.7,
      "winter": 3.3,
      "spring": 2.5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": 4,
      "C": -8,
      "M": 4
    },
    "arrows": {
      "G": 2,
      "C": -4,
      "M": 2
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Garlic.png",
      "giant": "assets/wiki/Giant_Garlic.png",
      "seed": "assets/wiki/Seed_Pods.png"
    },
    "accentColor": "#C9BFA8",
    "monogram": "AL"
  },
  "onion": {
    "id": "onion",
    "namePt": "Onion",
    "foodType": "vegetable",
    "shortPt": "Onion",
    "nameEn": "Onion",
    "aliases": [
      "Cebola"
    ],
    "seedNamePt": "Pointy Seeds",
    "seedNameEn": "Pointy Seeds",
    "preferredSeasons": [
      "autumn",
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 2.7,
      "winter": 1.7,
      "spring": 2.5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": -8,
      "C": 4,
      "M": 4
    },
    "arrows": {
      "G": -4,
      "C": 2,
      "M": 2
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.02,
      "tier": "medium",
      "labelPt": "Medium"
    },
    "icons": {
      "normal": "assets/wiki/Onion.png",
      "giant": "assets/wiki/Giant_Onion.png",
      "seed": "assets/wiki/Pointy_Seeds.png"
    },
    "accentColor": "#B58A4A",
    "monogram": "CB"
  },
  "pepper": {
    "id": "pepper",
    "namePt": "Pepper",
    "foodType": "vegetable",
    "shortPt": "Pepper",
    "nameEn": "Pepper",
    "aliases": [
      "Pimenta"
    ],
    "seedNamePt": "Lumpy Seeds",
    "seedNameEn": "Lumpy Seeds",
    "preferredSeasons": [
      "autumn",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 2.7,
      "winter": 1.7,
      "spring": 1.3,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": 4,
      "C": 4,
      "M": -8
    },
    "arrows": {
      "G": 2,
      "C": 2,
      "M": -4
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Pepper.png",
      "giant": "assets/wiki/Giant_Pepper.png",
      "seed": "assets/wiki/Lumpy_Seeds.png"
    },
    "accentColor": "#CC3F33",
    "monogram": "PI"
  },
  "pomegranate": {
    "id": "pomegranate",
    "namePt": "Pomegranate",
    "foodType": "fruit",
    "shortPt": "Pomegranate",
    "nameEn": "Pomegranate",
    "aliases": [
      "Roma",
      "Romã"
    ],
    "seedNamePt": "Windblown Seeds",
    "seedNameEn": "Windblown Seeds",
    "preferredSeasons": [
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 1.4,
      "winter": 1.7,
      "spring": 2.5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": -8,
      "C": 4,
      "M": 4
    },
    "arrows": {
      "G": -4,
      "C": 2,
      "M": 2
    },
    "nutrientTier": "tier2",
    "water": {
      "rate": 0.02,
      "tier": "medium",
      "labelPt": "Medium"
    },
    "icons": {
      "normal": "assets/wiki/Pomegranate.png",
      "giant": "assets/wiki/Giant_Pomegranate.png",
      "seed": "assets/wiki/Windblown_Seeds.png"
    },
    "accentColor": "#B83B4B",
    "monogram": "RO"
  },
  "potato": {
    "id": "potato",
    "namePt": "Potato",
    "foodType": "vegetable",
    "shortPt": "Potato",
    "nameEn": "Potato",
    "aliases": [
      "Batata"
    ],
    "seedNamePt": "Fluffy Seeds",
    "seedNameEn": "Fluffy Seeds",
    "preferredSeasons": [
      "autumn",
      "winter",
      "spring"
    ],
    "seedChanceBySeason": {
      "autumn": 13.2,
      "winter": 16.4,
      "spring": 12.4,
      "summer": 7.9
    },
    "nutrientsPerStage": {
      "G": 2,
      "C": 2,
      "M": -4
    },
    "arrows": {
      "G": 1,
      "C": 1,
      "M": -2
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.0075,
      "tier": "low",
      "labelPt": "Low"
    },
    "icons": {
      "normal": "assets/wiki/Potato.png",
      "giant": "assets/wiki/Giant_Potato.png",
      "seed": "assets/wiki/Fluffy_Seeds.png"
    },
    "accentColor": "#B08758",
    "monogram": "BA"
  },
  "pumpkin": {
    "id": "pumpkin",
    "namePt": "Pumpkin",
    "foodType": "vegetable",
    "shortPt": "Pumpkin",
    "nameEn": "Pumpkin",
    "aliases": [
      "Abobora",
      "Abóbora"
    ],
    "seedNamePt": "Sharp Seeds",
    "seedNameEn": "Sharp Seeds",
    "preferredSeasons": [
      "autumn",
      "winter"
    ],
    "seedChanceBySeason": {
      "autumn": 5.3,
      "winter": 6.6,
      "spring": 2.5,
      "summer": 3.2
    },
    "nutrientsPerStage": {
      "G": -4,
      "C": 2,
      "M": 2
    },
    "arrows": {
      "G": -2,
      "C": 1,
      "M": 1
    },
    "nutrientTier": "tier1",
    "water": {
      "rate": 0.02,
      "tier": "medium",
      "labelPt": "Medium"
    },
    "icons": {
      "normal": "assets/wiki/Pumpkin.png",
      "giant": "assets/wiki/Giant_Pumpkin.png",
      "seed": "assets/wiki/Sharp_Seeds.png"
    },
    "accentColor": "#D96B27",
    "monogram": "AB"
  },
  "toma_root": {
    "id": "toma_root",
    "namePt": "Toma Root",
    "foodType": "vegetable",
    "shortPt": "Toma Root",
    "nameEn": "Toma Root",
    "aliases": [
      "Tomato",
      "Tomate",
      "Raiz de Tomate"
    ],
    "seedNamePt": "Spiky Seeds",
    "seedNameEn": "Spiky Seeds",
    "preferredSeasons": [
      "autumn",
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 13.2,
      "winter": 8.2,
      "spring": 12.4,
      "summer": 15.7
    },
    "nutrientsPerStage": {
      "G": -2,
      "C": -2,
      "M": 4
    },
    "arrows": {
      "G": -1,
      "C": -1,
      "M": 2
    },
    "nutrientTier": "dual",
    "water": {
      "rate": 0.035,
      "tier": "high",
      "labelPt": "High"
    },
    "icons": {
      "normal": "assets/wiki/Toma_Root.png",
      "giant": "assets/wiki/Giant_Toma_Root.png",
      "seed": "assets/wiki/Spiky_Seeds.png"
    },
    "accentColor": "#D94638",
    "monogram": "TO"
  },
  "watermelon": {
    "id": "watermelon",
    "namePt": "Watermelon",
    "foodType": "fruit",
    "shortPt": "Watermelon",
    "nameEn": "Watermelon",
    "aliases": [
      "Melancia"
    ],
    "seedNamePt": "Square Seeds",
    "seedNameEn": "Square Seeds",
    "preferredSeasons": [
      "spring",
      "summer"
    ],
    "seedChanceBySeason": {
      "autumn": 2.7,
      "winter": 3.3,
      "spring": 5,
      "summer": 6.3
    },
    "nutrientsPerStage": {
      "G": 4,
      "C": -2,
      "M": -2
    },
    "arrows": {
      "G": 2,
      "C": -1,
      "M": -1
    },
    "nutrientTier": "dual",
    "water": {
      "rate": 0.035,
      "tier": "high",
      "labelPt": "High"
    },
    "icons": {
      "normal": "assets/wiki/Watermelon.png",
      "giant": "assets/wiki/Giant_Watermelon.png",
      "seed": "assets/wiki/Square_Seeds.png"
    },
    "accentColor": "#4D9E63",
    "monogram": "ME"
  }
};

  DSTFarm.CROP_LIST = Object.keys(DSTFarm.CROPS)
    .map(function (id) { return DSTFarm.CROPS[id]; })
    .sort(function (a, b) { return a.nameEn.localeCompare(b.nameEn, 'en'); });

  DSTFarm.FERTILIZERS = [
  {
    "id": "manure",
    "namePt": "Manure",
    "nameEn": "Manure (Poop)",
    "nutrient": "M",
    "perUse": {
      "G": 0,
      "C": 0,
      "M": 8
    },
    "uses": 1,
    "totalPerItem": {
      "G": 0,
      "C": 0,
      "M": 8
    },
    "iconUrl": "assets/wiki/Manure.png"
  },
  {
    "id": "guano",
    "namePt": "Guano",
    "nameEn": "Guano",
    "nutrient": "M",
    "perUse": {
      "G": 0,
      "C": 0,
      "M": 16
    },
    "uses": 1,
    "totalPerItem": {
      "G": 0,
      "C": 0,
      "M": 16
    },
    "iconUrl": "assets/wiki/Guano.png"
  },
  {
    "id": "bucket_o_poop",
    "namePt": "Bucket-o-poop",
    "nameEn": "Bucket-o-poop",
    "nutrient": "M",
    "perUse": {
      "G": 0,
      "C": 0,
      "M": 16
    },
    "uses": 10,
    "totalPerItem": {
      "G": 0,
      "C": 0,
      "M": 160
    },
    "iconUrl": "assets/wiki/Bucket-o-poop.png"
  },
  {
    "id": "rot",
    "namePt": "Rot",
    "nameEn": "Rot",
    "nutrient": "C",
    "perUse": {
      "G": 0,
      "C": 8,
      "M": 0
    },
    "uses": 1,
    "totalPerItem": {
      "G": 0,
      "C": 8,
      "M": 0
    },
    "iconUrl": "assets/wiki/Rot.png"
  },
  {
    "id": "rotten_egg",
    "namePt": "Rotten Egg",
    "nameEn": "Rotten Egg",
    "nutrient": "C",
    "perUse": {
      "G": 0,
      "C": 16,
      "M": 0
    },
    "uses": 1,
    "totalPerItem": {
      "G": 0,
      "C": 16,
      "M": 0
    },
    "iconUrl": null
  },
  {
    "id": "compost",
    "namePt": "Compost",
    "nameEn": "Compost",
    "nutrient": "C",
    "perUse": {
      "G": 0,
      "C": 24,
      "M": 0
    },
    "uses": 1,
    "totalPerItem": {
      "G": 0,
      "C": 24,
      "M": 0
    },
    "iconUrl": "assets/wiki/Compost.png"
  },
  {
    "id": "super_growth_formula",
    "namePt": "Super Growth Formula",
    "nameEn": "Super Growth Formula",
    "nutrient": "G",
    "perUse": {
      "G": 32,
      "C": 0,
      "M": 0
    },
    "uses": 5,
    "totalPerItem": {
      "G": 160,
      "C": 0,
      "M": 0
    },
    "iconUrl": "assets/wiki/Super_Growth_Formula.png"
  },
  {
    "id": "spoiled_fish",
    "namePt": "Spoiled Fish",
    "nameEn": "Spoiled Fish",
    "nutrient": "G",
    "perUse": {
      "G": 16,
      "C": 0,
      "M": 0
    },
    "uses": 1,
    "totalPerItem": {
      "G": 16,
      "C": 0,
      "M": 0
    },
    "iconUrl": null
  }
];

  DSTFarm.UI_ICONS = {
  "farm_soil": "assets/wiki/Farm_Soil.png",
  "garden_hoe": "assets/wiki/Garden_Hoe.png",
  "watering_can": "assets/wiki/Watering_Can.png",
  "friendly_fruit_fly": "assets/wiki/Friendly_Fruit_Fly.png",
  "produce_scale": "assets/wiki/Produce_Scale.png",
  "seeds_generic": "assets/wiki/Seeds.png",
  "gardeneer_hat": "assets/wiki/Gardeneer_Hat.png"
};

  DSTFarm.MECHANICS = {
  "MAX_PLANTS_PER_TILE": 10,
  "CLASSIC_MAX_PER_TILE": 9,
  "MIN_FAMILY_COUNT": 4,
  "FAMILY_RADIUS_UNITS": 4,
  "TILE_WORLD_SIZE": 4,
  "GROWTH_STAGES": 4,
  "GIANT_AVG_CROPS": 2.75,
  "GIANT_AVG_SEEDS": 2.25
};
})(typeof window !== 'undefined' ? window : globalThis);
