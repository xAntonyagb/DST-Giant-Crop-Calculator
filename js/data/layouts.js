/* ============================================================================
 * DST Farming Calculator — Verified Plot Specs, 13 Native Layouts & Tiler
 * Auto-generated from meta_extracted.json & verified_layouts_and_matrix.json
 * Pure ES6+ IIFE (file:// and HTTP safe, Node.js test compatible)
 * ============================================================================ */
(function (root) {
  'use strict';

  var DSTFarm = (root.DSTFarm = root.DSTFarm || {});

  DSTFarm.PLOT_ORDER = ['1x1', '1x2', '2x2'];

  DSTFarm.PLOT_SPECS = {
    '1x1': { id: '1x1', label: '1×1', cols: 1, rows: 1, tileCount: 1, worldWidth: 4, worldHeight: 4, maxPlantsClassic: 9, maxPlantsFull: 10 },
    '1x2': { id: '1x2', label: '1×2', cols: 2, rows: 1, tileCount: 2, worldWidth: 8, worldHeight: 4, maxPlantsClassic: 18, maxPlantsFull: 20 },
    '2x2': { id: '2x2', label: '2×2', cols: 2, rows: 2, tileCount: 4, worldWidth: 8, worldHeight: 8, maxPlantsClassic: 36, maxPlantsFull: 40 }
  };

  DSTFarm.LAYOUTS = [
  {
    "id": "1x1_1to1_8plants",
    "nativePlot": "1x1",
    "ratio": "1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1
    },
    "tileCols": 1,
    "tileRows": 1,
    "tileCount": 1,
    "plantsPerTile": 8,
    "totalPlants": 8,
    "pairingRepeats": 4,
    "requires10Mound": false,
    "gridLabelPt": "3×3 Classic (8/tile)",
    "shortTagPt": "3×3 (8/tile)",
    "perTileRoleCounts": {
      "A": 4,
      "B": 4
    },
    "totalRoleCounts": {
      "A": 4,
      "B": 4
    },
    "minSpacing": 1.33,
    "max3rdSiblingDist": 2.974,
    "has5thCropCaveat": false,
    "notePt": "Classic 3×3 grid leaving the center open (4A + 4B). Every plant stays within 1 tile (< 4 units).",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          0.67,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          2,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          3.33,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          0.67,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          3.33,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          3.33
        ],
        "worldXY": [
          0.67,
          3.33
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.33
        ],
        "worldXY": [
          2,
          3.33
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          3.33
        ],
        "worldXY": [
          3.33,
          3.33
        ],
        "role": "B"
      }
    ]
  },
  {
    "id": "1x1_1to1_10plants",
    "nativePlot": "1x1",
    "ratio": "1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1
    },
    "tileCols": 1,
    "tileRows": 1,
    "tileCount": 1,
    "plantsPerTile": 10,
    "totalPlants": 10,
    "pairingRepeats": 5,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (3-4-3)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 5,
      "B": 5
    },
    "totalRoleCounts": {
      "A": 5,
      "B": 5
    },
    "minSpacing": 1,
    "max3rdSiblingDist": 2.4,
    "has5thCropCaveat": false,
    "notePt": "Max-density 3-4-3 pattern (5A + 5B in 1 tile). Keeps ≥ 1.00 spacing between mounds.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.8,
          0.55
        ],
        "worldXY": [
          0.8,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.55
        ],
        "worldXY": [
          2,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.2,
          0.55
        ],
        "worldXY": [
          3.2,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          2
        ],
        "worldXY": [
          0.5,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.5,
          2
        ],
        "worldXY": [
          1.5,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.5,
          2
        ],
        "worldXY": [
          2.5,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.5,
          2
        ],
        "worldXY": [
          3.5,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.8,
          3.45
        ],
        "worldXY": [
          0.8,
          3.45
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.45
        ],
        "worldXY": [
          2,
          3.45
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.2,
          3.45
        ],
        "worldXY": [
          3.2,
          3.45
        ],
        "role": "B"
      }
    ]
  },
  {
    "id": "1x1_3to2_10plants",
    "nativePlot": "1x1",
    "ratio": "3:2",
    "ratioWeights": {
      "A": 3,
      "B": 2
    },
    "tileCols": 1,
    "tileRows": 1,
    "tileCount": 1,
    "plantsPerTile": 10,
    "totalPlants": 10,
    "pairingRepeats": 2,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (3-4-3)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 6,
      "B": 4
    },
    "totalRoleCounts": {
      "A": 6,
      "B": 4
    },
    "minSpacing": 1,
    "max3rdSiblingDist": 2.9,
    "has5thCropCaveat": false,
    "notePt": "Smallest footprint for 3:2 ratios (6A + 4B in 1 tile).",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.8,
          0.55
        ],
        "worldXY": [
          0.8,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.55
        ],
        "worldXY": [
          2,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.2,
          0.55
        ],
        "worldXY": [
          3.2,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          2
        ],
        "worldXY": [
          0.5,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.5,
          2
        ],
        "worldXY": [
          1.5,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.8,
          3.45
        ],
        "worldXY": [
          0.8,
          3.45
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.5,
          2
        ],
        "worldXY": [
          2.5,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.5,
          2
        ],
        "worldXY": [
          3.5,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.45
        ],
        "worldXY": [
          2,
          3.45
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.2,
          3.45
        ],
        "worldXY": [
          3.2,
          3.45
        ],
        "role": "B"
      }
    ]
  },
  {
    "id": "2x1_2to1_12plants",
    "nativePlot": "1x2",
    "ratio": "2:1",
    "ratioWeights": {
      "A": 2,
      "B": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 6,
    "totalPlants": 12,
    "pairingRepeats": 4,
    "requires10Mound": false,
    "gridLabelPt": "3×3 Compact (6/tile)",
    "shortTagPt": "Compact (6/tile)",
    "perTileRoleCounts": {
      "A": 4,
      "B": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 4
    },
    "minSpacing": 1.33,
    "max3rdSiblingDist": 1.888,
    "has5thCropCaveat": false,
    "notePt": "Uses 6 of 9 classic mounds per tile (4A + 2B/tile). The 4 B plants form a tight 2×2 block across the center seam.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          0.67,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          2,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          3.33,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          0.67,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          2,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          3.33,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          4.67,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          6,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          7.33,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          4.67,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          6,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          7.33,
          2
        ],
        "role": "A"
      }
    ]
  },
  {
    "id": "2x1_2to1_18plants",
    "nativePlot": "1x2",
    "ratio": "2:1",
    "ratioWeights": {
      "A": 2,
      "B": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 9,
    "totalPlants": 18,
    "pairingRepeats": 6,
    "requires10Mound": false,
    "gridLabelPt": "3×3 Full (9/tile)",
    "shortTagPt": "3×3 Full (9/tile)",
    "perTileRoleCounts": {
      "A": 6,
      "B": 3
    },
    "totalRoleCounts": {
      "A": 12,
      "B": 6
    },
    "minSpacing": 1.33,
    "max3rdSiblingDist": 1.888,
    "has5thCropCaveat": false,
    "notePt": "Full 3×3 grid across 2 tiles (6A + 3B/tile = 12A + 6B). Maximum classic yield for 2:1.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          0.67,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          2,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          3.33,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          4.67,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          6,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          7.33,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          0.67,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          2,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          3.33,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          4.67,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          6,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          7.33,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          3.33
        ],
        "worldXY": [
          0.67,
          3.33
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.33
        ],
        "worldXY": [
          2,
          3.33
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          3.33
        ],
        "worldXY": [
          3.33,
          3.33
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          3.33
        ],
        "worldXY": [
          4.67,
          3.33
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          3.33
        ],
        "worldXY": [
          6,
          3.33
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          3.33
        ],
        "worldXY": [
          7.33,
          3.33
        ],
        "role": "A"
      }
    ]
  },
  {
    "id": "2x1_1to1to1_12plants",
    "nativePlot": "1x2",
    "ratio": "1:1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1,
      "C": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 6,
    "totalPlants": 12,
    "pairingRepeats": 4,
    "requires10Mound": false,
    "gridLabelPt": "Center Seam (6/tile)",
    "shortTagPt": "Compact (6/tile)",
    "perTileRoleCounts": {
      "A": 2,
      "B": 2,
      "C": 2
    },
    "totalRoleCounts": {
      "A": 4,
      "B": 4,
      "C": 4
    },
    "minSpacing": 1.1,
    "max3rdSiblingDist": 3.5,
    "has5thCropCaveat": false,
    "notePt": "Clustered along the center seam between 2 tiles (2A + 2B + 2C/tile), keeping all 4 of each crop within ≤ 3.50 units.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          0.67
        ],
        "worldXY": [
          2.25,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.67
        ],
        "worldXY": [
          3.45,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.67
        ],
        "worldXY": [
          4.55,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          0.67
        ],
        "worldXY": [
          5.75,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          2
        ],
        "worldXY": [
          2.25,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          3.45,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          4.55,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          2
        ],
        "worldXY": [
          5.75,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          3.33
        ],
        "worldXY": [
          2.25,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.33
        ],
        "worldXY": [
          3.45,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.33
        ],
        "worldXY": [
          4.55,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          3.33
        ],
        "worldXY": [
          5.75,
          3.33
        ],
        "role": "C"
      }
    ]
  },
  {
    "id": "2x1_1to1to1_18plants",
    "nativePlot": "1x2",
    "ratio": "1:1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1,
      "C": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 9,
    "totalPlants": 18,
    "pairingRepeats": 6,
    "requires10Mound": false,
    "gridLabelPt": "3×3 Seam-Shifted (9/tile)",
    "shortTagPt": "3×3 Full (9/tile)",
    "perTileRoleCounts": {
      "A": 3,
      "B": 3,
      "C": 3
    },
    "totalRoleCounts": {
      "A": 6,
      "B": 6,
      "C": 6
    },
    "minSpacing": 1.1,
    "max3rdSiblingDist": 3.4,
    "has5thCropCaveat": false,
    "notePt": "9 mounds/tile shifted toward the seam (3A + 3B + 3C/tile), keeping tight horizontal spacing for 100% giants.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.15,
          0.67
        ],
        "worldXY": [
          1.15,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.3,
          0.67
        ],
        "worldXY": [
          2.3,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.67
        ],
        "worldXY": [
          3.45,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.67
        ],
        "worldXY": [
          4.55,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.7,
          0.67
        ],
        "worldXY": [
          5.7,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.85,
          0.67
        ],
        "worldXY": [
          6.85,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.15,
          2
        ],
        "worldXY": [
          1.15,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.3,
          2
        ],
        "worldXY": [
          2.3,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          3.45,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          4.55,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.7,
          2
        ],
        "worldXY": [
          5.7,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.85,
          2
        ],
        "worldXY": [
          6.85,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.15,
          3.33
        ],
        "worldXY": [
          1.15,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.3,
          3.33
        ],
        "worldXY": [
          2.3,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.33
        ],
        "worldXY": [
          3.45,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.33
        ],
        "worldXY": [
          4.55,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.7,
          3.33
        ],
        "worldXY": [
          5.7,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.85,
          3.33
        ],
        "worldXY": [
          6.85,
          3.33
        ],
        "role": "C"
      }
    ]
  },
  {
    "id": "2x1_2to1to1_16plants",
    "nativePlot": "1x2",
    "ratio": "2:1:1",
    "ratioWeights": {
      "A": 2,
      "B": 1,
      "C": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 8,
    "totalPlants": 16,
    "pairingRepeats": 4,
    "requires10Mound": false,
    "gridLabelPt": "3×3 Classic (8/tile)",
    "shortTagPt": "3×3 (8/tile)",
    "perTileRoleCounts": {
      "A": 4,
      "B": 2,
      "C": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 4,
      "C": 4
    },
    "minSpacing": 1.33,
    "max3rdSiblingDist": 2.9829,
    "has5thCropCaveat": false,
    "notePt": "Works on the standard 3×3 grid (8 mounds/tile with 180° rotational symmetry). Each family stays within ≤ 2.98 units.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          0.67,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.67
        ],
        "worldXY": [
          2,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          3.33,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          0.67,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          2,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          3.33,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.67,
          3.33
        ],
        "worldXY": [
          0.67,
          3.33
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.33,
          3.33
        ],
        "worldXY": [
          3.33,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          0.67
        ],
        "worldXY": [
          4.67,
          0.67
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          0.67
        ],
        "worldXY": [
          7.33,
          0.67
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          2
        ],
        "worldXY": [
          4.67,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          2
        ],
        "worldXY": [
          6,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          2
        ],
        "worldXY": [
          7.33,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.67,
          3.33
        ],
        "worldXY": [
          4.67,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          3.33
        ],
        "worldXY": [
          6,
          3.33
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.33,
          3.33
        ],
        "worldXY": [
          7.33,
          3.33
        ],
        "role": "A"
      }
    ]
  },
  {
    "id": "2x1_2to2to1_20plants",
    "nativePlot": "1x2",
    "ratio": "2:2:1",
    "ratioWeights": {
      "A": 2,
      "B": 2,
      "C": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 10,
    "totalPlants": 20,
    "pairingRepeats": 4,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (3-4-3)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 4,
      "B": 4,
      "C": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 8,
      "C": 4
    },
    "minSpacing": 1,
    "max3rdSiblingDist": 2.9,
    "has5thCropCaveat": false,
    "notePt": "Requires 10 mounds/tile (4A + 4B + 2C/tile). The 4 C plants cluster right across the center seam.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          0.8
        ],
        "worldXY": [
          0.55,
          0.8
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          0.55,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          3.2
        ],
        "worldXY": [
          0.55,
          3.2
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.5
        ],
        "worldXY": [
          2,
          0.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          1.5
        ],
        "worldXY": [
          2,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          2.5
        ],
        "worldXY": [
          2,
          2.5
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.5
        ],
        "worldXY": [
          2,
          3.5
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.8
        ],
        "worldXY": [
          3.45,
          0.8
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          3.45,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.2
        ],
        "worldXY": [
          3.45,
          3.2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.8
        ],
        "worldXY": [
          4.55,
          0.8
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          4.55,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.2
        ],
        "worldXY": [
          4.55,
          3.2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          0.5
        ],
        "worldXY": [
          6,
          0.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          1.5
        ],
        "worldXY": [
          6,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          2.5
        ],
        "worldXY": [
          6,
          2.5
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          3.5
        ],
        "worldXY": [
          6,
          3.5
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          0.8
        ],
        "worldXY": [
          7.45,
          0.8
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          7.45,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          3.2
        ],
        "worldXY": [
          7.45,
          3.2
        ],
        "role": "B"
      }
    ]
  },
  {
    "id": "2x1_3to1to1_20plants",
    "nativePlot": "1x2",
    "ratio": "3:1:1",
    "ratioWeights": {
      "A": 3,
      "B": 1,
      "C": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 10,
    "totalPlants": 20,
    "pairingRepeats": 4,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (3-4-3)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 6,
      "B": 2,
      "C": 2
    },
    "totalRoleCounts": {
      "A": 12,
      "B": 4,
      "C": 4
    },
    "minSpacing": 1,
    "max3rdSiblingDist": 2.9585,
    "has5thCropCaveat": false,
    "notePt": "Requires 10 mounds/tile (6A + 2B + 2C/tile) with rotational symmetry. B and C reach family count across the center seam.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          0.8
        ],
        "worldXY": [
          0.55,
          0.8
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          0.55,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          3.2
        ],
        "worldXY": [
          0.55,
          3.2
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          0.5
        ],
        "worldXY": [
          2,
          0.5
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          1.5
        ],
        "worldXY": [
          2,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          2.5
        ],
        "worldXY": [
          2,
          2.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2,
          3.5
        ],
        "worldXY": [
          2,
          3.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.8
        ],
        "worldXY": [
          3.45,
          0.8
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          3.45,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.2
        ],
        "worldXY": [
          3.45,
          3.2
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.8
        ],
        "worldXY": [
          4.55,
          0.8
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          4.55,
          2
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.2
        ],
        "worldXY": [
          4.55,
          3.2
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          0.5
        ],
        "worldXY": [
          6,
          0.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          1.5
        ],
        "worldXY": [
          6,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          2.5
        ],
        "worldXY": [
          6,
          2.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2,
          3.5
        ],
        "worldXY": [
          6,
          3.5
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          0.8
        ],
        "worldXY": [
          7.45,
          0.8
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          7.45,
          2
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          3.2
        ],
        "worldXY": [
          7.45,
          3.2
        ],
        "role": "A"
      }
    ]
  },
  {
    "id": "2x1_2to1to1to1_20plants",
    "nativePlot": "1x2",
    "ratio": "2:1:1:1",
    "ratioWeights": {
      "A": 2,
      "B": 1,
      "C": 1,
      "D": 1
    },
    "tileCols": 2,
    "tileRows": 1,
    "tileCount": 2,
    "plantsPerTile": 10,
    "totalPlants": 20,
    "pairingRepeats": 4,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (Column + Seam)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 4,
      "B": 2,
      "C": 2,
      "D": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 4,
      "C": 4,
      "D": 4
    },
    "minSpacing": 1,
    "max3rdSiblingDist": 3.5,
    "has5thCropCaveat": false,
    "notePt": "Requires 10 mounds/tile (4A + 2B + 2C + 2D/tile). Normalized outer A columns allow stacking into 2×2 without overlap.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          0.5
        ],
        "worldXY": [
          0.5,
          0.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          1.5
        ],
        "worldXY": [
          0.5,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          2.5
        ],
        "worldXY": [
          0.5,
          2.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.5,
          3.5
        ],
        "worldXY": [
          0.5,
          3.5
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          0.85
        ],
        "worldXY": [
          2.25,
          0.85
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.85
        ],
        "worldXY": [
          3.45,
          0.85
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          2
        ],
        "worldXY": [
          2.25,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          2
        ],
        "worldXY": [
          3.45,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.25,
          3.15
        ],
        "worldXY": [
          2.25,
          3.15
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.15
        ],
        "worldXY": [
          3.45,
          3.15
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.85
        ],
        "worldXY": [
          4.55,
          0.85
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          0.85
        ],
        "worldXY": [
          5.75,
          0.85
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          2
        ],
        "worldXY": [
          4.55,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          2
        ],
        "worldXY": [
          5.75,
          2
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.15
        ],
        "worldXY": [
          4.55,
          3.15
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.75,
          3.15
        ],
        "worldXY": [
          5.75,
          3.15
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.5,
          0.5
        ],
        "worldXY": [
          7.5,
          0.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.5,
          1.5
        ],
        "worldXY": [
          7.5,
          1.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.5,
          2.5
        ],
        "worldXY": [
          7.5,
          2.5
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.5,
          3.5
        ],
        "worldXY": [
          7.5,
          3.5
        ],
        "role": "A"
      }
    ]
  },
  {
    "id": "2x2_1to1to1to1_32plants",
    "nativePlot": "2x2",
    "ratio": "1:1:1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1,
      "C": 1,
      "D": 1
    },
    "tileCols": 2,
    "tileRows": 2,
    "tileCount": 4,
    "plantsPerTile": 8,
    "totalPlants": 32,
    "pairingRepeats": 8,
    "requires10Mound": false,
    "gridLabelPt": "Mirrored on Seam (8/tile)",
    "shortTagPt": "8/tile",
    "perTileRoleCounts": {
      "A": 2,
      "B": 2,
      "C": 2,
      "D": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 8,
      "C": 8,
      "D": 8
    },
    "minSpacing": 1.05,
    "max3rdSiblingDist": 3.3,
    "has5thCropCaveat": false,
    "notePt": "Each of the 4 tiles holds 2A + 2B + 2C + 2D (8/tile). A & B cluster on vertical seams; C & D on horizontal seams.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.35,
          0.55
        ],
        "worldXY": [
          2.35,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.55
        ],
        "worldXY": [
          3.45,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.35,
          1.6
        ],
        "worldXY": [
          2.35,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          1.6
        ],
        "worldXY": [
          3.45,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          2.35
        ],
        "worldXY": [
          0.55,
          2.35
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          3.45
        ],
        "worldXY": [
          0.55,
          3.45
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.6,
          2.35
        ],
        "worldXY": [
          1.6,
          2.35
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.6,
          3.45
        ],
        "worldXY": [
          1.6,
          3.45
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.65,
          0.55
        ],
        "worldXY": [
          5.65,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.55
        ],
        "worldXY": [
          4.55,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.65,
          1.6
        ],
        "worldXY": [
          5.65,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          1.6
        ],
        "worldXY": [
          4.55,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          2.35
        ],
        "worldXY": [
          7.45,
          2.35
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          3.45
        ],
        "worldXY": [
          7.45,
          3.45
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.4,
          2.35
        ],
        "worldXY": [
          6.4,
          2.35
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.4,
          3.45
        ],
        "worldXY": [
          6.4,
          3.45
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          2.35,
          3.45
        ],
        "worldXY": [
          2.35,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          3.45,
          3.45
        ],
        "worldXY": [
          3.45,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          2.35,
          2.4
        ],
        "worldXY": [
          2.35,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          3.45,
          2.4
        ],
        "worldXY": [
          3.45,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          0.55,
          1.65
        ],
        "worldXY": [
          0.55,
          5.65
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          0.55,
          0.55
        ],
        "worldXY": [
          0.55,
          4.55
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          1.6,
          1.65
        ],
        "worldXY": [
          1.6,
          5.65
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          1.6,
          0.55
        ],
        "worldXY": [
          1.6,
          4.55
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          1.65,
          3.45
        ],
        "worldXY": [
          5.65,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          0.55,
          3.45
        ],
        "worldXY": [
          4.55,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          1.65,
          2.4
        ],
        "worldXY": [
          5.65,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          0.55,
          2.4
        ],
        "worldXY": [
          4.55,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          3.45,
          1.65
        ],
        "worldXY": [
          7.45,
          5.65
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          3.45,
          0.55
        ],
        "worldXY": [
          7.45,
          4.55
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          2.4,
          1.65
        ],
        "worldXY": [
          6.4,
          5.65
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          2.4,
          0.55
        ],
        "worldXY": [
          6.4,
          4.55
        ],
        "role": "D"
      }
    ]
  },
  {
    "id": "2x2_1to1to1to1to1_40plants_allgiant",
    "nativePlot": "2x2",
    "ratio": "1:1:1:1:1",
    "ratioWeights": {
      "A": 1,
      "B": 1,
      "C": 1,
      "D": 1,
      "E": 1
    },
    "tileCols": 2,
    "tileRows": 2,
    "tileCount": 4,
    "plantsPerTile": 10,
    "totalPlants": 40,
    "pairingRepeats": 8,
    "requires10Mound": true,
    "gridLabelPt": "10 mounds/tile (Center Cross)",
    "shortTagPt": "10/tile",
    "perTileRoleCounts": {
      "A": 2,
      "B": 2,
      "C": 2,
      "D": 2,
      "E": 2
    },
    "totalRoleCounts": {
      "A": 8,
      "B": 8,
      "C": 8,
      "D": 8,
      "E": 8
    },
    "minSpacing": 1.05,
    "max3rdSiblingDist": 3.3,
    "has5thCropCaveat": true,
    "notePt": "Important (1:1:1:1:1): The 5th crop (E) must be clustered around the center cross (+) between the 4 tiles so all 40 plants reach family ≥ 4 and grow giant.",
    "slots": [
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.35,
          0.55
        ],
        "worldXY": [
          2.35,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          0.55
        ],
        "worldXY": [
          3.45,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.35,
          1.6
        ],
        "worldXY": [
          2.35,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          1.6
        ],
        "worldXY": [
          3.45,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          2.35
        ],
        "worldXY": [
          0.55,
          2.35
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          0.55,
          3.45
        ],
        "worldXY": [
          0.55,
          3.45
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.6,
          2.35
        ],
        "worldXY": [
          1.6,
          2.35
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          1.6,
          3.45
        ],
        "worldXY": [
          1.6,
          3.45
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          2.7,
          2.65
        ],
        "worldXY": [
          2.7,
          2.65
        ],
        "role": "E"
      },
      {
        "tile": [
          0,
          0
        ],
        "localXY": [
          3.45,
          3.45
        ],
        "worldXY": [
          3.45,
          3.45
        ],
        "role": "E"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.65,
          0.55
        ],
        "worldXY": [
          5.65,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          0.55
        ],
        "worldXY": [
          4.55,
          0.55
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.65,
          1.6
        ],
        "worldXY": [
          5.65,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          1.6
        ],
        "worldXY": [
          4.55,
          1.6
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          2.35
        ],
        "worldXY": [
          7.45,
          2.35
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          3.45,
          3.45
        ],
        "worldXY": [
          7.45,
          3.45
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.4,
          2.35
        ],
        "worldXY": [
          6.4,
          2.35
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          2.4,
          3.45
        ],
        "worldXY": [
          6.4,
          3.45
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          1.3,
          2.65
        ],
        "worldXY": [
          5.3,
          2.65
        ],
        "role": "E"
      },
      {
        "tile": [
          1,
          0
        ],
        "localXY": [
          0.55,
          3.45
        ],
        "worldXY": [
          4.55,
          3.45
        ],
        "role": "E"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          2.35,
          3.45
        ],
        "worldXY": [
          2.35,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          3.45,
          3.45
        ],
        "worldXY": [
          3.45,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          2.35,
          2.4
        ],
        "worldXY": [
          2.35,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          3.45,
          2.4
        ],
        "worldXY": [
          3.45,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          0.55,
          1.65
        ],
        "worldXY": [
          0.55,
          5.65
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          0.55,
          0.55
        ],
        "worldXY": [
          0.55,
          4.55
        ],
        "role": "C"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          1.6,
          1.65
        ],
        "worldXY": [
          1.6,
          5.65
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          1.6,
          0.55
        ],
        "worldXY": [
          1.6,
          4.55
        ],
        "role": "D"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          2.7,
          1.35
        ],
        "worldXY": [
          2.7,
          5.35
        ],
        "role": "E"
      },
      {
        "tile": [
          0,
          1
        ],
        "localXY": [
          3.45,
          0.55
        ],
        "worldXY": [
          3.45,
          4.55
        ],
        "role": "E"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          1.65,
          3.45
        ],
        "worldXY": [
          5.65,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          0.55,
          3.45
        ],
        "worldXY": [
          4.55,
          7.45
        ],
        "role": "A"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          1.65,
          2.4
        ],
        "worldXY": [
          5.65,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          0.55,
          2.4
        ],
        "worldXY": [
          4.55,
          6.4
        ],
        "role": "B"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          3.45,
          1.65
        ],
        "worldXY": [
          7.45,
          5.65
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          3.45,
          0.55
        ],
        "worldXY": [
          7.45,
          4.55
        ],
        "role": "C"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          2.4,
          1.65
        ],
        "worldXY": [
          6.4,
          5.65
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          2.4,
          0.55
        ],
        "worldXY": [
          6.4,
          4.55
        ],
        "role": "D"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          1.3,
          1.35
        ],
        "worldXY": [
          5.3,
          5.35
        ],
        "role": "E"
      },
      {
        "tile": [
          1,
          1
        ],
        "localXY": [
          0.55,
          0.55
        ],
        "worldXY": [
          4.55,
          4.55
        ],
        "role": "E"
      }
    ]
  }
];

  DSTFarm.LAYOUTS_BY_ID = {};
  DSTFarm.LAYOUTS.forEach(function (layout) {
    DSTFarm.LAYOUTS_BY_ID[layout.id] = layout;
  });

  function round3(n) {
    return Math.round(n * 1000) / 1000;
  }

  /**
   * Scales a native layout cleanly onto targetPlotSize by tiling identical balanced blocks.
   * Valid mappings:
   *   - '1x1' -> '1x1' (1x), '1x2' (2x horizontal), '2x2' (4x grid)
   *   - '1x2' -> '1x2' (1x), '2x2' (2x vertical stack)
   *   - '2x2' -> '2x2' (1x)
   * All downsizing mappings return null.
   *
   * @param {Object} baseLayout
   * @param {'1x1'|'1x2'|'2x2'} targetPlotSize
   * @returns {Object|null}
   */
  DSTFarm.tileLayoutToPlot = function tileLayoutToPlot(baseLayout, targetPlotSize) {
    if (!baseLayout || !DSTFarm.PLOT_SPECS[targetPlotSize]) return null;

    var targetSpec = DSTFarm.PLOT_SPECS[targetPlotSize];
    var src = baseLayout.nativePlot;
    var dxList = null;
    var dyList = null;
    var tilingLabelPt = null;

    if (src === '1x1') {
      if (targetPlotSize === '1x1') {
        dxList = [0];
        dyList = [0];
        tilingLabelPt = null;
      } else if (targetPlotSize === '1x2') {
        dxList = [0, 1];
        dyList = [0];
        tilingLabelPt = '1×1 pattern tiled 2×';
      } else if (targetPlotSize === '2x2') {
        dxList = [0, 1];
        dyList = [0, 1];
        tilingLabelPt = '1×1 pattern tiled 4×';
      }
    } else if (src === '1x2') {
      if (targetPlotSize === '1x2') {
        dxList = [0];
        dyList = [0];
        tilingLabelPt = null;
      } else if (targetPlotSize === '2x2') {
        dxList = [0];
        dyList = [0, 1];
        tilingLabelPt = '1×2 pattern tiled 2×';
      }
    } else if (src === '2x2') {
      if (targetPlotSize === '2x2') {
        dxList = [0];
        dyList = [0];
        tilingLabelPt = null;
      }
    }

    if (!dxList || !dyList) return null;

    var mult = dxList.length * dyList.length;
    var scaledRoleCounts = {};
    var roleKeys = Object.keys(baseLayout.totalRoleCounts);
    for (var rk = 0; rk < roleKeys.length; rk++) {
      var roleKey = roleKeys[rk];
      scaledRoleCounts[roleKey] = baseLayout.totalRoleCounts[roleKey] * mult;
    }

    var scaledSlots = [];
    for (var yi = 0; yi < dyList.length; yi++) {
      var dy = dyList[yi];
      for (var xi = 0; xi < dxList.length; xi++) {
        var dx = dxList[xi];
        for (var si = 0; si < baseLayout.slots.length; si++) {
          var s = baseLayout.slots[si];
          scaledSlots.push({
            tile: [s.tile[0] + dx, s.tile[1] + dy],
            localXY: [s.localXY[0], s.localXY[1]],
            worldXY: [round3(s.worldXY[0] + dx * 4), round3(s.worldXY[1] + dy * 4)],
            role: s.role
          });
        }
      }
    }

    return {
      id: baseLayout.id,
      nativePlot: baseLayout.nativePlot,
      targetPlot: targetPlotSize,
      ratio: baseLayout.ratio,
      ratioWeights: Object.assign({}, baseLayout.ratioWeights),
      tileCols: targetSpec.cols,
      tileRows: targetSpec.rows,
      tileCount: targetSpec.tileCount,
      worldWidth: targetSpec.worldWidth,
      worldHeight: targetSpec.worldHeight,
      plantsPerTile: baseLayout.plantsPerTile,
      totalPlants: baseLayout.totalPlants * mult,
      pairingRepeats: baseLayout.pairingRepeats * mult,
      requires10Mound: baseLayout.requires10Mound,
      gridLabelPt: baseLayout.gridLabelPt,
      shortTagPt: baseLayout.shortTagPt,
      perTileRoleCounts: Object.assign({}, baseLayout.perTileRoleCounts),
      totalRoleCounts: scaledRoleCounts,
      minSpacing: baseLayout.minSpacing,
      max3rdSiblingDist: baseLayout.max3rdSiblingDist,
      has5thCropCaveat: baseLayout.has5thCropCaveat,
      notePt: baseLayout.notePt,
      tilingMultiplier: mult,
      isTiled: mult > 1,
      tilingLabelPt: tilingLabelPt,
      slots: scaledSlots
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
