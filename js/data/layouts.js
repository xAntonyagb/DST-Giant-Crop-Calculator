/* ============================================================================
 * DST Farming Calculator — Verified Plot Specs, 13 Native Layouts & Tiler
 * Auto-generated from meta_extracted.json & verified_layouts_and_matrix.json
 * Pure ES6+ IIFE (file:// and HTTP safe, Node.js test compatible)
 * ============================================================================ */
(function (root) {
  'use strict';

  var DSTFarm = (root.DSTFarm = root.DSTFarm || {});

  DSTFarm.MIN_PLOT_DIM = 1;
  DSTFarm.MAX_PLOT_DIM = 15;
  DSTFarm.DEFAULT_PLOT_SIZES = ['1x1', '1x2', '2x2'];
  DSTFarm.PLOT_ORDER = DSTFarm.DEFAULT_PLOT_SIZES.slice();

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
   * Returns true if plotId is one of the built-in default plot sizes.
   * @param {string} plotId
   * @returns {boolean}
   */
  DSTFarm.isBuiltInPlotSize = function isBuiltInPlotSize(plotId) {
    return typeof plotId === 'string' && DSTFarm.DEFAULT_PLOT_SIZES.indexOf(plotId.trim()) !== -1;
  };

  /**
   * Formats a tile count into a human-readable singular/plural label.
   * @param {number} tileCount
   * @returns {string}
   */
  DSTFarm.formatTileCountLabel = function formatTileCountLabel(tileCount) {
    return tileCount === 1 ? '1 Tile' : tileCount + ' Tiles';
  };

  /**
   * Resolves a plot spec for built-in or custom ('ROWSxCOLS') IDs.
   * Rows and cols must be integers between MIN_PLOT_DIM and MAX_PLOT_DIM.
   * @param {string} plotId
   * @returns {Object|null}
   */
  DSTFarm.getPlotSpec = function getPlotSpec(plotId) {
    if (!plotId || typeof plotId !== 'string') return null;
    var trimmed = plotId.trim();
    if (Object.prototype.hasOwnProperty.call(DSTFarm.PLOT_SPECS, trimmed)) {
      return DSTFarm.PLOT_SPECS[trimmed];
    }
    var match = /^([1-9]\d*)x([1-9]\d*)$/.exec(trimmed);
    if (!match) return null;
    var rows = parseInt(match[1], 10);
    var cols = parseInt(match[2], 10);
    if (
      rows < DSTFarm.MIN_PLOT_DIM || rows > DSTFarm.MAX_PLOT_DIM ||
      cols < DSTFarm.MIN_PLOT_DIM || cols > DSTFarm.MAX_PLOT_DIM
    ) {
      return null;
    }
    var tileCount = rows * cols;
    var id = rows + 'x' + cols;
    return {
      id: id,
      label: rows + '×' + cols,
      cols: cols,
      rows: rows,
      tileCount: tileCount,
      worldWidth: cols * 4,
      worldHeight: rows * 4,
      maxPlantsClassic: tileCount * 9,
      maxPlantsFull: tileCount * 10,
      isCustom: true
    };
  };

  /**
   * Deduplicates, validates, and sorts plot IDs: built-ins in DEFAULT_PLOT_SIZES order first,
   * then custom sizes sorted by tileCount, rows, cols.
   * @param {string[]} ids
   * @returns {string[]}
   */
  DSTFarm.sortPlotIds = function sortPlotIds(ids) {
    if (!Array.isArray(ids)) return [];
    var seen = {};
    var valid = [];
    for (var i = 0; i < ids.length; i++) {
      var spec = DSTFarm.getPlotSpec(ids[i]);
      if (!spec || seen[spec.id]) continue;
      seen[spec.id] = true;
      valid.push(spec);
    }
    valid.sort(function (a, b) {
      var ai = DSTFarm.DEFAULT_PLOT_SIZES.indexOf(a.id);
      var bi = DSTFarm.DEFAULT_PLOT_SIZES.indexOf(b.id);
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      if (a.tileCount !== b.tileCount) return a.tileCount - b.tileCount;
      if (a.rows !== b.rows) return a.rows - b.rows;
      return a.cols - b.cols;
    });
    return valid.map(function (spec) {
      return spec.id;
    });
  };

  /**
   * Validates, deduplicates, and sorts a plot size list, falling back to fallbackList
   * or DEFAULT_PLOT_SIZES if empty.
   * @param {string[]} list
   * @param {string[]} [fallbackList]
   * @returns {string[]}
   */
  DSTFarm.normalizePlotSizes = function normalizePlotSizes(list, fallbackList) {
    var normalized = DSTFarm.sortPlotIds(list);
    if (normalized.length > 0) return normalized;
    if (Array.isArray(fallbackList)) {
      return DSTFarm.sortPlotIds(fallbackList);
    }
    return DSTFarm.DEFAULT_PLOT_SIZES.slice();
  };

  /**
   * Normalizes custom and enabled plot size arrays together, guaranteeing at least one
   * valid enabled plot size (falling back to DEFAULT_PLOT_SIZES.slice() if none are valid).
   * @param {string[]} customList
   * @param {string[]} enabledList
   * @returns {{ customPlotSizes: string[], enabledPlotSizes: string[] }}
   */
  DSTFarm.normalizePlotSizeConfig = function normalizePlotSizeConfig(customList, enabledList) {
    var customPlotSizes = DSTFarm.sortPlotIds(customList).filter(function (id) {
      return !DSTFarm.isBuiltInPlotSize(id);
    });
    var allowed = {};
    for (var i = 0; i < DSTFarm.DEFAULT_PLOT_SIZES.length; i++) {
      allowed[DSTFarm.DEFAULT_PLOT_SIZES[i]] = true;
    }
    for (var j = 0; j < customPlotSizes.length; j++) {
      allowed[customPlotSizes[j]] = true;
    }
    var rawEnabled = Array.isArray(enabledList) ? enabledList : DSTFarm.DEFAULT_PLOT_SIZES;
    var enabledPlotSizes = DSTFarm.sortPlotIds(rawEnabled).filter(function (id) {
      return Boolean(allowed[id]);
    });
    if (enabledPlotSizes.length === 0) {
      enabledPlotSizes = DSTFarm.DEFAULT_PLOT_SIZES.slice();
    }
    return {
      customPlotSizes: customPlotSizes,
      enabledPlotSizes: enabledPlotSizes
    };
  };

  /**
   * Scales a native layout cleanly onto targetPlotSize by tiling identical balanced blocks.
   * Supports built-in and custom ('ROWSxCOLS', MIN_PLOT_DIM..MAX_PLOT_DIM) sizes.
   * Non-square layouts (e.g. '1x2') may also rotate 90° onto transposed targets (e.g. '2x1').
   * All downsizing / non-divisible mappings return null.
   *
   * @param {Object} baseLayout
   * @param {string} targetPlotSize
   * @returns {Object|null}
   */
  DSTFarm.tileLayoutToPlot = function tileLayoutToPlot(baseLayout, targetPlotSize) {
    if (!baseLayout) return null;
    var targetSpec = DSTFarm.getPlotSpec(targetPlotSize);
    if (!targetSpec) return null;

    var baseRows = Number(baseLayout.tileRows) || 1;
    var baseCols = Number(baseLayout.tileCols) || 1;
    var targetRows = targetSpec.rows;
    var targetCols = targetSpec.cols;

    var rotate90 = false;
    var stepCols = baseCols;
    var stepRows = baseRows;

    if (targetRows % baseRows === 0 && targetCols % baseCols === 0) {
      rotate90 = false;
      stepRows = baseRows;
      stepCols = baseCols;
    } else if (baseRows !== baseCols && targetRows % baseCols === 0 && targetCols % baseRows === 0) {
      rotate90 = true;
      stepRows = baseCols;
      stepCols = baseRows;
    } else {
      return null;
    }

    var dxList = [];
    for (var cx = 0; cx < targetCols; cx += stepCols) {
      dxList.push(cx);
    }
    var dyList = [];
    for (var ry = 0; ry < targetRows; ry += stepRows) {
      dyList.push(ry);
    }

    var mult = dxList.length * dyList.length;
    var srcLabel = baseLayout.nativePlot ? baseLayout.nativePlot.replace('x', '×') : (baseRows + '×' + baseCols);
    var tilingLabelPt = mult > 1 ? (srcLabel + ' pattern tiled ' + mult + '×') : null;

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
          var tCol = rotate90 ? s.tile[1] : s.tile[0];
          var tRow = rotate90 ? s.tile[0] : s.tile[1];
          var lx = rotate90 ? s.localXY[1] : s.localXY[0];
          var ly = rotate90 ? s.localXY[0] : s.localXY[1];
          var wx = rotate90 ? s.worldXY[1] : s.worldXY[0];
          var wy = rotate90 ? s.worldXY[0] : s.worldXY[1];
          scaledSlots.push({
            tile: [tCol + dx, tRow + dy],
            localXY: [lx, ly],
            worldXY: [round3(wx + dx * 4), round3(wy + dy * 4)],
            role: s.role
          });
        }
      }
    }

    return {
      id: baseLayout.id,
      nativePlot: baseLayout.nativePlot,
      targetPlot: targetSpec.id,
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
      isRotated: rotate90,
      tilingLabelPt: tilingLabelPt,
      slots: scaledSlots
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
