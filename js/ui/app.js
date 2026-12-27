(function (DSTFarm) {
  'use strict';

  var TILE_SIZES_STORAGE_KEY = 'dst_farm_tile_sizes_v1';
  var DEFAULT_CUSTOM_ROWS = 2;
  var DEFAULT_CUSTOM_COLS = 3;

  var DEFAULT_STATE = {
    season: null,
    focusCropId: null,
    rankBy: 'focus_giants',
    densityMode: 'all',
    selectedPairingId: null,
    equivalentOverrides: {},
    layoutVariantOverrides: {},
    companionPlotFilter: 'all',
    seedCount: null,
    companionMode: 'both',
    customPlotSizes: [],
    enabledPlotSizes: getDefaultPlotSizes()
  };

  var VALID_RANKS = { focus_giants: true, total_giants: true, per_tile: true, minimum: true };
  var VALID_DENSITIES = { all: true, classic_3x3: true };

  var state = cloneState(DEFAULT_STATE);
  var initialized = false;
  var activeTippyInstances = [];
  var delegatedTippyActive = false;
  var seedInputTimer = null;
  var lastRenderedState = null;
  var cropsGridBuilt = false;
  var secondaryGridCropId = undefined;
  var summaryBarCropId = undefined;
  var companionFiltersBuilt = false;
  var companionFiltersKey = '';
  var companionCardsBuilt = false;
  var lastPlotsEmpty = undefined;
  var lastCompanionsEmpty = undefined;
  var staticChromeHydrated = false;
  var lastSolverResult = null;
  var zoomPlotSize = null;
  var zoomScale = 1;
  var ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];

  function getMinPlotDim() {
    var v = Number(DSTFarm.MIN_PLOT_DIM);
    return isFinite(v) && v >= 1 ? v : 1;
  }

  function getMaxPlotDim() {
    var v = Number(DSTFarm.MAX_PLOT_DIM);
    return isFinite(v) && v >= 1 ? v : 15;
  }

  function getDefaultPlotSizes() {
    if (Array.isArray(DSTFarm.DEFAULT_PLOT_SIZES) && DSTFarm.DEFAULT_PLOT_SIZES.length > 0) {
      return DSTFarm.DEFAULT_PLOT_SIZES.slice();
    }
    if (Array.isArray(DSTFarm.PLOT_ORDER) && DSTFarm.PLOT_ORDER.length > 0) {
      return DSTFarm.PLOT_ORDER.slice();
    }
    return [];
  }

  function isBuiltInPlotSize(plotId) {
    if (typeof DSTFarm.isBuiltInPlotSize === 'function') {
      return Boolean(DSTFarm.isBuiltInPlotSize(plotId));
    }
    return getDefaultPlotSizes().indexOf(plotId) !== -1;
  }

  function formatTileCountLabel(tileCount) {
    if (typeof DSTFarm.formatTileCountLabel === 'function') {
      return DSTFarm.formatTileCountLabel(tileCount);
    }
    var count = Number(tileCount) || 0;
    return count + ' ' + (count === 1 ? 'Tile' : 'Tiles');
  }

  function getSpecSafe(plotId) {
    if (typeof DSTFarm.getPlotSpec === 'function') {
      return DSTFarm.getPlotSpec(plotId) || null;
    }
    return null;
  }

  function getEnabledPlotSizes() {
    if (Array.isArray(state.enabledPlotSizes) && state.enabledPlotSizes.length > 0) {
      return state.enabledPlotSizes;
    }
    return getDefaultPlotSizes();
  }

  function arraysEqual(a, b) {
    var listA = Array.isArray(a) ? a : [];
    var listB = Array.isArray(b) ? b : [];
    if (listA.length !== listB.length) return false;
    for (var i = 0; i < listA.length; i++) {
      if (listA[i] !== listB[i]) return false;
    }
    return true;
  }

  function sortPlotIds(ids) {
    if (typeof DSTFarm.sortPlotIds === 'function') {
      return DSTFarm.sortPlotIds(ids);
    }
    return Array.isArray(ids) ? ids.slice() : [];
  }

  function normalizePlotSizeConfig(customList, enabledList) {
    if (typeof DSTFarm.normalizePlotSizeConfig === 'function') {
      return DSTFarm.normalizePlotSizeConfig(customList, enabledList);
    }
    return {
      customPlotSizes: Array.isArray(customList) ? customList.slice() : [],
      enabledPlotSizes: Array.isArray(enabledList) && enabledList.length > 0
        ? enabledList.slice()
        : getDefaultPlotSizes()
    };
  }

  function getAllPlotOptions() {
    return sortPlotIds(getDefaultPlotSizes().concat(state.customPlotSizes || []));
  }

  function loadPersistedTileConfig() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return null;
      }
      var raw = window.localStorage.getItem(TILE_SIZES_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return normalizePlotSizeConfig(parsed.customPlotSizes, parsed.enabledPlotSizes);
    } catch (_err) {
      return null;
    }
  }

  function savePersistedTileConfig(customSizes, enabledSizes) {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return;
      }
      window.localStorage.setItem(
        TILE_SIZES_STORAGE_KEY,
        JSON.stringify({
          customPlotSizes: customSizes || [],
          enabledPlotSizes: Array.isArray(enabledSizes) && enabledSizes.length > 0
            ? enabledSizes
            : getDefaultPlotSizes()
        })
      );
    } catch (_err) {
      // Ignore storage errors (private mode / restricted file:// origin)
    }
  }

  /**
   * Shallow-plus-map clone of application state to avoid external mutation.
   * @param {Object} src
   * @returns {Object}
   */
  function getSelectedCompPlotList(filterVal) {
    if (Array.isArray(filterVal)) {
      return filterVal.filter(function (id) { return id && id !== 'all'; });
    }
    if (typeof filterVal === 'string' && filterVal !== 'all' && filterVal.trim() !== '') {
      return [filterVal.trim()];
    }
    return [];
  }

  function normalizeCompPlotFilter(raw, enabledSizes) {
    var allowed = Array.isArray(enabledSizes) ? enabledSizes : getEnabledPlotSizes();
    var list = getSelectedCompPlotList(raw);
    var seen = {};
    var kept = [];
    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      if (!seen[id] && allowed.indexOf(id) !== -1) {
        seen[id] = true;
        kept.push(id);
      }
    }
    kept = sortPlotIds(kept);
    if (kept.length === 0) {
      return 'all';
    }
    return kept.length === 1 ? kept[0] : kept;
  }

  function compPlotFilterEquals(a, b) {
    return arraysEqual(getSelectedCompPlotList(a), getSelectedCompPlotList(b));
  }

  function isCompPlotBtnActive(btnId, filterVal) {
    var selected = getSelectedCompPlotList(filterVal);
    if (btnId === 'all') {
      return selected.length === 0;
    }
    return selected.indexOf(btnId) !== -1;
  }

  function cloneState(src) {
    var pf = Array.isArray(src.companionPlotFilter)
      ? src.companionPlotFilter.slice()
      : (src.companionPlotFilter || 'all');
    return {
      season: src.season,
      focusCropId: src.focusCropId,
      rankBy: src.rankBy,
      densityMode: src.densityMode,
      selectedPairingId: src.selectedPairingId,
      equivalentOverrides: Object.assign({}, src.equivalentOverrides || {}),
      layoutVariantOverrides: Object.assign({}, src.layoutVariantOverrides || {}),
      companionPlotFilter: pf,
      seedCount: src.seedCount === undefined ? null : src.seedCount,
      companionMode: src.companionMode === 'both' ? 'both' : 'giant',
      customPlotSizes: Array.isArray(src.customPlotSizes) ? src.customPlotSizes.slice() : [],
      enabledPlotSizes: Array.isArray(src.enabledPlotSizes) && src.enabledPlotSizes.length > 0
        ? src.enabledPlotSizes.slice()
        : getDefaultPlotSizes()
    };
  }

  function esc(val) {
    if (DSTFarm.GridRenderer && typeof DSTFarm.GridRenderer.escapeHtml === 'function') {
      return DSTFarm.GridRenderer.escapeHtml(val);
    }
    if (val === null || val === undefined) {
      return '';
    }
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripTags(html) {
    if (DSTFarm.GridRenderer && typeof DSTFarm.GridRenderer.stripHtmlTags === 'function') {
      return DSTFarm.GridRenderer.stripHtmlTags(html);
    }
    return String(html || '').replace(/<[^>]*>/g, '').trim();
  }

  function fmtSigned(val) {
    var num = Number(val) || 0;
    return num > 0 ? '+' + num : String(num);
  }

  /**
   * Formats a number cleanly (removes trailing .0, keeps 1 decimal place otherwise).
   * @param {number} val
   * @returns {string}
   */
  function fmtNumber(val) {
    var num = Number(val);
    if (!isFinite(num)) {
      return '0';
    }
    var rounded = Math.round(num * 10) / 10;
    if (Math.abs(rounded - Math.round(rounded)) < 1e-9) {
      return String(Math.round(rounded));
    }
    return rounded.toFixed(1);
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function scrollIntoViewSmooth(el, onlyIfOffscreen) {
    if (!el || typeof el.scrollIntoView !== 'function') {
      return;
    }
    if (onlyIfOffscreen) {
      var rect = el.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top >= 12 && rect.top <= vh * 0.55) {
        return;
      }
    }
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  /**
   * Returns crops preferred in a given season, sorted alphabetically by namePt.
   * @param {string} seasonId
   * @returns {Array}
   */
  function getPreferredCropsForSeason(seasonId) {
    if (DSTFarm.Calculator && typeof DSTFarm.Calculator.getCropsBySeason === 'function') {
      return DSTFarm.Calculator.getCropsBySeason(seasonId);
    }
    var list = Array.isArray(DSTFarm.CROP_LIST) ? DSTFarm.CROP_LIST : [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var crop = list[i];
      if (crop && Array.isArray(crop.preferredSeasons) && crop.preferredSeasons.indexOf(seasonId) !== -1) {
        out.push(crop);
      }
    }
    return out;
  }

  /**
   * Returns the preferred season with the highest random-seed chance for a crop.
   * Ties preserve the order in crop.preferredSeasons.
   * @param {Object|null} crop
   * @returns {string|null}
   */
  function getDefaultSeasonForCrop(crop) {
    if (!crop || !Array.isArray(crop.preferredSeasons) || crop.preferredSeasons.length === 0) {
      return null;
    }
    var chances = crop.seedChanceBySeason || null;
    var bestSeason = crop.preferredSeasons[0];
    var bestChance = chances && isFinite(Number(chances[bestSeason])) ? Number(chances[bestSeason]) : -Infinity;
    for (var i = 1; i < crop.preferredSeasons.length; i++) {
      var sId = crop.preferredSeasons[i];
      var ch = chances && isFinite(Number(chances[sId])) ? Number(chances[sId]) : -Infinity;
      if (ch > bestChance) {
        bestChance = ch;
        bestSeason = sId;
      }
    }
    return bestSeason;
  }

  /**
   * Validates whether a pairing ID is legal under the current season and focus crop.
   * @param {string|null} pairingId
   * @param {Object} nextState
   * @returns {string|null}
   */
  function validateSelectedPairingId(pairingId, nextState) {
    if (!pairingId || !nextState.focusCropId || !nextState.season) {
      return null;
    }
    var byId = DSTFarm.PAIRINGS_BY_ID || {};
    var pairing = byId[pairingId] || (nextState.companionMode === 'both' && DSTFarm.RELAXED_PAIRINGS_BY_ID && DSTFarm.RELAXED_PAIRINGS_BY_ID[pairingId]);
    if (!pairing) {
      return null;
    }
    if (pairing.season !== nextState.season) {
      return null;
    }
    if (!Array.isArray(pairing.allCropIds) || pairing.allCropIds.indexOf(nextState.focusCropId) === -1) {
      return null;
    }
    if (!pairing.isAutoNutrient) {
      return null;
    }
    return pairingId;
  }

  /**
   * Normalizes a state patch while enforcing all domain invariants (zero broken states).
   * @param {Object} prev
   * @param {Object} patch
   * @returns {Object}
   */
  function applyStateInvariants(prev, patch) {
    var p = patch || {};
    var crops = DSTFarm.CROPS || {};
    var seasons = DSTFarm.SEASONS || {};
    var next = cloneState(prev);

    if (p.rankBy !== undefined && VALID_RANKS[p.rankBy]) {
      next.rankBy = p.rankBy;
    }
    if (p.densityMode !== undefined && VALID_DENSITIES[p.densityMode]) {
      next.densityMode = p.densityMode;
    }
    if (p.seedCount !== undefined) {
      var sc = parseInt(p.seedCount, 10);
      next.seedCount = isFinite(sc) && sc > 0 ? Math.min(sc, 999) : null;
    }
    if (p.companionMode !== undefined) {
      next.companionMode = p.companionMode === 'both' ? 'both' : 'giant';
    }
    if (p.customPlotSizes !== undefined || p.enabledPlotSizes !== undefined) {
      var normalizedPlots = normalizePlotSizeConfig(
        p.customPlotSizes !== undefined ? p.customPlotSizes : next.customPlotSizes,
        p.enabledPlotSizes !== undefined ? p.enabledPlotSizes : next.enabledPlotSizes
      );
      next.customPlotSizes = normalizedPlots.customPlotSizes;
      next.enabledPlotSizes = normalizedPlots.enabledPlotSizes;
    }
    if (p.companionPlotFilter !== undefined) {
      next.companionPlotFilter = normalizeCompPlotFilter(p.companionPlotFilter, next.enabledPlotSizes);
    } else {
      next.companionPlotFilter = normalizeCompPlotFilter(next.companionPlotFilter, next.enabledPlotSizes);
    }
    if (p.equivalentOverrides !== undefined && p.equivalentOverrides && typeof p.equivalentOverrides === 'object') {
      next.equivalentOverrides = Object.assign({}, p.equivalentOverrides);
    }
    if (p.layoutVariantOverrides !== undefined && p.layoutVariantOverrides && typeof p.layoutVariantOverrides === 'object') {
      next.layoutVariantOverrides = Object.assign({}, p.layoutVariantOverrides);
    }

    var seasonClearing = p.season === null || p.season === '';
    var cropClearing = p.focusCropId === null || p.focusCropId === '';
    var seasonRequested = p.season !== undefined && Boolean(seasons[p.season]);
    var cropRequested = p.focusCropId !== undefined && Boolean(crops[p.focusCropId]);

    if (seasonClearing) {
      next.season = null;
    } else if (seasonRequested) {
      next.season = p.season;
    }
    if (cropClearing) {
      next.focusCropId = null;
    } else if (cropRequested) {
      next.focusCropId = p.focusCropId;
    }

    var seasonChanged = next.season !== prev.season;
    var cropChanged = next.focusCropId !== prev.focusCropId;

    // Enforce preferred-season validity between focusCropId and season
    var focusCrop = next.focusCropId ? crops[next.focusCropId] : null;
    if (!focusCrop) {
      if (seasonRequested && !cropClearing) {
        // Switching season without a focus crop: select first alphabetical preferred crop of the season
        var prefCropsOnly = getPreferredCropsForSeason(next.season);
        if (prefCropsOnly.length > 0) {
          next.focusCropId = prefCropsOnly[0].id;
          focusCrop = crops[next.focusCropId];
          cropChanged = next.focusCropId !== prev.focusCropId;
        } else {
          next.season = null;
          seasonChanged = next.season !== prev.season;
        }
      } else {
        // Stay unselected until user picks a focus crop
        next.season = null;
        seasonChanged = next.season !== prev.season;
      }
    } else {
      var isPreferredPair =
        Array.isArray(focusCrop.preferredSeasons) &&
        focusCrop.preferredSeasons.indexOf(next.season) !== -1;

      if (!isPreferredPair) {
        if (cropRequested && !seasonRequested) {
          // Switching focusCropId: auto-select its preferred season with highest seed chance
          var defaultCropSeason = getDefaultSeasonForCrop(focusCrop);
          if (defaultCropSeason) {
            next.season = defaultCropSeason;
            seasonChanged = next.season !== prev.season;
          }
        } else if (seasonRequested && !cropRequested) {
          // Switching season: select first alphabetical preferred crop of the new season
          var prefCrops = getPreferredCropsForSeason(next.season);
          if (prefCrops.length > 0) {
            next.focusCropId = prefCrops[0].id;
            cropChanged = next.focusCropId !== prev.focusCropId;
          }
        } else {
          var fallbackCropSeason = getDefaultSeasonForCrop(focusCrop);
          if (fallbackCropSeason) {
            next.season = fallbackCropSeason;
            seasonChanged = next.season !== prev.season;
          }
        }
      }
    }

    // Handle selectedPairingId & overrides resets
    if (seasonChanged || cropChanged) {
      next.layoutVariantOverrides = {};
      if (p.companionPlotFilter === undefined) {
        next.companionPlotFilter = 'all';
      }
      if (p.selectedPairingId === undefined) {
        next.selectedPairingId = null;
      }
    }

    if (p.selectedPairingId !== undefined) {
      if (p.selectedPairingId !== prev.selectedPairingId) {
        next.layoutVariantOverrides = {};
      }
      next.selectedPairingId = p.selectedPairingId;
    }

    // Changing rankBy, densityMode, seedCount, or companionMode clears layoutVariantOverrides so fresh valid variants are chosen
    if (
      next.rankBy !== prev.rankBy ||
      next.densityMode !== prev.densityMode ||
      next.seedCount !== prev.seedCount ||
      next.companionMode !== prev.companionMode
    ) {
      next.layoutVariantOverrides = {};
    }

    // Final validation of selectedPairingId against resulting state
    next.selectedPairingId = validateSelectedPairingId(next.selectedPairingId, next);

    return next;
  }

  /* =========================================================================
   * Tooltip & Lucide Lifecycle (Zero Memory Leaks + Offline Safe)
   * ========================================================================= */

  function destroyTippiesIn(root) {
    if (!root || root === document) {
      for (var i = 0; i < activeTippyInstances.length; i++) {
        try {
          activeTippyInstances[i].destroy();
        } catch (_err) {
          // Ignore already destroyed instances
        }
      }
      activeTippyInstances = [];
      return;
    }

    var remaining = [];
    for (var j = 0; j < activeTippyInstances.length; j++) {
      var inst = activeTippyInstances[j];
      if (inst && inst.reference && root.contains(inst.reference)) {
        try {
          inst.destroy();
        } catch (_err2) {
          // Ignore already destroyed instances
        }
      } else {
        remaining.push(inst);
      }
    }
    activeTippyInstances = remaining;
  }

  function shallowMapsEqual(a, b) {
    var objA = a || {};
    var objB = b || {};
    var keysA = Object.keys(objA);
    var keysB = Object.keys(objB);
    if (keysA.length !== keysB.length) {
      return false;
    }
    for (var i = 0; i < keysA.length; i++) {
      var k = keysA[i];
      if (objA[k] !== objB[k]) {
        return false;
      }
    }
    return true;
  }

  function hideActiveTippies() {
    if (typeof window.tippy === 'function' && typeof window.tippy.hideAll === 'function') {
      try {
        window.tippy.hideAll({ duration: 0 });
      } catch (_err) {
        // Safe silent fallback
      }
    }
  }

  function initDelegatedTippy() {
    if (delegatedTippyActive) {
      return true;
    }
    if (
      !document.body ||
      typeof window.tippy !== 'function' ||
      typeof window.tippy.delegate !== 'function'
    ) {
      return false;
    }
    try {
      window.tippy.delegate(document.body, {
        target: '[data-tippy-content]',
        theme: 'dst-parchment',
        delay: [140, 50],
        maxWidth: 290,
        allowHTML: true,
        content: function (reference) {
          return (reference && reference.getAttribute && reference.getAttribute('data-tippy-content')) || '';
        },
        onShow: function (instance) {
          var ref = instance && instance.reference;
          if (!ref || ref.isConnected === false || !ref.hasAttribute('data-tippy-content')) {
            return false;
          }
          var html = ref.getAttribute('data-tippy-content') || '';
          if (!html) {
            return false;
          }
          if (ref.hasAttribute('title')) {
            ref.dataset.nativeTitle = ref.getAttribute('title');
            ref.removeAttribute('title');
          }
          instance.setContent(html);
        },
        appendTo: function () {
          return document.body;
        }
      });
      delegatedTippyActive = true;
      return true;
    } catch (_err) {
      return false;
    }
  }

  function hydrateIcons(root) {
    if (typeof window.lucide === 'undefined' || typeof window.lucide.createIcons !== 'function') {
      return;
    }
    if (root && root !== document && typeof root.querySelector === 'function' && !root.querySelector('i[data-lucide]')) {
      return;
    }
    try {
      window.lucide.createIcons({
        root: root,
        attrs: { 'stroke-width': 2.1 }
      });
    } catch (_err) {
      try {
        window.lucide.createIcons({ attrs: { 'stroke-width': 2.1 } });
      } catch (_err2) {
        // Safe silent fallback
      }
    }
  }

  /**
   * Hydrates Lucide icons and Tippy tooltips cleanly inside rootEl (with offline fallbacks).
   * Uses a single lazy tippy.delegate listener on document.body when available.
   * @param {Document|HTMLElement} [rootEl]
   */
  function hydrateChrome(rootEl) {
    var root = rootEl || document;

    // 1. Lucide icons hydration (safe offline guard, skips subtrees without placeholders)
    hydrateIcons(root);

    // 2. Tippy tooltips: prefer single delegated lazy instance on document.body
    if (delegatedTippyActive) {
      return;
    }
    if (initDelegatedTippy()) {
      return;
    }

    // Fallback: destroy previous per-node instances and bind inside root only
    destroyTippiesIn(root);
    if (!root || typeof root.querySelectorAll !== 'function') {
      return;
    }
    var tippyNodes = root.querySelectorAll('[data-tippy-content]');
    if (!tippyNodes || tippyNodes.length === 0) {
      return;
    }

    if (typeof window.tippy === 'function') {
      try {
        for (var t = 0; t < tippyNodes.length; t++) {
          var node = tippyNodes[t];
          if (node && node.hasAttribute('title')) {
            node.dataset.nativeTitle = node.getAttribute('title');
            node.removeAttribute('title');
          }
        }
        var created = window.tippy(tippyNodes, {
          theme: 'dst-parchment',
          delay: [140, 50],
          maxWidth: 290,
          allowHTML: true,
          appendTo: function () {
            return document.body;
          }
        });
        if (Array.isArray(created)) {
          activeTippyInstances = activeTippyInstances.concat(created);
        } else if (created) {
          activeTippyInstances.push(created);
        }
      } catch (_err3) {
        promoteNativeTitles(tippyNodes);
      }
    } else {
      promoteNativeTitles(tippyNodes);
    }
  }

  function promoteNativeTitles(nodes) {
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.hasAttribute('title')) {
        var raw = el.getAttribute('data-tippy-content') || '';
        el.setAttribute('title', stripTags(raw));
      }
    }
  }

  /* =========================================================================
   * Rendering Helpers — Pickers & Focus Summary
   * ========================================================================= */

  function getFoodTypeLabel(crop) {
    if (!crop || !crop.foodType) {
      return '';
    }
    return crop.foodType === 'fruit' ? 'Fruit' : 'Vegetable';
  }

  function buildCropPickerTooltip(crop) {
    var n = crop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
    var seasonsMap = DSTFarm.SEASONS || {};
    var prefNames = (crop.preferredSeasons || []).map(function (sId) {
      return seasonsMap[sId] ? (seasonsMap[sId].nameEn || seasonsMap[sId].namePt) : sId;
    });
    var waterLabel = crop.water && crop.water.labelPt ? String(crop.water.labelPt) : 'Medium';
    var waterTier = crop.water && crop.water.tier ? String(crop.water.tier) : 'medium';
    var typeLabel = getFoodTypeLabel(crop);

    var seedIconHtml =
      DSTFarm.GridRenderer && typeof DSTFarm.GridRenderer.renderCropImgHtml === 'function'
        ? DSTFarm.GridRenderer.renderCropImgHtml(crop.id, {
            iconStyle: 'seed',
            className: 'tip-seed-icon',
            sizePx: 16,
            eager: true,
            decorative: true
          })
        : '';

    return (
      '<div class="tip-crop">' +
      '<div class="tip-title tip-title-stack">' +
      '<strong>' + esc(crop.nameEn) + '</strong>' +
      (typeLabel ? '<span class="tip-subtitle">' + esc(typeLabel) + '</span>' : '') +
      '</div>' +
      '<div class="tip-row tip-seed-row"><span>Seed:</span>' + seedIconHtml + '<span>' + esc(crop.seedNameEn || '') + '</span></div>' +
      '<div class="tip-row tip-nutr"><span>Nutrients:</span>' + DSTFarm.GridRenderer.renderNutrientIconsInlineHtml(n) + '</div>' +
      '<div class="tip-row">Water: <strong class="tip-water is-' + esc(waterTier) + '">' + esc(waterLabel) + '</strong></div>' +
      '<div class="tip-row">Seasons: ' + esc(prefNames.join(', ')) + '</div>' +
      '</div>'
    );
  }

  function renderMiniNutrientBarHtml(crop) {
    var GR = DSTFarm.GridRenderer;
    var nutrients = DSTFarm.NUTRIENTS || {};
    var n = crop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
    var keys = ['G', 'C', 'M'];
    var inner = '';

    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var nutrObj = nutrients[key] || { nameEn: key, color: '#8C6D46', iconUrl: '' };
      var val = Number(n[key]) || 0;
      inner +=
        '<span class="nutr-mini is-' + key.toLowerCase() + ' ' + (val >= 0 ? 'is-pos' : 'is-neg') + '">' +
        GR.renderAssetImgHtml(nutrObj.itemIconUrl || nutrObj.iconUrl, {
          alt: '',
          className: 'nutr-mini-icon',
          sizePx: 14,
          mono: key,
          color: nutrObj.color,
          eager: true,
          decorative: true
        }) +
        '<span>' + esc(fmtSigned(val)) + '</span>' +
        '</span>';
    }

    return (
      '<span class="nutr-mini-bar num-tabular" aria-label="Growth Formula ' +
      esc(fmtSigned(n.G)) + ', Compost ' + esc(fmtSigned(n.C)) + ', Manure ' + esc(fmtSigned(n.M)) + '">' +
      inner +
      '</span>'
    );
  }

  function renderSeasonDotsHtml(crop) {
    var seasonList = DSTFarm.SEASON_LIST || ['autumn', 'winter', 'spring', 'summer'];
    var seasonsMap = DSTFarm.SEASONS || {};
    var pref = crop.preferredSeasons || [];
    var prefNames = [];
    var dots = '';

    for (var i = 0; i < seasonList.length; i++) {
      var sId = seasonList[i];
      var sObj = seasonsMap[sId];
      var isPref = pref.indexOf(sId) !== -1;
      if (isPref && sObj) {
        prefNames.push(sObj.nameEn || sObj.namePt);
      }
      dots +=
        '<span class="season-dot' + (isPref ? ' is-' + esc(sId) + ' is-preferred' : '') + '"' +
        ' aria-hidden="true"></span>';
    }

    return (
      '<span class="season-dots" aria-label="Preferred seasons: ' + esc(prefNames.join(', ')) + '">' +
      dots +
      '</span>'
    );
  }

  function buildSeasonTooltipHtml(focusCrop, seasonObj, isPreferred) {
    var sId = seasonObj.id;
    var sName = seasonObj.nameEn || seasonObj.namePt || sId;
    var chanceMap = focusCrop && focusCrop.seedChanceBySeason ? focusCrop.seedChanceBySeason : null;
    var chanceVal = chanceMap ? Number(chanceMap[sId]) : NaN;
    var chanceStr = isFinite(chanceVal) ? fmtNumber(chanceVal) + '%' : null;
    var seedName = (focusCrop && focusCrop.seedNameEn) || 'Seeds';
    var GR = DSTFarm.GridRenderer;

    var seedIconHtml =
      focusCrop && GR && typeof GR.renderCropImgHtml === 'function'
        ? GR.renderCropImgHtml(focusCrop.id, {
            iconStyle: 'seed',
            className: 'tip-seed-icon',
            sizePx: 16,
            eager: true,
            decorative: true
          })
        : '';

    var chanceRow = chanceStr
      ? '<div class="tip-row tip-seed-chance">' +
        '<span>Random seed &rarr;</span>' +
        seedIconHtml +
        '<span>' + esc(seedName) + ':</span>' +
        '<strong class="num-tabular">' + esc(chanceStr) + '</strong>' +
        '</div>'
      : '';

    var statusRow = isPreferred
      ? '<div class="tip-row">Preferred season (2× growth speed, no season stress).</div>'
      : '<div class="tip-row">Off-season: adds +1 stress per stage (4 total), preventing giant crops and halving growth speed.</div>';

    return (
      '<div class="tip-season">' +
      '<div class="tip-title"><strong>' + esc(focusCrop ? focusCrop.nameEn : 'Crop') + ' — ' + esc(sName) + '</strong></div>' +
      statusRow +
      chanceRow +
      '</div>'
    );
  }

  function renderSeasonButtonsHtml(focusCrop) {
    var seasonList = DSTFarm.SEASON_LIST || ['autumn', 'winter', 'spring', 'summer'];
    var seasonsMap = DSTFarm.SEASONS || {};
    var GR = DSTFarm.GridRenderer;
    var html = '';

    for (var i = 0; i < seasonList.length; i++) {
      var sId = seasonList[i];
      var season = seasonsMap[sId];
      if (!season) {
        continue;
      }

      var iconHtml = GR.renderSeasonIconHtml(sId, {
        className: 'season-btn-icon',
        sizePx: 34
      });

      if (!focusCrop) {
        var pickCropTip = 'Select a focus crop in step 1 to unlock its preferred seasons.';
        html +=
          '<button type="button"' +
          ' class="season-btn is-offseason is-awaiting-crop"' +
          ' data-season="' + esc(sId) + '"' +
          ' aria-disabled="true"' +
          ' tabindex="0"' +
          ' data-tippy-content="' + esc(pickCropTip) + '">' +
          iconHtml +
          '<span class="season-btn-body">' +
          '<span class="season-btn-pt">' + esc(season.nameEn) + '</span>' +
          '</span>' +
          '</button>';
        continue;
      }

      var isPreferred = Array.isArray(focusCrop.preferredSeasons) && focusCrop.preferredSeasons.indexOf(sId) !== -1;
      var isActivePref = isPreferred && state.season === sId;
      var seasonTip = buildSeasonTooltipHtml(focusCrop, season, isPreferred);

      if (isPreferred) {
        html +=
          '<button type="button"' +
          ' class="season-btn is-preferred' + (isActivePref ? ' is-active' : '') + '"' +
          ' data-season="' + esc(sId) + '"' +
          ' aria-pressed="' + (isActivePref ? 'true' : 'false') + '"' +
          ' data-tippy-content="' + esc(seasonTip) + '">' +
          iconHtml +
          '<span class="season-btn-body">' +
          '<span class="season-btn-pt">' + esc(season.nameEn) + '</span>' +
          '</span>' +
          '<span class="season-btn-badge">Preferred</span>' +
          '</button>';
      } else {
        html +=
          '<button type="button"' +
          ' class="season-btn is-offseason"' +
          ' data-season="' + esc(sId) + '"' +
          ' aria-disabled="true"' +
          ' tabindex="0"' +
          ' data-tippy-content="' + esc(seasonTip) + '">' +
          iconHtml +
          '<span class="season-btn-body">' +
          '<span class="season-btn-pt">' + esc(season.nameEn) + '</span>' +
          '</span>' +
          '<span class="season-btn-badge">Off-season</span>' +
          '</button>';
      }
    }

    return html;
  }

  function renderCropButtonsHtml(cropList) {
    var GR = DSTFarm.GridRenderer;
    var html = '';

    for (var i = 0; i < cropList.length; i++) {
      var crop = cropList[i];
      var isActive = crop.id === state.focusCropId;
      var tipHtml = buildCropPickerTooltip(crop);

      var typeLabel = getFoodTypeLabel(crop);

      html +=
        '<button type="button"' +
        ' class="crop-btn' + (isActive ? ' is-active' : '') + '"' +
        ' data-crop="' + esc(crop.id) + '"' +
        ' aria-pressed="' + (isActive ? 'true' : 'false') + '"' +
        ' data-tippy-content="' + esc(tipHtml) + '">' +
        GR.renderCropImgHtml(crop.id, {
          iconStyle: 'normal',
          className: 'crop-btn-icon',
          sizePx: 44,
          eager: true,
          decorative: true
        }) +
        '<span class="crop-btn-names">' +
        '<span class="crop-btn-pt">' + esc(crop.nameEn) + '</span>' +
        (typeLabel ? '<span class="crop-btn-type">' + esc(typeLabel) + '</span>' : '') +
        '<span class="crop-btn-meta is-nutr">' + renderMiniNutrientBarHtml(crop) + '</span>' +
        '<span class="crop-btn-meta is-seasons">' + renderSeasonDotsHtml(crop) + '</span>' +
        '</span>' +
        '</button>';
    }

    return html;
  }

  function syncCropSelection() {
    var primaryGrid = document.getElementById('primary-step-grid');
    if (!primaryGrid) {
      return;
    }
    var buttons = primaryGrid.querySelectorAll('.crop-btn[data-crop]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isMatch = btn.getAttribute('data-crop') === state.focusCropId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }
  }

  function syncSeasonSelection() {
    var secondaryGrid = document.getElementById('secondary-step-grid');
    if (!secondaryGrid) {
      return;
    }
    var buttons = secondaryGrid.querySelectorAll('.season-btn.is-preferred[data-season]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isMatch = btn.getAttribute('data-season') === state.season;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }
  }

  function renderSelectionPanel(changedRoots) {
    var primaryLabel = document.getElementById('primary-step-label');
    var primaryGrid = document.getElementById('primary-step-grid');
    var secondaryLabel = document.getElementById('secondary-step-label');
    var secondaryGrid = document.getElementById('secondary-step-grid');

    var focusCrop = state.focusCropId ? DSTFarm.CROPS[state.focusCropId] : null;
    var allCrops = Array.isArray(DSTFarm.CROP_LIST) ? DSTFarm.CROP_LIST : [];

    if (!cropsGridBuilt) {
      if (primaryLabel) primaryLabel.textContent = '1. Choose Focus Crop';
      if (primaryGrid) {
        primaryGrid.className = 'picker-grid is-crop-grid';
        primaryGrid.innerHTML = renderCropButtonsHtml(allCrops);
        if (changedRoots) changedRoots.push(primaryGrid);
      }
      cropsGridBuilt = true;
    } else {
      syncCropSelection();
    }

    if (secondaryGridCropId !== state.focusCropId) {
      if (secondaryLabel) secondaryLabel.textContent = '2. Choose Preferred Season';
      if (secondaryGrid) {
        if (!delegatedTippyActive) destroyTippiesIn(secondaryGrid);
        secondaryGrid.className = 'picker-grid is-season-grid';
        secondaryGrid.innerHTML = renderSeasonButtonsHtml(focusCrop);
        if (changedRoots) changedRoots.push(secondaryGrid);
      }
      secondaryGridCropId = state.focusCropId;
    } else {
      syncSeasonSelection();
    }

    if (summaryBarCropId !== state.focusCropId) {
      var bar = document.getElementById('focus-summary-bar');
      if (bar && !delegatedTippyActive) destroyTippiesIn(bar);
      renderFocusSummaryBar(focusCrop);
      if (bar && focusCrop && changedRoots) changedRoots.push(bar);
      summaryBarCropId = state.focusCropId;
    }
  }

  function renderFocusSummaryBar(crop) {
    var bar = document.getElementById('focus-summary-bar');
    if (!bar) {
      return;
    }
    if (!crop) {
      bar.classList.add('is-hidden');
      bar.innerHTML = '';
      return;
    }
    bar.classList.remove('is-hidden');
    var GR = DSTFarm.GridRenderer;
    var nutrients = DSTFarm.NUTRIENTS || {};
    var seasonsMap = DSTFarm.SEASONS || {};
    var seasonList = DSTFarm.SEASON_LIST || ['autumn', 'winter', 'spring', 'summer'];
    var n = crop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
    var water = crop.water || { tier: 'medium', labelPt: 'Medium', rate: 1 };
    var uiIcons = DSTFarm.UI_ICONS || {};

    var nutrKeys = ['G', 'C', 'M'];
    var nutrPillsHtml = '';
    for (var i = 0; i < nutrKeys.length; i++) {
      var key = nutrKeys[i];
      var nutrObj = nutrients[key] || { nameEn: key, color: '#8C6D46', iconUrl: '' };
      var val = Number(n[key]) || 0;
      var signClass = val >= 0 ? 'is-pos' : 'is-neg';
      var keyClass = 'is-' + key.toLowerCase();
      var actionText = val >= 0 ? 'produces +' + val : 'consumes ' + val;
      var tipText =
        '<strong>' + esc(nutrObj.nameEn) + '</strong>: ' +
        esc(crop.nameEn) + ' ' + esc(actionText) + ' pts per stage (' +
        esc(fmtSigned(val * 4)) + ' pts over 4 stages).';

      nutrPillsHtml +=
        '<span class="nutr-pill ' + keyClass + ' ' + signClass + ' num-tabular" data-tippy-content="' + esc(tipText) + '">' +
        GR.renderAssetImgHtml(nutrObj.itemIconUrl || nutrObj.iconUrl, {
          alt: nutrObj.nameEn,
          className: 'nutr-pill-icon',
          sizePx: 20,
          mono: key,
          color: nutrObj.color,
          eager: true
        }) +
        '<span class="nutr-pill-val">' + esc(fmtSigned(val)) + '</span>' +
        '</span>';
    }

    var waterTierText = String(water.labelPt || 'Medium');
    var waterTip =
      '<strong>Water Needs: ' + esc(waterTierText) + '</strong> — Keep soil wet (&gt; 0%) for at least 10% of each stage to avoid water stress.';
    var waterIconHtml = uiIcons.watering_can
      ? GR.renderAssetImgHtml(uiIcons.watering_can, {
          alt: '',
          className: 'water-pill-icon',
          sizePx: 16,
          mono: 'WA',
          color: '#4DA6D6',
          eager: true,
          decorative: true
        })
      : '<i data-lucide="droplet" aria-hidden="true"></i>';

    var waterPillHtml =
      '<span class="water-pill is-' + esc(water.tier) + '" data-tippy-content="' + esc(waterTip) + '">' +
      waterIconHtml +
      '<span>Water: <strong>' + esc(waterTierText) + '</strong></span>' +
      '</span>';

    var seasonChipsHtml = '';
    for (var s = 0; s < seasonList.length; s++) {
      var sId = seasonList[s];
      var sObj = seasonsMap[sId];
      if (!sObj) continue;
      var isPref = Array.isArray(crop.preferredSeasons) && crop.preferredSeasons.indexOf(sId) !== -1;
      var chipTip = buildSeasonTooltipHtml(crop, sObj, isPref);
      seasonChipsHtml +=
        '<span class="season-chip' +
        (isPref ? ' is-preferred' : '') +
        '" data-season="' + esc(sId) + '"' +
        ' data-tippy-content="' + esc(chipTip) + '">' +
        GR.renderSeasonIconHtml(sId, {
          className: 'season-chip-icon',
          sizePx: 18
        }) +
        '<span>' + esc(sObj.shortPt || sObj.nameEn) + '</span>' +
        '</span>';
    }

    var seedName = crop.seedNameEn || 'Seeds';
    var typeLabel = getFoodTypeLabel(crop);

    bar.innerHTML =
      '<div class="focus-crop-identity">' +
      GR.renderCropImgHtml(crop.id, {
        iconStyle: 'normal',
        className: 'focus-crop-icon is-primary',
        sizePx: 54,
        eager: true,
        alt: crop.nameEn
      }) +
      '<div class="focus-crop-titles">' +
      '<span class="focus-crop-pt">' + esc(crop.nameEn) + '</span>' +
      (typeLabel ? '<span class="focus-crop-type">' + esc(typeLabel) + '</span>' : '') +
      '<span class="focus-seed-name">Seed: ' +
      GR.renderCropImgHtml(crop.id, {
        iconStyle: 'seed',
        className: 'focus-seed-icon',
        sizePx: 16,
        eager: true,
        decorative: true
      }) +
      '<span>' + esc(seedName) + '</span></span>' +
      '</div>' +
      '</div>' +
      '<div class="focus-crop-chips">' +
      nutrPillsHtml +
      waterPillHtml +
      seasonChipsHtml +
      '</div>';
  }

  /* =========================================================================
   * Toolbar & Preview Banner
   * ========================================================================= */

  function syncPillGroup(containerId, dataAttr, activeValue) {
    var container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    var buttons = container.querySelectorAll('.pill-btn');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isMatch = btn.getAttribute(dataAttr) === activeValue;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }
  }

  var CROP_PLURAL_LABELS = {
    asparagus: 'asparagus',
    carrot: 'carrots',
    corn: 'corn',
    dragon_fruit: 'dragon fruits',
    durian: 'durians',
    eggplant: 'eggplants',
    garlic: 'garlic',
    onion: 'onions',
    pepper: 'peppers',
    pomegranate: 'pomegranates',
    potato: 'potatoes',
    pumpkin: 'pumpkins',
    toma_root: 'toma roots',
    watermelon: 'watermelons'
  };

  function getCropPluralLabel(crop) {
    if (!crop) return 'crops';
    if (CROP_PLURAL_LABELS[crop.id]) return CROP_PLURAL_LABELS[crop.id];
    return String(crop.nameEn || 'crops').toLowerCase();
  }

  function renderToolbar() {
    syncPillGroup('rank-controls', 'data-rank', state.rankBy);
    syncPillGroup('density-controls', 'data-density', state.densityMode);
    syncPillGroup('companion-mode-controls', 'data-companion-mode', state.companionMode);

    var seedInput = document.getElementById('seed-count');
    var isMinMode = state.rankBy === 'minimum';
    var fc = DSTFarm.CROPS && state.focusCropId ? DSTFarm.CROPS[state.focusCropId] : null;
    var seedWord = fc && fc.seedNameEn ? fc.seedNameEn : 'seeds of the focus crop';
    var cropPlural = getCropPluralLabel(fc);
    if (seedInput) {
      seedInput.placeholder = isMinMode ? '1' : 'any';
      if (document.activeElement !== seedInput) {
        seedInput.value = state.seedCount === null ? '' : String(state.seedCount);
      }
      var seedWrap = typeof seedInput.closest === 'function' ? seedInput.closest('.seed-input-wrap') : null;
      if (seedWrap) {
        seedWrap.title = isMinMode
          ? 'Minimum number of giant ' + cropPlural + ' you want to grow. Leave empty for 1.'
          : 'How many ' + seedWord + ' you have available to plant. Designs needing more are hidden.';
      }
    }
    var seedLabel = document.getElementById('seed-count-label');
    if (seedLabel) {
      seedLabel.textContent = isMinMode
        ? 'Minimum giant ' + cropPlural
        : 'Seeds available to plant';
    }
  }

  function solverOptions() {
    return {
      seedCount: state.seedCount,
      companionMode: state.companionMode
    };
  }

  function renderPreviewBanner(solverResult) {
    var banner = document.getElementById('preview-banner');
    var textEl = document.getElementById('preview-banner-text');
    var unlock10Btn = document.getElementById('btn-preview-unlock-10mound');
    var clearSeedsBtn = document.getElementById('btn-preview-clear-seeds');
    if (!banner || !textEl) {
      return;
    }

    if (solverResult && solverResult.isPreviewMode && solverResult.activePairing) {
      var pairing = solverResult.activePairing;
      var roles = DSTFarm.Calculator.assignPairingRoles(
        pairing,
        state.focusCropId,
        state.equivalentOverrides
      );
      var cropsMap = DSTFarm.CROPS || {};
      var comboParts = roles.map(function (ra) {
        if (ra.canSwap && !ra.isEquivSelected && Array.isArray(ra.options) && ra.options.length > 1) {
          var optNames = ra.options.map(function (id) { return cropsMap[id] ? cropsMap[id].nameEn : id; });
          return ra.weight + '× ' + optNames.join('/');
        }
        var c = cropsMap[ra.cropId];
        return ra.weight + '× ' + (c ? c.nameEn : ra.cropId);
      });

      var plots = solverResult.plots || {};
      var enabledSizes = getEnabledPlotSizes();
      var allPlotsUnavailable = enabledSizes.length > 0;
      var anySeedBlock = false;
      for (var apIdx = 0; apIdx < enabledSizes.length; apIdx++) {
        var apSize = enabledSizes[apIdx];
        if (plots[apSize] && plots[apSize].available) {
          allPlotsUnavailable = false;
          break;
        }
        if (plots[apSize] && plots[apSize].seedBlock) {
          anySeedBlock = true;
        }
      }
      var blockedBySeeds = Boolean(
        allPlotsUnavailable &&
        state.seedCount !== null &&
        anySeedBlock
      );
      var blockedByClassic3x3 = Boolean(
        allPlotsUnavailable &&
        !blockedBySeeds &&
        state.densityMode === 'classic_3x3'
      );

      var relaxedNote = pairing.isRelaxed ? ' <span>(includes regular companions)</span>' : '';
      var warnHtml = '';
      if (blockedBySeeds) {
        warnHtml = ' <span class="preview-banner-warn">• Hidden by seed limit</span>';
      } else if (blockedByClassic3x3) {
        warnHtml = ' <span class="preview-banner-warn">• Requires 10 mounds/tile (hidden in Classic 3×3)</span>';
      }

      textEl.innerHTML =
        'Previewing combo <strong class="num-tabular">' + esc(pairing.ratio) + '</strong>: ' +
        '<span>' + esc(comboParts.join(' + ')) + '</span>' +
        relaxedNote +
        warnHtml;

      if (unlock10Btn) {
        unlock10Btn.classList.toggle('is-hidden', !blockedByClassic3x3);
      }
      if (clearSeedsBtn) {
        clearSeedsBtn.classList.toggle('is-hidden', !blockedBySeeds);
      }
      banner.classList.remove('is-hidden');
    } else {
      if (unlock10Btn) {
        unlock10Btn.classList.add('is-hidden');
      }
      if (clearSeedsBtn) {
        clearSeedsBtn.classList.add('is-hidden');
      }
      banner.classList.add('is-hidden');
    }
  }

  /* =========================================================================
   * Simultaneous Plot Comparison Stage (configurable tile sizes)
   * ========================================================================= */

  function renderVariantSwitcherHtml(evalData, plotSize) {
    var variants = evalData && Array.isArray(evalData.availableVariants) ? evalData.availableVariants : [];
    if (variants.length <= 1) {
      return '';
    }
    var currentLayout = evalData.layout || {};
    var currentId = currentLayout.id || currentLayout.layoutId || '';
    var btnsHtml = '';

    for (var i = 0; i < variants.length; i++) {
      var v = variants[i];
      var vId = v.id || v.layoutId || '';
      var isCurrent = v.isSelected === true || (vId && vId === currentId);
      var totalP = v.totalPlants;
      var perTileP = v.plantsPerTile;
      var label =
        v.buttonLabelPt ||
        (totalP && perTileP
          ? totalP + ' plants (' + perTileP + '/tile)'
          : v.shortTagPt || v.gridLabelPt || vId);
      var tip = v.gridLabelPt || label;

      btnsHtml +=
        '<button type="button"' +
        ' class="variant-btn' + (isCurrent ? ' is-active' : '') + '"' +
        ' data-action="select-variant"' +
        ' data-plot="' + esc(plotSize) + '"' +
        ' data-layout-id="' + esc(vId) + '"' +
        ' aria-pressed="' + (isCurrent ? 'true' : 'false') + '"' +
        ' data-tippy-content="' + esc(tip) + '">' +
        esc(label) +
        '</button>';
    }

    return (
      '<div class="variant-switcher" role="group" aria-label="Density variants for ' + esc(plotSize) + ' tiles">' +
      btnsHtml +
      '</div>'
    );
  }

  function renderCaveatNotesHtml(evalData) {
    var layout = evalData.layout || {};
    var notes = [];

    if (layout.has5thCropCaveat) {
      notes.push({
        icon: 'triangle-alert',
        text:
          layout.notePt ||
          'Important (40/40 Giants): the 5th crop (E) must be clustered around the center cross of the 4 tiles so it reaches family ≥4 across tile borders.'
      });
    }

    if (notes.length === 0) {
      return '';
    }

    var html = '';
    for (var i = 0; i < notes.length; i++) {
      html +=
        '<div class="plot-caveat-note">' +
        '<i data-lucide="' + esc(notes[i].icon) + '" aria-hidden="true"></i>' +
        '<span>' + esc(notes[i].text) + '</span>' +
        '</div>';
    }
    return html;
  }

  function renderPlotLegendHtml(evalData, plotSize) {
    var GR = DSTFarm.GridRenderer;
    var cropsMap = DSTFarm.CROPS || {};
    var roles = Array.isArray(evalData.roleAssignments) ? evalData.roleAssignments : [];
    var layout = evalData.layout || {};
    var totalCounts = layout.totalRoleCounts || {};
    var perTileCounts = layout.perTileRoleCounts || {};
    var rowsHtml = '';

    for (var i = 0; i < roles.length; i++) {
      var ra = roles[i];
      var crop = cropsMap[ra.cropId];
      if (!crop) continue;

      var qty = totalCounts[ra.role] !== undefined ? totalCounts[ra.role] : 0;
      var perTile = perTileCounts[ra.role];
      var isDual = Boolean(ra.canSwap && !ra.isEquivSelected && Array.isArray(ra.options) && ra.options.length > 1);
      var swapHtml = '';

      if (ra.canSwap && Array.isArray(ra.options) && ra.options.length > 1) {
        var swapBtns = '';
        for (var j = 0; j < ra.options.length; j++) {
          var optId = ra.options[j];
          var optCrop = cropsMap[optId];
          if (!optCrop) continue;
          var isOptActive = Boolean(ra.isEquivSelected && optId === ra.cropId);
          var n = optCrop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
          var swapTip =
            '<strong>' + esc(optCrop.nameEn) + '</strong> — ' +
            'Same nutrients (G ' + esc(fmtSigned(n.G)) + ' / C ' + esc(fmtSigned(n.C)) + ' / M ' + esc(fmtSigned(n.M)) + '). ' +
            (isOptActive ? 'Click again to reset.' : 'Click to show only this crop.');

          swapBtns +=
            '<button type="button"' +
            ' class="equiv-swap-btn' + (isOptActive ? ' is-active' : '') + '"' +
            ' data-action="swap-equiv"' +
            ' data-equiv-key="' + esc(ra.equivKey) + '"' +
            ' data-crop-id="' + esc(optId) + '"' +
            ' aria-pressed="' + (isOptActive ? 'true' : 'false') + '"' +
            ' data-tippy-content="' + esc(swapTip) + '">' +
            esc(optCrop.nameEn) +
            '</button>';
        }
        swapHtml =
          '<div class="equiv-swap-group" role="group" aria-label="Choose equivalent crop">' +
          swapBtns +
          '</div>';
      }

      var iconHtml = isDual
        ? GR.renderDualCropBarHtml(ra.options, {
            className: 'legend-dual-bar',
            iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
            sizePx: 24
          })
        : GR.renderCropImgHtml(ra.cropId, {
            iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
            className: 'legend-crop-img',
            sizePx: 34,
            eager: true,
            decorative: true
          });

      var displayName = isDual
        ? ra.options.map(function (id) { return cropsMap[id] ? cropsMap[id].nameEn : id; }).join(' / ')
        : crop.nameEn;

      rowsHtml +=
        '<li class="legend-row' + (ra.isFocus ? ' is-focus' : '') + '"' +
        ' data-role="' + esc(ra.role) + '"' +
        (swapHtml ? '' : ' tabindex="0"') + '>' +
        '<span class="legend-role-dot role-' + esc(ra.role) + '" aria-hidden="true"></span>' +
        iconHtml +
        '<span class="legend-qty num-tabular">' + qty + '×</span>' +
        '<span class="legend-names">' +
        '<span class="legend-pt"><span class="legend-pt-name">' + esc(displayName) + '</span>' +
        (ra.isFocus ? '<span class="legend-focus-tag" role="img" aria-label="Focus crop" title="Focus crop"></span>' : '') +
        '</span>' +
        (perTile !== undefined ? '<span class="legend-en">' + perTile + '/tile</span>' : '') +
        '</span>' +
        swapHtml +
        '</li>';
    }

    return (
      '<ul class="plot-legend" aria-label="Planting legend for ' + esc(plotSize) + ' tiles">' +
      rowsHtml +
      '</ul>'
    );
  }

  function renderAvailablePlotCardHtml(evalData, plotSize, isWinner) {
    var GR = DSTFarm.GridRenderer;
    var spec = getSpecSafe(plotSize) || { label: plotSize, tileCount: 1 };
    var layout = evalData.layout || {};
    var pairing = evalData.pairing || {};
    var focusCrop = DSTFarm.CROPS[state.focusCropId] || { namePt: state.focusCropId, shortPt: state.focusCropId };

    var badgeHtml = isWinner
      ? '<span class="status-badge is-winner" role="img" aria-label="Best design" title="Best design"><i data-lucide="trophy" aria-hidden="true"></i></span>'
      : '';

    var ratioTip =
      'Ratio <strong>' + esc(pairing.ratio) + '</strong>' +
      (layout.gridLabelPt ? ' — ' + esc(layout.gridLabelPt) : '');

    var avgFocusCrops = evalData.avgHarvestCrops !== undefined ? evalData.avgHarvestCrops : evalData.focusGiants * 2.75;
    var avgFocusSeeds = evalData.avgHarvestSeeds !== undefined ? evalData.avgHarvestSeeds : evalData.focusGiants * 2.25;
    var avgTotalCrops = evalData.totalAvgCrops !== undefined ? evalData.totalAvgCrops : evalData.totalGiants * 2.75;

    var zoomBtnHtml =
      '<button type="button" class="btn-icon-zoom" data-action="zoom-plot" data-plot="' + esc(plotSize) + '"' +
      ' aria-label="Zoom ' + esc(spec.label) + ' layout" title="Zoom layout">' +
      '<i data-lucide="zoom-in" aria-hidden="true"></i>' +
      '</button>';

    return (
      '<header class="plot-card-header">' +
      '<div class="plot-title-group">' +
      '<div class="plot-title-row">' +
      '<h3 class="plot-size-title">' + esc(formatTileCountLabel(spec.tileCount)) + '</h3>' +
      zoomBtnHtml +
      '</div>' +
      '<span class="plot-density-meta num-tabular">' +
      esc(spec.label) + ' • ' + layout.plantsPerTile + ' mounds/tile' +
      '</span>' +
      '</div>' +
      badgeHtml +
      '</header>' +

      '<div class="plot-kpi-strip">' +
      '<div class="kpi-box is-highlight">' +
      '<span class="kpi-label">Focus • ' + esc(focusCrop.nameEn || focusCrop.shortPt || focusCrop.namePt) + '</span>' +
      '<strong class="kpi-value num-tabular">' + esc(evalData.focusGiants + '×') + '</strong>' +
      '<span class="kpi-sub num-tabular"><span class="kpi-sub-item">~' + esc(fmtNumber(avgFocusCrops)) + ' crops</span> <span class="kpi-sub-sep" aria-hidden="true">/</span> <span class="kpi-sub-item">~' + esc(fmtNumber(avgFocusSeeds)) + ' seeds</span></span>' +
      '</div>' +
      '<div class="kpi-box">' +
      '<span class="kpi-label">Total Giants</span>' +
      '<strong class="kpi-value num-tabular">' + evalData.totalGiants + '</strong>' +
      '<span class="kpi-sub num-tabular">~' + esc(fmtNumber(avgTotalCrops)) + ' crops</span>' +
      '</div>' +
      '<div class="kpi-box">' +
      '<span class="kpi-label">Yield / Tile</span>' +
      '<strong class="kpi-value num-tabular">' + esc(fmtNumber(evalData.totalPerTile)) + '<span class="kpi-unit">/tile</span></strong>' +
      '<span class="kpi-sub num-tabular">' + esc(fmtNumber(evalData.focusPerTile)) + ' focus/tile</span>' +
      '</div>' +
      '</div>' +

      '<div class="plot-stage">' +
      GR.renderTopViewPlotHtml(evalData, { iconStyle: 'auto' }) +
      '</div>' +

      '<div class="plot-meta-row">' +
      '<span class="ratio-badge num-tabular" data-tippy-content="' + esc(ratioTip) + '">' + esc(pairing.ratio) + '</span>' +
      renderVariantSwitcherHtml(evalData, plotSize) +
      '</div>' +

      renderCaveatNotesHtml(evalData) +
      renderPlotLegendHtml(evalData, plotSize)
    );
  }

  function renderUnavailablePlotCardHtml(evalData, plotSize) {
    var GR = DSTFarm.GridRenderer;
    var spec = getSpecSafe(plotSize) || { label: plotSize, tileCount: 1 };
    var reason =
      (evalData && evalData.unavailableReason) ||
      'No compatible zero-fertilizer combination fits this tile size with the current filters.';
    var hint = (evalData && evalData.unavailableHint) || '';
    var unlockAction = evalData && evalData.unlockAction ? evalData.unlockAction : null;

    var unlockBtnHtml = '';
    if (unlockAction === 'enable_10mound') {
      unlockBtnHtml =
        '<button type="button" class="btn-unlock" data-action="unlock" data-unlock="enable_10mound">' +
        '<i data-lucide="sparkles" aria-hidden="true"></i>' +
        '<span>Unlock 10 mounds/tile</span>' +
        '</button>';
    }

    return (
      '<header class="plot-card-header">' +
      '<div class="plot-title-group">' +
      '<h3 class="plot-size-title">' + esc(formatTileCountLabel(spec.tileCount)) + '</h3>' +
      '<span class="plot-density-meta num-tabular">' + esc(spec.label) + '</span>' +
      '</div>' +
      '</header>' +

      '<div class="unavailable-content">' +
      '<div class="plot-stage is-unavailable-stage">' +
      GR.renderUnavailableSoilSilhouetteHtml(plotSize) +
      '</div>' +

      '<div class="unavailable-body">' +
      '<p class="unavailable-reason">' + esc(reason) + '</p>' +
      (hint ? '<p class="unavailable-hint">' + esc(hint) + '</p>' : '') +
      unlockBtnHtml +
      '</div>' +
      '</div>'
    );
  }

  function renderEmptyPlotCardHtml(plotSize) {
    var GR = DSTFarm.GridRenderer;
    var spec = getSpecSafe(plotSize) || { label: plotSize, tileCount: 1 };

    return (
      '<header class="plot-card-header">' +
      '<div class="plot-title-group">' +
      '<h3 class="plot-size-title">' + esc(formatTileCountLabel(spec.tileCount)) + '</h3>' +
      '<span class="plot-density-meta num-tabular">' + esc(spec.label) + '</span>' +
      '</div>' +
      '</header>' +

      '<div class="empty-plot-content">' +
      '<div class="plot-stage is-empty-stage">' +
      GR.renderUnavailableSoilSilhouetteHtml(plotSize, { showStamp: false }) +
      '</div>' +
      '</div>'
    );
  }

  function syncPlotCardContainers(plotOrder) {
    var plotsGrid = document.getElementById('plots-grid');
    if (!plotsGrid) {
      return;
    }
    if (plotsGrid.dataset) {
      plotsGrid.dataset.plotCount = String(plotOrder.length);
    }
    if (typeof plotsGrid.querySelectorAll !== 'function' || typeof document.createElement !== 'function' || typeof plotsGrid.appendChild !== 'function') {
      return;
    }

    var existingCards = plotsGrid.querySelectorAll('.plot-card[data-plot]');
    var existingBySize = {};
    for (var i = 0; i < existingCards.length; i++) {
      var card = existingCards[i];
      var key = card.getAttribute('data-plot');
      if (key) {
        existingBySize[key] = card;
      }
    }

    var keepMap = {};
    for (var k = 0; k < plotOrder.length; k++) {
      keepMap[plotOrder[k]] = true;
    }

    for (var r = 0; r < existingCards.length; r++) {
      var oldCard = existingCards[r];
      var oldKey = oldCard.getAttribute('data-plot');
      if (!keepMap[oldKey] && typeof oldCard.remove === 'function') {
        oldCard.remove();
      }
    }

    for (var j = 0; j < plotOrder.length; j++) {
      var ps = plotOrder[j];
      var spec = getSpecSafe(ps);
      var node = existingBySize[ps];
      if (!node) {
        node = document.createElement('article');
        node.id = 'plot-card-' + ps;
        node.className = 'plot-card';
        node.setAttribute('data-plot', ps);
        node.setAttribute(
          'aria-label',
          spec ? (spec.rows + ' by ' + spec.cols + ' tile design') : (ps + ' tile design')
        );
      }
      plotsGrid.appendChild(node);
    }
  }

  function renderPlotsStage(solverResult) {
    var plotOrder = getEnabledPlotSizes();

    syncPlotCardContainers(plotOrder);

    if (!state.focusCropId || !state.season || !solverResult) {
      for (var ei = 0; ei < plotOrder.length; ei++) {
        var ePlotSize = plotOrder[ei];
        var eCardEl = document.getElementById('plot-card-' + ePlotSize);
        if (!eCardEl) {
          continue;
        }
        eCardEl.className = 'plot-card is-empty';
        eCardEl.dataset.status = 'empty';
        eCardEl.innerHTML = renderEmptyPlotCardHtml(ePlotSize);
      }
      return;
    }

    for (var i = 0; i < plotOrder.length; i++) {
      var plotSize = plotOrder[i];
      var cardEl = document.getElementById('plot-card-' + plotSize);
      if (!cardEl) {
        continue;
      }

      var evalData = solverResult && solverResult.plots ? solverResult.plots[plotSize] : null;
      if (evalData && evalData.available) {
        var isWinner = Boolean(evalData.isWinner || solverResult.winnerPlotSize === plotSize);
        cardEl.className = 'plot-card ' + (isWinner ? 'is-winner' : 'is-suggestion');
        cardEl.dataset.status = isWinner ? 'winner' : 'suggestion';
        cardEl.innerHTML = renderAvailablePlotCardHtml(evalData, plotSize, isWinner);
      } else {
        cardEl.className = 'plot-card is-unavailable';
        cardEl.dataset.status = 'unavailable';
        cardEl.innerHTML = renderUnavailablePlotCardHtml(evalData, plotSize);
      }
    }
  }

  /* =========================================================================
   * Companion Possibilities Section
   * ========================================================================= */

  function syncCompanionPlotFilterButtons() {
    var filtersEl = document.getElementById('companions-filters');
    if (!filtersEl) {
      return false;
    }
    var buttons = filtersEl.querySelectorAll('.comp-filter-btn[data-comp-plot]');
    if (!buttons || buttons.length === 0) {
      return false;
    }
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isAct = isCompPlotBtnActive(btn.getAttribute('data-comp-plot'), state.companionPlotFilter);
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
    return true;
  }

  function syncSelectedCompanionCard() {
    var listEl = document.getElementById('companions-list');
    if (!listEl) {
      return false;
    }
    var cards = listEl.querySelectorAll('.companion-card[data-pairing-id]');
    if (!cards || cards.length === 0) {
      return false;
    }
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var isSelected = card.getAttribute('data-pairing-id') === state.selectedPairingId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    }
    return true;
  }

  function renderCompanionsFilters() {
    var filtersEl = document.getElementById('companions-filters');
    if (!filtersEl) {
      return;
    }
    var enabledSizes = getEnabledPlotSizes();
    var nextKey = enabledSizes.join(',');
    if (companionFiltersBuilt && companionFiltersKey === nextKey && syncCompanionPlotFilterButtons()) {
      return;
    }

    var plotFilters = [];
    for (var psIdx = 0; psIdx < enabledSizes.length; psIdx++) {
      var psId = enabledSizes[psIdx];
      var psSpec = getSpecSafe(psId);
      plotFilters.push({ id: psId, label: psSpec ? psSpec.label : psId });
    }

    var plotBtnsHtml = '';
    for (var i = 0; i < plotFilters.length; i++) {
      var pf = plotFilters[i];
      var isAct = isCompPlotBtnActive(pf.id, state.companionPlotFilter);
      plotBtnsHtml +=
        '<button type="button"' +
        ' class="comp-filter-btn' + (isAct ? ' is-active' : '') + '"' +
        ' data-comp-plot="' + esc(pf.id) + '"' +
        ' aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
        esc(pf.label) +
        '</button>';
    }

    filtersEl.innerHTML =
      '<div class="comp-filter-group" role="group" aria-label="Filter combinations by tile">' +
      '<span class="comp-filter-label">Tile:</span>' +
      plotBtnsHtml +
      '</div>';
    companionFiltersBuilt = true;
    companionFiltersKey = nextKey;
  }

  function renderCompanionsSection(companionResult) {
    renderCompanionsFilters();

    var countEl = document.getElementById('companions-count');
    var noticeEl = document.getElementById('companions-hidden-notice');
    var listEl = document.getElementById('companions-list');
    if (!listEl) {
      return;
    }

    if (!state.focusCropId || !state.season || !companionResult) {
      if (countEl) {
        countEl.textContent = '0 combinations';
      }
      if (noticeEl) {
        noticeEl.classList.add('is-hidden');
        noticeEl.innerHTML = '';
      }
      listEl.innerHTML = '';
      return;
    }

    var rawVisible = companionResult && Array.isArray(companionResult.visible) ? companionResult.visible : [];
    var hiddenBy3x3 = (companionResult && Number(companionResult.hiddenBy3x3Count)) || 0;
    var hiddenBySeeds = (companionResult && Number(companionResult.hiddenBySeedsCount)) || 0;

    // Idempotent client-side union (OR) sub-filter guard (matches engine-side filtering)
    var selectedPlotFilters = getSelectedCompPlotList(state.companionPlotFilter);
    var filtered = [];
    for (var i = 0; i < rawVisible.length; i++) {
      var item = rawVisible[i];
      if (!item || !item.pairing) continue;
      if (selectedPlotFilters.length > 0) {
        var matchesAny = false;
        for (var sf = 0; sf < selectedPlotFilters.length; sf++) {
          if (item.compatiblePlots && item.compatiblePlots[selectedPlotFilters[sf]]) {
            matchesAny = true;
            break;
          }
        }
        if (!matchesAny) continue;
      }
      filtered.push(item);
    }

    if (countEl) {
      countEl.textContent = filtered.length + ' ' + (filtered.length === 1 ? 'combination' : 'combinations');
    }

    if (noticeEl) {
      if (hiddenBy3x3 > 0 || hiddenBySeeds > 0) {
        var noticeParts = [];
        var noticeBtns = [];
        if (hiddenBy3x3 > 0) {
          noticeParts.push(
            '<strong>' + hiddenBy3x3 + '</strong> ' +
            (hiddenBy3x3 === 1
              ? 'additional combination requires 10 mounds/tile (hidden in Classic 3×3).'
              : 'additional combinations require 10 mounds/tile (hidden in Classic 3×3).')
          );
          noticeBtns.push(
            '<button type="button" class="btn-unlock btn-unlock-inline" data-action="unlock" data-unlock="enable_10mound">' +
            '<i data-lucide="sparkles" aria-hidden="true"></i>' +
            '<span>Unlock 10 mounds/tile</span>' +
            '</button>'
          );
        }
        if (hiddenBySeeds > 0) {
          var seedReason = state.rankBy === 'minimum' ? 'seed target' : 'seed limit';
          noticeParts.push(
            '<strong>' + hiddenBySeeds + '</strong> ' +
            (hiddenBySeeds === 1
              ? 'combination hidden by the ' + seedReason + '.'
              : 'combinations hidden by the ' + seedReason + '.')
          );
          noticeBtns.push(
            '<button type="button" class="btn-unlock btn-unlock-inline" data-action="clear-seed-count">' +
            '<i data-lucide="rotate-ccw" aria-hidden="true"></i>' +
            '<span>Clear seed limit</span>' +
            '</button>'
          );
        }

        noticeEl.classList.remove('is-hidden');
        noticeEl.innerHTML =
          '<div class="hidden-notice-text">' +
          '<i data-lucide="info" aria-hidden="true"></i>' +
          '<span>' + noticeParts.join(' ') + '</span>' +
          '</div>' +
          noticeBtns.join('');
      } else {
        noticeEl.classList.add('is-hidden');
        noticeEl.innerHTML = '';
      }
    }

    if (filtered.length === 0) {
      var hasSubFilters = state.companionPlotFilter !== 'all';
      var emptyMsg = 'No zero-fertilizer combinations found for the current filters.';
      var emptyActionHtml = '';
      if (hasSubFilters) {
        emptyActionHtml =
          '<button type="button" class="btn-unlock" data-action="reset-comp-filters">' +
          '<i data-lucide="rotate-ccw" aria-hidden="true"></i>' +
          '<span>Clear tile filter</span>' +
          '</button>';
      } else if (hiddenBySeeds > 0) {
        emptyMsg =
          hiddenBySeeds + ' ' + (hiddenBySeeds === 1 ? 'combination was' : 'combinations were') +
          ' hidden by the ' + (state.rankBy === 'minimum' ? 'seed target' : 'seed limit') + '.';
        emptyActionHtml =
          '<button type="button" class="btn-unlock" data-action="clear-seed-count">' +
          '<i data-lucide="rotate-ccw" aria-hidden="true"></i>' +
          '<span>Clear seed limit</span>' +
          '</button>';
      } else if (hiddenBy3x3 > 0) {
        emptyActionHtml =
          '<button type="button" class="btn-unlock" data-action="unlock" data-unlock="enable_10mound">' +
          '<i data-lucide="sparkles" aria-hidden="true"></i>' +
          '<span>Unlock 10 mounds/tile</span>' +
          '</button>';
      }

      listEl.innerHTML =
        '<div class="companions-empty">' +
        '<p>' + esc(emptyMsg) + '</p>' +
        emptyActionHtml +
        '</div>';
      return;
    }

    var GR = DSTFarm.GridRenderer;
    var cropsMap = DSTFarm.CROPS || {};
    var plotOrder = getEnabledPlotSizes();
    var cardsHtml = '';

    for (var idx = 0; idx < filtered.length; idx++) {
      var entry = filtered[idx];
      var pairing = entry.pairing;
      var roles = Array.isArray(entry.roleAssignments) ? entry.roleAssignments : [];
      var compat = entry.compatiblePlots || {};
      var isSelected = Boolean(entry.isSelected || pairing.id === state.selectedPairingId);

      // Compatible plot tags
      var compatTagsHtml = '';
      for (var pIdx = 0; pIdx < plotOrder.length; pIdx++) {
        var pId = plotOrder[pIdx];
        var ok = Boolean(compat[pId]);
        var pSpec = getSpecSafe(pId);
        var pLabel = pSpec ? pSpec.label : pId;
        compatTagsHtml +=
          '<span class="plot-compat-tag ' + (ok ? 'is-ok' : 'is-no') + '">' +
          esc(pLabel) +
          '</span>';
      }

      // Companion crop chips
      var chipsHtml = '';
      for (var rIdx = 0; rIdx < roles.length; rIdx++) {
        var ra = roles[rIdx];
        var activeCrop = cropsMap[ra.cropId];
        if (!activeCrop) continue;

        var isDualChip = Boolean(ra.canSwap && !ra.isEquivSelected && Array.isArray(ra.options) && ra.options.length > 1);
        var chipIconHtml = isDualChip
          ? GR.renderDualCropBarHtml(ra.options, {
              className: 'companion-dual-bar',
              iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
              sizePx: 20
            })
          : GR.renderCropImgHtml(ra.cropId, {
              iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
              className: 'companion-crop-img',
              sizePx: 30,
              eager: false,
              decorative: true
            });

        var chipLabelHtml = isDualChip
          ? '<span>' + esc(ra.options.map(function (id) { return cropsMap[id] ? cropsMap[id].nameEn : id; }).join(' / ')) + '</span>'
          : '<span>' + esc(activeCrop.nameEn) + '</span>';

        chipsHtml +=
          '<span class="companion-crop-chip' + (ra.isFocus ? ' is-focus' : '') + (ra.isGiant === false ? ' is-regular' : '') + '"' +
          ' title="' + (ra.isGiant === false ? 'Regular (non-giant)' : 'Giant') + '">' +
          chipIconHtml +
          '<span class="chip-weight num-tabular">' + ra.weight + '×</span>' +
          chipLabelHtml +
          '</span>';
      }

      cardsHtml +=
        '<div class="companion-card' + (isSelected ? ' is-selected' : '') + '"' +
        ' role="button"' +
        ' tabindex="0"' +
        ' aria-pressed="' + (isSelected ? 'true' : 'false') + '"' +
        ' data-action="select-pairing"' +
        ' data-pairing-id="' + esc(pairing.id) + '">' +
        '<div class="companion-top">' +
        '<div class="companion-badges">' +
        '<span class="ratio-badge num-tabular">' + esc(pairing.ratio) + '</span>' +
        '</div>' +
        '<div class="companion-plots" aria-label="Compatible tiles">' + compatTagsHtml + '</div>' +
        '</div>' +
        '<div class="companion-crops">' + chipsHtml + '</div>' +
        '<div class="companion-bottom">' +
        '<span class="companion-yield-preview num-tabular">Max: <strong>' +
        esc(entry.maxFocusGiants) + '</strong> focus • <strong>' + esc(entry.maxTotalGiants) + '</strong> total</span>' +
        '</div>' +
        '</div>';
    }

    listEl.innerHTML = cardsHtml;
  }

  /* =========================================================================
   * Screen-Reader Announcements & Full Render Orchestrator
   * ========================================================================= */

  function announceSummary(solverResult) {
    var announcer = document.getElementById('sr-announcer');
    if (!announcer) {
      return;
    }
    if (!state.focusCropId || !state.season || !solverResult) {
      announcer.textContent = 'Select a focus crop to calculate giant crop designs.';
      return;
    }
    var seasonObj = DSTFarm.SEASONS[state.season];
    var focusCrop = DSTFarm.CROPS[state.focusCropId];
    var winnerSize = solverResult.winnerPlotSize;
    var winnerEval = winnerSize && solverResult.plots ? solverResult.plots[winnerSize] : null;

    var msg = (seasonObj ? seasonObj.nameEn : state.season) + ', ' + (focusCrop ? focusCrop.nameEn : state.focusCropId) + ': ';
    if (winnerEval && winnerEval.available) {
      var spec = getSpecSafe(winnerSize);
      var tileCount = spec ? spec.tileCount : 1;
      var specLabel = spec ? spec.label : winnerSize;
      msg +=
        'best design on ' + formatTileCountLabel(tileCount) + ' (' + specLabel + ') with ' +
        winnerEval.focusGiants + ' giant ' + (focusCrop ? focusCrop.nameEn : '') +
        ' and ' + winnerEval.totalGiants + ' total giants.';
    } else {
      msg += 'no compatible zero-fertilizer tile found with the current filters.';
    }
    announcer.textContent = msg;
  }

  function escapeCssAttrVal(val) {
    return String(val || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }

  function captureFocusDescriptor() {
    var active = document.activeElement;
    if (!active || active === document.body || active === document.documentElement) {
      return null;
    }
    if (active.id) {
      return { id: active.id };
    }
    if (typeof active.getAttribute !== 'function') {
      return null;
    }

    var seasonAttr = active.getAttribute('data-season');
    if (seasonAttr && active.classList && active.classList.contains('season-btn')) {
      return { selector: '.season-btn[data-season="' + escapeCssAttrVal(seasonAttr) + '"]' };
    }

    var cropAttr = active.getAttribute('data-crop');
    if (cropAttr && active.classList && active.classList.contains('crop-btn')) {
      return { selector: '.crop-btn[data-crop="' + escapeCssAttrVal(cropAttr) + '"]' };
    }

    var pairingId = active.getAttribute('data-pairing-id');
    if (pairingId) {
      return { selector: '[data-pairing-id="' + escapeCssAttrVal(pairingId) + '"]' };
    }

    var action = active.getAttribute('data-action');
    if (action === 'swap-equiv') {
      var equivKey = active.getAttribute('data-equiv-key');
      var cropId = active.getAttribute('data-crop-id');
      if (equivKey && cropId) {
        var baseSel =
          '[data-action="swap-equiv"][data-equiv-key="' + escapeCssAttrVal(equivKey) +
          '"][data-crop-id="' + escapeCssAttrVal(cropId) + '"]';
        var plotCard = typeof active.closest === 'function' ? active.closest('.plot-card[data-plot]') : null;
        var plotAttr = plotCard && plotCard.getAttribute('data-plot');
        return {
          selector: plotAttr ? '#plot-card-' + escapeCssAttrVal(plotAttr) + ' ' + baseSel : baseSel,
          fallbackSelector: baseSel
        };
      }
    }

    if (action === 'select-variant') {
      var vPlot = active.getAttribute('data-plot');
      var vLayoutId = active.getAttribute('data-layout-id');
      if (vPlot && vLayoutId) {
        return {
          selector:
            '[data-action="select-variant"][data-plot="' + escapeCssAttrVal(vPlot) +
            '"][data-layout-id="' + escapeCssAttrVal(vLayoutId) + '"]'
        };
      }
    }

    var compPlot = active.getAttribute('data-comp-plot');
    if (compPlot) {
      return { selector: '[data-comp-plot="' + escapeCssAttrVal(compPlot) + '"]' };
    }

    return null;
  }

  function restoreFocusDescriptor(desc) {
    if (!desc) {
      return;
    }
    var target = null;
    if (desc.id) {
      target = document.getElementById(desc.id);
    } else if (desc.selector && typeof document.querySelector === 'function') {
      try {
        target = document.querySelector(desc.selector);
        if (!target && desc.fallbackSelector) {
          target = document.querySelector(desc.fallbackSelector);
        }
      } catch (_err) {
        target = null;
      }
    }
    if (target && target !== document.activeElement && typeof target.focus === 'function') {
      try {
        target.focus({ preventScroll: true });
      } catch (_err2) {
        try {
          target.focus();
        } catch (_err3) {
          // Ignore focus errors in headless/mock environments
        }
      }
    }
  }

  function renderAll(skipAnnounce) {
    if (!DSTFarm.CROPS || !DSTFarm.SEASONS || !DSTFarm.Calculator || !DSTFarm.GridRenderer) {
      return;
    }

    var prev = lastRenderedState;
    var isInitial = !prev || !cropsGridBuilt;
    var cropChanged = isInitial || prev.focusCropId !== state.focusCropId;
    var seasonChanged = isInitial || prev.season !== state.season;
    var rankChanged = isInitial || prev.rankBy !== state.rankBy;
    var densityChanged = isInitial || prev.densityMode !== state.densityMode;
    var seedChanged = isInitial || prev.seedCount !== state.seedCount;
    var compModeChanged = isInitial || prev.companionMode !== state.companionMode;
    var pairingChanged = isInitial || prev.selectedPairingId !== state.selectedPairingId;
    var equivChanged = isInitial || !shallowMapsEqual(prev.equivalentOverrides, state.equivalentOverrides);
    var variantChanged = isInitial || !shallowMapsEqual(prev.layoutVariantOverrides, state.layoutVariantOverrides);
    var compFilterChanged = isInitial || !compPlotFilterEquals(prev.companionPlotFilter, state.companionPlotFilter);
    var plotSizesChanged = isInitial || !arraysEqual(prev.enabledPlotSizes, state.enabledPlotSizes);
    var customSizesChanged = isInitial || !arraysEqual(prev.customPlotSizes, state.customPlotSizes);
    var anyPlotConfigChanged = plotSizesChanged || customSizesChanged;

    var needToolbar = isInitial || cropChanged || rankChanged || densityChanged || seedChanged || compModeChanged;
    var needPlots = isInitial || cropChanged || seasonChanged || rankChanged || densityChanged || seedChanged || compModeChanged || pairingChanged || equivChanged || variantChanged || anyPlotConfigChanged;
    var needCompanionsFull = isInitial || cropChanged || seasonChanged || rankChanged || densityChanged || seedChanged || compModeChanged || equivChanged || compFilterChanged || anyPlotConfigChanged;
    var needCompanionsSelectionOnly = !needCompanionsFull && pairingChanged;

    var focusDesc = (needPlots || needCompanionsFull) ? captureFocusDescriptor() : null;
    var changedRoots = [];

    if (!staticChromeHydrated) {
      hydrateIcons(document);
      initDelegatedTippy();
      staticChromeHydrated = true;
    } else if (needPlots || cropChanged || seasonChanged) {
      hideActiveTippies();
    }

    renderSelectionPanel(changedRoots);
    if (needToolbar) {
      renderToolbar();
    }

    if (anyPlotConfigChanged) {
      companionFiltersBuilt = false;
      companionFiltersKey = '';
      companionCardsBuilt = false;
      renderTileSettingsList();
      var tileOptsEl = document.getElementById('tile-options-list');
      if (tileOptsEl) changedRoots.push(tileOptsEl);
    }

    if (!state.focusCropId || !state.season) {
      lastSolverResult = null;
      if (zoomPlotSize) closePlotZoomModal(true);
      var plotsGridEmpty = document.getElementById('plots-grid');
      var compSectionEmpty = document.getElementById('companions-section');
      if (isInitial || lastPlotsEmpty !== true || anyPlotConfigChanged) {
        if (!delegatedTippyActive && plotsGridEmpty) destroyTippiesIn(plotsGridEmpty);
        renderPreviewBanner(null);
        renderPlotsStage(null);
        if (plotsGridEmpty) changedRoots.push(plotsGridEmpty);
        lastPlotsEmpty = true;
      }
      if (isInitial || lastCompanionsEmpty !== true || compFilterChanged || anyPlotConfigChanged) {
        renderCompanionsSection(null);
        if (compSectionEmpty) changedRoots.push(compSectionEmpty);
        companionCardsBuilt = false;
        lastCompanionsEmpty = true;
      }

      for (var ei = 0; ei < changedRoots.length; ei++) {
        hydrateChrome(changedRoots[ei]);
      }
      restoreFocusDescriptor(focusDesc);
      lastRenderedState = cloneState(state);

      if (!skipAnnounce) {
        announceSummary(null);
      }
      return;
    }

    var opts = solverOptions();
    var solverResult = null;
    var plotsGrid = document.getElementById('plots-grid');
    if (needPlots || lastPlotsEmpty !== false) {
      solverResult = DSTFarm.Calculator.solvePlotsForFocus({
        season: state.season,
        focusCropId: state.focusCropId,
        rankBy: state.rankBy,
        densityMode: state.densityMode,
        selectedPairingId: state.selectedPairingId,
        equivalentOverrides: state.equivalentOverrides,
        layoutVariantOverrides: state.layoutVariantOverrides,
        seedCount: opts.seedCount,
        companionMode: opts.companionMode,
        plotSizes: state.enabledPlotSizes
      });

      lastSolverResult = solverResult;
      if (!delegatedTippyActive && plotsGrid) destroyTippiesIn(plotsGrid);
      renderPreviewBanner(solverResult);
      renderPlotsStage(solverResult);
      if (plotsGrid) changedRoots.push(plotsGrid);
      lastPlotsEmpty = false;
      if (zoomPlotSize) {
        var zoomEval = solverResult && solverResult.plots ? solverResult.plots[zoomPlotSize] : null;
        if (zoomEval && zoomEval.available) {
          renderPlotZoomModalContent();
          var zoomModalEl = document.getElementById('plot-zoom-modal');
          if (zoomModalEl) changedRoots.push(zoomModalEl);
        } else {
          closePlotZoomModal(true);
        }
      }
    }

    if (needCompanionsFull || lastCompanionsEmpty !== false) {
      var companionResult = DSTFarm.Calculator.getCompanionPossibilities({
        season: state.season,
        focusCropId: state.focusCropId,
        rankBy: state.rankBy,
        densityMode: state.densityMode,
        selectedPairingId: state.selectedPairingId,
        equivalentOverrides: state.equivalentOverrides,
        companionPlotFilter: state.companionPlotFilter,
        seedCount: opts.seedCount,
        companionMode: opts.companionMode,
        plotSizes: state.enabledPlotSizes
      });

      var compNotice = document.getElementById('companions-hidden-notice');
      var compList = document.getElementById('companions-list');
      renderCompanionsSection(companionResult);
      if (compNotice) changedRoots.push(compNotice);
      if (compList) changedRoots.push(compList);
      companionCardsBuilt = true;
      lastCompanionsEmpty = false;
    } else if (needCompanionsSelectionOnly) {
      if (!companionCardsBuilt || !syncSelectedCompanionCard()) {
        var selCompResult = DSTFarm.Calculator.getCompanionPossibilities({
          season: state.season,
          focusCropId: state.focusCropId,
          rankBy: state.rankBy,
          densityMode: state.densityMode,
          selectedPairingId: state.selectedPairingId,
          equivalentOverrides: state.equivalentOverrides,
          companionPlotFilter: state.companionPlotFilter,
          seedCount: opts.seedCount,
          companionMode: opts.companionMode,
          plotSizes: state.enabledPlotSizes
        });
        renderCompanionsSection(selCompResult);
        var selCompList = document.getElementById('companions-list');
        if (selCompList) changedRoots.push(selCompList);
        companionCardsBuilt = true;
      }
    }

    for (var ri = 0; ri < changedRoots.length; ri++) {
      hydrateChrome(changedRoots[ri]);
    }
    restoreFocusDescriptor(focusDesc);
    lastRenderedState = cloneState(state);

    if (!skipAnnounce && solverResult) {
      announceSummary(solverResult);
    }
  }

  /* =========================================================================
   * Legend <-> Grid Interactive Highlighting
   * ========================================================================= */

  function setPlotRoleHighlight(plotCard, role) {
    if (!plotCard) {
      return;
    }
    var board = plotCard.querySelector('.soil-board');
    if (board) {
      board.classList.toggle('has-role-highlight', Boolean(role));
      if (role) {
        board.dataset.highlightRole = role;
      } else {
        delete board.dataset.highlightRole;
      }
      if (!board.classList.contains('is-mega-grid')) {
        var mounds = board.querySelectorAll('.plot-mound');
        for (var i = 0; i < mounds.length; i++) {
          var m = mounds[i];
          var isMatch = Boolean(role && m.dataset.role === role);
          m.classList.toggle('is-role-highlighted', isMatch);
        }
      }
    }

    var rows = plotCard.querySelectorAll('.legend-row[data-role]');
    for (var j = 0; j < rows.length; j++) {
      var r = rows[j];
      r.classList.toggle('is-linked', Boolean(role && r.dataset.role === role));
    }
  }

  function attachHighlightScope(rootEl, containerSelector) {
    if (!rootEl || typeof rootEl.addEventListener !== 'function') {
      return;
    }

    rootEl.addEventListener('mouseover', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest(containerSelector), row.dataset.role);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest(containerSelector), mound.dataset.role);
      }
    });

    rootEl.addEventListener('mouseout', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest(containerSelector), null);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest(containerSelector), null);
      }
    });

    rootEl.addEventListener('focusin', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        setPlotRoleHighlight(row.closest(containerSelector), row.dataset.role);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        setPlotRoleHighlight(mound.closest(containerSelector), mound.dataset.role);
      }
    });

    rootEl.addEventListener('focusout', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest(containerSelector), null);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest(containerSelector), null);
      }
    });
  }

  function bindZoomPanEvents() {
    var scrollEl = typeof document.querySelector === 'function'
      ? document.querySelector('.plot-zoom-stage-scroll')
      : null;
    if (!scrollEl || typeof scrollEl.addEventListener !== 'function') {
      return;
    }

    var isPanning = false;
    var startX = 0;
    var startY = 0;
    var startScrollLeft = 0;
    var startScrollTop = 0;

    function stopPan() {
      if (!isPanning) return;
      isPanning = false;
      scrollEl.classList.remove('is-panning');
    }

    scrollEl.addEventListener('mousedown', function (e) {
      if (e.button !== 1) return;
      e.preventDefault();
      isPanning = true;
      startX = e.clientX;
      startY = e.clientY;
      startScrollLeft = scrollEl.scrollLeft;
      startScrollTop = scrollEl.scrollTop;
      scrollEl.classList.add('is-panning');
    });

    scrollEl.addEventListener('auxclick', function (e) {
      if (e.button === 1) {
        e.preventDefault();
      }
    });

    if (typeof window.addEventListener === 'function') {
      window.addEventListener('mousemove', function (e) {
        if (!isPanning) return;
        e.preventDefault();
        scrollEl.scrollLeft = startScrollLeft - (e.clientX - startX);
        scrollEl.scrollTop = startScrollTop - (e.clientY - startY);
      });
      window.addEventListener('mouseup', stopPan);
      window.addEventListener('blur', stopPan);
    }
  }

  function bindPlotHighlightEvents() {
    attachHighlightScope(document.getElementById('plots-grid'), '.plot-card');
    attachHighlightScope(document.getElementById('plot-zoom-modal'), '.plot-zoom-dialog');
    bindZoomPanEvents();
  }

  /* =========================================================================
   * Event Delegation
   * ========================================================================= */

  function handlePairingSelection(pairingId) {
    if (!pairingId) {
      return;
    }
    if (state.selectedPairingId !== pairingId) {
      setState({ selectedPairingId: pairingId });
    }
    var plotsSection = document.getElementById('plots-section');
    scrollIntoViewSmooth(plotsSection, true);
  }

  function syncBodyModalClass() {
    var rulesModal = document.getElementById('rules-modal');
    var tileModal = document.getElementById('tile-settings-modal');
    var zoomModal = document.getElementById('plot-zoom-modal');
    var anyOpen = Boolean(
      (rulesModal && !rulesModal.hidden) ||
      (tileModal && !tileModal.hidden) ||
      (zoomModal && !zoomModal.hidden)
    );
    document.body.classList.toggle('has-modal-open', anyOpen);
  }

  function computeZoomBaseWidthPx(spec) {
    var cols = (spec && Number(spec.cols)) || 1;
    var rows = (spec && Number(spec.rows)) || 1;
    var targetH = 560;
    if (cols === rows) {
      return cols >= 6 ? 640 : 540;
    }
    if (cols > rows) {
      return Math.min(1040, Math.round((targetH * cols) / rows));
    }
    return Math.max(260, Math.round((targetH * cols) / rows));
  }

  function applyZoomScale() {
    var stageEl = document.getElementById('plot-zoom-stage');
    var levelEl = document.getElementById('btn-plot-zoom-reset');
    var outBtn = document.getElementById('btn-plot-zoom-out');
    var inBtn = document.getElementById('btn-plot-zoom-in');
    var spec = zoomPlotSize ? getSpecSafe(zoomPlotSize) : null;
    if (stageEl && stageEl.style && spec) {
      var px = Math.round(computeZoomBaseWidthPx(spec) * zoomScale);
      stageEl.style.width = px + 'px';
    }
    if (levelEl) {
      levelEl.textContent = Math.round(zoomScale * 100) + '%';
    }
    if (outBtn) {
      outBtn.disabled = zoomScale <= ZOOM_STEPS[0];
    }
    if (inBtn) {
      inBtn.disabled = zoomScale >= ZOOM_STEPS[ZOOM_STEPS.length - 1];
    }
  }

  function stepPlotZoom(delta) {
    var idx = ZOOM_STEPS.indexOf(zoomScale);
    if (idx === -1) {
      idx = ZOOM_STEPS.indexOf(1);
    }
    var nextIdx = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx + delta));
    zoomScale = ZOOM_STEPS[nextIdx];
    applyZoomScale();
  }

  function renderPlotZoomModalContent() {
    if (!zoomPlotSize || !lastSolverResult || !lastSolverResult.plots) return false;
    var evalData = lastSolverResult.plots[zoomPlotSize];
    if (!evalData || !evalData.available) return false;

    var GR = DSTFarm.GridRenderer;
    var spec = getSpecSafe(zoomPlotSize) || { label: zoomPlotSize, tileCount: 1, cols: 1, rows: 1 };

    var titleTextEl = document.getElementById('plot-zoom-title-text');
    var subtitleEl = document.getElementById('plot-zoom-subtitle');
    var stageEl = document.getElementById('plot-zoom-stage');
    var legendEl = document.getElementById('plot-zoom-legend');

    if (titleTextEl) {
      titleTextEl.textContent = formatTileCountLabel(spec.tileCount);
    }
    if (subtitleEl) {
      subtitleEl.textContent = spec.label;
    }
    if (stageEl) {
      stageEl.innerHTML = GR.renderTopViewPlotHtml(evalData, { iconStyle: 'auto', zoomed: true });
    }
    if (legendEl) {
      legendEl.innerHTML = renderPlotLegendHtml(evalData, zoomPlotSize);
    }
    applyZoomScale();
    return true;
  }

  function openPlotZoomModal(plotSize) {
    var modal = document.getElementById('plot-zoom-modal');
    if (!modal || !plotSize || !lastSolverResult || !lastSolverResult.plots) return;
    var evalData = lastSolverResult.plots[plotSize];
    if (!evalData || !evalData.available) return;

    hideActiveTippies();
    zoomPlotSize = plotSize;
    zoomScale = 1;
    if (!renderPlotZoomModalContent()) {
      zoomPlotSize = null;
      return;
    }

    modal.hidden = false;
    modal.classList.remove('is-hidden');
    syncBodyModalClass();
    hydrateChrome(modal);

    var closeBtn = document.getElementById('btn-close-plot-zoom');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus();
    }
  }

  function closePlotZoomModal(skipFocusRestore) {
    var modal = document.getElementById('plot-zoom-modal');
    var prevPlotSize = zoomPlotSize;
    zoomPlotSize = null;
    zoomScale = 1;
    if (!modal || modal.hidden) return;
    hideActiveTippies();
    modal.classList.add('is-hidden');
    modal.hidden = true;
    var stageEl = document.getElementById('plot-zoom-stage');
    var legendEl = document.getElementById('plot-zoom-legend');
    if (stageEl) stageEl.innerHTML = '';
    if (legendEl) legendEl.innerHTML = '';
    syncBodyModalClass();

    if (!skipFocusRestore && prevPlotSize && typeof document.querySelector === 'function') {
      var triggerBtn = document.querySelector('.btn-icon-zoom[data-plot="' + escapeCssAttrVal(prevPlotSize) + '"]');
      if (triggerBtn && typeof triggerBtn.focus === 'function') {
        triggerBtn.focus();
      }
    }
  }

  function openRulesModal() {
    var modal = document.getElementById('rules-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.classList.remove('is-hidden');
    syncBodyModalClass();
    var closeBtn = document.getElementById('btn-close-guide');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus();
    }
  }

  function closeRulesModal() {
    var modal = document.getElementById('rules-modal');
    if (!modal || modal.hidden) return;
    modal.classList.add('is-hidden');
    modal.hidden = true;
    syncBodyModalClass();
    var openBtn = document.getElementById('btn-open-guide');
    if (openBtn && typeof openBtn.focus === 'function') {
      openBtn.focus();
    }
  }

  function setCustomTileError(msg) {
    var errEl = document.getElementById('tile-custom-error');
    if (!errEl) return;
    if (!msg) {
      errEl.textContent = '';
      errEl.classList.add('is-hidden');
    } else {
      errEl.textContent = msg;
      errEl.classList.remove('is-hidden');
    }
  }

  function updateCustomTilePreview() {
    var rowsEl = document.getElementById('custom-tile-rows');
    var colsEl = document.getElementById('custom-tile-cols');
    var previewEl = document.getElementById('tile-custom-preview');
    if (!rowsEl || !colsEl || !previewEl) return;
    var minDim = getMinPlotDim();
    var maxDim = getMaxPlotDim();
    var r = parseInt(rowsEl.value, 10);
    var c = parseInt(colsEl.value, 10);
    if (!isFinite(r) || !isFinite(c) || r < minDim || r > maxDim || c < minDim || c > maxDim) {
      previewEl.textContent = minDim + '–' + maxDim + ' × ' + minDim + '–' + maxDim;
      return;
    }
    var count = r * c;
    previewEl.textContent = r + '×' + c + ' (' + formatTileCountLabel(count) + ')';
  }

  function renderTileSettingsList() {
    var listEl = document.getElementById('tile-options-list');
    if (!listEl) return;
    var allOptions = getAllPlotOptions();
    var enabled = getEnabledPlotSizes();
    var onlyOneLeft = enabled.length <= 1;
    var html = '';

    for (var i = 0; i < allOptions.length; i++) {
      var id = allOptions[i];
      var spec = getSpecSafe(id);
      if (!spec) continue;
      var isBuiltIn = isBuiltInPlotSize(id);
      var isEnabled = enabled.indexOf(id) !== -1;
      var disableUncheck = isEnabled && onlyOneLeft;
      var tileLabel = formatTileCountLabel(spec.tileCount);

      html +=
        '<div class="tile-option-row' + (isEnabled ? ' is-enabled' : '') + '" data-plot-option="' + esc(id) + '">' +
        '<label class="tile-option-label">' +
        '<input type="checkbox" class="tile-option-check" data-action="toggle-plot-size" data-plot-id="' + esc(id) + '"' +
        (isEnabled ? ' checked' : '') +
        (disableUncheck ? ' disabled title="At least one tile size must stay selected."' : '') +
        ' />' +
        '<span>' + esc(spec.label) + '</span>' +
        '<span class="tile-option-meta">' + esc(tileLabel) + '</span>' +
        (isBuiltIn ? '' : '<span class="tile-option-tag">Custom</span>') +
        '</label>' +
        (isBuiltIn
          ? ''
          : '<button type="button" class="tile-option-delete" data-action="delete-custom-plot" data-plot-id="' + esc(id) + '"' +
            ' aria-label="Remove ' + esc(spec.label) + '" title="Remove ' + esc(spec.label) + '">' +
            '<i data-lucide="trash-2" aria-hidden="true"></i>' +
            '</button>') +
        '</div>';
    }

    listEl.innerHTML = html;
  }

  function openTileSettingsModal() {
    var modal = document.getElementById('tile-settings-modal');
    if (!modal) return;
    var rowsEl = document.getElementById('custom-tile-rows');
    var colsEl = document.getElementById('custom-tile-cols');
    if (rowsEl) rowsEl.value = String(DEFAULT_CUSTOM_ROWS);
    if (colsEl) colsEl.value = String(DEFAULT_CUSTOM_COLS);
    setCustomTileError('');
    updateCustomTilePreview();
    renderTileSettingsList();
    hydrateIcons(modal);
    modal.hidden = false;
    modal.classList.remove('is-hidden');
    syncBodyModalClass();
    var closeBtn = document.getElementById('btn-close-tile-settings');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus();
    }
  }

  function closeTileSettingsModal() {
    var modal = document.getElementById('tile-settings-modal');
    if (!modal || modal.hidden) return;
    modal.classList.add('is-hidden');
    modal.hidden = true;
    syncBodyModalClass();
    var openBtn = document.getElementById('btn-open-tile-settings');
    if (openBtn && typeof openBtn.focus === 'function') {
      openBtn.focus();
    }
  }

  function handleTogglePlotSize(plotId, checked) {
    if (!plotId || !getSpecSafe(plotId)) return;
    var nextEnabled = state.enabledPlotSizes.slice();
    var idx = nextEnabled.indexOf(plotId);
    if (checked && idx === -1) {
      nextEnabled.push(plotId);
    } else if (!checked && idx !== -1) {
      if (nextEnabled.length <= 1) {
        renderTileSettingsList();
        return;
      }
      nextEnabled.splice(idx, 1);
    }
    var normalized = normalizePlotSizeConfig(state.customPlotSizes, nextEnabled);
    savePersistedTileConfig(normalized.customPlotSizes, normalized.enabledPlotSizes);
    setState({
      customPlotSizes: normalized.customPlotSizes,
      enabledPlotSizes: normalized.enabledPlotSizes
    });
  }

  function handleAddCustomTile() {
    var rowsEl = document.getElementById('custom-tile-rows');
    var colsEl = document.getElementById('custom-tile-cols');
    if (!rowsEl || !colsEl) return;
    var minDim = getMinPlotDim();
    var maxDim = getMaxPlotDim();
    var rows = Number(rowsEl.value);
    var cols = Number(colsEl.value);
    if (!Number.isInteger(rows) || !Number.isInteger(cols) || rows < minDim || rows > maxDim || cols < minDim || cols > maxDim) {
      setCustomTileError('Choose whole numbers between ' + minDim + ' and ' + maxDim + ' for rows and columns.');
      return;
    }
    var id = rows + 'x' + cols;
    var spec = getSpecSafe(id);
    var allExisting = getAllPlotOptions();
    if (allExisting.indexOf(id) !== -1) {
      if (state.enabledPlotSizes.indexOf(id) === -1) {
        setCustomTileError('');
        handleTogglePlotSize(id, true);
      } else {
        setCustomTileError((spec ? spec.label : id) + ' is already in the list.');
      }
      return;
    }
    setCustomTileError('');
    var nextCustom = state.customPlotSizes.concat([id]);
    var nextEnabled = state.enabledPlotSizes.concat([id]);
    var normalized = normalizePlotSizeConfig(nextCustom, nextEnabled);
    savePersistedTileConfig(normalized.customPlotSizes, normalized.enabledPlotSizes);
    setState({
      customPlotSizes: normalized.customPlotSizes,
      enabledPlotSizes: normalized.enabledPlotSizes
    });
  }

  function handleDeleteCustomTile(plotId) {
    if (!plotId || isBuiltInPlotSize(plotId)) return;
    var nextCustom = state.customPlotSizes.filter(function (id) { return id !== plotId; });
    var nextEnabled = state.enabledPlotSizes.filter(function (id) { return id !== plotId; });
    if (nextEnabled.length === 0) {
      nextEnabled = getDefaultPlotSizes();
    }
    var normalized = normalizePlotSizeConfig(nextCustom, nextEnabled);
    savePersistedTileConfig(normalized.customPlotSizes, normalized.enabledPlotSizes);
    setState({
      customPlotSizes: normalized.customPlotSizes,
      enabledPlotSizes: normalized.enabledPlotSizes
    });
  }

  function handleResetTileSizes() {
    setCustomTileError('');
    var normalized = normalizePlotSizeConfig([], getDefaultPlotSizes());
    savePersistedTileConfig(normalized.customPlotSizes, normalized.enabledPlotSizes);
    setState({
      customPlotSizes: normalized.customPlotSizes,
      enabledPlotSizes: normalized.enabledPlotSizes
    });
  }

  function handleDocumentClick(e) {
    var target = e.target;
    if (!target || typeof target.closest !== 'function') {
      return;
    }

    // 1. Header "Giant Rules" button -> open modal
    var guideBtn = target.closest('#btn-open-guide');
    if (guideBtn) {
      openRulesModal();
      return;
    }

    // 1b. Modal close button (backdrop click does not close modal)
    if (target.closest('#btn-close-guide')) {
      closeRulesModal();
      return;
    }

    // 1c. Tile Sizes settings gear button & modal controls (backdrop click does not close modal)
    if (target.closest('#btn-open-tile-settings')) {
      openTileSettingsModal();
      return;
    }
    if (
      target.closest('#btn-close-tile-settings') ||
      target.closest('#btn-done-tile-settings')
    ) {
      closeTileSettingsModal();
      return;
    }
    if (target.closest('#btn-reset-tile-sizes')) {
      handleResetTileSizes();
      return;
    }
    var deleteCustomBtn = target.closest('[data-action="delete-custom-plot"]');
    if (deleteCustomBtn) {
      handleDeleteCustomTile(deleteCustomBtn.dataset.plotId);
      return;
    }

    // 1d. Plot Zoom button & modal controls (backdrop click does not close modal)
    var zoomBtn = target.closest('[data-action="zoom-plot"]');
    if (zoomBtn) {
      openPlotZoomModal(zoomBtn.dataset.plot);
      return;
    }
    if (target.closest('#btn-close-plot-zoom')) {
      closePlotZoomModal(false);
      return;
    }
    if (target.closest('#btn-plot-zoom-in')) {
      stepPlotZoom(1);
      return;
    }
    if (target.closest('#btn-plot-zoom-out')) {
      stepPlotZoom(-1);
      return;
    }
    if (target.closest('#btn-plot-zoom-reset')) {
      zoomScale = 1;
      applyZoomScale();
      return;
    }

    // 2. Preview banner reset button
    var resetAutoBtn = target.closest('#btn-reset-auto-best');
    if (resetAutoBtn) {
      setState({ selectedPairingId: null, layoutVariantOverrides: {} });
      return;
    }

    // 3. Equivalent crop swap button (toggle off if clicking the active one)
    var swapBtn = target.closest('[data-action="swap-equiv"]');
    if (swapBtn) {
      e.stopPropagation();
      var equivKey = swapBtn.dataset.equivKey;
      var cropId = swapBtn.dataset.cropId;
      if (equivKey && cropId) {
        var nextEquiv = Object.assign({}, state.equivalentOverrides);
        if (nextEquiv[equivKey] === cropId) {
          delete nextEquiv[equivKey];
        } else {
          nextEquiv[equivKey] = cropId;
        }
        setState({ equivalentOverrides: nextEquiv });
      }
      return;
    }

    // 4. Layout density variant switcher inside a plot card
    var variantBtn = target.closest('[data-action="select-variant"]');
    if (variantBtn) {
      var vPlot = variantBtn.dataset.plot;
      var vLayoutId = variantBtn.dataset.layoutId;
      if (vPlot && vLayoutId) {
        var nextVariants = Object.assign({}, state.layoutVariantOverrides);
        nextVariants[vPlot] = vLayoutId;
        setState({ layoutVariantOverrides: nextVariants });
      }
      return;
    }

    // 5. 1-click Unlock action buttons (inside UNAVAILABLE card, preview banner, or hidden 3×3 notice)
    var unlockBtn = target.closest('[data-action="unlock"]');
    if (unlockBtn) {
      var unlockType = unlockBtn.dataset.unlock;
      if (unlockType === 'enable_10mound') {
        setState({ densityMode: 'all', companionPlotFilter: 'all' });
      }
      return;
    }

    // 5b. Clear seed limit / target button
    var clearSeedsBtn = target.closest('[data-action="clear-seed-count"]');
    if (clearSeedsBtn) {
      if (seedInputTimer) {
        clearTimeout(seedInputTimer);
        seedInputTimer = null;
      }
      setState({ seedCount: null });
      return;
    }

    // 6. Reset companion sub-filters button
    var resetCompBtn = target.closest('[data-action="reset-comp-filters"]');
    if (resetCompBtn) {
      setState({ companionPlotFilter: 'all' });
      return;
    }

    // 7. Season buttons
    var seasonBtn = target.closest('.season-btn[data-season]');
    if (seasonBtn) {
      if (
        seasonBtn.disabled ||
        seasonBtn.getAttribute('aria-disabled') === 'true' ||
        seasonBtn.classList.contains('is-offseason')
      ) {
        return;
      }
      setState({ season: seasonBtn.dataset.season });
      return;
    }

    // 9. Crop buttons
    var cropBtn = target.closest('.crop-btn[data-crop]');
    if (cropBtn) {
      setState({ focusCropId: cropBtn.dataset.crop });
      return;
    }

    // 10. Toolbar controls
    var rankBtn = target.closest('#rank-controls .pill-btn[data-rank]');
    if (rankBtn) {
      setState({ rankBy: rankBtn.dataset.rank });
      return;
    }

    var compModeBtn = target.closest('#companion-mode-controls .pill-btn[data-companion-mode]');
    if (compModeBtn) {
      setState({ companionMode: compModeBtn.dataset.companionMode });
      return;
    }

    var densityBtn = target.closest('#density-controls .pill-btn[data-density]');
    if (densityBtn) {
      setState({ densityMode: densityBtn.dataset.density });
      return;
    }

    // 11. Companion section sub-filters (multi-select union OR filter; 'all' resets)
    var compPlotBtn = target.closest('.comp-filter-btn[data-comp-plot]');
    if (compPlotBtn) {
      var clickedId = compPlotBtn.dataset.compPlot;
      if (clickedId === 'all') {
        setState({ companionPlotFilter: 'all' });
      } else {
        var currentSelected = getSelectedCompPlotList(state.companionPlotFilter).slice();
        var existingIdx = currentSelected.indexOf(clickedId);
        if (existingIdx !== -1) {
          currentSelected.splice(existingIdx, 1);
        } else {
          currentSelected.push(clickedId);
        }
        setState({
          companionPlotFilter: normalizeCompPlotFilter(currentSelected, getEnabledPlotSizes())
        });
      }
      return;
    }

    // 12. Companion card click -> activate Preview Mode
    var compCard = target.closest('.companion-card[data-action="select-pairing"]');
    if (compCard) {
      handlePairingSelection(compCard.dataset.pairingId);
    }
  }

  function handleDocumentKeydown(e) {
    // Close active modal with Escape
    if (e.key === 'Escape') {
      var zoomModal = document.getElementById('plot-zoom-modal');
      if (zoomModal && !zoomModal.hidden) {
        e.preventDefault();
        closePlotZoomModal(false);
        return;
      }
      var tileModal = document.getElementById('tile-settings-modal');
      if (tileModal && !tileModal.hidden) {
        e.preventDefault();
        closeTileSettingsModal();
        return;
      }
      var modal = document.getElementById('rules-modal');
      if (modal && !modal.hidden) {
        e.preventDefault();
        closeRulesModal();
        return;
      }
    }

    var target = e.target;
    if (!target || typeof target.closest !== 'function') {
      return;
    }

    // Prevent Space/Enter activation or scroll on aria-disabled off-season buttons
    var offSeasonBtn = target.closest('.season-btn[aria-disabled="true"]');
    if (offSeasonBtn && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      return;
    }

    // Keyboard activation on companion cards (Enter / Space)
    var compCard = target.closest('.companion-card[data-action="select-pairing"]');
    if (compCard && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handlePairingSelection(compCard.dataset.pairingId);
    }
  }

  /* =========================================================================
   * Public API
   * ========================================================================= */

  function getState() {
    return cloneState(state);
  }

  function setState(patch) {
    state = applyStateInvariants(state, patch);
    renderAll(false);
    return getState();
  }

  function init() {
    if (initialized) {
      return;
    }
    initialized = true;

    // Normalize initial state safely against loaded crops/seasons and persisted tile sizes
    var persistedTiles = loadPersistedTileConfig();
    state = applyStateInvariants(
      DEFAULT_STATE,
      persistedTiles
        ? {
            customPlotSizes: persistedTiles.customPlotSizes,
            enabledPlotSizes: persistedTiles.enabledPlotSizes
          }
        : {
            customPlotSizes: [],
            enabledPlotSizes: getDefaultPlotSizes()
          }
    );

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleDocumentKeydown);
    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'tile-custom-form') {
        e.preventDefault();
        handleAddCustomTile();
      }
    });
    document.addEventListener('input', function (e) {
      if (e.target && (e.target.id === 'custom-tile-rows' || e.target.id === 'custom-tile-cols')) {
        var dimMax = getMaxPlotDim();
        var dimParsed = parseInt(e.target.value, 10);
        if (isFinite(dimParsed) && dimParsed > dimMax) {
          e.target.value = String(dimMax);
        }
        setCustomTileError('');
        updateCustomTilePreview();
        return;
      }
      if (e.target && e.target.id === 'seed-count') {
        var inputEl = e.target;
        var raw = inputEl.value;
        var parsed = parseInt(raw, 10);
        if (isFinite(parsed) && parsed > 999) {
          inputEl.value = '999';
          raw = '999';
        }
        if (seedInputTimer) {
          clearTimeout(seedInputTimer);
        }
        seedInputTimer = setTimeout(function () {
          seedInputTimer = null;
          setState({ seedCount: raw });
        }, 120);
      }
    });
    document.addEventListener('change', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('data-action') === 'toggle-plot-size') {
        handleTogglePlotSize(e.target.getAttribute('data-plot-id'), Boolean(e.target.checked));
        return;
      }
      if (e.target && (e.target.id === 'custom-tile-rows' || e.target.id === 'custom-tile-cols')) {
        var chMax = getMaxPlotDim();
        var chParsed = parseInt(e.target.value, 10);
        if (isFinite(chParsed) && chParsed > chMax) {
          e.target.value = String(chMax);
        }
        updateCustomTilePreview();
        return;
      }
      if (e.target && e.target.id === 'seed-count') {
        var inputEl = e.target;
        var raw = inputEl.value;
        var parsed = parseInt(raw, 10);
        if (isFinite(parsed) && parsed > 999) {
          inputEl.value = '999';
          raw = '999';
        }
        if (seedInputTimer) {
          clearTimeout(seedInputTimer);
          seedInputTimer = null;
        }
        setState({ seedCount: raw });
      }
    });
    bindPlotHighlightEvents();

    // Repair any static <img> assets that may have failed offline before deferred scripts loaded
    if (DSTFarm.GridRenderer && typeof DSTFarm.GridRenderer.repairBrokenImages === 'function') {
      DSTFarm.GridRenderer.repairBrokenImages(document);
    }

    renderAll(true);
  }

  DSTFarm.App = {
    init: init,
    getState: getState,
    setState: setState,
    hydrateChrome: hydrateChrome
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.DSTFarm = window.DSTFarm || {});
