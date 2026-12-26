(function (DSTFarm) {
  'use strict';

  var DEFAULT_STATE = {
    mode: 'crop',
    season: 'autumn',
    focusCropId: 'asparagus',
    rankBy: 'focus_giants',
    densityMode: 'all',
    nutritionMode: 'auto',
    iconStyle: 'normal',
    selectedPairingId: null,
    equivalentOverrides: {},
    layoutVariantOverrides: {},
    companionPlotFilter: 'all',
    companionNutrFilter: 'all',
    seedCount: null,
    companionMode: 'both'
  };

  var VALID_MODES = { crop: true };
  var VALID_RANKS = { focus_giants: true, total_giants: true, per_tile: true, minimum: true };
  var VALID_DENSITIES = { all: true, classic_3x3: true };
  var VALID_NUTRITIONS = { auto: true };
  var VALID_ICON_STYLES = { normal: true };
  var VALID_COMP_PLOTS = { all: true, '1x1': true, '1x2': true, '2x2': true };
  var VALID_COMP_NUTRS = { all: true, auto: true };

  var state = cloneState(DEFAULT_STATE);
  var initialized = false;
  var activeTippyInstances = [];

  /**
   * Shallow-plus-map clone of application state to avoid external mutation.
   * @param {Object} src
   * @returns {Object}
   */
  function cloneState(src) {
    return {
      mode: src.mode,
      season: src.season,
      focusCropId: src.focusCropId,
      rankBy: src.rankBy,
      densityMode: src.densityMode,
      nutritionMode: src.nutritionMode,
      iconStyle: src.iconStyle,
      selectedPairingId: src.selectedPairingId,
      equivalentOverrides: Object.assign({}, src.equivalentOverrides || {}),
      layoutVariantOverrides: Object.assign({}, src.layoutVariantOverrides || {}),
      companionPlotFilter: src.companionPlotFilter,
      companionNutrFilter: src.companionNutrFilter,
      seedCount: src.seedCount === undefined ? null : src.seedCount,
      companionMode: src.companionMode === 'both' ? 'both' : 'giant'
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
   * Formats a number cleanly in PT-BR (removes .0, uses comma for decimals).
   * @param {number} val
   * @returns {string}
   */
  function fmtNumberPt(val) {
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
   * Validates whether a pairing ID is legal under the current season, focus crop, and nutrition mode.
   * @param {string|null} pairingId
   * @param {Object} nextState
   * @returns {string|null}
   */
  function validateSelectedPairingId(pairingId, nextState) {
    if (!pairingId) {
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
    if (nextState.nutritionMode === 'auto' && !pairing.isAutoNutrient) {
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

    next.mode = 'crop';
    next.nutritionMode = 'auto';
    next.iconStyle = 'normal';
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
    if (p.companionPlotFilter !== undefined && VALID_COMP_PLOTS[p.companionPlotFilter]) {
      next.companionPlotFilter = p.companionPlotFilter;
    }
    next.companionNutrFilter = 'all';
    if (p.equivalentOverrides !== undefined && p.equivalentOverrides && typeof p.equivalentOverrides === 'object') {
      next.equivalentOverrides = Object.assign({}, p.equivalentOverrides);
    }
    if (p.layoutVariantOverrides !== undefined && p.layoutVariantOverrides && typeof p.layoutVariantOverrides === 'object') {
      next.layoutVariantOverrides = Object.assign({}, p.layoutVariantOverrides);
    }

    var seasonRequested = p.season !== undefined && Boolean(seasons[p.season]);
    var cropRequested = p.focusCropId !== undefined && Boolean(crops[p.focusCropId]);

    if (seasonRequested) {
      next.season = p.season;
    }
    if (cropRequested) {
      next.focusCropId = p.focusCropId;
    }

    var seasonChanged = next.season !== prev.season;
    var cropChanged = next.focusCropId !== prev.focusCropId;

    // Enforce preferred-season validity between focusCropId and season
    var focusCrop = crops[next.focusCropId];
    var isPreferredPair =
      focusCrop &&
      Array.isArray(focusCrop.preferredSeasons) &&
      focusCrop.preferredSeasons.indexOf(next.season) !== -1;

    if (!isPreferredPair) {
      if (cropRequested && !seasonRequested) {
        // Switching focusCropId (e.g. Modo Planta): immediately auto-select its first preferred season
        if (focusCrop && Array.isArray(focusCrop.preferredSeasons) && focusCrop.preferredSeasons.length > 0) {
          next.season = focusCrop.preferredSeasons[0];
          seasonChanged = next.season !== prev.season;
        }
      } else if (seasonRequested && !cropRequested) {
        // Switching season (e.g. Modo Estação): select first alphabetical preferred crop of newSeason
        var prefCrops = getPreferredCropsForSeason(next.season);
        if (prefCrops.length > 0) {
          next.focusCropId = prefCrops[0].id;
          cropChanged = next.focusCropId !== prev.focusCropId;
        }
      } else {
        // Both passed together or fallback repair
        if (next.mode === 'crop' && focusCrop && focusCrop.preferredSeasons && focusCrop.preferredSeasons.length > 0) {
          next.season = focusCrop.preferredSeasons[0];
          seasonChanged = next.season !== prev.season;
        } else {
          var fallbackCrops = getPreferredCropsForSeason(next.season);
          if (fallbackCrops.length > 0) {
            next.focusCropId = fallbackCrops[0].id;
            cropChanged = next.focusCropId !== prev.focusCropId;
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

    // Toggling nutritionMode back to 'auto'
    if (next.nutritionMode === 'auto' && prev.nutritionMode !== 'auto') {
      next.companionNutrFilter = 'all';
      if (next.selectedPairingId) {
        var activeP = (DSTFarm.PAIRINGS_BY_ID && DSTFarm.PAIRINGS_BY_ID[next.selectedPairingId]) || (DSTFarm.RELAXED_PAIRINGS_BY_ID && DSTFarm.RELAXED_PAIRINGS_BY_ID[next.selectedPairingId]);
        if (!activeP || !activeP.isAutoNutrient) {
          next.selectedPairingId = null;
        }
      }
    }

    // Changing rankBy, nutritionMode, or densityMode clears layoutVariantOverrides so fresh valid variants are chosen
    if (
      next.rankBy !== prev.rankBy ||
      next.nutritionMode !== prev.nutritionMode ||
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

  /**
   * Hydrates Lucide icons and Tippy tooltips cleanly inside rootEl (with offline fallbacks).
   * @param {Document|HTMLElement} [rootEl]
   */
  function hydrateChrome(rootEl) {
    var root = rootEl || document;

    // 1. Lucide icons hydration (safe offline guard)
    if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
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

    // 2. Tippy tooltips (destroy previous instances first to prevent leaks/stuck popups)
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

  function buildCropPickerTooltip(crop) {
    var n = crop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
    var seasonsMap = DSTFarm.SEASONS || {};
    var prefNames = (crop.preferredSeasons || []).map(function (sId) {
      return seasonsMap[sId] ? (seasonsMap[sId].nameEn || seasonsMap[sId].namePt) : sId;
    });
    var waterLabel = crop.water && crop.water.labelPt ? String(crop.water.labelPt) : 'Medium';

    return (
      '<div class="tip-crop">' +
      '<div class="tip-title"><strong>' + esc(crop.nameEn) + '</strong></div>' +
      '<div class="tip-row">Seed: <span>' + esc(crop.seedNameEn || '') + '</span></div>' +
      '<div class="tip-row tip-nutr num-tabular">Nutrients: ' + DSTFarm.GridRenderer.renderNutrientIconsInlineHtml(n) + '</div>' +
      '<div class="tip-row">Water: <strong>' + esc(waterLabel) + '</strong></div>' +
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

  function renderSeasonButtonsHtml(mode, focusCrop) {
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

      var iconHtml = GR.renderAssetImgHtml(season.iconUrl, {
        alt: '',
        className: 'season-btn-icon',
        sizePx: 34,
        mono: season.fallbackGlyph || sId.slice(0, 2).toUpperCase(),
        color: season.color,
        eager: true,
        decorative: true
      });

      var isPreferred = focusCrop && Array.isArray(focusCrop.preferredSeasons) && focusCrop.preferredSeasons.indexOf(sId) !== -1;
      var isActivePref = isPreferred && state.season === sId;

      if (isPreferred) {
        html +=
          '<button type="button"' +
          ' class="season-btn is-preferred' + (isActivePref ? ' is-active' : '') + '"' +
          ' data-season="' + esc(sId) + '"' +
          ' aria-pressed="' + (isActivePref ? 'true' : 'false') + '"' +
          ' style="--season-accent: ' + esc(season.color) + ';">' +
          iconHtml +
          '<span class="season-btn-body">' +
          '<span class="season-btn-pt">' + esc(season.nameEn) + '</span>' +
          '</span>' +
          '<span class="season-btn-badge">Preferred</span>' +
          '</button>';
      } else {
        var offTip =
          '<strong>' + esc(focusCrop ? focusCrop.nameEn : 'This crop') + '</strong> does not prefer ' +
          esc(season.nameEn) + '. Planting off-season adds +1 stress at each of the 4 stages ' +
          '(4 total stress), preventing giant crops and halving growth speed.';
        html +=
          '<button type="button"' +
          ' class="season-btn is-offseason"' +
          ' data-season="' + esc(sId) + '"' +
          ' aria-disabled="true"' +
          ' tabindex="0"' +
          ' style="--season-accent: ' + esc(season.color) + ';"' +
          ' data-tippy-content="' + esc(offTip) + '">' +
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

      html +=
        '<button type="button"' +
        ' class="crop-btn' + (isActive ? ' is-active' : '') + '"' +
        ' data-crop="' + esc(crop.id) + '"' +
        ' aria-pressed="' + (isActive ? 'true' : 'false') + '"' +
        ' data-tippy-content="' + esc(tipHtml) + '">' +
        GR.renderCropImgHtml(crop.id, {
          iconStyle: 'normal',
          className: 'crop-btn-icon',
          sizePx: 34,
          eager: true,
          decorative: true
        }) +
        '<span class="crop-btn-names">' +
        '<span class="crop-btn-pt">' + esc(crop.nameEn) + '</span>' +
        '<span class="crop-btn-meta">' + renderMiniNutrientBarHtml(crop) + '</span>' +
        '<span class="crop-btn-meta">' + renderSeasonDotsHtml(crop) + '</span>' +
        '</span>' +
        '</button>';
    }

    return html;
  }

  function renderSelectionPanel() {
    var primaryLabel = document.getElementById('primary-step-label');
    var primaryGrid = document.getElementById('primary-step-grid');
    var secondaryLabel = document.getElementById('secondary-step-label');
    var secondaryGrid = document.getElementById('secondary-step-grid');

    var focusCrop = DSTFarm.CROPS[state.focusCropId];
    var allCrops = Array.isArray(DSTFarm.CROP_LIST) ? DSTFarm.CROP_LIST : [];

    if (primaryLabel) primaryLabel.textContent = '1. Choose Focus Crop';
    if (primaryGrid) {
      primaryGrid.className = 'picker-grid is-crop-grid';
      primaryGrid.innerHTML = renderCropButtonsHtml(allCrops);
    }

    if (secondaryLabel) secondaryLabel.textContent = '2. Choose Preferred Season';
    if (secondaryGrid) {
      secondaryGrid.className = 'picker-grid is-season-grid';
      secondaryGrid.innerHTML = renderSeasonButtonsHtml('crop', focusCrop);
    }

    renderFocusSummaryBar(focusCrop);
  }

  function renderFocusSummaryBar(crop) {
    var bar = document.getElementById('focus-summary-bar');
    if (!bar || !crop) {
      return;
    }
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
      var isCurrent = state.season === sId;
      seasonChipsHtml +=
        '<span class="season-chip' +
        (isPref ? ' is-preferred' : '') +
        (isCurrent ? ' is-active' : '') +
        '" data-season="' + esc(sId) + '"' +
        ' data-tippy-content="' + esc(sObj.nameEn + ': ' + (isPref ? 'Preferred season' : 'Off-season')) + '">' +
        GR.renderAssetImgHtml(sObj.iconUrl, {
          alt: '',
          className: 'season-chip-icon',
          sizePx: 15,
          mono: sObj.fallbackGlyph || sId.slice(0, 2).toUpperCase(),
          color: sObj.color,
          eager: true,
          decorative: true
        }) +
        '<span>' + esc(sObj.shortPt || sObj.nameEn) + '</span>' +
        '</span>';
    }

    var seedName = crop.seedNameEn || 'Seeds';

    bar.innerHTML =
      '<div class="focus-crop-identity">' +
      GR.renderCropImgHtml(crop.id, {
        iconStyle: 'normal',
        className: 'focus-crop-icon is-primary',
        sizePx: 44,
        eager: true,
        alt: crop.nameEn
      }) +
      '<div class="focus-crop-titles">' +
      '<span class="focus-crop-pt">' + esc(crop.nameEn) + '</span>' +
      '<span class="focus-seed-name">Seed: ' + esc(seedName) + '</span>' +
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

  function renderToolbar() {
    syncPillGroup('rank-controls', 'data-rank', state.rankBy);
    syncPillGroup('density-controls', 'data-density', state.densityMode);
    syncPillGroup('companion-mode-controls', 'data-companion-mode', state.companionMode);

    var seedInput = document.getElementById('seed-count');
    if (seedInput && document.activeElement !== seedInput) {
      seedInput.value = state.seedCount === null ? '' : String(state.seedCount);
    }
    var seedLabel = document.getElementById('seed-count-label');
    var fc = DSTFarm.CROPS && DSTFarm.CROPS[state.focusCropId];
    if (seedLabel) {
      var seedWord = fc && fc.seedNameEn ? fc.seedNameEn : 'Seeds';
      seedLabel.textContent = state.rankBy === 'minimum' ? 'Focus giants wanted' : seedWord + ' you have';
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
      var allPlotsUnavailable =
        (!plots['1x1'] || !plots['1x1'].available) &&
        (!plots['1x2'] || !plots['1x2'].available) &&
        (!plots['2x2'] || !plots['2x2'].available);
      var blockedByClassic3x3 = Boolean(allPlotsUnavailable && state.densityMode === 'classic_3x3');

      var warnHtml = blockedByClassic3x3
        ? ' <span class="preview-banner-warn">• Requires 10 mounds/tile (hidden in Classic 3×3)</span>'
        : '';

      textEl.innerHTML =
        'Previewing combo <strong class="num-tabular">' + esc(pairing.ratio) + '</strong>: ' +
        '<span>' + esc(comboParts.join(' + ')) + '</span>' +
        warnHtml;

      if (unlock10Btn) {
        unlock10Btn.classList.toggle('is-hidden', !blockedByClassic3x3);
      }
      banner.classList.remove('is-hidden');
    } else {
      if (unlock10Btn) {
        unlock10Btn.classList.add('is-hidden');
      }
      banner.classList.add('is-hidden');
    }
  }

  /* =========================================================================
   * Simultaneous 3-Plot Stage (1×1, 1×2, 2×2)
   * ========================================================================= */

  function buildNutritionTooltipHtml(nutrition) {
    if (!nutrition) {
      return 'Nutrient balance verified per tile.';
    }
    var pt4 = nutrition.perTile4Stages || { G: 0, C: 0, M: 0 };
    var tileSummary =
      '<div class="tip-row num-tabular">Balance/tile (4 stages): ' +
      'G ' + esc(fmtSigned(pt4.G)) + ' / C ' + esc(fmtSigned(pt4.C)) + ' / M ' + esc(fmtSigned(pt4.M)) +
      '</div>';

    return (
      '<div class="tip-nutr-box">' +
      '<div class="tip-title"><strong>Zero Fertilizer (Auto-Nutrient)</strong></div>' +
      '<div class="tip-row">All crops in this tile balance G, C, and M to zero every stage.</div>' +
      tileSummary +
      '</div>'
    );
  }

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
            sizePx: 20
          })
        : GR.renderCropImgHtml(ra.cropId, {
            iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
            className: 'legend-crop-img',
            sizePx: 26,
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
        (ra.isFocus ? '<span class="legend-focus-tag">Focus</span>' : '') +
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
    var spec = (DSTFarm.PLOT_SPECS && DSTFarm.PLOT_SPECS[plotSize]) || { label: plotSize, tileCount: 1 };
    var layout = evalData.layout || {};
    var pairing = evalData.pairing || {};
    var nutrition = evalData.nutrition || { isAutoNutrient: true };
    var focusCrop = DSTFarm.CROPS[state.focusCropId] || { namePt: state.focusCropId, shortPt: state.focusCropId };

    var tileCount = layout.tileCount || spec.tileCount;
    var tileWord = tileCount === 1 ? 'tile' : 'tiles';
    var badgeHtml = isWinner
      ? '<span class="status-badge is-winner"><i data-lucide="trophy" aria-hidden="true"></i><span>BEST DESIGN</span></span>'
      : '<span class="status-badge is-suggestion"><i data-lucide="sparkles" aria-hidden="true"></i><span>SUGGESTION</span></span>';

    var ratioTip =
      'Ratio <strong>' + esc(pairing.ratio) + '</strong>' +
      (layout.gridLabelPt ? ' — ' + esc(layout.gridLabelPt) : '');

    var tilingBadgeHtml =
      layout.isTiled && layout.tilingLabelPt
        ? '<span class="tiling-badge" data-tippy-content="Native pattern repeated identically to fill the tiles while keeping nutrient balance per tile.">' +
          '<i data-lucide="layout-grid" aria-hidden="true"></i>' +
          '<span>' + esc(layout.tilingLabelPt) + '</span>' +
          '</span>'
        : '';

    var nutrBadgeHtml = '';

    var avgFocusCrops = evalData.avgHarvestCrops !== undefined ? evalData.avgHarvestCrops : evalData.focusGiants * 2.75;
    var avgFocusSeeds = evalData.avgHarvestSeeds !== undefined ? evalData.avgHarvestSeeds : evalData.focusGiants * 2.25;
    var avgTotalCrops = evalData.totalAvgCrops !== undefined ? evalData.totalAvgCrops : evalData.totalGiants * 2.75;

    return (
      '<header class="plot-card-header">' +
      '<div class="plot-title-group">' +
      '<h3 class="plot-size-title">' + spec.tileCount + ' ' + (spec.tileCount === 1 ? 'Tile' : 'Tiles') + '</h3>' +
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
      '<span class="kpi-sub num-tabular"><span class="kpi-sub-item">~' + esc(fmtNumberPt(avgFocusCrops)) + ' crops</span> <span class="kpi-sub-sep" aria-hidden="true">/</span> <span class="kpi-sub-item">~' + esc(fmtNumberPt(avgFocusSeeds)) + ' seeds</span></span>' +
      '</div>' +
      '<div class="kpi-box">' +
      '<span class="kpi-label">Total Giants</span>' +
      '<strong class="kpi-value num-tabular">' + evalData.totalGiants + '</strong>' +
      '<span class="kpi-sub num-tabular">~' + esc(fmtNumberPt(avgTotalCrops)) + ' crops</span>' +
      '</div>' +
      '<div class="kpi-box">' +
      '<span class="kpi-label">Yield / Tile</span>' +
      '<strong class="kpi-value num-tabular">' + esc(fmtNumberPt(evalData.totalPerTile)) + '<span class="kpi-unit">/tile</span></strong>' +
      '<span class="kpi-sub num-tabular">' + esc(fmtNumberPt(evalData.focusPerTile)) + ' focus/tile</span>' +
      '</div>' +
      '</div>' +

      '<div class="plot-stage">' +
      GR.renderTopViewPlotHtml(evalData, { iconStyle: 'auto' }) +
      '</div>' +

      '<div class="plot-meta-row">' +
      '<span class="ratio-badge num-tabular" data-tippy-content="' + esc(ratioTip) + '">' + esc(pairing.ratio) + '</span>' +
      tilingBadgeHtml +
      nutrBadgeHtml +
      renderVariantSwitcherHtml(evalData, plotSize) +
      '</div>' +

      renderCaveatNotesHtml(evalData) +
      renderPlotLegendHtml(evalData, plotSize)
    );
  }

  function renderUnavailablePlotCardHtml(evalData, plotSize) {
    var GR = DSTFarm.GridRenderer;
    var spec = (DSTFarm.PLOT_SPECS && DSTFarm.PLOT_SPECS[plotSize]) || { label: plotSize, tileCount: 1 };
    var tileWord = spec.tileCount === 1 ? 'tile' : 'tiles';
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
        '<span>Unlock 10 mounds/tile layouts</span>' +
        '</button>';
    }

    return (
      '<header class="plot-card-header">' +
      '<div class="plot-title-group">' +
      '<h3 class="plot-size-title">' + spec.tileCount + ' ' + (spec.tileCount === 1 ? 'Tile' : 'Tiles') + '</h3>' +
      '<span class="plot-density-meta num-tabular">' + esc(spec.label) + '</span>' +
      '</div>' +
      '<span class="status-badge is-unavailable"><i data-lucide="x" aria-hidden="true"></i><span>UNAVAILABLE</span></span>' +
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

  function renderPlotsStage(solverResult) {
    var subtitleEl = document.getElementById('plots-section-subtitle');
    var seasonObj = DSTFarm.SEASONS[state.season];
    var focusCrop = DSTFarm.CROPS[state.focusCropId];
    var rankLabels = {
      focus_giants: 'most focus crop giants',
      minimum: 'minimum needed for ' + (state.seedCount || 1) + ' focus giant' + ((state.seedCount || 1) === 1 ? '' : 's'),
      total_giants: 'most total giants',
      per_tile: 'highest yield per tile'
    };

    if (subtitleEl && seasonObj && focusCrop) {
      subtitleEl.textContent =
        (seasonObj.nameEn || seasonObj.namePt) + ' • ' + (focusCrop.nameEn || focusCrop.namePt) + ' — ' +
        'ranked by ' + (rankLabels[state.rankBy] || 'best yield') +
        '. The best design is highlighted in green; other compatible tiles are shown. Compares 1×1, 1×2 and 2×2 as suggestions.';
    }

    var plotOrder = Array.isArray(DSTFarm.PLOT_ORDER) ? DSTFarm.PLOT_ORDER : ['1x1', '1x2', '2x2'];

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

  function renderCompanionsFilters() {
    var filtersEl = document.getElementById('companions-filters');
    if (!filtersEl) {
      return;
    }

    var plotFilters = [
      { id: 'all', label: 'All tiles' },
      { id: '1x1', label: '1×1' },
      { id: '1x2', label: '1×2' },
      { id: '2x2', label: '2×2' }
    ];

    var plotBtnsHtml = '';
    for (var i = 0; i < plotFilters.length; i++) {
      var pf = plotFilters[i];
      var isAct = state.companionPlotFilter === pf.id;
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
  }

  function renderCompanionsSection(companionResult) {
    renderCompanionsFilters();

    var countEl = document.getElementById('companions-count');
    var noticeEl = document.getElementById('companions-hidden-notice');
    var listEl = document.getElementById('companions-list');
    if (!listEl) {
      return;
    }

    var rawVisible = companionResult && Array.isArray(companionResult.visible) ? companionResult.visible : [];
    var hiddenBy3x3 = (companionResult && Number(companionResult.hiddenBy3x3Count)) || 0;

    // Idempotent client-side sub-filter guard (works seamlessly with engine-side filtering)
    var filtered = [];
    for (var i = 0; i < rawVisible.length; i++) {
      var item = rawVisible[i];
      if (!item || !item.pairing) continue;
      if (state.companionPlotFilter !== 'all') {
        if (!item.compatiblePlots || !item.compatiblePlots[state.companionPlotFilter]) {
          continue;
        }
      }
      if (state.nutritionMode === 'minimal_fert') {
        if (state.companionNutrFilter === 'auto' && !item.pairing.isAutoNutrient) {
          continue;
        }
        if (state.companionNutrFilter === 'fert' && item.pairing.isAutoNutrient) {
          continue;
        }
      }
      filtered.push(item);
    }

    if (countEl) {
      countEl.textContent = filtered.length + ' ' + (filtered.length === 1 ? 'combination' : 'combinations');
    }

    if (noticeEl) {
      if (hiddenBy3x3 > 0) {
        noticeEl.classList.remove('is-hidden');
        noticeEl.innerHTML =
          '<div class="hidden-notice-text">' +
          '<i data-lucide="info" aria-hidden="true"></i>' +
          '<span><strong>' + hiddenBy3x3 + '</strong> ' +
          (hiddenBy3x3 === 1
            ? 'additional combination requires 10 mounds/tile (hidden in Classic 3×3).'
            : 'additional combinations require 10 mounds/tile (hidden in Classic 3×3).') +
          '</span>' +
          '</div>' +
          '<button type="button" class="btn-unlock btn-unlock-inline" data-action="unlock" data-unlock="enable_10mound">' +
          '<i data-lucide="sparkles" aria-hidden="true"></i>' +
          '<span>Unlock 10 mounds/tile</span>' +
          '</button>';
      } else {
        noticeEl.classList.add('is-hidden');
        noticeEl.innerHTML = '';
      }
    }

    if (filtered.length === 0) {
      var hasSubFilters = state.companionPlotFilter !== 'all';
      var emptyActionHtml = '';
      if (hasSubFilters) {
        emptyActionHtml =
          '<button type="button" class="btn-unlock" data-action="reset-comp-filters">' +
          '<i data-lucide="rotate-ccw" aria-hidden="true"></i>' +
          '<span>Clear tile filter</span>' +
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
        '<p>No zero-fertilizer combinations found for the current filters.</p>' +
        emptyActionHtml +
        '</div>';
      return;
    }

    var GR = DSTFarm.GridRenderer;
    var cropsMap = DSTFarm.CROPS || {};
    var plotOrder = Array.isArray(DSTFarm.PLOT_ORDER) ? DSTFarm.PLOT_ORDER : ['1x1', '1x2', '2x2'];
    var plotSpecs = DSTFarm.PLOT_SPECS || {};
    var cardsHtml = '';

    for (var idx = 0; idx < filtered.length; idx++) {
      var entry = filtered[idx];
      var pairing = entry.pairing;
      var roles = Array.isArray(entry.roleAssignments) ? entry.roleAssignments : [];
      var compat = entry.compatiblePlots || {};
      var isSelected = Boolean(entry.isSelected || pairing.id === state.selectedPairingId);

      var nutrBadgeHtml = '';

      // Compatible plot tags
      var compatTagsHtml = '';
      for (var pIdx = 0; pIdx < plotOrder.length; pIdx++) {
        var pId = plotOrder[pIdx];
        var ok = Boolean(compat[pId]);
        var pLabel = plotSpecs[pId] ? plotSpecs[pId].label : pId;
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
              sizePx: 16
            })
          : GR.renderCropImgHtml(ra.cropId, {
              iconStyle: ra.isGiant !== false ? 'giant' : 'normal',
              className: 'companion-crop-img',
              sizePx: 22,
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
        nutrBadgeHtml +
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
    if (!announcer || !solverResult) {
      return;
    }
    var seasonObj = DSTFarm.SEASONS[state.season];
    var focusCrop = DSTFarm.CROPS[state.focusCropId];
    var winnerSize = solverResult.winnerPlotSize;
    var winnerEval = winnerSize && solverResult.plots ? solverResult.plots[winnerSize] : null;

    var msg = (seasonObj ? seasonObj.nameEn : state.season) + ', ' + (focusCrop ? focusCrop.nameEn : state.focusCropId) + ': ';
    if (winnerEval && winnerEval.available) {
      var specLabel = DSTFarm.PLOT_SPECS && DSTFarm.PLOT_SPECS[winnerSize] ? DSTFarm.PLOT_SPECS[winnerSize].label : winnerSize;
      msg +=
        'best design on Tile ' + specLabel + ' with ' +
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

    var compNutr = active.getAttribute('data-comp-nutr');
    if (compNutr) {
      return { selector: '[data-comp-nutr="' + escapeCssAttrVal(compNutr) + '"]' };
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

    var focusDesc = captureFocusDescriptor();

    // Destroy old Tippy instances BEFORE replacing innerHTML so no orphan popups remain
    destroyTippiesIn(document);

    renderSelectionPanel();
    renderToolbar();

    var solverResult = DSTFarm.Calculator.solvePlotsForFocus({
      season: state.season,
      focusCropId: state.focusCropId,
      rankBy: state.rankBy,
      densityMode: state.densityMode,
      nutritionMode: state.nutritionMode,
      selectedPairingId: state.selectedPairingId,
      equivalentOverrides: state.equivalentOverrides,
      layoutVariantOverrides: state.layoutVariantOverrides,
      seedCount: solverOptions().seedCount,
      companionMode: solverOptions().companionMode
    });

    renderPreviewBanner(solverResult);
    renderPlotsStage(solverResult);

    var companionResult = DSTFarm.Calculator.getCompanionPossibilities({
      season: state.season,
      focusCropId: state.focusCropId,
      rankBy: state.rankBy,
      densityMode: state.densityMode,
      nutritionMode: state.nutritionMode,
      selectedPairingId: state.selectedPairingId,
      equivalentOverrides: state.equivalentOverrides,
      companionPlotFilter: state.companionPlotFilter,
      companionNutrFilter: state.companionNutrFilter,
      seedCount: solverOptions().seedCount,
      companionMode: solverOptions().companionMode
    });

    renderCompanionsSection(companionResult);
    hydrateChrome(document);
    restoreFocusDescriptor(focusDesc);

    if (!skipAnnounce) {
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
      var mounds = board.querySelectorAll('.plot-mound');
      for (var i = 0; i < mounds.length; i++) {
        var m = mounds[i];
        var isMatch = Boolean(role && m.dataset.role === role);
        m.classList.toggle('is-role-highlighted', isMatch);
      }
    }

    var rows = plotCard.querySelectorAll('.legend-row[data-role]');
    for (var j = 0; j < rows.length; j++) {
      var r = rows[j];
      r.classList.toggle('is-linked', Boolean(role && r.dataset.role === role));
    }
  }

  function bindPlotHighlightEvents() {
    var plotsGrid = document.getElementById('plots-grid');
    if (!plotsGrid) {
      return;
    }

    plotsGrid.addEventListener('mouseover', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest('.plot-card'), row.dataset.role);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest('.plot-card'), mound.dataset.role);
      }
    });

    plotsGrid.addEventListener('mouseout', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest('.plot-card'), null);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest('.plot-card'), null);
      }
    });

    plotsGrid.addEventListener('focusin', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        setPlotRoleHighlight(row.closest('.plot-card'), row.dataset.role);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        setPlotRoleHighlight(mound.closest('.plot-card'), mound.dataset.role);
      }
    });

    plotsGrid.addEventListener('focusout', function (e) {
      var row = e.target.closest('.legend-row[data-role]');
      if (row) {
        if (e.relatedTarget && row.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(row.closest('.plot-card'), null);
        return;
      }
      var mound = e.target.closest('.plot-mound[data-role]');
      if (mound) {
        if (e.relatedTarget && mound.contains(e.relatedTarget)) {
          return;
        }
        setPlotRoleHighlight(mound.closest('.plot-card'), null);
      }
    });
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

  function openRulesModal() {
    var modal = document.getElementById('rules-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.classList.remove('is-hidden');
    document.body.classList.add('has-modal-open');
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
    document.body.classList.remove('has-modal-open');
    var openBtn = document.getElementById('btn-open-guide');
    if (openBtn && typeof openBtn.focus === 'function') {
      openBtn.focus();
    }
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

    // 1b. Modal close button or backdrop click
    if (target.closest('#btn-close-guide') || target.id === 'rules-modal') {
      closeRulesModal();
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
        setState({ densityMode: 'all' });
      }
      return;
    }

    // 6. Reset companion sub-filters button
    var resetCompBtn = target.closest('[data-action="reset-comp-filters"]');
    if (resetCompBtn) {
      setState({ companionPlotFilter: 'all', companionNutrFilter: 'all' });
      return;
    }

    // 7. Mode tabs
    var modeTab = target.closest('.mode-tab[data-mode]');
    if (modeTab) {
      setState({ mode: modeTab.dataset.mode });
      return;
    }

    // 8. Season buttons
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

    // 11. Companion section sub-filters
    var compPlotBtn = target.closest('.comp-filter-btn[data-comp-plot]');
    if (compPlotBtn) {
      setState({ companionPlotFilter: compPlotBtn.dataset.compPlot });
      return;
    }

    var compNutrBtn = target.closest('.comp-filter-btn[data-comp-nutr]');
    if (compNutrBtn) {
      setState({ companionNutrFilter: compNutrBtn.dataset.compNutr });
      return;
    }

    // 12. Companion card click -> activate Preview Mode
    var compCard = target.closest('.companion-card[data-action="select-pairing"]');
    if (compCard) {
      handlePairingSelection(compCard.dataset.pairingId);
    }
  }

  function handleDocumentKeydown(e) {
    // Close Giant Rules modal with Escape
    if (e.key === 'Escape') {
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

    // Normalize initial state safely against loaded crops/seasons
    state = applyStateInvariants(DEFAULT_STATE, {});

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleDocumentKeydown);
    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'seed-count') {
        setState({ seedCount: e.target.value });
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
