(function (DSTFarm) {
  'use strict';

  var DEFAULT_FALLBACK_COLOR = '#5A4632';

  var PLOT_DIM_FALLBACK = {
    '1x1': { cols: 1, rows: 1, tileCount: 1 },
    '1x2': { cols: 2, rows: 1, tileCount: 2 },
    '2x2': { cols: 2, rows: 2, tileCount: 4 }
  };

  /**
   * Safely escapes special HTML characters for element content or attributes.
   * @param {*} value
   * @returns {string}
   */
  function escapeHtml(value) {
    if (value === null || value === undefined) {
      return '';
    }
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Strips HTML tags and normalizes whitespace for plain-text native title fallbacks.
   * @param {string} html
   * @returns {string}
   */
  function stripHtmlTags(html) {
    if (!html) {
      return '';
    }
    return String(html)
      .replace(/<br\s*\/?>/gi, ' • ')
      .replace(/<\/div>/gi, ' • ')
      .replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s*•\s*(•\s*)+/g, ' • ')
      .replace(/^\s*•\s*|\s*•\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Formats a signed nutrient delta (e.g. +2, -4, 0).
   * @param {number} val
   * @returns {string}
   */
  function formatSigned(val) {
    var num = Number(val) || 0;
    return num > 0 ? '+' + num : String(num);
  }

  /**
   * Produces a crisp inline SVG data URI medallion for offline/broken Wiki images.
   * @param {string} monogram
   * @param {string} bgColor
   * @returns {string}
   */
  function createFallbackSvgUri(monogram, bgColor) {
    var safeMono = String(monogram || '?')
      .trim()
      .toUpperCase()
      .slice(0, 3);
    if (!safeMono) {
      safeMono = '?';
    }
    var safeBg = /^#[0-9a-fA-F]{3,8}$/.test(String(bgColor || '').trim())
      ? String(bgColor).trim()
      : DEFAULT_FALLBACK_COLOR;

    var fontSize = safeMono.length >= 3 ? 17 : 21;
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">' +
      '<circle cx="32" cy="32" r="29.5" fill="#0B0907"/>' +
      '<circle cx="32" cy="32" r="26.5" fill="' + safeBg + '" stroke="#D8BF92" stroke-width="2.2"/>' +
      '<circle cx="32" cy="32" r="22.5" fill="none" stroke="rgba(11,9,7,0.35)" stroke-width="1.2"/>' +
      '<text x="32" y="33.5" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="Georgia, serif" font-weight="700" font-size="' + fontSize + '" ' +
      'letter-spacing="0.5" fill="#F8F0DF">' +
      escapeHtml(safeMono) +
      '</text>' +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /**
   * Idempotent onerror handler for Wiki <img> assets — swaps to crisp inline SVG medallion.
   * @param {HTMLImageElement} imgEl
   */
  function handleImgError(imgEl) {
    if (!imgEl || !imgEl.dataset) {
      return;
    }
    if (imgEl.dataset.fallbackApplied === '1') {
      return;
    }
    imgEl.dataset.fallbackApplied = '1';
    imgEl.onerror = null;

    var mono = imgEl.dataset.fallbackMono || '?';
    var color = imgEl.dataset.fallbackColor || DEFAULT_FALLBACK_COLOR;
    imgEl.src = createFallbackSvgUri(mono, color);
    if (imgEl.classList) {
      imgEl.classList.add('is-fallback-img');
    }
  }

  /**
   * Repairs any static images that failed before deferred scripts loaded (e.g. offline file://).
   * @param {Document|HTMLElement} [rootEl]
   */
  function repairBrokenImages(rootEl) {
    var root = rootEl || document;
    if (!root || typeof root.querySelectorAll !== 'function') {
      return;
    }
    var imgs = root.querySelectorAll('img[data-fallback-mono]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.complete && img.naturalWidth === 0) {
        handleImgError(img);
      }
    }
  }

  /**
   * Renders an offline-safe <img> tag for any non-crop Wiki asset (season, nutrient, UI icon).
   * Never emits crossorigin (wiki.gg omits CORS headers).
   * @param {string} url
   * @param {Object} [options]
   * @returns {string}
   */
  function renderAssetImgHtml(url, options) {
    var opts = options || {};
    var sizePx = Number(opts.sizePx) > 0 ? Math.round(Number(opts.sizePx)) : 24;
    var mono = opts.mono || '?';
    var color = opts.color || DEFAULT_FALLBACK_COLOR;
    var className = opts.className ? String(opts.className) : '';
    var altText = opts.decorative ? '' : (opts.alt !== undefined && opts.alt !== null ? String(opts.alt) : '');
    var eager = Boolean(opts.eager);
    var src = url ? String(url) : createFallbackSvgUri(mono, color);
    var isDirectFallback = !url;
    var tippyContent = opts.tippyContent ? String(opts.tippyContent) : '';

    return (
      '<img' +
      ' src="' + escapeHtml(src) + '"' +
      ' alt="' + escapeHtml(altText) + '"' +
      (className ? ' class="' + escapeHtml(className + (isDirectFallback ? ' is-fallback-img' : '')) + '"' : (isDirectFallback ? ' class="is-fallback-img"' : '')) +
      ' width="' + sizePx + '"' +
      ' height="' + sizePx + '"' +
      ' decoding="async"' +
      (eager ? '' : ' loading="lazy"') +
      (opts.decorative ? ' aria-hidden="true"' : '') +
      (tippyContent ? ' data-tippy-content="' + escapeHtml(tippyContent) + '"' : '') +
      ' data-fallback-mono="' + escapeHtml(mono) + '"' +
      ' data-fallback-color="' + escapeHtml(color) + '"' +
      (isDirectFallback ? ' data-fallback-applied="1"' : ' onerror="window.DSTFarm && window.DSTFarm.GridRenderer && window.DSTFarm.GridRenderer.handleImgError(this)"') +
      ' />'
    );
  }

  /**
   * Renders an offline-safe <img> tag for one of the 14 DST crops.
   * Never emits crossorigin (wiki.gg omits CORS headers).
   * @param {string} cropId
   * @param {Object} [options]
   * @returns {string}
   */
  function renderCropImgHtml(cropId, options) {
    var opts = options || {};
    var cropsMap = DSTFarm.CROPS || {};
    var crop = cropsMap[cropId] || null;
    var style = opts.iconStyle === 'giant' || opts.iconStyle === 'seed' ? opts.iconStyle : 'normal';

    var url = '';
    if (crop && crop.icons) {
      url = crop.icons[style] || crop.icons.normal || '';
    }

    var mono = crop && crop.monogram ? crop.monogram : String(cropId || '?').slice(0, 2).toUpperCase();
    var color = crop && crop.accentColor ? crop.accentColor : DEFAULT_FALLBACK_COLOR;
    var defaultAlt = crop ? crop.nameEn : String(cropId || '');

    return renderAssetImgHtml(url, {
      alt: opts.alt !== undefined && opts.alt !== null ? opts.alt : defaultAlt,
      className: opts.className || '',
      sizePx: opts.sizePx || 36,
      mono: mono,
      color: color,
      eager: Boolean(opts.eager),
      decorative: Boolean(opts.decorative),
      tippyContent: opts.tippyContent || ''
    });
  }

  /**
   * Renders a compact dual-icon bar showing two interchangeable equivalent crops.
   * @param {string[]} cropIds
   * @param {Object} [options]
   * @returns {string}
   */
  function renderDualCropBarHtml(cropIds, options) {
    var opts = options || {};
    var ids = Array.isArray(cropIds) ? cropIds.slice(0, 2) : [];
    var sizePx = Number(opts.sizePx) > 0 ? Math.round(Number(opts.sizePx)) : 20;
    var className = opts.className ? String(opts.className) : 'mound-dual-bar';
    var icons = '';
    for (var i = 0; i < ids.length; i++) {
      if (i > 0) {
        icons += '<span class="dual-bar-sep" aria-hidden="true"></span>';
      }
      icons += renderCropImgHtml(ids[i], {
        iconStyle: opts.iconStyle === 'giant' ? 'giant' : 'normal',
        className: 'dual-bar-icon',
        sizePx: sizePx,
        eager: true,
        decorative: true
      });
    }
    return '<span class="' + escapeHtml(className) + '" aria-hidden="true">' + icons + '</span>';
  }

  /**
   * Renders G/C/M nutrient values as icon + signed number (for tooltips).
   */
  function renderNutrientIconsInlineHtml(n) {
    var nutrients = DSTFarm.NUTRIENTS || {};
    var vals = n || { G: 0, C: 0, M: 0 };
    var keys = ['G', 'C', 'M'];
    var out = '';
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var nu = nutrients[key] || { nameEn: key, color: '#8C6D46', iconUrl: '' };
      out +=
        '<span class="tip-nutr-item tip-' + key.toLowerCase() + '" title="' + escapeHtml(nu.nameEn || key) + '">' +
        renderAssetImgHtml(nu.itemIconUrl || nu.iconUrl, {
          alt: nu.nameEn || key,
          className: 'tip-nutr-icon',
          sizePx: 16,
          mono: key,
          color: nu.color,
          eager: true
        }) +
        '<span>' + escapeHtml(formatSigned(vals[key])) + '</span></span>';
    }
    return out;
  }

  /**
   * Builds the rich HTML tooltip shown when hovering or focusing a planted mound.
   * @param {Object} slot
   * @param {Object|null} crop
   * @param {Object} layout
   * @param {Object|null} roleAssignment
   * @returns {string}
   */
  function buildMoundTooltipHtml(slot, crop, layout, roleAssignment) {
    var tileCoord = Array.isArray(slot.tile) ? slot.tile : [0, 0];
    var tileCol = (Number(tileCoord[0]) || 0) + 1;
    var tileRow = (Number(tileCoord[1]) || 0) + 1;
    var role = slot.role || 'A';
    var cropsMap = DSTFarm.CROPS || {};

    if (!crop) {
      return (
        '<div class="tip-mound">' +
        '<div class="tip-title"><strong>' + escapeHtml(slot.cropId || 'Crop') + '</strong></div>' +
        '<div class="tip-meta">Tile (' + tileCol + ', ' + tileRow + ') • Role ' + escapeHtml(role) + '</div>' +
        '</div>'
      );
    }

    var isDual = roleAssignment && roleAssignment.canSwap && !roleAssignment.isEquivSelected && Array.isArray(roleAssignment.options) && roleAssignment.options.length > 1;
    var titleText = crop.nameEn;
    var seedText = crop.seedNameEn || 'Seeds';
    if (isDual) {
      var names = roleAssignment.options.map(function (id) {
        return cropsMap[id] ? cropsMap[id].nameEn : id;
      });
      var seeds = roleAssignment.options.map(function (id) {
        return cropsMap[id] && cropsMap[id].seedNameEn ? cropsMap[id].seedNameEn : '';
      }).filter(Boolean);
      titleText = names.join(' / ');
      if (seeds.length > 0) seedText = seeds.join(' / ');
    }

    var n = crop.nutrientsPerStage || { G: 0, C: 0, M: 0 };
    var waterLabel = crop.water && crop.water.labelPt ? String(crop.water.labelPt) : 'Medium';
    var familyLine =
      layout && layout.has5thCropCaveat && role === 'E'
        ? 'Family ≥4 guaranteed at center (Giant)'
        : (slot.isGiant === false ? 'Not required to be giant (regular crop)' : 'Family ≥4 guaranteed (Giant)');

    return (
      '<div class="tip-mound">' +
      '<div class="tip-title">' +
      '<strong>' + escapeHtml(titleText) + '</strong>' +
      (slot.isFocus ? ' <span class="tip-focus-badge">Focus</span>' : '') +
      '</div>' +
      '<div class="tip-row">Seed: <span>' + escapeHtml(seedText) + '</span></div>' +
      '<div class="tip-row">Position: <span class="num-tabular">Tile (' + tileCol + ', ' + tileRow + ')</span> • Role <strong>' + escapeHtml(role) + '</strong></div>' +
      '<div class="tip-row tip-nutr num-tabular">Nutrients/stage: ' +
      renderNutrientIconsInlineHtml(n) +
      '</div>' +
      '<div class="tip-row">Water: <strong>' + escapeHtml(waterLabel) + '</strong></div>' +
      (isDual ? '<div class="tip-row"><em>Select one option in the legend below.</em></div>' : '') +
      '<div class="tip-family">' + escapeHtml(familyLine) + '</div>' +
      '</div>'
    );
  }

  /**
   * Builds the square-divided tilled turf tiles HTML layer (T1..T4).
   * @param {number} tileCols
   * @param {number} tileRows
   * @returns {string}
   */
  function renderTilesLayerHtml(tileCols, tileRows) {
    var html = '';
    var idx = 0;
    for (var r = 0; r < tileRows; r++) {
      for (var c = 0; c < tileCols; c++) {
        idx += 1;
        html +=
          '<div class="soil-tile" data-tile-col="' + c + '" data-tile-row="' + r + '" aria-hidden="true">' +
          '<span class="soil-tile-label">T' + idx + '</span>' +
          '</div>';
      }
    }
    return (
      '<div class="soil-tiles-layer" style="grid-template-columns: repeat(' +
      tileCols +
      ', 1fr); grid-template-rows: repeat(' +
      tileRows +
      ', 1fr);">' +
      html +
      '</div>'
    );
  }

  /**
   * Renders the complete top-view tilled farm soil board with yellow dashed tile
   * borders and exact world-coordinate crop mounds.
   * @param {Object} evaluation - PlotEvaluation from DSTFarm.Calculator
   * @param {Object} [options]  - { iconStyle: 'normal' | 'giant' }
   * @returns {string}
   */
  function renderTopViewPlotHtml(evaluation, options) {
    var opts = options || {};
    var autoIcons = opts.iconStyle === 'auto';
    var iconStyle = opts.iconStyle === 'giant' ? 'giant' : 'normal';
    var layout = evaluation && evaluation.layout ? evaluation.layout : null;
    var plotSize = (evaluation && evaluation.plotSize) || (layout && (layout.targetPlot || layout.nativePlot)) || '1x1';

    if (!layout) {
      return renderUnavailableSoilSilhouetteHtml(plotSize);
    }

    var fallbackDim = PLOT_DIM_FALLBACK[plotSize] || PLOT_DIM_FALLBACK['1x1'];
    var tileCols = Number(layout.tileCols) || fallbackDim.cols;
    var tileRows = Number(layout.tileRows) || fallbackDim.rows;
    var worldWidth = tileCols * 4;
    var worldHeight = tileRows * 4;
    var isDense = Number(layout.plantsPerTile) === 10;
    var spriteSize = plotSize === '1x1' ? 48 : (plotSize === '1x2' ? 40 : 36);

    var cropsMap = DSTFarm.CROPS || {};
    var roleMap = {};
    var roleAssignments = Array.isArray(evaluation.roleAssignments) ? evaluation.roleAssignments : [];
    for (var ri = 0; ri < roleAssignments.length; ri++) {
      var rItem = roleAssignments[ri];
      if (rItem && rItem.role) roleMap[rItem.role] = rItem;
    }
    var placedSlots = Array.isArray(evaluation.placedSlots) ? evaluation.placedSlots : [];
    var moundsHtml = '';

    for (var i = 0; i < placedSlots.length; i++) {
      var slot = placedSlots[i];
      var xy = Array.isArray(slot.worldXY) ? slot.worldXY : (Array.isArray(slot.world_xy) ? slot.world_xy : [2, 2]);
      var leftPct = ((Number(xy[0]) || 0) / worldWidth) * 100;
      var topPct = ((Number(xy[1]) || 0) / worldHeight) * 100;
      var role = slot.role || 'A';
      var cropId = slot.cropId || '';
      var crop = cropsMap[cropId] || null;
      var ra = roleMap[role] || null;
      var isDual = Boolean(ra && ra.canSwap && !ra.isEquivSelected && Array.isArray(ra.options) && ra.options.length > 1);
      var tileCoord = Array.isArray(slot.tile) ? slot.tile : [0, 0];
      var tileCol = (Number(tileCoord[0]) || 0) + 1;
      var tileRow = (Number(tileCoord[1]) || 0) + 1;

      var moundClasses =
        'plot-mound role-' + escapeHtml(role) +
        (slot.isFocus ? ' is-focus' : '') +
        (isDense ? ' is-dense' : '') +
        (isDual ? ' is-dual' : '');

      var labelName = isDual
        ? ra.options.map(function (id) { return cropsMap[id] ? cropsMap[id].nameEn : id; }).join(' or ')
        : (crop ? crop.nameEn : cropId);

      var ariaLabel =
        labelName +
        (slot.isFocus ? ', focus crop' : '') +
        ', role ' + role +
        ', tile ' + tileCol + ' by ' + tileRow +
        ', ' + (autoIcons && slot.isGiant === false ? 'regular (non-giant) crop' : 'giant family guaranteed');

      var slotIconStyle = autoIcons ? (slot.isGiant === false ? 'normal' : 'giant') : iconStyle;
      var tooltipHtml = buildMoundTooltipHtml(slot, crop, layout, ra);
      var spriteHtml = isDual
        ? renderDualCropBarHtml(ra.options, {
            className: 'mound-dual-bar',
            iconStyle: slotIconStyle,
            sizePx: plotSize === '1x1' ? 22 : 18
          })
        : renderCropImgHtml(cropId, {
            iconStyle: slotIconStyle,
            className: 'mound-sprite',
            sizePx: spriteSize,
            eager: true,
            decorative: true
          });

      moundsHtml +=
        '<div class="' + moundClasses + '"' +
        ' style="left: ' + leftPct.toFixed(3) + '%; top: ' + topPct.toFixed(3) + '%;"' +
        ' tabindex="0"' +
        ' role="img"' +
        ' aria-label="' + escapeHtml(ariaLabel) + '"' +
        ' data-role="' + escapeHtml(role) + '"' +
        ' data-crop="' + escapeHtml(cropId) + '"' +
        ' data-tippy-content="' + escapeHtml(tooltipHtml) + '">' +
        '<span class="mound-soil-spot" aria-hidden="true"></span>' +
        spriteHtml +
        (slot.isFocus ? '<span class="mound-focus-star" aria-hidden="true">★</span>' : '') +
        '</div>';
    }

    return (
      '<div class="soil-board" data-plot-size="' + escapeHtml(plotSize) + '">' +
      renderTilesLayerHtml(tileCols, tileRows) +
      '<div class="soil-mounds-layer">' +
      moundsHtml +
      '</div>' +
      '</div>'
    );
  }

  /**
   * Renders a dimmed, desaturated empty square-divided soil silhouette with
   * centered INDISPONÍVEL stamp so unavailable plot cards stay balanced visually.
   * @param {'1x1'|'1x2'|'2x2'} plotSize
   * @returns {string}
   */
  function renderUnavailableSoilSilhouetteHtml(plotSize) {
    var specs = DSTFarm.PLOT_SPECS || {};
    var spec = specs[plotSize] || PLOT_DIM_FALLBACK[plotSize] || PLOT_DIM_FALLBACK['1x1'];
    var tileCols = Number(spec.cols) || 1;
    var tileRows = Number(spec.rows) || 1;

    return (
      '<div class="soil-board is-dimmed" data-plot-size="' + escapeHtml(plotSize) + '" aria-hidden="true">' +
      renderTilesLayerHtml(tileCols, tileRows) +
      '</div>' +
      '<div class="unavailable-stamp" aria-hidden="true"><span>UNAVAILABLE</span></div>'
    );
  }

  DSTFarm.GridRenderer = {
    escapeHtml: escapeHtml,
    stripHtmlTags: stripHtmlTags,
    createFallbackSvgUri: createFallbackSvgUri,
    handleImgError: handleImgError,
    repairBrokenImages: repairBrokenImages,
    renderCropImgHtml: renderCropImgHtml,
    renderDualCropBarHtml: renderDualCropBarHtml,
    renderNutrientIconsInlineHtml: renderNutrientIconsInlineHtml,
    renderAssetImgHtml: renderAssetImgHtml,
    renderTopViewPlotHtml: renderTopViewPlotHtml,
    renderUnavailableSoilSilhouetteHtml: renderUnavailableSoilSilhouetteHtml
  };
})(window.DSTFarm = window.DSTFarm || {});
