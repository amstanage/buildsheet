/* ============================================
   BuildSheet — Build Page View
   Individual car build profile page with hero,
   specs, stat bars, and modifications list.
   ============================================ */
window.BuildSheet = window.BuildSheet || {};
window.BuildSheet.Views = window.BuildSheet.Views || {};

BuildSheet.Views.Build = (function () {
  'use strict';

  var Data = null;
  var Components = null;

  function _ensureRefs() {
    Data = BuildSheet.Data;
    Components = BuildSheet.Components;
  }

  /* ---- Inject scoped styles once ---- */
  function _injectStyles() {
    if (document.getElementById('build-page-styles')) return;

    var style = document.createElement('style');
    style.id = 'build-page-styles';
    style.textContent = [
      '.build-page {',
      '  padding-top: calc(var(--nav-height) + 24px);',
      '  padding-bottom: 60px;',
      '}',

      '.build-page__back {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-family: var(--font-body);',
      '  font-size: 13px;',
      '  font-weight: 500;',
      '  color: var(--text-secondary);',
      '  padding: 8px 16px;',
      '  border-radius: 20px;',
      '  background: var(--glass-bg);',
      '  border: 1px solid var(--glass-border);',
      '  backdrop-filter: var(--glass-blur);',
      '  -webkit-backdrop-filter: var(--glass-blur);',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '  margin-bottom: 20px;',
      '  position: sticky;',
      '  top: calc(var(--nav-height) + 12px);',
      '  z-index: 10;',
      '}',
      '.build-page__back:hover {',
      '  color: var(--text-primary);',
      '  border-color: var(--border-medium);',
      '}',

      '.build-page__hero {',
      '  width: 100%;',
      '  aspect-ratio: 21 / 9;',
      '  border-radius: var(--radius-lg);',
      '  overflow: hidden;',
      '  margin-bottom: 24px;',
      '  position: relative;',
      '}',

      '.build-page__hero-placeholder {',
      '  width: 100%;',
      '  height: 100%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  background: linear-gradient(135deg, var(--bg-card) 0%, var(--bg-surface) 50%, rgba(0, 200, 255, 0.08) 100%);',
      '  font-family: var(--font-display);',
      '  font-size: 72px;',
      '  font-weight: 700;',
      '  color: var(--text-dim);',
      '  letter-spacing: 6px;',
      '  text-transform: uppercase;',
      '}',

      '.build-page__hero-image {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '}',

      '.build-page__header {',
      '  margin-bottom: 8px;',
      '}',

      '.build-page__title-row {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 14px;',
      '  flex-wrap: wrap;',
      '}',

      '.build-page__name {',
      '  font-family: var(--font-display);',
      '  font-size: 32px;',
      '  font-weight: 700;',
      '  color: var(--text-primary);',
      '  line-height: 1.2;',
      '}',

      '.build-page__badge {',
      '  font-family: var(--font-body);',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  padding: 5px 14px;',
      '  border-radius: 20px;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.5px;',
      '  white-space: nowrap;',
      '}',
      '.build-page__badge--complete {',
      '  background: rgba(0, 230, 118, 0.15);',
      '  color: var(--badge-new);',
      '}',
      '.build-page__badge--in-progress {',
      '  background: rgba(255, 140, 66, 0.15);',
      '  color: var(--badge-trending);',
      '}',
      '.build-page__badge--planned {',
      '  background: rgba(0, 200, 255, 0.15);',
      '  color: var(--accent);',
      '}',

      '.build-page__model {',
      '  font-family: var(--font-body);',
      '  font-size: 16px;',
      '  color: var(--text-secondary);',
      '  margin-top: 6px;',
      '}',

      '.build-page__tagline {',
      '  font-family: var(--font-body);',
      '  font-size: 15px;',
      '  color: var(--text-dim);',
      '  font-style: italic;',
      '  margin-top: 4px;',
      '}',

      '.build-page__owner {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 12px;',
      '  background: var(--glass-bg);',
      '  border: 1px solid var(--glass-border);',
      '  backdrop-filter: var(--glass-blur);',
      '  -webkit-backdrop-filter: var(--glass-blur);',
      '  padding: 14px 20px;',
      '  border-radius: var(--radius-md);',
      '  margin-top: 20px;',
      '}',

      '.build-page__owner-avatar {',
      '  width: 36px;',
      '  height: 36px;',
      '  border-radius: 50%;',
      '  background: var(--bg-surface);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-family: var(--font-display);',
      '  font-size: 15px;',
      '  font-weight: 700;',
      '  color: var(--accent);',
      '  flex-shrink: 0;',
      '}',

      '.build-page__owner-name {',
      '  font-family: var(--font-body);',
      '  font-size: 14px;',
      '  font-weight: 600;',
      '  color: var(--text-primary);',
      '}',

      '.build-page__owner-handle {',
      '  font-family: var(--font-mono);',
      '  font-size: 13px;',
      '  color: var(--text-secondary);',
      '  margin-left: 6px;',
      '}',

      '.build-page__views {',
      '  margin-left: auto;',
      '  font-family: var(--font-mono);',
      '  font-size: 13px;',
      '  color: var(--text-dim);',
      '}',

      '.build-page__grid {',
      '  display: grid;',
      '  grid-template-columns: 1fr 1fr;',
      '  gap: 32px;',
      '  margin-top: 32px;',
      '}',

      '@media (max-width: 768px) {',
      '  .build-page__grid {',
      '    grid-template-columns: 1fr;',
      '  }',
      '  .build-page__name {',
      '    font-size: 24px;',
      '  }',
      '  .build-page__hero-placeholder {',
      '    font-size: 48px;',
      '  }',
      '}',

      '.build-page__section-title {',
      '  font-family: var(--font-display);',
      '  font-size: 14px;',
      '  font-weight: 700;',
      '  letter-spacing: 2px;',
      '  color: var(--text-secondary);',
      '  text-transform: uppercase;',
      '  margin-bottom: 16px;',
      '}',

      '.build-page__specs-section .spec-chips {',
      '  margin-bottom: 20px;',
      '}',

      ''
    ].join('\n');

    document.head.appendChild(style);
  }

  /* ---- Main render ---- */
  function render(carId) {
    _ensureRefs();
    _injectStyles();

    var container = document.getElementById('view-build');
    if (!container) return;
    container.innerHTML = '';

    if (!carId) {
      container.innerHTML = '<div class="build-page"><div class="container"><p style="color:var(--text-secondary);padding-top:120px;">Build not found.</p></div></div>';
      return;
    }

    Data.getCarById(carId).then(function (car) {
      if (!car) {
        container.innerHTML = '<div class="build-page"><div class="container"><p style="color:var(--text-secondary);padding-top:120px;">Build not found.</p></div></div>';
        return;
      }

      return Data.getUserById(car.ownerId).then(function (owner) {
        _renderBuildPage(container, car, owner);
      });
    });
  }

  /* ---- Build the page DOM ---- */
  function _renderBuildPage(container, car, owner) {
    var page = document.createElement('div');
    page.className = 'build-page';

    var inner = document.createElement('div');
    inner.className = 'container';

    /* ---- Back button ---- */
    var backBtn = document.createElement('button');
    backBtn.className = 'build-page__back';
    backBtn.innerHTML = '\u2190 Back';
    backBtn.addEventListener('click', function () {
      window.history.back();
    });
    inner.appendChild(backBtn);

    /* ---- Hero ---- */
    var hero = document.createElement('div');
    hero.className = 'build-page__hero animate-fade-in-scale';

    var heroUrl = car.heroImage || (car.gallery && car.gallery.length ? car.gallery[0] : null);
    if (heroUrl) {
      var img = document.createElement('img');
      img.className = 'build-page__hero-image';
      img.src = heroUrl;
      img.alt = car.nickname || car.name || 'Build hero';
      hero.appendChild(img);
    } else {
      var ph = document.createElement('div');
      ph.className = 'build-page__hero-placeholder';
      ph.textContent = _initials(car.nickname || car.name || (car.make + ' ' + car.model));
      hero.appendChild(ph);
    }
    inner.appendChild(hero);

    /* ---- Header ---- */
    var header = document.createElement('div');
    header.className = 'build-page__header animate-in';
    header.style.setProperty('--delay', '100ms');

    // Title row
    var titleRow = document.createElement('div');
    titleRow.className = 'build-page__title-row';

    var nameEl = document.createElement('h1');
    nameEl.className = 'build-page__name';
    nameEl.textContent = car.nickname || car.name || 'Untitled Build';
    titleRow.appendChild(nameEl);

    if (car.status) {
      var badge = document.createElement('div');
      badge.className = 'build-page__badge build-page__badge--' + car.status;
      badge.textContent = _formatStatus(car.status);
      titleRow.appendChild(badge);
    }

    header.appendChild(titleRow);

    // Model line
    var modelLine = document.createElement('p');
    modelLine.className = 'build-page__model';
    modelLine.textContent = [car.year, car.make, car.model, car.trim].filter(Boolean).join(' ');
    header.appendChild(modelLine);

    // Tagline
    if (car.tagline) {
      var tagline = document.createElement('p');
      tagline.className = 'build-page__tagline';
      tagline.textContent = car.tagline;
      header.appendChild(tagline);
    }

    // Owner bar
    if (owner) {
      var ownerBar = document.createElement('div');
      ownerBar.className = 'build-page__owner';

      var ownerAvatar = document.createElement('div');
      ownerAvatar.className = 'build-page__owner-avatar';
      ownerAvatar.textContent = (owner.displayName || owner.username || '?').charAt(0).toUpperCase();
      ownerBar.appendChild(ownerAvatar);

      var ownerInfo = document.createElement('div');

      var ownerName = document.createElement('span');
      ownerName.className = 'build-page__owner-name';
      ownerName.textContent = owner.displayName || owner.username;
      ownerInfo.appendChild(ownerName);

      var ownerHandle = document.createElement('span');
      ownerHandle.className = 'build-page__owner-handle';
      ownerHandle.textContent = '@' + owner.username;
      ownerInfo.appendChild(ownerHandle);

      ownerBar.appendChild(ownerInfo);

      var viewsEl = document.createElement('div');
      viewsEl.className = 'build-page__views';
      viewsEl.textContent = '\uD83D\uDC41 ' + _formatViews(car.views || 0) + ' views';
      ownerBar.appendChild(viewsEl);

      header.appendChild(ownerBar);
    }

    inner.appendChild(header);

    /* ---- Grid: Specs + Mods ---- */
    var grid = document.createElement('div');
    grid.className = 'build-page__grid';

    // Specs section
    var specsSection = document.createElement('div');
    specsSection.className = 'build-page__specs-section animate-in';
    specsSection.style.setProperty('--delay', '200ms');

    var specsTitle = document.createElement('h2');
    specsTitle.className = 'build-page__section-title';
    specsTitle.textContent = 'SPECIFICATIONS';
    specsSection.appendChild(specsTitle);

    // Spec chips
    var specs = car.specs || {};
    if (specs.drivetrain || specs.transmission || specs.zeroToSixty) {
      var chips = Components.createSpecChips(car);
      specsSection.appendChild(chips);
    }

    // Stat bars — map car.stats to the shape createStatBars expects
    if (car.stats) {
      var statData = {
        specNumbers: {
          power: car.stats.horsepower != null ? car.stats.horsepower : undefined,
          torque: car.stats.torque != null ? car.stats.torque : undefined,
          weight: car.stats.weight != null ? car.stats.weight : undefined,
          handling: car.stats.handling != null ? car.stats.handling : undefined,
          style: car.stats.style != null ? car.stats.style : undefined
        }
      };
      var bars = Components.createStatBars(statData);
      bars.id = 'build-stat-bars';
      specsSection.appendChild(bars);
    }

    grid.appendChild(specsSection);

    // Mods section
    var modsSection = document.createElement('div');
    modsSection.className = 'build-page__mods-section animate-in';
    modsSection.style.setProperty('--delay', '300ms');

    var modsTitle = document.createElement('h2');
    modsTitle.className = 'build-page__section-title';
    modsTitle.textContent = 'MODIFICATIONS';
    modsSection.appendChild(modsTitle);

    if (car.mods && typeof car.mods === 'object') {
      // Convert array-style mods to component format { category: [ { name }, ... ] }
      var modData = {};
      var modKeys = Object.keys(car.mods);
      modKeys.forEach(function (key) {
        var items = car.mods[key];
        var categoryName = key.charAt(0).toUpperCase() + key.slice(1);
        if (Array.isArray(items)) {
          modData[categoryName] = items.map(function (item) {
            if (typeof item === 'string') {
              return { name: item };
            }
            return item;
          });
        }
      });
      var modList = Components.createModList(modData);
      modsSection.appendChild(modList);
    }

    grid.appendChild(modsSection);
    inner.appendChild(grid);

    page.appendChild(inner);
    container.appendChild(page);

    // Animate stat bars after a short delay
    setTimeout(function () {
      var barsContainer = document.getElementById('build-stat-bars');
      if (barsContainer) {
        Components.animateStatBars(barsContainer);
      }
    }, 500);
  }

  /* ---- Helpers ---- */
  function _initials(name) {
    if (!name) return '?';
    var parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }

  function _formatViews(n) {
    if (!n && n !== 0) return '0';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  function _formatStatus(status) {
    switch (status) {
      case 'complete': return 'COMPLETE';
      case 'in-progress': return 'IN PROGRESS';
      case 'planned': return 'PLANNED';
      default: return status.toUpperCase();
    }
  }

  /* ---- Public API ---- */
  return {
    render: render
  };
})();
