/* ============================================
   BuildSheet — Reusable DOM Builders
   Build cards, stat bars, spec chips,
   mod list, add card
   ============================================ */

window.BuildSheet = window.BuildSheet || {};
window.BuildSheet.Components = (function () {
  'use strict';

  /* ---- Helpers ---- */

  /**
   * Create an element with optional classes, attributes, and text.
   */
  function _el(tag, classNames, attrs, text) {
    var el = document.createElement(tag);
    if (classNames) {
      (Array.isArray(classNames) ? classNames : [classNames]).forEach(function (c) {
        if (c) el.classList.add(c);
      });
    }
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined && text !== null) {
      el.textContent = text;
    }
    return el;
  }

  /**
   * Normalise spec numbers from multiple data shapes.
   */
  function _getSpecs(car) {
    return car.specNumbers || car.specs || {};
  }

  /**
   * Format a view count (e.g. 1234 -> "1.2k").
   */
  function _formatViews(n) {
    if (!n && n !== 0) return '0';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  /**
   * Get initials from a car name (first two words' first letters).
   */
  function _initials(name) {
    if (!name) return '?';
    var parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }

  /* ==================================================
     createBuildCard
     ================================================== */

  /**
   * Build a card DOM element matching the pinkslips layout.
   *
   * @param {Object} car — car data object
   * @param {Object} [options]
   * @param {boolean} [options.showBadge=true]
   * @param {string|null} [options.badgeType=null] — force 'featured'|'trending'|'new'
   * @param {boolean} [options.showActions=false]
   * @param {Function} [options.onEdit]
   * @param {Function} [options.onDelete]
   * @returns {HTMLElement}
   */
  function createBuildCard(car, options) {
    options = options || {};
    var showBadge = options.showBadge !== false;
    var badgeType = options.badgeType || null;
    var showActions = !!options.showActions;

    var card = _el('div', 'build-card');
    card.setAttribute('data-id', car.id);

    /* ---- Image wrapper ---- */
    var imgWrap = _el('div', 'build-card__image-wrap');

    // Main image or placeholder
    var coverUrl = car.coverImage || (car.gallery && car.gallery.length ? car.gallery[0] : null);
    if (coverUrl) {
      var img = _el('img', 'build-card__image');
      img.src = coverUrl;
      img.alt = car.nickname || car.name || 'Build photo';
      img.loading = 'lazy';
      imgWrap.appendChild(img);
    } else {
      var displayName = car.nickname || (car.make + ' ' + car.model) || car.name || '';
      var ph = _el('div', 'build-card__placeholder', null, _initials(displayName));
      imgWrap.appendChild(ph);
    }

    // Badges
    if (showBadge) {
      var badges = _determineBadges(car, badgeType);
      if (badges.length) {
        var badgeWrap = _el('div', 'build-card__badges');
        badges.forEach(function (b) {
          var pill = _el('span', ['build-card__badge', 'build-card__badge--' + b.type], null, b.label);
          badgeWrap.appendChild(pill);
        });
        imgWrap.appendChild(badgeWrap);
      }
    }

    // Photo count
    var photoCount = car.gallery ? car.gallery.length : 0;
    if (photoCount > 0) {
      var pcBadge = _el('span', 'build-card__photo-count');
      pcBadge.innerHTML = '\uD83D\uDCF7 ' + photoCount; // camera emoji
      imgWrap.appendChild(pcBadge);
    }

    // Action buttons (edit / delete)
    if (showActions) {
      var actionsWrap = _el('div', 'build-card__actions');

      if (typeof options.onEdit === 'function') {
        var editBtn = _el('button', ['build-card__action-btn'], { title: 'Edit' });
        editBtn.innerHTML = '\u270E'; // pencil
        editBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          options.onEdit(car);
        });
        actionsWrap.appendChild(editBtn);
      }

      if (typeof options.onDelete === 'function') {
        var delBtn = _el('button', ['build-card__action-btn', 'build-card__action-btn--delete'], { title: 'Delete' });
        delBtn.innerHTML = '\uD83D\uDDD1'; // wastebasket
        delBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          options.onDelete(car);
        });
        actionsWrap.appendChild(delBtn);
      }

      imgWrap.appendChild(actionsWrap);
    }

    card.appendChild(imgWrap);

    /* ---- Card body ---- */
    var body = _el('div', 'build-card__body');

    // Car name
    var name = _el('div', 'build-card__name', null, car.nickname || car.name || 'Untitled Build');
    body.appendChild(name);

    // Owner row
    var ownerRow = _el('div', 'build-card__owner');
    var avatar = _el('div', 'build-card__avatar');
    if (car.ownerAvatar) {
      var avImg = _el('img');
      avImg.src = car.ownerAvatar;
      avImg.alt = '';
      avatar.appendChild(avImg);
    } else {
      avatar.textContent = car.ownerName ? car.ownerName[0].toUpperCase() : '?';
    }
    ownerRow.appendChild(avatar);

    var username = _el('span', 'build-card__username', null, '@' + (car.ownerName || 'unknown'));
    ownerRow.appendChild(username);
    body.appendChild(ownerRow);

    // Footer: views + CTA
    var footer = _el('div', 'build-card__footer');

    var views = _el('span', 'build-card__views');
    views.innerHTML = '\uD83D\uDC41 ' + _formatViews(car.views || 0); // eye emoji
    footer.appendChild(views);

    var cta = _el('span', 'build-card__cta');
    cta.textContent = 'View Build \u2192';
    footer.appendChild(cta);

    body.appendChild(footer);
    card.appendChild(body);

    /* ---- Click handler — navigate to build ---- */
    card.addEventListener('click', function () {
      window.location.hash = '#build/' + car.id;
    });

    return card;
  }

  /**
   * Determine which badges to show on a card.
   */
  function _determineBadges(car, forcedType) {
    var badges = [];

    if (forcedType) {
      var labelMap = { featured: 'Featured', trending: 'Trending', new: 'New' };
      badges.push({ type: forcedType, label: labelMap[forcedType] || forcedType });
      return badges;
    }

    if (car.featured)  badges.push({ type: 'featured', label: 'Featured' });
    if (car.trending)  badges.push({ type: 'trending', label: 'Trending' });
    if (car.isNew)     badges.push({ type: 'new',      label: 'New' });

    return badges;
  }

  /* ==================================================
     createStatBar
     ================================================== */

  /**
   * Single stat bar (POWER, TORQUE, etc.).
   *
   * @param {string} label     — display label (e.g. "POWER")
   * @param {number} value     — percentage 0-100 for bar width
   * @param {string|number} specNumber — display number (e.g. "450")
   * @param {string} specUnit  — unit suffix (e.g. "hp")
   * @param {string} gradientVar — CSS class suffix (power|torque|weight|handling|style)
   * @returns {HTMLElement}
   */
  function createStatBar(label, value, specNumber, specUnit, gradientVar) {
    var wrap = _el('div', 'stat-bar');

    var header = _el('div', 'stat-bar__header');
    var lbl = _el('span', 'stat-bar__label', null, label);
    var val = _el('span', 'stat-bar__value', null, specNumber + (specUnit ? ' ' + specUnit : ''));
    header.appendChild(lbl);
    header.appendChild(val);
    wrap.appendChild(header);

    var track = _el('div', 'stat-bar__track');
    var fill = _el('div', ['stat-bar__fill', 'stat-bar__fill--' + gradientVar]);
    fill.style.setProperty('--target-width', Math.min(100, Math.max(0, value)) + '%');
    track.appendChild(fill);
    wrap.appendChild(track);

    return wrap;
  }

  /* ==================================================
     createStatBars
     ================================================== */

  /**
   * All 5 stat bars for a car.
   *
   * @param {Object} car
   * @returns {HTMLElement}
   */
  function createStatBars(car) {
    var specs = _getSpecs(car);
    var container = _el('div', 'stat-bars');

    var defs = [
      { key: 'power',    label: 'POWER',    unit: 'hp',    gradient: 'power',    max: 1200 },
      { key: 'torque',   label: 'TORQUE',   unit: 'lb-ft', gradient: 'torque',   max: 1000 },
      { key: 'weight',   label: 'WEIGHT',   unit: 'lbs',   gradient: 'weight',   max: 5000 },
      { key: 'handling', label: 'HANDLING',  unit: '/10',   gradient: 'handling', max: 10 },
      { key: 'style',    label: 'STYLE',    unit: '/10',   gradient: 'style',    max: 10 }
    ];

    defs.forEach(function (d) {
      var raw = specs[d.key];
      if (raw === undefined || raw === null) return;
      var num = parseFloat(raw) || 0;
      var pct = (num / d.max) * 100;
      // For weight, invert: lighter is better
      if (d.key === 'weight') {
        pct = Math.max(0, 100 - pct);
      }
      var bar = createStatBar(d.label, pct, raw, d.unit, d.gradient);
      container.appendChild(bar);
    });

    return container;
  }

  /**
   * Trigger stat-bar fill animations (add class to each bar).
   *
   * @param {HTMLElement} container — the .stat-bars element
   */
  function animateStatBars(container) {
    var bars = container.querySelectorAll('.stat-bar');
    bars.forEach(function (bar) {
      bar.classList.add('stat-bar--animate');
    });
  }

  /* ==================================================
     createSpecChips
     ================================================== */

  /**
   * Spec chip pills for drivetrain, transmission, 0-60.
   *
   * @param {Object} car
   * @returns {HTMLElement}
   */
  function createSpecChips(car) {
    var specs = _getSpecs(car);
    var container = _el('div', 'spec-chips');

    var chipDefs = [
      { key: 'drivetrain',   label: 'DRIVETRAIN' },
      { key: 'transmission', label: 'TRANSMISSION' },
      { key: 'zeroToSixty',  label: '0-60' }
    ];

    chipDefs.forEach(function (d) {
      var val = specs[d.key];
      if (val === undefined || val === null) return;

      var chip = _el('div', 'spec-chip');

      var lbl = _el('div', 'spec-chip__label', null, d.label);
      chip.appendChild(lbl);

      var display = d.key === 'zeroToSixty' ? val + 's' : String(val);
      var v = _el('div', 'spec-chip__value', null, display);
      chip.appendChild(v);

      container.appendChild(chip);
    });

    return container;
  }

  /* ==================================================
     createModList
     ================================================== */

  /**
   * Collapsible accordion grouped by category.
   *
   * @param {Object} mods — { "Engine": [ { name, brand }, ... ], ... }
   * @returns {HTMLElement}
   */
  function createModList(mods) {
    var container = _el('div', 'mod-list');
    if (!mods || typeof mods !== 'object') return container;

    var categories = Object.keys(mods);
    categories.forEach(function (catName) {
      var items = mods[catName];
      if (!Array.isArray(items) || !items.length) return;

      // Category header
      var header = _el('div', 'mod-list__category');

      var catLabel = _el('span', 'mod-list__category-name', null, catName);
      header.appendChild(catLabel);

      var right = _el('span', 'mod-list__category-right');

      var count = _el('span', 'mod-list__count', null, String(items.length));
      right.appendChild(count);

      var chevron = _el('span', 'mod-list__chevron', null, '\u25BE'); // down triangle
      right.appendChild(chevron);

      header.appendChild(right);
      container.appendChild(header);

      // Items container (collapsed)
      var itemsWrap = _el('div', 'mod-list__items');

      items.forEach(function (mod) {
        var row = _el('div', 'mod-list__item');

        var modName = _el('span', 'mod-list__item-name', null, mod.name || 'Unknown Mod');
        row.appendChild(modName);

        if (mod.brand) {
          var brand = _el('span', 'mod-list__item-brand', null, mod.brand);
          row.appendChild(brand);
        }

        itemsWrap.appendChild(row);
      });

      container.appendChild(itemsWrap);

      // Toggle behavior
      header.addEventListener('click', function () {
        var isOpen = header.classList.contains('mod-list__category--open');
        if (isOpen) {
          header.classList.remove('mod-list__category--open');
          itemsWrap.classList.remove('mod-list__items--open');
        } else {
          header.classList.add('mod-list__category--open');
          itemsWrap.classList.add('mod-list__items--open');
        }
      });
    });

    return container;
  }

  /* ==================================================
     createAddCard
     ================================================== */

  /**
   * Dashed "Add New Build" placeholder card.
   *
   * @returns {HTMLElement}
   */
  function createAddCard() {
    var card = _el('div', 'build-card--add');

    var icon = _el('span', 'build-card--add__icon', null, '+');
    card.appendChild(icon);

    var label = _el('span', 'build-card--add__label', null, 'Add New Build');
    card.appendChild(label);

    card.addEventListener('click', function () {
      window.location.hash = '#editor/new';
    });

    return card;
  }

  /* ---- Public API ---- */
  return {
    createBuildCard:  createBuildCard,
    createStatBar:    createStatBar,
    createStatBars:   createStatBars,
    animateStatBars:  animateStatBars,
    createSpecChips:  createSpecChips,
    createModList:    createModList,
    createAddCard:    createAddCard,
    _getSpecs:        _getSpecs
  };

})();
