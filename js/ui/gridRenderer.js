(function (DSTFarm) {
  'use strict';

  var DEFAULT_FALLBACK_COLOR = '#5A4632';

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
    var waterTier = crop.water && crop.water.tier ? String(crop.water.tier) : 'medium';
    var typeLabel = crop.foodType === 'fruit' ? 'Fruit' : (crop.foodType === 'vegetable' ? 'Vegetable' : '');
    if (isDual) {
      var seenTypes = {};
      var dualTypes = [];
      roleAssignment.options.forEach(function (id) {
        var cObj = cropsMap[id];
        if (!cObj || !cObj.foodType) return;
        var t = cObj.foodType === 'fruit' ? 'Fruit' : 'Vegetable';
        if (!seenTypes[t]) {
          seenTypes[t] = true;
          dualTypes.push(t);
        }
      });
      if (dualTypes.length > 0) {
        typeLabel = dualTypes.join(' / ');
      }
    }
    var familyLine =
      layout && layout.has5thCropCaveat && role === 'E'
        ? 'Family ≥4 guaranteed at center (Giant)'
        : (slot.isGiant === false ? 'Not required to be giant (regular crop)' : 'Family ≥4 guaranteed (Giant)');

    var seedPartsHtml = '';
    if (isDual) {
      seedPartsHtml = roleAssignment.options.map(function (id) {
        var optObj = cropsMap[id];
        if (!optObj) return '';
        return (
          '<span class="tip-seed-inline">' +
          renderCropImgHtml(id, {
            iconStyle: 'seed',
            className: 'tip-seed-icon',
            sizePx: 16,
            eager: true,
            decorative: true
          }) +
          '<span>' + escapeHtml(optObj.seedNameEn || '') + '</span>' +
          '</span>'
        );
      }).filter(Boolean).join('<span class="tip-seed-sep">/</span>');
    } else {
      seedPartsHtml =
        renderCropImgHtml(crop.id, {
          iconStyle: 'seed',
          className: 'tip-seed-icon',
          sizePx: 16,
          eager: true,
          decorative: true
        }) +
        '<span>' + escapeHtml(seedText) + '</span>';
    }

    return (
      '<div class="tip-mound">' +
      '<div class="tip-title tip-title-stack">' +
      '<div class="tip-title-row">' +
      '<strong>' + escapeHtml(titleText) + '</strong>' +
      (slot.isFocus ? ' <span class="tip-focus-badge" role="img" aria-label="Focus crop" title="Focus crop"></span>' : '') +
      '</div>' +
      (typeLabel ? '<span class="tip-subtitle">' + escapeHtml(typeLabel) + '</span>' : '') +
      '</div>' +
      '<div class="tip-row tip-seed-row"><span>Seed:</span>' + seedPartsHtml + '</div>' +
      '<div class="tip-row">Position: Tile <span class="tip-pos-coords">(' + tileCol + ', ' + tileRow + ')</span> • Role <strong>' + escapeHtml(role) + '</strong></div>' +
      '<div class="tip-row tip-nutr"><span>Nutrients/stage:</span>' +
      renderNutrientIconsInlineHtml(n) +
      '</div>' +
      '<div class="tip-row">Water: <strong class="tip-water is-' + escapeHtml(waterTier) + '">' + escapeHtml(waterLabel) + '</strong></div>' +
      (isDual ? '<div class="tip-row"><em>Select one option in the legend below.</em></div>' : '') +
      '<div class="tip-family">' + escapeHtml(familyLine) + '</div>' +
      '</div>'
    );
  }

  function getSpecSafe(plotSize) {
    if (DSTFarm.getPlotSpec) {
      var resolved = DSTFarm.getPlotSpec(plotSize);
      if (resolved) return resolved;
    }
    return { cols: 1, rows: 1, tileCount: 1 };
  }

  function buildBoardStyle(tileCols, tileRows, isDense, isZoomed) {
    var aspect = tileCols + ' / ' + tileRows;
    var maxW = '100%';
    if (!isZoomed) {
      if (tileCols === 1 && tileRows === 1) {
        maxW = '310px';
      } else if (tileRows > tileCols) {
        maxW = 'min(100%, ' + Math.round((360 * tileCols) / tileRows) + 'px)';
      }
    }
    var moundPct = tileCols === 1 ? (isDense ? 18.5 : 20) : (isDense ? 20 : 20.8) / tileCols;
    return (
      'aspect-ratio: ' + aspect + ';' +
      ' --board-max-width: ' + maxW + ';' +
      ' --mound-width-pct: ' + moundPct.toFixed(3) + '%;'
    );
  }

  function buildBoardClasses(tileCols, tileRows, spec, isZoomed) {
    var cls = 'soil-board';
    if (tileCols === 1 && tileRows === 1) cls += ' is-single-tile';
    if (tileCols >= 2) cls += ' is-multi-col';
    if (tileCols >= 3) cls += ' is-compact-mounds';
    if (tileCols >= 6 || tileRows >= 6) cls += ' is-mega-grid';
    if (isZoomed) cls += ' is-zoom-view';
    if (!spec || spec.isCustom === true) cls += ' is-custom-plot';
    return cls;
  }

  /**
   * Builds the square-divided tilled turf tiles HTML layer (T1..Tn).
   * @param {number} tileCols
   * @param {number} tileRows
   * @param {boolean} [omitLabels]
   * @returns {string}
   */
  function renderTilesLayerHtml(tileCols, tileRows, omitLabels) {
    var parts = [];
    var idx = 0;
    for (var r = 0; r < tileRows; r++) {
      var seamBottom = r < tileRows - 1 ? ' has-seam-bottom' : '';
      for (var c = 0; c < tileCols; c++) {
        idx += 1;
        var seamRight = c < tileCols - 1 ? ' has-seam-right' : '';
        parts.push(
          '<div class="soil-tile' + seamRight + seamBottom + '" data-tile-col="' + c + '" data-tile-row="' + r + '" aria-hidden="true">' +
          (omitLabels ? '' : '<span class="soil-tile-label">T' + idx + '</span>') +
          '</div>'
        );
      }
    }
    return (
      '<div class="soil-tiles-layer" style="grid-template-columns: repeat(' +
      tileCols +
      ', 1fr); grid-template-rows: repeat(' +
      tileRows +
      ', 1fr);">' +
      parts.join('') +
      '</div>'
    );
  }

  /**
   * Renders the complete top-view tilled farm soil board with yellow dashed tile
   * borders and exact world-coordinate crop mounds.
   * @param {Object} evaluation - PlotEvaluation from DSTFarm.Calculator
   * @param {Object} [options]  - { iconStyle: 'normal' | 'giant' | 'auto' }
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

    var spec = getSpecSafe(plotSize);
    var tileCols = Number(layout.tileCols) || spec.cols;
    var tileRows = Number(layout.tileRows) || spec.rows;
    var worldWidth = tileCols * 4;
    var worldHeight = tileRows * 4;
    var isDense = Number(layout.plantsPerTile) === 10;
    var isZoomed = Boolean(opts.zoomed);
    var isMegaGrid = tileCols >= 6 || tileRows >= 6;
    var spriteSize = isZoomed
      ? (isMegaGrid ? 32 : (tileCols === 1 ? 96 : (tileCols === 2 ? 72 : 54)))
      : (isMegaGrid ? 24 : (tileCols === 1 ? 60 : (tileCols === 2 ? (tileRows === 1 ? 48 : 44) : 36)));
    var dualBarSize = isZoomed
      ? (isMegaGrid ? 16 : (tileCols === 1 ? 36 : 26))
      : (isMegaGrid ? 12 : (tileCols === 1 ? 22 : 18));

    var cropsMap = DSTFarm.CROPS || {};
    var roleMap = {};
    var roleAssignments = Array.isArray(evaluation.roleAssignments) ? evaluation.roleAssignments : [];
    for (var ri = 0; ri < roleAssignments.length; ri++) {
      var rItem = roleAssignments[ri];
      if (rItem && rItem.role) roleMap[rItem.role] = rItem;
    }
    var placedSlots = Array.isArray(evaluation.placedSlots) ? evaluation.placedSlots : [];
    var moundParts = new Array(placedSlots.length);
    var roleMetaCache = {};

    for (var i = 0; i < placedSlots.length; i++) {
      var slot = placedSlots[i];
      var xy = Array.isArray(slot.worldXY) ? slot.worldXY : (Array.isArray(slot.world_xy) ? slot.world_xy : [2, 2]);
      var leftPct = ((Number(xy[0]) || 0) / worldWidth) * 100;
      var topPct = ((Number(xy[1]) || 0) / worldHeight) * 100;
      var role = slot.role || 'A';
      var cropId = slot.cropId || '';
      var isFocus = Boolean(slot.isFocus);
      var isGiantFlag = slot.isGiant === false ? false : true;
      var metaKey = role + '|' + cropId + '|' + (isFocus ? '1' : '0') + '|' + (isGiantFlag ? '1' : '0');
      var meta = roleMetaCache[metaKey];

      if (!meta) {
        var crop = cropsMap[cropId] || null;
        var ra = roleMap[role] || null;
        var isDual = Boolean(ra && ra.canSwap && !ra.isEquivSelected && Array.isArray(ra.options) && ra.options.length > 1);
        var escRole = escapeHtml(role);
        var escCropId = escapeHtml(cropId);
        var labelName = isDual
          ? ra.options.map(function (id) { return cropsMap[id] ? cropsMap[id].nameEn : id; }).join(' or ')
          : (crop ? crop.nameEn : cropId);
        var escLabelName = escapeHtml(labelName);
        var slotIconStyle = autoIcons ? (isGiantFlag ? 'giant' : 'normal') : iconStyle;
        var spriteHtml = isDual
          ? renderDualCropBarHtml(ra.options, {
              className: 'mound-dual-bar',
              iconStyle: slotIconStyle,
              sizePx: dualBarSize
            })
          : renderCropImgHtml(cropId, {
              iconStyle: slotIconStyle,
              className: 'mound-sprite',
              sizePx: spriteSize,
              eager: true,
              decorative: true
            });

        var moundClasses =
          'plot-mound role-' + escRole +
          (isFocus ? ' is-focus' : '') +
          (isDense ? ' is-dense' : '') +
          (isDual ? ' is-dual' : '');

        var ariaPrefix = '';
        var ariaSuffix = '';
        var escTipBefore = '';
        var escTipAfter = '';

        if (!isMegaGrid) {
          ariaPrefix = escLabelName + (isFocus ? ', focus crop' : '') + ', role ' + escRole + ', tile ';
          ariaSuffix = ', ' + (isGiantFlag ? 'giant family guaranteed' : 'regular (non-giant) crop');

          var sampleSlot = {
            tile: [0, 0],
            role: role,
            cropId: cropId,
            isFocus: isFocus,
            isGiant: isGiantFlag
          };
          var sampleTip = buildMoundTooltipHtml(sampleSlot, crop, layout, ra);
          var posMarker = '(1, 1)';
          var splitAt = sampleTip.indexOf('<span class="tip-pos-coords">' + posMarker + '</span>');
          if (splitAt !== -1) {
            var coordStart = splitAt + '<span class="tip-pos-coords">'.length;
            var coordEnd = coordStart + posMarker.length;
            escTipBefore = escapeHtml(sampleTip.slice(0, coordStart));
            escTipAfter = escapeHtml(sampleTip.slice(coordEnd));
          } else {
            var metaPosAt = sampleTip.indexOf('Tile ' + posMarker);
            if (metaPosAt !== -1) {
              var mStart = metaPosAt + 'Tile '.length;
              escTipBefore = escapeHtml(sampleTip.slice(0, mStart));
              escTipAfter = escapeHtml(sampleTip.slice(mStart + posMarker.length));
            } else {
              escTipBefore = escapeHtml(sampleTip);
              escTipAfter = '';
            }
          }
        }

        meta = {
          prefixHtml:
            '<div class="' + moundClasses + '" style="left: ',
          attrHtmlMega:
            '%;" tabindex="0" role="img" title="' + escLabelName +
            '" data-role="' + escRole + '" data-crop="' + escCropId + '">',
          ariaPrefix: ariaPrefix,
          ariaSuffix: ariaSuffix,
          escRole: escRole,
          escCropId: escCropId,
          escTipBefore: escTipBefore,
          escTipAfter: escTipAfter,
          tailHtml:
            '<span class="mound-soil-spot" aria-hidden="true"></span>' +
            spriteHtml +
            (!isMegaGrid && isFocus ? '<span class="mound-focus-star" aria-hidden="true"></span>' : '') +
            '</div>'
        };
        roleMetaCache[metaKey] = meta;
      }

      if (isMegaGrid) {
        moundParts[i] =
          meta.prefixHtml + leftPct.toFixed(2) + '%; top: ' + topPct.toFixed(2) +
          meta.attrHtmlMega +
          meta.tailHtml;
      } else {
        var tileCoord = Array.isArray(slot.tile) ? slot.tile : [0, 0];
        var tileCol = (Number(tileCoord[0]) || 0) + 1;
        var tileRow = (Number(tileCoord[1]) || 0) + 1;
        var coordText = meta.escTipAfter ? '(' + tileCol + ', ' + tileRow + ')' : '';

        moundParts[i] =
          meta.prefixHtml + leftPct.toFixed(3) + '%; top: ' + topPct.toFixed(3) + '%;"' +
          ' tabindex="0" role="img"' +
          ' aria-label="' + meta.ariaPrefix + tileCol + ' by ' + tileRow + meta.ariaSuffix + '"' +
          ' data-role="' + meta.escRole + '"' +
          ' data-crop="' + meta.escCropId + '"' +
          ' data-tippy-content="' + meta.escTipBefore + coordText + meta.escTipAfter + '">' +
          meta.tailHtml;
      }
    }

    var boardClass = buildBoardClasses(tileCols, tileRows, spec, isZoomed);
    var boardStyle = ' style="' + buildBoardStyle(tileCols, tileRows, isDense, isZoomed) + '"';

    return (
      '<div class="' + boardClass + '" data-plot-size="' + escapeHtml(plotSize) + '"' + boardStyle + '>' +
      renderTilesLayerHtml(tileCols, tileRows, isMegaGrid) +
      '<div class="soil-mounds-layer">' +
      moundParts.join('') +
      '</div>' +
      '</div>'
    );
  }

  /**
   * Renders a dimmed, desaturated empty square-divided soil silhouette with
   * optional centered UNAVAILABLE stamp so unavailable/empty plot cards stay balanced visually.
   * @param {string} plotSize
   * @param {Object} [options] - { showStamp?: boolean }
   * @returns {string}
   */
  function renderUnavailableSoilSilhouetteHtml(plotSize, options) {
    var spec = getSpecSafe(plotSize);
    var tileCols = Number(spec.cols) || 1;
    var tileRows = Number(spec.rows) || 1;
    var showStamp = !options || options.showStamp !== false;
    var boardClass =
      buildBoardClasses(tileCols, tileRows, spec) +
      ' is-dimmed' +
      (showStamp ? '' : ' is-empty-board');
    var boardStyle = ' style="' + buildBoardStyle(tileCols, tileRows, false) + '"';

    return (
      '<div class="' + boardClass + '" data-plot-size="' + escapeHtml(plotSize) + '"' + boardStyle + ' aria-hidden="true">' +
      renderTilesLayerHtml(tileCols, tileRows) +
      '</div>' +
      (showStamp ? '<div class="unavailable-stamp" aria-hidden="true"><span>UNAVAILABLE</span></div>' : '')
    );
  }

  var SEASON_ICON_PATHS = {
    autumn:
      '<g transform="translate(0 0.4)">' +
      '<path d="M16 2.8l2.1 5.1 3.2-1.4-1 4.5 5.2-1.9-1.5 3.2 4.2 1.5-4.3 3.4 1.7 2.8-5.3-.5-.9 3.6-2.4-1.1V28.4h-2v-6.4l-2.4 1.1-.9-3.6-5.3.5 1.7-2.8-4.3-3.4 4.2-1.5-1.5-3.2 5.2 1.9-1-4.5 3.2 1.4z" fill="currentColor" stroke="rgba(11,9,7,0.68)" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M16 8.8v13.2M16 14.2l4.5-2.6M16 14.2l-4.5-2.6M16 18.2l4.6-1M16 18.2l-4.6-1" fill="none" stroke="rgba(11,9,7,0.58)" stroke-width="1.15" stroke-linecap="round"/>' +
      '</g>',
    winter:
      '<g fill="none" stroke="rgba(11,9,7,0.62)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M16 3v26M4.74 9.5l22.52 13M27.26 9.5l-22.52 13"/>' +
      '<path d="M12.8 6.4l3.2 3.2 3.2-3.2M12.8 25.6l3.2-3.2 3.2 3.2M6.1 13.8l4.1-1.1-1.1-4.1M23.1 23.4l-1.1-4.1 4.1-1.1M25.9 13.8l-4.1-1.1 1.1-4.1M8.9 23.4l1.1-4.1-4.1-1.1"/>' +
      '</g>' +
      '<g fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M16 3v26M4.74 9.5l22.52 13M27.26 9.5l-22.52 13"/>' +
      '<path d="M12.8 6.4l3.2 3.2 3.2-3.2M12.8 25.6l3.2-3.2 3.2 3.2M6.1 13.8l4.1-1.1-1.1-4.1M23.1 23.4l-1.1-4.1 4.1-1.1M25.9 13.8l-4.1-1.1 1.1-4.1M8.9 23.4l1.1-4.1-4.1-1.1"/>' +
      '</g>',
    spring:
      '<g transform="translate(0 0.94)">' +
      '<g fill="currentColor" stroke="rgba(11,9,7,0.62)" stroke-width="1.15" stroke-linejoin="round">' +
      '<ellipse cx="16" cy="8.6" rx="4.2" ry="5.7"/>' +
      '<ellipse cx="16" cy="8.6" rx="4.2" ry="5.7" transform="rotate(72 16 16)"/>' +
      '<ellipse cx="16" cy="8.6" rx="4.2" ry="5.7" transform="rotate(144 16 16)"/>' +
      '<ellipse cx="16" cy="8.6" rx="4.2" ry="5.7" transform="rotate(216 16 16)"/>' +
      '<ellipse cx="16" cy="8.6" rx="4.2" ry="5.7" transform="rotate(288 16 16)"/>' +
      '</g>' +
      '<circle cx="16" cy="16" r="3.45" fill="#F2E7D3" stroke="rgba(11,9,7,0.7)" stroke-width="1.2"/>' +
      '</g>',
    summer:
      '<g stroke="rgba(11,9,7,0.6)" stroke-width="4.2" stroke-linecap="round">' +
      '<path d="M16 3.5v3.1M16 25.4v3.1M3.5 16h3.1M25.4 16h3.1M7.16 7.16l2.2 2.2M22.64 22.64l2.2 2.2M24.84 7.16l-2.2 2.2M9.36 22.64l-2.2 2.2"/>' +
      '</g>' +
      '<g stroke="currentColor" stroke-width="2.45" stroke-linecap="round">' +
      '<path d="M16 3.5v3.1M16 25.4v3.1M3.5 16h3.1M25.4 16h3.1M7.16 7.16l2.2 2.2M22.64 22.64l2.2 2.2M24.84 7.16l-2.2 2.2M9.36 22.64l-2.2 2.2"/>' +
      '</g>' +
      '<circle cx="16" cy="16" r="6.4" fill="currentColor" stroke="rgba(11,9,7,0.68)" stroke-width="1.2"/>' +
      '<path d="M16 12.1c2.2 0 3.7 1.6 3.7 3.7 0 2.2-1.8 3.9-4 3.9-1.9 0-3.3-1.2-3.3-2.9 0-1.3 1-2.3 2.3-2.3 1 0 1.8.7 1.8 1.6 0 .7-.5 1.2-1.2 1.2" fill="none" stroke="rgba(11,9,7,0.62)" stroke-width="1.35" stroke-linecap="round"/>'
  };

  /**
   * Renders a crisp color-matched inline SVG medallion icon for a DST season.
   * Uses currentColor so CSS controls the exact season color without invert filters.
   * @param {'autumn'|'winter'|'spring'|'summer'} seasonId
   * @param {Object} [options] - { className?: string, sizePx?: number }
   * @returns {string}
   */
  function renderSeasonIconHtml(seasonId, options) {
    var opts = options || {};
    var body = SEASON_ICON_PATHS[seasonId];
    if (!body) {
      var season = DSTFarm.SEASONS && DSTFarm.SEASONS[seasonId];
      return renderAssetImgHtml(season ? season.iconUrl : '', {
        alt: '',
        className: opts.className || 'season-btn-icon',
        sizePx: opts.sizePx || 34,
        mono: (season && season.fallbackGlyph) || String(seasonId || '?').slice(0, 2).toUpperCase(),
        color: (season && season.color) || DEFAULT_FALLBACK_COLOR,
        eager: true,
        decorative: true
      });
    }
    var className = opts.className ? String(opts.className) : 'season-btn-icon';
    var sizePx = Number(opts.sizePx) > 0 ? Math.round(Number(opts.sizePx)) : 34;
    return (
      '<span class="' + escapeHtml(className) + ' is-' + escapeHtml(seasonId) + '" aria-hidden="true">' +
      '<svg class="season-svg-glyph" viewBox="-6 -6 44 44" preserveAspectRatio="xMidYMid meet" width="' + sizePx + '" height="' + sizePx + '" focusable="false" aria-hidden="true">' +
      body +
      '</svg>' +
      '</span>'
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
    renderSeasonIconHtml: renderSeasonIconHtml,
    renderTopViewPlotHtml: renderTopViewPlotHtml,
    renderUnavailableSoilSilhouetteHtml: renderUnavailableSoilSilhouetteHtml
  };
})(window.DSTFarm = window.DSTFarm || {});
