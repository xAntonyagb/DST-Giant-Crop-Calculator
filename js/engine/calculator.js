/* ============================================================================
 * DST Farming Calculator — Pure Domain Solver Engine (Zero DOM Dependencies)
 * Implements Section 3 of architecture_spec.md
 * Pure ES6+ IIFE (file:// and HTTP safe, Node.js test compatible)
 * ============================================================================ */
(function (root) {
  'use strict';

  var DSTFarm = (root.DSTFarm = root.DSTFarm || {});

  var ROLES = ['A', 'B', 'C', 'D', 'E'];
  var EPS = 1e-6;

  var SEASON_IN_EN = {
    autumn: 'in Autumn',
    winter: 'in Winter',
    spring: 'in Spring',
    summer: 'in Summer'
  };

  function inSeasonEn(season) {
    return SEASON_IN_EN[season] || ('in ' + season);
  }

  function normalizeSeedCount(val) {
    var n = Number(val);
    return isFinite(n) && n > 0 ? Math.floor(n) : null;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  // ==========================================================================
  // 1. Season & Crop Helpers
  // ==========================================================================

  /**
   * Returns all preferred crops for a given season.
   * @param {'autumn'|'winter'|'spring'|'summer'} season
   * @returns {Object[]}
   */
  function getCropsBySeason(season) {
    var list = DSTFarm.CROP_LIST || [];
    return list.filter(function (crop) {
      return crop.preferredSeasons.indexOf(season) !== -1;
    });
  }

  /**
   * Returns ordered preferred seasons for a canonical crop ID.
   * @param {string} cropId
   * @returns {string[]}
   */
  function getPreferredSeasons(cropId) {
    var crop = DSTFarm.CROPS && DSTFarm.CROPS[cropId];
    return crop ? crop.preferredSeasons.slice() : [];
  }

  // ==========================================================================
  // 2. Equivalence Keys & Role Assignment
  // ==========================================================================

  /**
   * Canonical key for an equivalent crop option group.
   * @param {string[]} options
   * @returns {string}
   */
  function getEquivKey(options) {
    if (!Array.isArray(options) || options.length === 0) return '';
    return options.slice().sort().join('|');
  }

  /**
   * Resolves which crop ID is actively planted for a pairing slot.
   * Focus crop is ALWAYS locked when present in options.
   * @param {string[]} options
   * @param {string} focusCropId
   * @param {Object<string, string>|null|undefined} equivalentOverrides
   * @returns {string}
   */
  function resolveSlotCrop(options, focusCropId, equivalentOverrides) {
    if (!Array.isArray(options) || options.length === 0) return '';
    if (options.length === 1) return options[0];
    if (focusCropId && options.indexOf(focusCropId) !== -1) {
      return focusCropId;
    }
    if (equivalentOverrides) {
      var key = getEquivKey(options);
      var overridden = equivalentOverrides[key];
      if (overridden && options.indexOf(overridden) !== -1) {
        return overridden;
      }
    }
    return options[0];
  }

  /**
   * Deterministically assigns layout roles ('A'..'E') to pairing slots.
   * Sorts by weight descending; ties place the focus crop slot first, then alphabetical by options[0].
   * @param {Object} pairing
   * @param {string} focusCropId
   * @param {Object<string, string>|null|undefined} equivalentOverrides
   * @returns {Object[]}
   */
  function assignPairingRoles(pairing, focusCropId, equivalentOverrides) {
    if (!pairing || !Array.isArray(pairing.slots)) return [];

    var sortedSlots = pairing.slots.slice().sort(function (a, b) {
      if (b.weight !== a.weight) return b.weight - a.weight;
      var aHasFocus = focusCropId && a.options.indexOf(focusCropId) !== -1 ? 1 : 0;
      var bHasFocus = focusCropId && b.options.indexOf(focusCropId) !== -1 ? 1 : 0;
      if (bHasFocus !== aHasFocus) return bHasFocus - aHasFocus;
      var aFirst = (a.options[0] || '');
      var bFirst = (b.options[0] || '');
      return aFirst.localeCompare(bFirst);
    });

    return sortedSlots.map(function (slot, idx) {
      var optionsCopy = slot.options.slice();
      var equivKey = getEquivKey(optionsCopy);
      var cropId = resolveSlotCrop(optionsCopy, focusCropId, equivalentOverrides);
      var containsFocus = Boolean(focusCropId && optionsCopy.indexOf(focusCropId) !== -1);
      var hasExplicitOverride = Boolean(
        equivalentOverrides &&
        equivalentOverrides[equivKey] &&
        optionsCopy.indexOf(equivalentOverrides[equivKey]) !== -1
      );
      return {
        role: ROLES[idx],
        weight: slot.weight,
        options: optionsCopy,
        equivKey: equivKey,
        cropId: cropId,
        isFocus: cropId === focusCropId,
        canSwap: optionsCopy.length > 1 && !containsFocus,
        isEquivSelected: optionsCopy.length <= 1 || containsFocus || hasExplicitOverride
      };
    });
  }

  // ==========================================================================
  // 3. Direct Nutrient Conservation & Fertilizer Math
  // ==========================================================================

  /**
   * Builds exact English fertilizer prescription for an unbalanced layout.
   * @param {'G'|'C'|'M'} deficitNutrient
   * @param {number} totalPts
   * @param {number} perTilePts
   * @param {number} tileCount
   * @returns {Object}
   */
  function buildFertilizerPrescription(deficitNutrient, totalPts, perTilePts, tileCount) {
    var multiTile = tileCount > 1;
    var primaryLabelPt = '';
    var compactLabelPt = '';
    var alternativesPt = [];

    if (deficitNutrient === 'M') {
      var poopTotal = totalPts / 8;
      var poopPerTile = perTilePts / 8;
      var guanoTotal = totalPts / 16;
      var guanoPerTile = perTilePts / 16;
      var bucketTotal = totalPts / 16;
      var bucketPerTile = perTilePts / 16;

      compactLabelPt = poopTotal + ' Manure';
      primaryLabelPt = multiTile
        ? (poopTotal + ' Manure (' + poopPerTile + '/tile)')
        : (poopTotal + ' Manure');
      alternativesPt.push(
        guanoTotal + ' Guano' + (multiTile ? ' (' + guanoPerTile + '/tile)' : '')
      );
      alternativesPt.push(
        bucketTotal + ' ' + (bucketTotal === 1 ? 'use' : 'uses') + ' Bucket-o-poop' +
        (multiTile ? ' (' + bucketPerTile + '/tile)' : '')
      );
    } else if (deficitNutrient === 'C') {
      var rotTotal = totalPts / 8;
      var rotPerTile = perTilePts / 8;
      var eggTotal = totalPts / 16;
      var eggPerTile = perTilePts / 16;
      var compostPerTile = Math.ceil(perTilePts / 24);
      var compostTotal = compostPerTile * tileCount;

      compactLabelPt = rotTotal + ' Rot';
      primaryLabelPt = multiTile
        ? (rotTotal + ' Rot (' + rotPerTile + '/tile)')
        : (rotTotal + ' Rot');
      alternativesPt.push(
        eggTotal + ' ' + (eggTotal === 1 ? 'Rotten Egg' : 'Rotten Eggs') +
        (multiTile ? ' (' + eggPerTile + '/tile)' : '')
      );
      alternativesPt.push(
        compostTotal + ' Compost' + (multiTile ? ' (' + compostPerTile + '/tile)' : '')
      );
    } else if (deficitNutrient === 'G') {
      // 1 bottle Super Growth Formula = 5 uses × +32 pts = +160 pts (1 use = 20% = +32 pts)
      var exactPctTotal = Math.round((totalPts / 160) * 100);
      var exactPctPerTile = Math.round((perTilePts / 160) * 100);
      var fishTotal = totalPts / 16;
      var fishPerTile = perTilePts / 16;
      var exactWholeUses = (perTilePts % 32 === 0);

      compactLabelPt = exactPctTotal + '% Formula';

      if (exactWholeUses) {
        var usesTotal = totalPts / 32;
        var usesPerTile = perTilePts / 32;
        primaryLabelPt = multiTile
          ? (exactPctTotal + '% Super Formula (' + usesTotal + ' ' + (usesTotal === 1 ? 'use' : 'uses') + ' • ' + usesPerTile + '/tile)')
          : (exactPctTotal + '% Super Formula (' + usesTotal + ' ' + (usesTotal === 1 ? 'use' : 'uses') + ')');
      } else {
        var practicalUsesPerTile = Math.ceil(perTilePts / 32);
        var practicalUsesTotal = practicalUsesPerTile * tileCount;
        var floorUsesPerTile = Math.floor(perTilePts / 32);
        primaryLabelPt = multiTile
          ? (exactPctTotal + '% Super Formula (' + exactPctPerTile + '%/tile • ' + practicalUsesTotal + ' uses)')
          : (exactPctTotal + '% Super Formula (' + practicalUsesPerTile + ' uses or ' + floorUsesPerTile + ' ' + (floorUsesPerTile === 1 ? 'use' : 'uses') + ' + 1 Fish)');
        alternativesPt.push(
          'Exact per tile: ' + floorUsesPerTile + ' ' + (floorUsesPerTile === 1 ? 'use' : 'uses') +
          ' Super Formula + 1 Spoiled Fish (' + perTilePts + ' pts)'
        );
      }

      alternativesPt.push(
        fishTotal + ' Spoiled Fish' +
        (multiTile ? ' (' + fishPerTile + '/tile)' : '')
      );
      alternativesPt.push(
        (totalPts / 8) + ' Growth Formula Starter / Spoiled Fish Morsel' +
        (multiTile ? ' (' + (perTilePts / 8) + '/tile)' : '')
      );
    }

    return {
      nutrient: deficitNutrient,
      totalPts: totalPts,
      perTilePts: perTilePts,
      primaryLabelPt: primaryLabelPt,
      compactLabelPt: compactLabelPt,
      alternativesPt: alternativesPt
    };
  }

  /**
   * Explicitly computes per-tile and full-plot nutrient balance directly from placed crops.
   * @param {Object} pairing
   * @param {Object[]} roleAssignments
   * @param {Object} tiledLayout
   * @returns {Object} NutritionReport
   */
  function calculateNutrientAndFertilizer(pairing, roleAssignments, tiledLayout) {
    var stages = (DSTFarm.MECHANICS && DSTFarm.MECHANICS.GROWTH_STAGES) || 4;
    var tileCount = tiledLayout.tileCount;

    var perTilePerStage = { G: 0, C: 0, M: 0 };
    var totalPerStage = { G: 0, C: 0, M: 0 };

    for (var i = 0; i < roleAssignments.length; i++) {
      var ra = roleAssignments[i];
      var crop = DSTFarm.CROPS[ra.cropId];
      if (!crop) continue;
      var perTileQty = tiledLayout.perTileRoleCounts[ra.role] || 0;
      var totalQty = tiledLayout.totalRoleCounts[ra.role] || 0;

      perTilePerStage.G += crop.nutrientsPerStage.G * perTileQty;
      perTilePerStage.C += crop.nutrientsPerStage.C * perTileQty;
      perTilePerStage.M += crop.nutrientsPerStage.M * perTileQty;

      totalPerStage.G += crop.nutrientsPerStage.G * totalQty;
      totalPerStage.C += crop.nutrientsPerStage.C * totalQty;
      totalPerStage.M += crop.nutrientsPerStage.M * totalQty;
    }

    var perTile4Stages = {
      G: perTilePerStage.G * stages,
      C: perTilePerStage.C * stages,
      M: perTilePerStage.M * stages
    };

    var totalPlot4Stages = {
      G: totalPerStage.G * stages,
      C: totalPerStage.C * stages,
      M: totalPerStage.M * stages
    };

    var deficitNutrient = null;
    if (totalPlot4Stages.G < 0) deficitNutrient = 'G';
    else if (totalPlot4Stages.C < 0) deficitNutrient = 'C';
    else if (totalPlot4Stages.M < 0) deficitNutrient = 'M';

    var isAutoNutrient = deficitNutrient === null;
    var fertilizer = null;

    if (!isAutoNutrient) {
      var totalPts = Math.abs(totalPlot4Stages[deficitNutrient]);
      var perTilePts = Math.abs(perTile4Stages[deficitNutrient]);
      fertilizer = buildFertilizerPrescription(deficitNutrient, totalPts, perTilePts, tileCount);
    }

    return {
      isAutoNutrient: isAutoNutrient,
      perTilePerStage: perTilePerStage,
      perTile4Stages: perTile4Stages,
      totalPlot4Stages: totalPlot4Stages,
      deficitNutrient: deficitNutrient,
      fertilizer: fertilizer
    };
  }

  // ==========================================================================
  // 4. Layout Matching & Evaluation
  // ==========================================================================

  var matchingLayoutsCache = {};

  /**
   * Returns all valid tiled layouts matching pairing.ratio on targetPlotSize under densityMode.
   * Sorted by totalPlants descending (highest yield variant first).
   * @param {Object} pairing
   * @param {string} targetPlotSize
   * @param {'all'|'classic_3x3'} [densityMode='all']
   * @returns {Object[]}
   */
  function getMatchingLayouts(pairing, targetPlotSize, densityMode) {
    if (!pairing || !DSTFarm.LAYOUTS || !DSTFarm.tileLayoutToPlot) return [];
    var classicOnly = densityMode === 'classic_3x3';
    var cacheKey =
      (pairing.customLayout ? 'C:' + pairing.customLayout.id : 'R:' + pairing.ratio) +
      '|' + targetPlotSize +
      '|' + (classicOnly ? '1' : '0') +
      '|' + DSTFarm.LAYOUTS.length;

    if (Object.prototype.hasOwnProperty.call(matchingLayoutsCache, cacheKey)) {
      return matchingLayoutsCache[cacheKey].slice();
    }

    var matches = [];

    if (pairing.customLayout) {
      if (!(classicOnly && pairing.customLayout.requires10Mound)) {
        var customTiled = DSTFarm.tileLayoutToPlot(pairing.customLayout, targetPlotSize);
        if (customTiled) matches.push(customTiled);
      }
      matchingLayoutsCache[cacheKey] = matches;
      return matches.slice();
    }

    for (var i = 0; i < DSTFarm.LAYOUTS.length; i++) {
      var base = DSTFarm.LAYOUTS[i];
      if (base.ratio !== pairing.ratio) continue;
      if (classicOnly && base.requires10Mound) continue;
      var tiled = DSTFarm.tileLayoutToPlot(base, targetPlotSize);
      if (tiled) matches.push(tiled);
    }

    matches.sort(function (a, b) {
      if (b.totalPlants !== a.totalPlants) return b.totalPlants - a.totalPlants;
      var a10 = a.requires10Mound ? 1 : 0;
      var b10 = b.requires10Mound ? 1 : 0;
      if (a10 !== b10) return a10 - b10;
      return a.id.localeCompare(b.id);
    });

    matchingLayoutsCache[cacheKey] = matches;
    return matches.slice();
  }

  /**
   * Builds an unavailable PlotEvaluation when a specific pairing cannot fit targetPlotSize.
   */
  function lookupPlotSpec(plotId) {
    if (typeof DSTFarm.getPlotSpec === 'function') {
      return DSTFarm.getPlotSpec(plotId);
    }
    return null;
  }

  function resolvePlotOrder(requestedSizes) {
    var fallback = Array.isArray(DSTFarm.DEFAULT_PLOT_SIZES)
      ? DSTFarm.DEFAULT_PLOT_SIZES
      : (Array.isArray(DSTFarm.PLOT_ORDER) ? DSTFarm.PLOT_ORDER : []);
    if (typeof DSTFarm.normalizePlotSizes === 'function') {
      return DSTFarm.normalizePlotSizes(requestedSizes, fallback);
    }
    if (!Array.isArray(requestedSizes) || requestedSizes.length === 0) {
      return fallback.slice();
    }
    var seen = {};
    var out = [];
    for (var i = 0; i < requestedSizes.length; i++) {
      var spec = lookupPlotSpec(requestedSizes[i]);
      if (!spec || seen[spec.id]) continue;
      seen[spec.id] = true;
      out.push(spec.id);
    }
    return out.length > 0 ? out : fallback.slice();
  }

  function buildPairingUnavailableEval(pairing, targetPlotSize, focusCropId, densityMode, equivalentOverrides) {
    var targetSpec = lookupPlotSpec(targetPlotSize);
    var roleAssignments = assignPairingRoles(pairing, focusCropId, equivalentOverrides);
    var allDensityMatches = densityMode === 'classic_3x3'
      ? getMatchingLayouts(pairing, targetPlotSize, 'all')
      : [];

    var unavailableReason = '';
    var unavailableHint = '';
    var unlockAction = null;

    if (allDensityMatches.length > 0) {
      unavailableReason = 'This combination (' + pairing.ratio + ') requires 10 mounds/tile.';
      unavailableHint = 'The ' + pairing.ratio +
        ' layout needs 10 mounds per tile and does not fit in Classic 3×3 (≤9 mounds/tile). Switch to All (≤10/tile) to unlock it.';
      unlockAction = 'enable_10mound';
    } else {
      var nativeSpec = lookupPlotSpec(pairing.nativePlot) || {
        label: String(pairing.nativePlot || '').replace('x', '×'),
        tileCount: 2
      };
      var targetLabel = targetSpec ? targetSpec.label : String(targetPlotSize || '').replace('x', '×');
      var targetTiles = targetSpec ? targetSpec.tileCount : 1;
      var nativeTileWord = nativeSpec.tileCount === 1 ? 'tile' : 'tiles';
      if (targetTiles >= nativeSpec.tileCount) {
        unavailableReason = 'This combination (' + pairing.ratio + ') requires a ' +
          nativeSpec.label + ' layout (' + nativeSpec.tileCount + ' ' + nativeTileWord +
          ') that tiles cleanly onto ' + targetLabel + '.';
        unavailableHint = 'The ' + nativeSpec.label + ' pattern cannot tile evenly onto ' + targetLabel +
          ' without leaving unbalanced tiles. Choose a compatible plot size.';
      } else {
        unavailableReason = 'This combination (' + pairing.ratio + ') requires a ' +
          nativeSpec.label + ' layout (' + nativeSpec.tileCount + ' ' + nativeTileWord + ').';
        unavailableHint = 'With ratio ' + pairing.ratio + ', at least ' +
          nativeSpec.tileCount + ' ' + nativeTileWord + ' (' + nativeSpec.label +
          ') are needed so every crop reaches ≥4 family members within 1 tile.';
      }
      unlockAction = null;
    }

    return {
      available: false,
      isWinner: false,
      plotSize: targetPlotSize,
      tileCount: targetSpec ? targetSpec.tileCount : 1,
      pairing: pairing,
      layout: null,
      roleAssignments: roleAssignments,
      nutrition: null,
      placedSlots: [],
      focusGiants: 0,
      totalGiants: 0,
      focusPerTile: 0,
      totalPerTile: 0,
      fertilizerPts: 0,
      avgHarvestCrops: 0,
      avgHarvestSeeds: 0,
      totalAvgCrops: 0,
      speciesCount: pairing.slots.length,
      requires10Mound: false,
      availableVariants: [],
      unavailableReason: unavailableReason,
      unavailableHint: unavailableHint,
      unlockAction: unlockAction
    };
  }

  /**
   * Evaluates a single pairing on targetPlotSize.
   * @param {Object} pairing
   * @param {string} targetPlotSize
   * @param {Object} options
   * @returns {Object} PlotEvaluation
   */
  function evaluatePairingForPlot(pairing, targetPlotSize, options) {
    var opts = options || {};
    var focusCropId = opts.focusCropId || null;
    var densityMode = opts.densityMode || 'all';
    var equivalentOverrides = opts.equivalentOverrides || null;
    var preferredLayoutId = opts.preferredLayoutId || null;
    var seedLimit = normalizeSeedCount(opts.seedCount);
    var rankMode = opts.rankBy || 'focus_giants';
    var isRelaxed = Boolean(pairing.isRelaxed);
    var minimumMode = rankMode === 'minimum';

    var matches = getMatchingLayouts(pairing, targetPlotSize, densityMode);
    if (matches.length === 0) {
      return buildPairingUnavailableEval(pairing, targetPlotSize, focusCropId, densityMode, equivalentOverrides);
    }

    var baseRoles = assignPairingRoles(pairing, focusCropId, equivalentOverrides);

    // Seed budget / minimum-fit filtering based on how many focus plants each layout needs
    var focusRoleLetter = null;
    for (var fr = 0; fr < baseRoles.length; fr++) {
      if (baseRoles[fr].isFocus) focusRoleLetter = baseRoles[fr].role;
    }
    if (focusRoleLetter) {
      var focusCountOf = function (m) { return m.totalRoleCounts[focusRoleLetter] || 0; };
      if (minimumMode) {
        // Seed field = number of focus giants wanted (default 1). Find the smallest design reaching it.
        var target = seedLimit !== null ? seedLimit : 1;
        var reaching = matches.filter(function (m) { return focusCountOf(m) >= target; });
        if (reaching.length === 0) {
          var maxFocus = 0;
          for (var mfi = 0; mfi < matches.length; mfi++) {
            var mfc = focusCountOf(matches[mfi]);
            if (mfi === 0 || mfc > maxFocus) maxFocus = mfc;
          }
          var shortEval = buildPairingUnavailableEval(pairing, targetPlotSize, focusCropId, densityMode, equivalentOverrides);
          shortEval.unavailableReason = 'This tile size only reaches ' + maxFocus + ' focus giants (wanted ' + target + ').';
          shortEval.unavailableHint = 'Use a larger tile size or lower the wanted amount.';
          shortEval.unlockAction = null;
          shortEval.seedBlock = { type: 'target', value: maxFocus };
          return shortEval;
        }
        matches = reaching.sort(function (a, b) {
          if (a.totalPlants !== b.totalPlants) return a.totalPlants - b.totalPlants;
          if (focusCountOf(a) !== focusCountOf(b)) return focusCountOf(a) - focusCountOf(b);
          return a.id.localeCompare(b.id);
        });
      } else if (seedLimit !== null) {
        var fitting = matches.filter(function (m) { return focusCountOf(m) <= seedLimit; });
        if (fitting.length === 0) {
          var minNeeded = 0;
          for (var mni = 0; mni < matches.length; mni++) {
            var mnc = focusCountOf(matches[mni]);
            if (mni === 0 || mnc < minNeeded) minNeeded = mnc;
          }
          var blocked = buildPairingUnavailableEval(pairing, targetPlotSize, focusCropId, densityMode, equivalentOverrides);
          blocked.unavailableReason = 'Needs at least ' + minNeeded + ' ' +
            ((DSTFarm.CROPS[focusCropId] && DSTFarm.CROPS[focusCropId].seedNameEn) || 'seeds') +
            ' for this tile size (you have ' + seedLimit + ').';
          blocked.unavailableHint = 'Increase your seed count or choose a smaller tile size.';
          blocked.unlockAction = null;
          blocked.seedBlock = { type: 'cap', value: minNeeded };
          return blocked;
        }
        matches = fitting;
      }
      if (!minimumMode && seedLimit !== null && rankMode === 'focus_giants') {
        matches = matches.slice().sort(function (a, b) {
          if (focusCountOf(a) !== focusCountOf(b)) return focusCountOf(b) - focusCountOf(a);
          if (b.totalPlants !== a.totalPlants) return b.totalPlants - a.totalPlants;
          return a.id.localeCompare(b.id);
        });
      }
    }

    var chosenLayout = matches[0];
    if (preferredLayoutId) {
      for (var mi = 0; mi < matches.length; mi++) {
        if (matches[mi].id === preferredLayoutId) {
          chosenLayout = matches[mi];
          break;
        }
      }
    }

    var roleMap = {};
    var focusRole = null;

    var roleAssignments = baseRoles.map(function (ra) {
      var enriched = {
        role: ra.role,
        weight: ra.weight,
        options: ra.options,
        equivKey: ra.equivKey,
        cropId: ra.cropId,
        isFocus: ra.isFocus,
        canSwap: ra.canSwap,
        isEquivSelected: ra.isEquivSelected,
        isGiant: ra.isFocus || !isRelaxed || (chosenLayout.perTileRoleCounts[ra.role] || 0) >= 4,
        count: chosenLayout.totalRoleCounts[ra.role] || 0,
        perTileCount: chosenLayout.perTileRoleCounts[ra.role] || 0
      };
      roleMap[ra.role] = enriched;
      if (enriched.isFocus) focusRole = enriched;
      return enriched;
    });

    var nutrition = calculateNutrientAndFertilizer(pairing, roleAssignments, chosenLayout);

    var placedSlots = opts.skipPlacedSlots ? [] : chosenLayout.slots.map(function (slot) {
      var ra = roleMap[slot.role];
      return {
        tile: [slot.tile[0], slot.tile[1]],
        localXY: [slot.localXY[0], slot.localXY[1]],
        worldXY: [slot.worldXY[0], slot.worldXY[1]],
        role: slot.role,
        cropId: ra ? ra.cropId : '',
        isFocus: Boolean(ra && ra.isFocus),
        isGiant: Boolean(ra && ra.isGiant)
      };
    });

    var focusGiants = focusRole ? (chosenLayout.totalRoleCounts[focusRole.role] || 0) : 0;
    var totalGiants = chosenLayout.totalPlants;
    if (isRelaxed) {
      totalGiants = 0;
      for (var gi = 0; gi < roleAssignments.length; gi++) {
        if (roleAssignments[gi].isGiant) totalGiants += roleAssignments[gi].count;
      }
    }
    var tileCount = chosenLayout.tileCount;
    var focusPerTile = round2(focusGiants / tileCount);
    var totalPerTile = round2(totalGiants / tileCount);
    var avgCropsMult = (DSTFarm.MECHANICS && DSTFarm.MECHANICS.GIANT_AVG_CROPS) || 2.75;
    var avgSeedsMult = (DSTFarm.MECHANICS && DSTFarm.MECHANICS.GIANT_AVG_SEEDS) || 2.25;
    var fertilizerPts = nutrition.fertilizer ? nutrition.fertilizer.totalPts : 0;

    var availableVariants = matches.map(function (m) {
      return {
        id: m.id,
        layoutId: m.id,
        gridLabelPt: m.gridLabelPt,
        shortTagPt: m.shortTagPt,
        plantsPerTile: m.plantsPerTile,
        totalPlants: m.totalPlants,
        focusGiants: focusRole ? (m.totalRoleCounts[focusRole.role] || 0) : 0,
        requires10Mound: m.requires10Mound,
        isSelected: m.id === chosenLayout.id
      };
    });
    var seedsNeeded = focusGiants;

    return {
      available: true,
      isWinner: false,
      plotSize: targetPlotSize,
      tileCount: tileCount,
      pairing: pairing,
      layout: chosenLayout,
      roleAssignments: roleAssignments,
      nutrition: nutrition,
      placedSlots: placedSlots,
      focusGiants: focusGiants,
      totalGiants: totalGiants,
      focusPerTile: focusPerTile,
      totalPerTile: totalPerTile,
      fertilizerPts: fertilizerPts,
      avgHarvestCrops: round1(focusGiants * avgCropsMult),
      avgHarvestSeeds: round1(focusGiants * avgSeedsMult),
      totalAvgCrops: round1(totalGiants * avgCropsMult),
      speciesCount: roleAssignments.length,
      requires10Mound: chosenLayout.requires10Mound,
      availableVariants: availableVariants,
      isRelaxed: isRelaxed,
      seedsNeeded: seedsNeeded,
      unavailableReason: null,
      unavailableHint: null,
      unlockAction: null
    };
  }

  // ==========================================================================
  // 5. Canonical Yield & Efficiency Comparator
  // ==========================================================================

  /**
   * Compares two PlotEvaluations. Returns < 0 if `a` is better than `b`.
   * @param {Object} a
   * @param {Object} b
   * @param {'focus_giants'|'total_giants'|'per_tile'|'minimum'} [rankBy='focus_giants']
   * @returns {number}
   */
  function compareEvaluations(a, b, rankBy) {
    if (a.available !== b.available) return a.available ? -1 : 1;
    if (!a.available && !b.available) return 0;

    var mode = rankBy || 'focus_giants';
    var a10 = a.requires10Mound ? 1 : 0;
    var b10 = b.requires10Mound ? 1 : 0;

    if (mode === 'minimum') {
      if (a.tileCount !== b.tileCount) return a.tileCount - b.tileCount;
      var aPlants = a.layout ? a.layout.totalPlants : 0;
      var bPlants = b.layout ? b.layout.totalPlants : 0;
      if (aPlants !== bPlants) return aPlants - bPlants;
      if (a.focusGiants !== b.focusGiants) return a.focusGiants - b.focusGiants;
      if (b.totalGiants !== a.totalGiants) return b.totalGiants - a.totalGiants;
      if (a.fertilizerPts !== b.fertilizerPts) return a.fertilizerPts - b.fertilizerPts;
      if (a.speciesCount !== b.speciesCount) return a.speciesCount - b.speciesCount;
      if (a10 !== b10) return a10 - b10;
    } else if (mode === 'total_giants') {
      if (b.totalGiants !== a.totalGiants) return b.totalGiants - a.totalGiants;
      if (b.focusGiants !== a.focusGiants) return b.focusGiants - a.focusGiants;
      if (a.fertilizerPts !== b.fertilizerPts) return a.fertilizerPts - b.fertilizerPts;
      if (a.speciesCount !== b.speciesCount) return a.speciesCount - b.speciesCount;
      if (a.tileCount !== b.tileCount) return a.tileCount - b.tileCount;
      if (a10 !== b10) return a10 - b10;
    } else if (mode === 'per_tile') {
      if (Math.abs(b.focusPerTile - a.focusPerTile) > EPS) return b.focusPerTile - a.focusPerTile;
      if (Math.abs(b.totalPerTile - a.totalPerTile) > EPS) return b.totalPerTile - a.totalPerTile;
      if (a.tileCount !== b.tileCount) return a.tileCount - b.tileCount;
      if (a.fertilizerPts !== b.fertilizerPts) return a.fertilizerPts - b.fertilizerPts;
      if (a.speciesCount !== b.speciesCount) return a.speciesCount - b.speciesCount;
      if (a10 !== b10) return a10 - b10;
    } else {
      // 'focus_giants' (default)
      if (b.focusGiants !== a.focusGiants) return b.focusGiants - a.focusGiants;
      if (b.totalGiants !== a.totalGiants) return b.totalGiants - a.totalGiants;
      if (a.fertilizerPts !== b.fertilizerPts) return a.fertilizerPts - b.fertilizerPts;
      if (a.speciesCount !== b.speciesCount) return a.speciesCount - b.speciesCount;
      if (a.tileCount !== b.tileCount) return a.tileCount - b.tileCount;
      if (a10 !== b10) return a10 - b10;
    }

    // Deterministic tie-breakers
    if (a.pairing && b.pairing && a.pairing.id !== b.pairing.id) {
      return a.pairing.id.localeCompare(b.pairing.id);
    }
    if (a.layout && b.layout && a.layout.id !== b.layout.id) {
      return a.layout.id.localeCompare(b.layout.id);
    }
    return 0;
  }

  // ==========================================================================
  // 6. Auto-Best Solver & Smart Unlock Diagnostics
  // ==========================================================================

  var HOLE_ORDER_9 = [
    [0.67, 0.67], [3.33, 0.67], [0.67, 3.33], [3.33, 3.33],
    [2, 0.67], [0.67, 2], [3.33, 2], [2, 3.33], [2, 2]
  ];
  var HOLES_10 = [
    [0.8, 0.55], [2, 0.55], [3.2, 0.55], [0.5, 2], [1.5, 2], [2.5, 2], [3.5, 2],
    [0.8, 3.45], [2, 3.45], [3.2, 3.45]
  ];
  var relaxedCache = {};
  DSTFarm.RELAXED_PAIRINGS_BY_ID = DSTFarm.RELAXED_PAIRINGS_BY_ID || {};

  function buildRelaxedPairing(season, focusCropId, parts) {
    // parts: [{ group, count }] ; first entry is the focus group
    var n = 0;
    for (var i = 0; i < parts.length; i++) n += parts[i].count;
    var idParts = parts.map(function (pt) { return pt.count + pt.group.equivKey; });
    var allIds = [];
    var pairing = {
      id: 'relaxed_' + season + '_' + focusCropId + '_' + idParts.join('_'),
      season: season,
      isAutoNutrient: true,
      isRelaxed: true,
      deficitNutrient: null,
      baseDeficitPtsPerPairing: 0,
      comboSize: parts.length,
      nativePlot: '1x1',
      slots: parts.map(function (pt) {
        pt.group.cropIds.forEach(function (c) { allIds.push(c); });
        return { weight: pt.count, options: pt.group.cropIds.slice() };
      }),
      allCropIds: allIds,
      docVerbatim: parts.map(function (pt) { return pt.count + 'x ' + pt.group.equivKey.replace(/\|/g, '/'); }).join(' + '),
      auditNotePt: null
    };
    pairing.ratio = parts.map(function (pt) { return pt.count; }).sort(function (a, b) { return b - a; }).join(':');

    var roles = assignPairingRoles(pairing, focusCropId, null);
    var countByKey = {};
    parts.forEach(function (pt) { countByKey[pt.group.equivKey] = pt.count; });
    var holes = n === 10 ? HOLES_10 : HOLE_ORDER_9.slice(0, n);
    var perTile = {};
    var slots = [];
    var slotsByRole = {};
    var hi = 0;
    roles.forEach(function (ra) {
      var cnt = countByKey[ra.equivKey];
      perTile[ra.role] = cnt;
      slotsByRole[ra.role] = [];
      for (var k = 0; k < cnt; k++) {
        var slot = { tile: [0, 0], localXY: holes[hi].slice(), worldXY: holes[hi].slice(), role: ra.role };
        slots.push(slot);
        slotsByRole[ra.role].push(slot);
        hi++;
      }
    });
    var max3rdSiblingDist = 0;
    Object.keys(slotsByRole).forEach(function (role) {
      var group = slotsByRole[role];
      if (group.length < 4) return;
      for (var gi = 0; gi < group.length; gi++) {
        var dists = [];
        var p1 = group[gi].worldXY;
        for (var gj = 0; gj < group.length; gj++) {
          if (gi === gj) continue;
          var p2 = group[gj].worldXY;
          var dx = p1[0] - p2[0];
          var dy = p1[1] - p2[1];
          dists.push(Math.sqrt(dx * dx + dy * dy));
        }
        dists.sort(function (a, b) { return a - b; });
        if (dists[2] > max3rdSiblingDist) {
          max3rdSiblingDist = dists[2];
        }
      }
    });
    max3rdSiblingDist = Math.round(max3rdSiblingDist * 1000) / 1000;
    var weights = Object.assign({}, perTile);
    pairing.customLayout = {
      id: pairing.id + '_layout',
      nativePlot: '1x1',
      ratio: pairing.ratio,
      ratioWeights: weights,
      tileCols: 1,
      tileRows: 1,
      tileCount: 1,
      plantsPerTile: n,
      totalPlants: n,
      pairingRepeats: 1,
      requires10Mound: n === 10,
      gridLabelPt: n === 10 ? '10 mounds/tile' : '3×3 Classic (' + n + '/tile)',
      shortTagPt: n + '/tile',
      perTileRoleCounts: perTile,
      totalRoleCounts: Object.assign({}, perTile),
      minSpacing: n === 10 ? 1 : 1.33,
      max3rdSiblingDist: max3rdSiblingDist,
      has5thCropCaveat: false,
      notePt: 'Focus crops reach family ≥4 inside each tile. Companions with fewer than 4 plants stay regular (non-giant) but still balance the nutrients.',
      slots: slots
    };
    return pairing;
  }

  /**
   * Generates nutrient-balanced combos where companions may stay regular (non-giant).
   * Per tile: focus >= 4 plants (all within < 4 units => giant), companions >= 1 each,
   * total <= 10 plants and G/C/M net exactly zero. Only combos with at least one
   * regular companion (< 4 plants) are produced; all-giant combos come from the Lakhnish list.
   */
  function getRelaxedPairings(season, focusCropId) {
    var key = season + '|' + focusCropId;
    if (relaxedCache[key]) return relaxedCache[key];
    var groups = (DSTFarm.SEASON_EQUIVALENCES && DSTFarm.SEASON_EQUIVALENCES[season]) || [];
    var focusGroup = null;
    for (var g = 0; g < groups.length; g++) {
      if (groups[g].cropIds.indexOf(focusCropId) !== -1) focusGroup = groups[g];
    }
    var out = [];
    if (focusGroup) {
      var comps = groups.filter(function (x) { return x !== focusGroup; });
      var fv = focusGroup.nutrientsPerStage;

      var recurse = function (start, chosen) {
        if (chosen.length > 0) enumerateCounts(chosen);
        // Cap at 4 companions (5 species total: 1 focus + 4 companions) to match layout roles A..E.
        if (chosen.length >= 4) return;
        for (var ci = start; ci < comps.length; ci++) {
          recurse(ci + 1, chosen.concat([comps[ci]]));
        }
      };

      var enumerateCounts = function (chosen) {
        for (var nF = 4; nF <= 9; nF++) {
          var budget = 10 - nF;
          if (budget < chosen.length) break;
          var counts = [];
          var rec = function (idx, left) {
            if (idx === chosen.length) {
              var sum = { G: nF * fv.G, C: nF * fv.C, M: nF * fv.M };
              var hasRegular = false;
              for (var q = 0; q < chosen.length; q++) {
                var v = chosen[q].nutrientsPerStage;
                sum.G += counts[q] * v.G;
                sum.C += counts[q] * v.C;
                sum.M += counts[q] * v.M;
                if (counts[q] < 4) hasRegular = true;
              }
              if (sum.G === 0 && sum.C === 0 && sum.M === 0 && hasRegular) {
                var parts = [{ group: focusGroup, count: nF }];
                for (var r = 0; r < chosen.length; r++) {
                  parts.push({ group: chosen[r], count: counts[r] });
                }
                var pairing = buildRelaxedPairing(season, focusCropId, parts);
                out.push(pairing);
                DSTFarm.RELAXED_PAIRINGS_BY_ID[pairing.id] = pairing;
              }
              return;
            }
            for (var c = 1; c <= left - (chosen.length - idx - 1); c++) {
              counts[idx] = c;
              rec(idx + 1, left - c);
            }
          };
          rec(0, budget);
        }
      };

      recurse(0, []);
    }
    relaxedCache[key] = out;
    return out;
  }

  function filterCandidatePairings(season, focusCropId, nutritionMode, bothMode) {
    var pool = nutritionMode === 'minimal_fert' ? DSTFarm.ALL_PAIRINGS : DSTFarm.AUTO_PAIRINGS;
    var list = pool.filter(function (p) {
      return p.season === season && p.allCropIds.indexOf(focusCropId) !== -1;
    });
    if (bothMode) list = list.concat(getRelaxedPairings(season, focusCropId));
    return list;
  }

  function findAvailableMatchesForPool(pairings, plotSize, densityMode) {
    var found = [];
    for (var i = 0; i < pairings.length; i++) {
      if (getMatchingLayouts(pairings[i], plotSize, densityMode).length > 0) {
        found.push(pairings[i]);
      }
    }
    return found;
  }

  function formatUniqueRatios(pairings) {
    var seen = {};
    var out = [];
    for (var i = 0; i < pairings.length; i++) {
      var r = pairings[i].ratio;
      if (!seen[r]) {
        seen[r] = true;
        out.push(r);
      }
    }
    return out.slice(0, 3).join(' or ');
  }

  function buildAutoBestUnavailableEval(season, focusCropId, plotSize, densityMode, nutritionMode, bothMode) {
    var crop = DSTFarm.CROPS[focusCropId];
    var cropPt = crop ? crop.namePt : focusCropId;
    var plotSpec = lookupPlotSpec(plotSize);
    var plotLabel = plotSpec ? plotSpec.label : String(plotSize || '').replace('x', '×');
    var plotTileCount = plotSpec ? plotSpec.tileCount : 1;
    var isSingleTile = plotTileCount === 1;
    var plotNoun = isSingleTile ? 'tile' : 'plot';
    var largerPlotHint = isSingleTile
      ? 'a larger multi-tile plot'
      : 'a plot whose dimensions divide evenly by a valid pattern';

    var unavailableReason = '';
    var unavailableHint = '';
    var unlockAction = null;

    if (!crop || crop.preferredSeasons.indexOf(season) === -1) {
      var prefNames = crop
        ? crop.preferredSeasons.map(function (s) { return DSTFarm.SEASONS[s].nameEn || DSTFarm.SEASONS[s].namePt; }).join(', ')
        : '';
      unavailableReason = cropPt + ' is out of season ' + inSeasonEn(season) + '.';
      unavailableHint = prefNames
        ? ('Preferred seasons for ' + cropPt + ': ' + prefNames + '. Plant in a preferred season to grow giants.')
        : 'Select one of this crop\'s preferred seasons.';
      unlockAction = null;
    } else {
      var sameNutrAllDensity = densityMode === 'classic_3x3'
        ? findAvailableMatchesForPool(filterCandidatePairings(season, focusCropId, nutritionMode, bothMode), plotSize, 'all')
        : [];

      if (sameNutrAllDensity.length > 0) {
        var ratios10 = formatUniqueRatios(sameNutrAllDensity);
        unlockAction = 'enable_10mound';
        unavailableReason = cropPt + ' ' + inSeasonEn(season) + ' requires 10 mounds/tile on ' + plotLabel + '.';
        unavailableHint = 'The zero-fertilizer combination (' + ratios10 +
          ') needs 10 mounds/tile on ' + plotLabel + '. Switch to All (≤10/tile) to unlock it.';
      } else {
        unlockAction = null;
        var hasBothModeMatch = !bothMode &&
          findAvailableMatchesForPool(filterCandidatePairings(season, focusCropId, nutritionMode, true), plotSize, densityMode).length > 0;
        var hasBothMode10Match = !bothMode && !hasBothModeMatch && densityMode === 'classic_3x3' &&
          findAvailableMatchesForPool(filterCandidatePairings(season, focusCropId, nutritionMode, true), plotSize, 'all').length > 0;

        if (hasBothModeMatch) {
          unavailableReason = 'No all-giant zero-fertilizer combo fits ' + cropPt + ' on a ' + plotLabel + ' ' + plotNoun + ' ' + inSeasonEn(season) + '.';
          unavailableHint = 'Switch Companions to Both to allow regular (non-giant) companions on ' + plotLabel + ', or use ' + largerPlotHint + '.';
        } else if (hasBothMode10Match) {
          unavailableReason = 'No all-giant zero-fertilizer combo fits ' + cropPt + ' on a ' + plotLabel + ' ' + plotNoun + ' ' + inSeasonEn(season) + '.';
          unavailableHint = 'Switch Companions to Both with All (≤10/tile) density to unlock a ' + plotLabel + ' design, or use ' + largerPlotHint + '.';
        } else if (season === 'summer' && isSingleTile && !bothMode) {
          unavailableReason = 'No all-giant zero-fertilizer combo fits ' + cropPt + ' in ' + plotLabel + ' during Summer.';
          unavailableHint = 'Use a larger multi-tile plot to balance nutrients without fertilizer and reach ≥4 family members.';
        } else if (season === 'winter' && isSingleTile && !bothMode) {
          unavailableReason = 'No all-giant zero-fertilizer combo fits ' + cropPt + ' in ' + plotLabel + ' during Winter.';
          unavailableHint = 'Use a larger multi-tile plot to balance nutrients without fertilizer and reach ≥4 family members.';
        } else {
          unavailableReason = cropPt + ' has no zero-fertilizer combo for a ' + plotLabel + ' ' + plotNoun + ' ' + inSeasonEn(season) + '.';
          unavailableHint = 'Use ' + largerPlotHint + ' to balance nutrients without fertilizer and reach ≥4 family members.';
        }
      }
    }

    return {
      available: false,
      isWinner: false,
      plotSize: plotSize,
      tileCount: plotTileCount,
      pairing: null,
      layout: null,
      roleAssignments: [],
      nutrition: null,
      placedSlots: [],
      focusGiants: 0,
      totalGiants: 0,
      focusPerTile: 0,
      totalPerTile: 0,
      fertilizerPts: 0,
      avgHarvestCrops: 0,
      avgHarvestSeeds: 0,
      totalAvgCrops: 0,
      speciesCount: 0,
      requires10Mound: false,
      availableVariants: [],
      unavailableReason: unavailableReason,
      unavailableHint: unavailableHint,
      unlockAction: unlockAction
    };
  }

  /**
   * Solves simultaneous plot designs across the configured plot sizes (defaults to DSTFarm.DEFAULT_PLOT_SIZES).
   * @param {Object} params
   * @returns {Object} SolverResult
   */
  function solvePlotsForFocus(params) {
    var p = params || {};
    var season = p.season || 'autumn';
    var focusCropId = p.focusCropId || 'potato';
    var rankBy = p.rankBy || 'focus_giants';
    var densityMode = p.densityMode || 'all';
    var nutritionMode = p.nutritionMode || 'auto';
    var selectedPairingId = p.selectedPairingId || null;
    var equivalentOverrides = p.equivalentOverrides || null;
    var layoutVariantOverrides = p.layoutVariantOverrides || {};
    var seedCount = normalizeSeedCount(p.seedCount);
    var bothMode = p.companionMode === 'both';
    var evalExtra = {
      seedCount: seedCount,
      rankBy: rankBy
    };

    // Determine Preview Mode vs Auto-Best Mode
    var activePairing = null;
    var byId = DSTFarm.PAIRINGS_BY_ID || {};
    if (bothMode && selectedPairingId && selectedPairingId.indexOf('relaxed_') === 0 && !DSTFarm.RELAXED_PAIRINGS_BY_ID[selectedPairingId]) {
      getRelaxedPairings(season, focusCropId);
    }
    var candidateRaw = selectedPairingId ? (byId[selectedPairingId] || (bothMode && DSTFarm.RELAXED_PAIRINGS_BY_ID[selectedPairingId])) : null;
    if (candidateRaw) {
      var candidate = candidateRaw;
      var validSeason = candidate.season === season;
      var validCrop = candidate.allCropIds.indexOf(focusCropId) !== -1;
      var validNutr = nutritionMode === 'minimal_fert' || candidate.isAutoNutrient;
      if (validSeason && validCrop && validNutr) {
        activePairing = candidate;
      }
    }

    var isPreviewMode = Boolean(activePairing);
    var plotOrder = resolvePlotOrder(p.plotSizes);
    var plots = {};

    var evalOpts = {
      focusCropId: focusCropId,
      densityMode: densityMode,
      equivalentOverrides: equivalentOverrides,
      preferredLayoutId: null,
      seedCount: seedCount,
      rankBy: rankBy
    };

    if (isPreviewMode) {
      for (var pi = 0; pi < plotOrder.length; pi++) {
        var size = plotOrder[pi];
        evalOpts.preferredLayoutId = layoutVariantOverrides[size] || null;
        plots[size] = evaluatePairingForPlot(activePairing, size, evalOpts);
      }
    } else {
      var candidates = filterCandidatePairings(season, focusCropId, nutritionMode, bothMode);

      for (var i = 0; i < plotOrder.length; i++) {
        var plotSize = plotOrder[i];
        var evals = [];
        var seedBlockInfo = null;
        evalOpts.preferredLayoutId = null;
        evalOpts.skipPlacedSlots = true;

        for (var ci = 0; ci < candidates.length; ci++) {
          var ev = evaluatePairingForPlot(candidates[ci], plotSize, evalOpts);
          if (ev.available) {
            evals.push(ev);
          } else if (ev.seedBlock) {
            if (!seedBlockInfo) {
              seedBlockInfo = { type: ev.seedBlock.type, value: ev.seedBlock.value };
            } else if (ev.seedBlock.type === 'cap' && ev.seedBlock.value < seedBlockInfo.value) {
              seedBlockInfo.value = ev.seedBlock.value;
            } else if (ev.seedBlock.type === 'target' && ev.seedBlock.value > seedBlockInfo.value) {
              seedBlockInfo.value = ev.seedBlock.value;
            }
          }
        }

        if (evals.length === 0) {
          plots[plotSize] = buildAutoBestUnavailableEval(
            season,
            focusCropId,
            plotSize,
            densityMode,
            nutritionMode,
            bothMode
          );
          if (seedBlockInfo !== null) {
            var seedCrop = DSTFarm.CROPS[focusCropId];
            if (seedBlockInfo.type === 'cap') {
              plots[plotSize].unavailableReason = 'Needs at least ' + seedBlockInfo.value + ' ' +
                ((seedCrop && seedCrop.seedNameEn) || 'seeds') + ' for this tile size (you have ' + seedCount + ').';
              plots[plotSize].unavailableHint = 'Increase your seed count or choose a smaller tile size.';
            } else {
              plots[plotSize].unavailableReason = 'This tile size only reaches ' + seedBlockInfo.value +
                ' focus giants (wanted ' + (seedCount || 1) + ').';
              plots[plotSize].unavailableHint = 'Use a larger tile size or lower the wanted amount.';
            }
            plots[plotSize].unlockAction = null;
            plots[plotSize].seedBlock = seedBlockInfo;
          }
        } else {
          evals.sort(function (a, b) {
            return compareEvaluations(a, b, rankBy);
          });
          var bestEval = evals[0];
          var chosenLayoutId = bestEval.layout.id;
          var requestedVariant = layoutVariantOverrides[plotSize] || null;
          if (requestedVariant && requestedVariant !== chosenLayoutId) {
            var hasRequested = bestEval.availableVariants.some(function (v) {
              return v.layoutId === requestedVariant;
            });
            if (hasRequested) {
              chosenLayoutId = requestedVariant;
            }
          }
          evalOpts.preferredLayoutId = chosenLayoutId;
          evalOpts.skipPlacedSlots = false;
          bestEval = evaluatePairingForPlot(bestEval.pairing, plotSize, evalOpts);
          plots[plotSize] = bestEval;
        }
      }
    }

    // Rank available plots across active plotOrder to assign winnerPlotSize
    var availablePlots = [];
    for (var wi = 0; wi < plotOrder.length; wi++) {
      var ps = plotOrder[wi];
      if (plots[ps] && plots[ps].available) {
        plots[ps].isWinner = false;
        availablePlots.push(plots[ps]);
      }
    }

    var winnerPlotSize = null;
    if (availablePlots.length > 0) {
      availablePlots.sort(function (a, b) {
        return compareEvaluations(a, b, rankBy);
      });
      winnerPlotSize = availablePlots[0].plotSize;
      plots[winnerPlotSize].isWinner = true;
    }

    return {
      season: season,
      focusCropId: focusCropId,
      isPreviewMode: isPreviewMode,
      activePairing: activePairing,
      winnerPlotSize: winnerPlotSize,
      plots: plots
    };
  }

  // ==========================================================================
  // 7. Companion Possibilities Lister
  // ==========================================================================

  /**
   * Lists and ranks all companion crop combinations for (season, focusCropId).
   * @param {Object} params
   * @returns {Object} CompanionListResult
   */
  function getCompanionPossibilities(params) {
    var p = params || {};
    var season = p.season || 'autumn';
    var focusCropId = p.focusCropId || 'potato';
    var rankBy = p.rankBy || 'focus_giants';
    var densityMode = p.densityMode || 'all';
    var nutritionMode = p.nutritionMode || 'auto';
    var selectedPairingId = p.selectedPairingId || null;
    var equivalentOverrides = p.equivalentOverrides || null;
    var companionPlotFilter = p.companionPlotFilter || 'all';
    var companionNutrFilter = p.companionNutrFilter || 'all';
    var seedCount = normalizeSeedCount(p.seedCount);
    var bothMode = p.companionMode === 'both';
    var evalExtra = {
      seedCount: seedCount,
      rankBy: rankBy
    };
    var hiddenBySeedsCount = 0;

    var candidates = filterCandidatePairings(season, focusCropId, nutritionMode, bothMode);

    if (companionNutrFilter === 'auto') {
      candidates = candidates.filter(function (c) { return c.isAutoNutrient; });
    } else if (companionNutrFilter === 'fert') {
      candidates = candidates.filter(function (c) { return !c.isAutoNutrient; });
    }

    var plotOrder = resolvePlotOrder(p.plotSizes);
    var selectedPlotFilters = [];
    var rawCompPlotFilter = p.companionPlotFilter;
    if (Array.isArray(rawCompPlotFilter)) {
      var seenFilterIds = {};
      for (var rfIdx = 0; rfIdx < rawCompPlotFilter.length; rfIdx++) {
        var rfId = String(rawCompPlotFilter[rfIdx] || '').trim();
        if (rfId && rfId !== 'all' && !seenFilterIds[rfId] && plotOrder.indexOf(rfId) !== -1) {
          seenFilterIds[rfId] = true;
          selectedPlotFilters.push(rfId);
        }
      }
    } else if (typeof rawCompPlotFilter === 'string' && rawCompPlotFilter !== 'all' && rawCompPlotFilter.trim() !== '') {
      var singleFilterId = rawCompPlotFilter.trim();
      if (plotOrder.indexOf(singleFilterId) !== -1) {
        selectedPlotFilters.push(singleFilterId);
      }
    }
    var isAllPlotFilter = selectedPlotFilters.length === 0;
    function matchesPlotUnion(compatMap) {
      if (isAllPlotFilter) return true;
      for (var sfIdx = 0; sfIdx < selectedPlotFilters.length; sfIdx++) {
        if (compatMap && compatMap[selectedPlotFilters[sfIdx]]) return true;
      }
      return false;
    }

    var visible = [];
    var hiddenBy3x3Count = 0;

    var compEvalOpts = {
      focusCropId: focusCropId,
      densityMode: densityMode,
      equivalentOverrides: equivalentOverrides,
      preferredLayoutId: null,
      seedCount: seedCount,
      rankBy: rankBy,
      skipPlacedSlots: true
    };

    for (var i = 0; i < candidates.length; i++) {
      var pairing = candidates[i];
      var compatiblePlots = {};
      var hasAnyCurrent = false;
      for (var cpIdx = 0; cpIdx < plotOrder.length; cpIdx++) {
        var cpId = plotOrder[cpIdx];
        var fits = getMatchingLayouts(pairing, cpId, densityMode).length > 0;
        compatiblePlots[cpId] = fits;
        if (fits) hasAnyCurrent = true;
      }

      if (!hasAnyCurrent) {
        if (densityMode === 'classic_3x3') {
          // Excluded due to classic_3x3 density mode (10-mound ratio)
          var wouldFitAllDensity = false;
          var checkPlots = isAllPlotFilter ? plotOrder : selectedPlotFilters;
          for (var hpIdx = 0; hpIdx < checkPlots.length; hpIdx++) {
            if (getMatchingLayouts(pairing, checkPlots[hpIdx], 'all').length > 0) {
              wouldFitAllDensity = true;
              break;
            }
          }
          if (wouldFitAllDensity) {
            hiddenBy3x3Count++;
          }
        }
        continue;
      }

      if (!matchesPlotUnion(compatiblePlots)) {
        continue;
      }

      var availableEvals = [];
      var evalsByPlot = {};
      for (var pi = 0; pi < plotOrder.length; pi++) {
        var size = plotOrder[pi];
        var ev = evaluatePairingForPlot(pairing, size, compEvalOpts);
        evalsByPlot[size] = ev;
        if (ev.available) availableEvals.push(ev);
        if (seedCount !== null) compatiblePlots[size] = ev.available;
      }

      if (availableEvals.length === 0 || !matchesPlotUnion(compatiblePlots)) {
        hiddenBySeedsCount++;
        continue;
      }

      availableEvals.sort(function (a, b) {
        return compareEvaluations(a, b, rankBy);
      });

      var bestEval = availableEvals[0];
      var nativeEval = evalsByPlot[pairing.nativePlot] && evalsByPlot[pairing.nativePlot].available
        ? evalsByPlot[pairing.nativePlot]
        : bestEval;

      var maxFocusGiants = 0;
      var maxTotalGiants = 0;
      for (var ae = 0; ae < availableEvals.length; ae++) {
        if (availableEvals[ae].focusGiants > maxFocusGiants) {
          maxFocusGiants = availableEvals[ae].focusGiants;
        }
        if (availableEvals[ae].totalGiants > maxTotalGiants) {
          maxTotalGiants = availableEvals[ae].totalGiants;
        }
      }

      visible.push({
        pairing: pairing,
        roleAssignments: nativeEval.roleAssignments,
        compatiblePlots: compatiblePlots,
        nativeEval: nativeEval,
        bestEval: bestEval,
        maxFocusGiants: maxFocusGiants,
        maxTotalGiants: maxTotalGiants,
        isSelected: pairing.id === selectedPairingId
      });
    }

    visible.sort(function (a, b) {
      // Auto-nutrient first when mixed
      var aAuto = a.pairing.isAutoNutrient ? 0 : 1;
      var bAuto = b.pairing.isAutoNutrient ? 0 : 1;
      if (aAuto !== bAuto) return aAuto - bAuto;
      return compareEvaluations(a.bestEval, b.bestEval, rankBy);
    });

    var autoCount = 0;
    var fertCount = 0;
    for (var vi = 0; vi < visible.length; vi++) {
      if (visible[vi].pairing.isAutoNutrient) autoCount++;
      else fertCount++;
    }

    return {
      visible: visible,
      totalCount: visible.length,
      hiddenBy3x3Count: hiddenBy3x3Count,
      hiddenBySeedsCount: hiddenBySeedsCount,
      autoCount: autoCount,
      fertCount: fertCount
    };
  }

  // ==========================================================================
  // Public API Export
  // ==========================================================================

  DSTFarm.Calculator = {
    getCropsBySeason: getCropsBySeason,
    getPreferredSeasons: getPreferredSeasons,
    getEquivKey: getEquivKey,
    resolveSlotCrop: resolveSlotCrop,
    assignPairingRoles: assignPairingRoles,
    calculateNutrientAndFertilizer: calculateNutrientAndFertilizer,
    getMatchingLayouts: getMatchingLayouts,
    evaluatePairingForPlot: evaluatePairingForPlot,
    compareEvaluations: compareEvaluations,
    solvePlotsForFocus: solvePlotsForFocus,
    getCompanionPossibilities: getCompanionPossibilities
  };
})(typeof window !== 'undefined' ? window : globalThis);
