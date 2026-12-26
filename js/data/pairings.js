/* ============================================================================
 * DST Farming Calculator — Complete Verified Pairing Tables (45 Auto + 128 Fert)
 * Auto-generated from Lakhnish_monster meta_extracted.json (100% brute-force verified)
 * Pure ES6+ IIFE (file:// and HTTP safe, Node.js test compatible)
 * ============================================================================ */
(function (root) {
  'use strict';

  var DSTFarm = (root.DSTFarm = root.DSTFarm || {});

  DSTFarm.SEASON_EQUIVALENCES = {
  "autumn": [
    {
      "equivKey": "onion",
      "cropIds": [
        "onion"
      ],
      "labelPt": "Onion",
      "labelEn": "Onion",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": -8,
        "C": 4,
        "M": 4
      }
    },
    {
      "equivKey": "carrot|pumpkin",
      "cropIds": [
        "carrot",
        "pumpkin"
      ],
      "labelPt": "Carrot / Pumpkin",
      "labelEn": "Carrot/Pumpkin",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": -4,
        "C": 2,
        "M": 2
      }
    },
    {
      "equivKey": "toma_root",
      "cropIds": [
        "toma_root"
      ],
      "labelPt": "Toma Root",
      "labelEn": "Toma Root",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": -2,
        "C": -2,
        "M": 4
      }
    },
    {
      "equivKey": "corn",
      "cropIds": [
        "corn"
      ],
      "labelPt": "Corn",
      "labelEn": "Corn",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 2,
        "C": -4,
        "M": 2
      }
    },
    {
      "equivKey": "eggplant|potato",
      "cropIds": [
        "eggplant",
        "potato"
      ],
      "labelPt": "Eggplant / Potato",
      "labelEn": "Eggplant/Potato",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": 2,
        "C": 2,
        "M": -4
      }
    },
    {
      "equivKey": "garlic",
      "cropIds": [
        "garlic"
      ],
      "labelPt": "Garlic",
      "labelEn": "Garlic",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": -8,
        "M": 4
      }
    },
    {
      "equivKey": "pepper",
      "cropIds": [
        "pepper"
      ],
      "labelPt": "Pepper",
      "labelEn": "Pepper",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": 4,
        "M": -8
      }
    }
  ],
  "winter": [
    {
      "equivKey": "carrot|pumpkin",
      "cropIds": [
        "carrot",
        "pumpkin"
      ],
      "labelPt": "Carrot / Pumpkin",
      "labelEn": "Carrot/Pumpkin",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": -4,
        "C": 2,
        "M": 2
      }
    },
    {
      "equivKey": "asparagus",
      "cropIds": [
        "asparagus"
      ],
      "labelPt": "Asparagus",
      "labelEn": "Asparagus",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 2,
        "C": -4,
        "M": 2
      }
    },
    {
      "equivKey": "potato",
      "cropIds": [
        "potato"
      ],
      "labelPt": "Potato",
      "labelEn": "Potato",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 2,
        "C": 2,
        "M": -4
      }
    },
    {
      "equivKey": "garlic",
      "cropIds": [
        "garlic"
      ],
      "labelPt": "Garlic",
      "labelEn": "Garlic",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": -8,
        "M": 4
      }
    }
  ],
  "spring": [
    {
      "equivKey": "onion|pomegranate",
      "cropIds": [
        "onion",
        "pomegranate"
      ],
      "labelPt": "Onion / Pomegranate",
      "labelEn": "Onion/Pomegranate",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": -8,
        "C": 4,
        "M": 4
      }
    },
    {
      "equivKey": "carrot",
      "cropIds": [
        "carrot"
      ],
      "labelPt": "Carrot",
      "labelEn": "Carrot",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": -4,
        "C": 2,
        "M": 2
      }
    },
    {
      "equivKey": "toma_root",
      "cropIds": [
        "toma_root"
      ],
      "labelPt": "Toma Root",
      "labelEn": "Toma Root",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": -2,
        "C": -2,
        "M": 4
      }
    },
    {
      "equivKey": "asparagus|corn",
      "cropIds": [
        "asparagus",
        "corn"
      ],
      "labelPt": "Asparagus / Corn",
      "labelEn": "Asparagus/Corn",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": 2,
        "C": -4,
        "M": 2
      }
    },
    {
      "equivKey": "eggplant|potato",
      "cropIds": [
        "eggplant",
        "potato"
      ],
      "labelPt": "Eggplant / Potato",
      "labelEn": "Eggplant/Potato",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": 2,
        "C": 2,
        "M": -4
      }
    },
    {
      "equivKey": "durian|garlic",
      "cropIds": [
        "durian",
        "garlic"
      ],
      "labelPt": "Durian / Garlic",
      "labelEn": "Durian/Garlic",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": 4,
        "C": -8,
        "M": 4
      }
    },
    {
      "equivKey": "watermelon",
      "cropIds": [
        "watermelon"
      ],
      "labelPt": "Watermelon",
      "labelEn": "Watermelon",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": -2,
        "M": -2
      }
    },
    {
      "equivKey": "dragon_fruit",
      "cropIds": [
        "dragon_fruit"
      ],
      "labelPt": "Dragon Fruit",
      "labelEn": "Dragon Fruit",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": 4,
        "M": -8
      }
    }
  ],
  "summer": [
    {
      "equivKey": "onion|pomegranate",
      "cropIds": [
        "onion",
        "pomegranate"
      ],
      "labelPt": "Onion / Pomegranate",
      "labelEn": "Onion/Pomegranate",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": -8,
        "C": 4,
        "M": 4
      }
    },
    {
      "equivKey": "toma_root",
      "cropIds": [
        "toma_root"
      ],
      "labelPt": "Toma Root",
      "labelEn": "Toma Root",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": -2,
        "C": -2,
        "M": 4
      }
    },
    {
      "equivKey": "corn",
      "cropIds": [
        "corn"
      ],
      "labelPt": "Corn",
      "labelEn": "Corn",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 2,
        "C": -4,
        "M": 2
      }
    },
    {
      "equivKey": "garlic",
      "cropIds": [
        "garlic"
      ],
      "labelPt": "Garlic",
      "labelEn": "Garlic",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": -8,
        "M": 4
      }
    },
    {
      "equivKey": "watermelon",
      "cropIds": [
        "watermelon"
      ],
      "labelPt": "Watermelon",
      "labelEn": "Watermelon",
      "isEquivalenceGroup": false,
      "nutrientsPerStage": {
        "G": 4,
        "C": -2,
        "M": -2
      }
    },
    {
      "equivKey": "dragon_fruit|pepper",
      "cropIds": [
        "dragon_fruit",
        "pepper"
      ],
      "labelPt": "Dragon Fruit / Pepper",
      "labelEn": "Dragon Fruit/Pepper",
      "isEquivalenceGroup": true,
      "nutrientsPerStage": {
        "G": 4,
        "C": 4,
        "M": -8
      }
    }
  ]
};

  DSTFarm.AUTO_PAIRINGS = [
  {
    "id": "auto_autumn_2c_1to1_eggplant-potato_toma_root",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "1:1 4x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_3c_1to1to1_carrot-pumpkin_corn_eggplant-potato",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "1:1:1 4x Carrot/Pumpkin + 4x Corn + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_3c_1to1to1_garlic_onion_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "garlic",
      "onion",
      "pepper"
    ],
    "docVerbatim": "1:1:1 4x Garlic + 4x Onion + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_3c_2to1_toma_root_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "pepper"
    ],
    "docVerbatim": "2:1 8x Toma Root + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_4c_2to1to1_carrot-pumpkin_garlic_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "garlic",
      "pepper"
    ],
    "docVerbatim": "2:1:1 8x Carrot/Pumpkin + 4x Garlic + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_4c_2to1to1_corn_onion_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "onion",
      "pepper"
    ],
    "docVerbatim": "2:1:1 8x Corn + 4x Onion + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_4c_2to1to1_eggplant-potato_garlic_onion",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "garlic",
      "onion"
    ],
    "docVerbatim": "2:1:1 8x Eggplant/Potato + 4x Garlic + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_4c_1to1to1to1_carrot-pumpkin_corn_pepper_toma_root",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "1:1:1:1 8x Carrot/Pumpkin + 8x Corn + 8x Pepper + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_3to1to1_toma_root_eggplant-potato_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "eggplant",
      "potato",
      "pepper"
    ],
    "docVerbatim": "3:1:1 12x Toma Root + 4x Eggplant/Potato + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_2to2to1_carrot-pumpkin_corn_pepper",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "pepper"
    ],
    "docVerbatim": "2:2:1 8x Carrot/Pumpkin + 8x Corn + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_2to2to1_carrot-pumpkin_eggplant-potato_garlic",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "eggplant",
      "potato",
      "garlic"
    ],
    "docVerbatim": "2:2:1 8x Carrot/Pumpkin + 8x Eggplant/Potato + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_2to2to1_corn_eggplant-potato_onion",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "eggplant",
      "potato",
      "onion"
    ],
    "docVerbatim": "2:2:1 8x Corn + 8x Eggplant/Potato + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_2to1to1to1_eggplant-potato_carrot-pumpkin_corn_toma_root",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "pumpkin",
      "corn",
      "toma_root"
    ],
    "docVerbatim": "2:1:1:1 8x Eggplant/Potato + 4x Carrot/Pumpkin + 4x Corn + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_autumn_5c_1to1to1to1to1_eggplant-potato_garlic_onion_pepper_toma_root",
    "season": "autumn",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "garlic",
      "onion",
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "1:1:1:1:1 8x Eggplant/Potato + 8x Garlic + 8x Onion + 8x Pepper + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_winter_3c_1to1to1_asparagus_carrot-pumpkin_potato",
    "season": "winter",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "carrot",
      "pumpkin",
      "potato"
    ],
    "docVerbatim": "1:1:1 4x Asparagus + 4x Carrot/Pumpkin + 4x Potato",
    "auditNotePt": null
  },
  {
    "id": "auto_winter_5c_2to2to1_carrot-pumpkin_potato_garlic",
    "season": "winter",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 2,
        "options": [
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "potato",
      "garlic"
    ],
    "docVerbatim": "2:2:1 8x Carrot/Pumpkin + 8x Potato + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_2c_1to1_carrot_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "watermelon"
    ],
    "docVerbatim": "1:1 4x Carrot + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_2c_1to1_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "1:1 4x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_3c_2to1_toma_root_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit"
    ],
    "docVerbatim": "2:1 8x Toma Root + 4x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_3c_2to1_watermelon_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:1 8x Watermelon + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_3c_1to1to1_asparagus-corn_carrot_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "1:1:1 4x Asparagus/Corn + 4x Carrot + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_3c_1to1to1_dragon_fruit_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "1:1:1 4x Dragon Fruit + 4x Durian/Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_2to1to1_asparagus-corn_dragon_fruit_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:1:1 8x Asparagus/Corn + 4x Dragon Fruit + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_2to1to1_carrot_dragon_fruit_durian-garlic",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic"
    ],
    "docVerbatim": "2:1:1 8x Carrot + 4x Dragon Fruit + 4x Durian/Garlic",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_2to1to1_eggplant-potato_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:1:1 8x Eggplant/Potato + 4x Durian/Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_1to1to1to1_asparagus-corn_carrot_dragon_fruit_toma_root",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit",
      "toma_root"
    ],
    "docVerbatim": "1:1:1:1 8x Asparagus/Corn + 8x Carrot + 8x Dragon Fruit + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_1to1to1to1_asparagus-corn_eggplant-potato_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "1:1:1:1 8x Asparagus/Corn + 8x Eggplant/Potato + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_4c_1to1to1to1_carrot_eggplant-potato_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "eggplant",
      "potato",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "1:1:1:1 8x Carrot + 8x Eggplant/Potato + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_3to1to1_toma_root_dragon_fruit_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "3:1:1 12x Toma Root + 4xDragon Fruit + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_3to1to1_watermelon_carrot_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "carrot",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "3:1:1 12x Watermelon + 4xCarrot + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to2to1_asparagus-corn_carrot_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit"
    ],
    "docVerbatim": "2:2:1 8x Asparagus/Corn + 8x Carrot + 4x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to2to1_asparagus-corn_eggplant-potato_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:2:1 8x Asparagus/Corn + 8x Eggplant/Potato + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to2to1_carrot_eggplant-potato_durian-garlic",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "eggplant",
      "potato",
      "durian",
      "garlic"
    ],
    "docVerbatim": "2:2:1 8x Carrot + 8x Eggplant/Potato + 4x Durian/Garlic",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to1to1to1_carrot_asparagus-corn_eggplant-potato_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "watermelon"
    ],
    "docVerbatim": "2:1:1:1 8x Carrot + 4x Asparagus/Corn + 4x Eggplant/Potato + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to1to1to1_eggplant-potato_asparagus-corn_carrot_toma_root",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "asparagus",
      "corn",
      "carrot",
      "toma_root"
    ],
    "docVerbatim": "2:1:1:1 8x Eggplant/Potato + 4x Asparagus/Corn + 4x Carrot + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to1to1to1_toma_root_carrot_dragon_fruit_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "carrot",
      "dragon_fruit",
      "watermelon"
    ],
    "docVerbatim": "2:1:1:1 8x Toma Root + 4x Carrot + 4x Dragon Fruit + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_2to1to1to1_watermelon_eggplant-potato_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "2:1:1:1 8x Watermelon + 4x Eggplant/Potato + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_1to1to1to1to1_asparagus-corn_dragon_fruit_onion-pomegranate_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "onion",
      "pomegranate",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "1:1:1:1:1 8x Asparagus/Corn + 8x Dragon Fruit + 8x Onion/Pomegranate + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_1to1to1to1to1_carrot_dragon_fruit_durian-garlic_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "1:1:1:1:1 8x Carrot + 8x Dragon Fruit + 8x Durian/Garlic + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "auto_spring_5c_1to1to1to1to1_dragon_fruit_durian-garlic_eggplant-potato_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "durian",
      "garlic",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "1:1:1:1:1 8x Dragon Fruit + 8x Durian/Garlic + 8x Eggplant/Potato + 8x Onion/Pomegranate + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "auto_summer_3c_2to1_toma_root_dragon_fruit-pepper",
    "season": "summer",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "pepper"
    ],
    "docVerbatim": "2:1 8x Toma Root + 4x Dragon Fruit/Pepper",
    "auditNotePt": null
  },
  {
    "id": "auto_summer_3c_2to1_watermelon_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:1 8x Watermelon + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_summer_3c_1to1to1_dragon_fruit-pepper_garlic_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "pepper",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "1:1:1 4x Dragon Fruit/Pepper + 4x Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_summer_4c_2to1to1_corn_dragon_fruit-pepper_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "2:1:1 8x Corn + 4x Dragon Fruit/Pepper + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "auto_summer_5c_1to1to1to1to1_corn_dragon_fruit-pepper_onion-pomegranate_toma_root_watermelon",
    "season": "summer",
    "isAutoNutrient": true,
    "deficitNutrient": null,
    "baseDeficitPtsPerPairing": 0,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "1:1:1:1:1 8x Corn + 8x Dragon Fruit/Pepper + 8x Onion/Pomegranate + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  }
];

  DSTFarm.UNBALANCED_PAIRINGS = [
  {
    "id": "fert_M_autumn_5c_3to2_eggplant-potato_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "6x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_3to2_toma_root_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 2,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "pepper"
    ],
    "docVerbatim": "6x Toma Root + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_3to1to1_eggplant-potato_onion_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "onion",
      "garlic"
    ],
    "docVerbatim": "12x Eggplant/Potato + 4x Onion + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_2to1to1to1_carrot-pumpkin_eggplant-potato_pepper_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "eggplant",
      "potato",
      "pepper",
      "garlic"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 4x Eggplant/Potato + 4x Pepper + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_2to1to1to1_corn_eggplant-potato_pepper_onion",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "eggplant",
      "potato",
      "pepper",
      "onion"
    ],
    "docVerbatim": "8x Corn + 4x Eggplant/Potato + 4x Pepper + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_2to1to1to1_pepper_garlic_onion_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "pepper",
      "garlic",
      "onion",
      "toma_root"
    ],
    "docVerbatim": "8x Pepper + 4x Garlic + 4x Onion + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_5c_1to1to1to1to1_carrot-pumpkin_corn_eggplant-potato_toma_root_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "eggplant",
      "potato",
      "toma_root",
      "pepper"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 8x Corn + 8x Eggplant/Potato + 8x Toma Root + 8x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_4c_2to1to1_eggplant-potato_carrot-pumpkin_corn",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "pumpkin",
      "corn"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot/Pumpkin + 4x Corn",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_4c_2to1to1_toma_root_eggplant-potato_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "eggplant",
      "potato",
      "pepper"
    ],
    "docVerbatim": "8x Toma Root + 4x Eggplant/Potato + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_4c_1to1to1to1_eggplant-potato_garlic_onion_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "garlic",
      "onion",
      "pepper"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Garlic + 8x Onion + 8x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_3c_1to1to1_carrot-pumpkin_corn_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "pepper"
    ],
    "docVerbatim": "4-6x Carrot/Pumpkin + 4-6x Corn + 4-6x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_3c_2to1_eggplant-potato_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "8-12x Eggplant/Potato + 4-6x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_autumn_2c_1to1_pepper_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "4-5x Pepper + 4-5x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_3to1to1_corn_pepper_onion",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "pepper",
      "onion"
    ],
    "docVerbatim": "12x Corn + 4x Pepper + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_2to2to1_eggplant-potato_toma_root_corn",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root",
      "corn"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Toma Root + 4x Corn",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_2to1to1to1_carrot-pumpkin_corn_pepper_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "pepper",
      "garlic"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 4x Corn + 4x Pepper + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_2to1to1to1_corn_carrot-pumpkin_toma_root_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "carrot",
      "pumpkin",
      "toma_root",
      "pepper"
    ],
    "docVerbatim": "8x Corn + 4x Carrot/Pumpkin + 4x Toma Root + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_2to1to1to1_eggplant-potato_carrot-pumpkin_toma_root_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "pumpkin",
      "toma_root",
      "garlic"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot/Pumpkin + 4x Toma Root + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_5c_2to1to1to1_eggplant-potato_corn_onion_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "corn",
      "onion",
      "garlic"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Corn + 4x Onion + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_4c_2to1to1_corn_carrot-pumpkin_eggplant-potato",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "carrot",
      "pumpkin",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Corn + 4x Carrot/Pumpkin + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_4c_2to1to1_toma_root_corn_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "corn",
      "pepper"
    ],
    "docVerbatim": "8x Toma Root + 4x Corn + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_4c_1to1to1to1_carrot-pumpkin_garlic_pepper_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "garlic",
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 8x Garlic + 8x Pepper + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_4c_1to1to1to1_corn_garlic_onion_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "garlic",
      "onion",
      "pepper"
    ],
    "docVerbatim": "8x Corn + 8x Garlic + 8x Onion + 8x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_3c_1to1to1_carrot-pumpkin_eggplant-potato_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "eggplant",
      "potato",
      "garlic"
    ],
    "docVerbatim": "4-6x Carrot/Pumpkin + 4-6x Eggplant/Potato + 4-6x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_C_autumn_3c_1to1to1_corn_eggplant-potato_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "4-6x Corn + 4-6x Eggplant/Potato + 4-6x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_3to1to1_carrot-pumpkin_pepper_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "pepper",
      "garlic"
    ],
    "docVerbatim": "12x Carrot/Pumpkin + 4x Pepper + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_2to2to1_eggplant-potato_toma_root_carrot-pumpkin",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root",
      "carrot",
      "pumpkin"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Toma Root + 4x Carrot/Pumpkin",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_2to1to1to1_carrot-pumpkin_corn_toma_root_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "toma_root",
      "pepper"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 4x Corn + 4x Toma Root + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_2to1to1to1_corn_carrot-pumpkin_pepper_onion",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "carrot",
      "pumpkin",
      "pepper",
      "onion"
    ],
    "docVerbatim": "8x Corn + 4x Carrot/Pumpkin + 4x Pepper + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_2to1to1to1_eggplant-potato_carrot-pumpkin_onion_garlic",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "pumpkin",
      "onion",
      "garlic"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot/Pumpkin + 4x Onion + 4x Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_5c_2to1to1to1_eggplant-potato_corn_toma_root_onion",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "corn",
      "toma_root",
      "onion"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Corn + 4x Toma Root + 4x Onion",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_4c_2to1to1_carrot-pumpkin_corn_eggplant-potato",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "corn",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 4x Corn + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_4c_2to1to1_toma_root_carrot-pumpkin_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "carrot",
      "pumpkin",
      "pepper"
    ],
    "docVerbatim": "8x Toma Root + 4x Carrot/Pumpkin + 4x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_4c_1to1to1to1_carrot-pumpkin_garlic_onion_pepper",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "garlic",
      "onion",
      "pepper"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 8x Garlic + 8x Onion + 8x Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_4c_1to1to1to1_corn_onion_pepper_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      },
      {
        "weight": 1,
        "options": [
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "onion",
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "8x Corn + 8x Onion + 8x Pepper + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_3c_1to1to1_carrot-pumpkin_eggplant-potato_toma_root",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "4-6x Carrot/Pumpkin + 4-6x Eggplant/Potato + 4-6x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_autumn_3c_1to1to1_corn_eggplant-potato_onion",
    "season": "autumn",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "eggplant",
      "potato",
      "onion"
    ],
    "docVerbatim": "4-6x Corn + 4-6x Eggplant/Potato + 4-6x Onion",
    "auditNotePt": null
  },
  {
    "id": "fert_M_winter_4c_2to1to1_potato_asparagus_carrot-pumpkin",
    "season": "winter",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      }
    ],
    "allCropIds": [
      "potato",
      "asparagus",
      "carrot",
      "pumpkin"
    ],
    "docVerbatim": "8x Potato + 4x Asparagus + 4x Carrot/Pumpkin",
    "auditNotePt": null
  },
  {
    "id": "fert_C_winter_4c_2to1to1_asparagus_carrot-pumpkin_potato",
    "season": "winter",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "carrot",
      "pumpkin",
      "potato"
    ],
    "docVerbatim": "8x Asparagus + 4x Carrot/Pumpkin + 4x Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_C_winter_3c_1to1to1_carrot-pumpkin_garlic_potato",
    "season": "winter",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "garlic",
      "potato"
    ],
    "docVerbatim": "4-6x Carrot/Pumpkin + 4-6x Garlic + 4-6x Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_G_winter_4c_2to1to1_carrot-pumpkin_asparagus_potato",
    "season": "winter",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot",
          "pumpkin"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus"
        ]
      },
      {
        "weight": 1,
        "options": [
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "pumpkin",
      "asparagus",
      "potato"
    ],
    "docVerbatim": "8x Carrot/Pumpkin + 4x Asparagus + 4x Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_3to2_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "6x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_3to2_toma_root_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 2,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit"
    ],
    "docVerbatim": "6x Toma Root + 4x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_3to1to1_eggplant-potato_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "12x Eggplant/Potato + 4x Durian/Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to2to1_carrot_watermelon_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "watermelon",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Carrot + 8x Watermelon + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_asparagus-corn_dragon_fruit_eggplant-potato_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "eggplant",
      "potato",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Asparagus/Corn + 4x Dragon Fruit + 4x Eggplant/Potato + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_carrot_asparagus-corn_dragon_fruit_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "asparagus",
      "corn",
      "dragon_fruit",
      "watermelon"
    ],
    "docVerbatim": "8x Carrot + 4x Asparagus/Corn + 4x Dragon Fruit + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_carrot_dragon_fruit_durian-garlic_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Carrot + 4x Dragon Fruit + 4x Durian/Garlic + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_dragon_fruit_durian-garlic_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Dragon Fruit + 4x Durian/Garlic + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_eggplant-potato_asparagus-corn_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "asparagus",
      "corn",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Asparagus/Corn + 4x Onion/Pomegranate + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_eggplant-potato_carrot_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot + 4x Toma Root + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_2to1to1to1_watermelon_dragon_fruit_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "dragon_fruit",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Watermelon + 4x Dragon Fruit + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_5c_1to1to1to1to1_asparagus-corn_carrot_dragon_fruit_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit",
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Carrot + 8x Dragon Fruit + 8x Eggplant/Potato + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_2to1to1_eggplant-potato_asparagus-corn_carrot",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "asparagus",
      "corn",
      "carrot"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Asparagus/Corn + 4x Carrot",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_2to1to1_toma_root_dragon_fruit_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Toma Root + 4x Dragon Fruit + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_2to1to1_watermelon_eggplant-potato_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "eggplant",
      "potato",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Watermelon + 4x Eggplant/Potato + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_1to1to1to1_asparagus-corn_dragon_fruit_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Dragon Fruit + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_1to1to1to1_carrot_dragon_fruit_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Carrot + 8x Dragon Fruit + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_4c_1to1to1to1_dragon_fruit_durian-garlic_eggplant-potato_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "durian",
      "garlic",
      "eggplant",
      "potato",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Dragon Fruit + 8x Durian/Garlic + 8x Eggplant/Potato + 8x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_3c_2to1_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "8-12x Eggplant/Potato + 4-6x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_3c_1to1to1_asparagus-corn_carrot_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit"
    ],
    "docVerbatim": "4-6x Asparagus/Corn + 4-6x Carrot + 4-6x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_3c_1to1to1_carrot_eggplant-potato_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "eggplant",
      "potato",
      "watermelon"
    ],
    "docVerbatim": "4-6x Carrot + 4-6x Eggplant/Potato + 4-6x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_spring_2c_1to1_dragon_fruit_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "toma_root"
    ],
    "docVerbatim": "4-5x Dragon Fruit + 4-5x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_3to1to1_asparagus-corn_dragon_fruit_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "12x Asparagus/Corn + 4x Dragon Fruit + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_3to1to1_toma_root_dragon_fruit_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "watermelon"
    ],
    "docVerbatim": "12x Toma Root + 4x Dragon Fruit + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_3to1to1_watermelon_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "12x Watermelon + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to2to1_carrot_watermelon_asparagus-corn",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "watermelon",
      "asparagus",
      "corn"
    ],
    "docVerbatim": "8x Carrot + 8x Watermelon + 4x Asparagus/Corn",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to2to1_eggplant-potato_toma_root_asparagus-corn",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root",
      "asparagus",
      "corn"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Toma Root + 4x Asparagus/Corn",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_asparagus-corn_carrot_dragon_fruit_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit",
      "toma_root"
    ],
    "docVerbatim": "8x Asparagus/Corn + 4x Carrot + 4x Dragon Fruit + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_asparagus-corn_eggplant-potato_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Asparagus/Corn + 4x Eggplant/Potato + 4x Onion/Pomegranate + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_carrot_asparagus-corn_dragon_fruit_durian-garlic",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "asparagus",
      "corn",
      "dragon_fruit",
      "durian",
      "garlic"
    ],
    "docVerbatim": "8x Carrot + 4x Asparagus/Corn + 4x Dragon Fruit + 4x Durian/Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_carrot_durian-garlic_eggplant-potato_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "durian",
      "garlic",
      "eggplant",
      "potato",
      "watermelon"
    ],
    "docVerbatim": "8x Carrot + 4x Durian/Garlic + 4x Eggplant/Potato + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_eggplant-potato_asparagus-corn_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "asparagus",
      "corn",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Asparagus/Corn + 4x Durian/Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_2to1to1to1_eggplant-potato_carrot_durian-garlic_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "durian",
      "garlic",
      "toma_root"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot + 4x Durian/Garlic + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_1to1to1to1to1_asparagus-corn_carrot_eggplant-potato_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "eggplant",
      "potato",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Carrot + 8x Eggplant/Potato + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_5c_1to1to1to1to1_dragon_fruit_durian-garlic_onion-pomegranate_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Dragon Fruit + 8x Durian/Garlic + 8x Onion/Pomegranate + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_2to1to1_watermelon_asparagus-corn_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "asparagus",
      "corn",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Watermelon + 4x Asparagus/Corn + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_2to1to1_watermelon_carrot_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "carrot",
      "toma_root"
    ],
    "docVerbatim": "8x Watermelon + 4x Carrot + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_2to1to1_toma_root_asparagus-corn_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "asparagus",
      "corn",
      "dragon_fruit"
    ],
    "docVerbatim": "8x Toma Root + 4x Asparagus/Corn + 4x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_2to1to1_toma_root_eggplant-potato_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "eggplant",
      "potato",
      "watermelon"
    ],
    "docVerbatim": "8x Toma Root + 4x Eggplant/Potato + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_2to1to1_asparagus-corn_carrot_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Asparagus/Corn + 4x Carrot + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_1to1to1to1_asparagus-corn_dragon_fruit_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Dragon Fruit + 8x Durian/Garlic + 8x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_1to1to1to1_carrot_dragon_fruit_durian-garlic_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic",
      "toma_root"
    ],
    "docVerbatim": "8x Carrot + 8x Dragon Fruit + 8x Durian/Garlic + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_4c_1to1to1to1_durian-garlic_eggplant-potato_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "durian",
      "garlic",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Durian/Garlic + 8x Eggplant/Potato + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_3c_1to1to1_carrot_durian-garlic_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "durian",
      "garlic",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "4x Carrot + 4x Durian/Garlic + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_3c_1to1to1_asparagus-corn_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "4x Asparagus/Corn + 4x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_3c_1to1to1_asparagus-corn_carrot_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "watermelon"
    ],
    "docVerbatim": "4x Asparagus/Corn + 4x Carrot + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_spring_2c_1to1_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "4-5x Toma Root + 4-5x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_3to2_carrot_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "watermelon"
    ],
    "docVerbatim": "6x Carrot + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_3to2_watermelon_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 2,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "6x Watermelon + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_3to1to1_carrot_dragon_fruit_durian-garlic",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic"
    ],
    "docVerbatim": "12x Carrot + 4x Dragon Fruit + 4x Durian/Garlic",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to2to1_eggplant-potato_toma_root_carrot",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "toma_root",
      "carrot"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Toma Root + 4x Carrot",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_asparagus-corn_carrot_dragon_fruit_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "dragon_fruit",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Asparagus/Corn + 4x Carrot + 4x Dragon Fruit + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_carrot_asparagus-corn_dragon_fruit_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "asparagus",
      "corn",
      "dragon_fruit",
      "toma_root"
    ],
    "docVerbatim": "8x Carrot + 4x Asparagus/Corn + 4x Dragon Fruit + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_carrot_eggplant-potato_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "eggplant",
      "potato",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Carrot + 4x Eggplant/Potato + 4x Toma Root + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_eggplant-potato_asparagus-corn_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "asparagus",
      "corn",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Asparagus/Corn + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_eggplant-potato_carrot_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "carrot",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Eggplant/Potato + 4x Carrot + 4x Durian/Garlic + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_onion-pomegranate_dragon_fruit_durian-garlic_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "onion",
      "pomegranate",
      "dragon_fruit",
      "durian",
      "garlic",
      "watermelon"
    ],
    "docVerbatim": "8x Onion/Pomegranate + 4x Dragon Fruit + 4x Durian/Garlic + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_2to1to1to1_toma_root_dragon_fruit_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Toma Root + 4x Dragon Fruit + 4x Onion/Pomegranate + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_5c_1to1to1to1to1_asparagus-corn_carrot_eggplant-potato_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "carrot",
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Carrot + 8x Eggplant/Potato + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_2to1to1_carrot_asparagus-corn_eggplant-potato",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "asparagus",
      "corn",
      "eggplant",
      "potato"
    ],
    "docVerbatim": "8x Carrot + 4x Asparagus/Corn + 4x Eggplant/Potato",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_2to1to1_toma_root_carrot_dragon_fruit",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "carrot",
      "dragon_fruit"
    ],
    "docVerbatim": "8x Toma Root + 4x Carrot + 4x Dragon Fruit",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_2to1to1_watermelon_carrot_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "carrot",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Watermelon + 4x Carrot + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_1to1to1to1_asparagus-corn_dragon_fruit_onion-pomegranate_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "dragon_fruit",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Asparagus/Corn + 8x Dragon Fruit + 8x Onion/Pomegranate + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_1to1to1to1_carrot_dragon_fruit_durian-garlic_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit"
        ]
      },
      {
        "weight": 1,
        "options": [
          "durian",
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "dragon_fruit",
      "durian",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Carrot + 8x Dragon Fruit + 8x Durian/Garlic + 8x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_4c_1to1to1to1_eggplant-potato_onion-pomegranate_toma_root_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "eggplant",
      "potato",
      "onion",
      "pomegranate",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Eggplant/Potato + 8x Onion/Pomegranate + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_3c_2to1_carrot_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "2:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "watermelon"
    ],
    "docVerbatim": "8x Carrot + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_3c_1to1to1_asparagus-corn_eggplant-potato_onion-pomegranate",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "asparagus",
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "asparagus",
      "corn",
      "eggplant",
      "potato",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "4x Asparagus/Corn + 4x Eggplant/Potato + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_3c_1to1to1_carrot_eggplant-potato_toma_root",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 3,
    "ratio": "1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "carrot"
        ]
      },
      {
        "weight": 1,
        "options": [
          "eggplant",
          "potato"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "carrot",
      "eggplant",
      "potato",
      "toma_root"
    ],
    "docVerbatim": "4x Carrot + 4x Eggplant/Potato + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_spring_2c_1to1_onion-pomegranate_watermelon",
    "season": "spring",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "4-5x Onion/Pomegranate + 4-5x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_summer_5c_3to2_toma_root_dragon_fruit-pepper",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 2,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "pepper"
    ],
    "docVerbatim": "6x Toma Root + 4x Dragon Fruit/Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_M_summer_5c_2to1to1to1_dragon_fruit-pepper_garlic_onion-pomegranate_toma_root",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "pepper",
      "garlic",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Dragon Fruit/Pepper + 4x Garlic + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_summer_5c_2to1to1to1_watermelon_dragon_fruit-pepper_onion-pomegranate_toma_root",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Watermelon + 4x Dragon Fruit/Pepper + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_M_summer_4c_1to1to1to1_corn_dragon_fruit-pepper_onion-pomegranate_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Corn + 8x Dragon Fruit/Pepper + 8x Onion/Pomegranate + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_M_summer_2c_1to1_dragon_fruit-pepper_toma_root",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "M",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "pepper",
      "toma_root"
    ],
    "docVerbatim": "4-5x Dragon Fruit/Pepper + 4-5x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_5c_3to1to1_corn_dragon_fruit-pepper_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "12x Corn + 4x Dragon Fruit/Pepper + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_5c_3to1to1_toma_root_dragon_fruit-pepper_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "pepper",
      "watermelon"
    ],
    "docVerbatim": "12x Toma Root + 4x Dragon Fruit/Pepper + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_5c_3to1to1_watermelon_onion-pomegranate_toma_root",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 3,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "12x Watermelon + 4x Onion/Pomegranate + 4x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_5c_1to1to1to1to1_dragon_fruit-pepper_garlic_onion-pomegranate_toma_root_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "1:1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "dragon_fruit",
      "pepper",
      "garlic",
      "onion",
      "pomegranate",
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "8x Dragon Fruit/Pepper + 8x Garlic + 8x Onion/Pomegranate + 8x Toma Root + 8x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_4c_2to1to1_watermelon_corn_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "corn",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Watermelon + 4x Corn + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_4c_2to1to1_toma_root_corn_dragon_fruit-pepper",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "2:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "corn",
      "dragon_fruit",
      "pepper"
    ],
    "docVerbatim": "8x Toma Root + 4x Corn + 4x Dragon Fruit/Pepper",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_4c_1to1to1to1_corn_dragon_fruit-pepper_garlic_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "garlic",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "8x Corn + 8x Dragon Fruit/Pepper + 8x Garlic + 8x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_C_summer_2c_1to1_toma_root_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "C",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "watermelon"
    ],
    "docVerbatim": "4-5x Toma Root + 4-5x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_summer_5c_3to2_watermelon_onion-pomegranate",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "3:2",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 3,
        "options": [
          "watermelon"
        ]
      },
      {
        "weight": 2,
        "options": [
          "onion",
          "pomegranate"
        ]
      }
    ],
    "allCropIds": [
      "watermelon",
      "onion",
      "pomegranate"
    ],
    "docVerbatim": "6x Watermelon + 4x Onion/Pomegranate",
    "auditNotePt": null
  },
  {
    "id": "fert_G_summer_5c_2to1to1to1_onion-pomegranate_dragon_fruit-pepper_garlic_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "garlic"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "onion",
      "pomegranate",
      "dragon_fruit",
      "pepper",
      "garlic",
      "watermelon"
    ],
    "docVerbatim": "8x Onion/Pomegranate + 4x Dragon Fruit/Pepper + 4x Garlic + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_summer_5c_2to1to1to1_toma_root_dragon_fruit-pepper_onion-pomegranate_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 5,
    "ratio": "2:1:1:1",
    "nativePlot": "1x2",
    "slots": [
      {
        "weight": 2,
        "options": [
          "toma_root"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "toma_root",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "8x Toma Root + 4x Dragon Fruit/Pepper + 4x Onion/Pomegranate + 4x Watermelon",
    "auditNotePt": null
  },
  {
    "id": "fert_G_summer_4c_1to1to1to1_corn_dragon_fruit-pepper_onion-pomegranate_toma_root",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 4,
    "ratio": "1:1:1:1",
    "nativePlot": "2x2",
    "slots": [
      {
        "weight": 1,
        "options": [
          "corn"
        ]
      },
      {
        "weight": 1,
        "options": [
          "dragon_fruit",
          "pepper"
        ]
      },
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "toma_root"
        ]
      }
    ],
    "allCropIds": [
      "corn",
      "dragon_fruit",
      "pepper",
      "onion",
      "pomegranate",
      "toma_root"
    ],
    "docVerbatim": "8x Corn + 8x Dragon Fruit/Pepper + 8x Onion/Pomegranate + 8x Toma Root",
    "auditNotePt": null
  },
  {
    "id": "fert_G_summer_2c_1to1_onion-pomegranate_watermelon",
    "season": "summer",
    "isAutoNutrient": false,
    "deficitNutrient": "G",
    "baseDeficitPtsPerPairing": 16,
    "comboSize": 2,
    "ratio": "1:1",
    "nativePlot": "1x1",
    "slots": [
      {
        "weight": 1,
        "options": [
          "onion",
          "pomegranate"
        ]
      },
      {
        "weight": 1,
        "options": [
          "watermelon"
        ]
      }
    ],
    "allCropIds": [
      "onion",
      "pomegranate",
      "watermelon"
    ],
    "docVerbatim": "4-5x Onion/Pomegranate + 4-5x Watermelon",
    "auditNotePt": null
  }
];

  DSTFarm.ALL_PAIRINGS = DSTFarm.AUTO_PAIRINGS.concat(DSTFarm.UNBALANCED_PAIRINGS);

  DSTFarm.PAIRINGS_BY_ID = {};
  DSTFarm.ALL_PAIRINGS.forEach(function (pairing) {
    DSTFarm.PAIRINGS_BY_ID[pairing.id] = pairing;
  });
})(typeof window !== 'undefined' ? window : globalThis);
