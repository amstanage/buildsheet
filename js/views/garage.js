/* ============================================
   BuildSheet — Garage View
   User's personal garage showing their builds,
   profile info, and build management actions.
   ============================================ */
window.BuildSheet = window.BuildSheet || {};
window.BuildSheet.Views = window.BuildSheet.Views || {};

BuildSheet.Views.Garage = (function () {
  'use strict';

  var Data = null;
  var Components = null;

  function _ensureRefs() {
    Data = BuildSheet.Data;
    Components = BuildSheet.Components;
  }

  /* ---- Inject scoped styles once ---- */
  function _injectStyles() {
    if (document.getElementById('garage-page-styles')) return;

    var style = document.createElement('style');
    style.id = 'garage-page-styles';
    style.textContent = [
      '.garage-page {',
      '  padding-top: calc(var(--nav-height) + 32px);',
      '  padding-bottom: 60px;',
      '}',

      /* ---- Header panel ---- */
      '.garage-page__header {',
      '  position: relative;',
      '  background: var(--glass-bg);',
      '  border: 1px solid var(--glass-border);',
      '  backdrop-filter: var(--glass-blur);',
      '  -webkit-backdrop-filter: var(--glass-blur);',
      '  border-radius: var(--radius-lg);',
      '  padding: 32px;',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 24px;',
      '  margin-bottom: 32px;',
      '  overflow: hidden;',
      '}',

      /* Cyan top glow line */
      '.garage-page__header::before {',
      '  content: "";',
      '  position: absolute;',
      '  top: 0;',
      '  left: 0;',
      '  right: 0;',
      '  height: 2px;',
      '  background: linear-gradient(90deg, transparent, var(--accent), transparent);',
      '  opacity: 0.6;',
      '}',

      '.garage-page__avatar {',
      '  width: 80px;',
      '  height: 80px;',
      '  border-radius: 50%;',
      '  background: var(--bg-surface);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-family: var(--font-display);',
      '  font-size: 32px;',
      '  font-weight: 700;',
      '  color: var(--accent);',
      '  flex-shrink: 0;',
      '}',

      '.garage-page__info {',
      '  flex: 1;',
      '  min-width: 0;',
      '}',

      '.garage-page__name {',
      '  font-family: var(--font-display);',
      '  font-size: 24px;',
      '  font-weight: 700;',
      '  color: var(--text-primary);',
      '  line-height: 1.2;',
      '  margin: 0;',
      '}',

      '.garage-page__handle {',
      '  font-family: var(--font-mono);',
      '  font-size: 14px;',
      '  color: var(--accent);',
      '  display: block;',
      '  margin-top: 2px;',
      '}',

      '.garage-page__bio {',
      '  font-family: var(--font-body);',
      '  font-size: 14px;',
      '  color: var(--text-secondary);',
      '  line-height: 1.5;',
      '  margin-top: 6px;',
      '}',

      '.garage-page__location {',
      '  font-family: var(--font-body);',
      '  font-size: 13px;',
      '  color: var(--text-dim);',
      '  margin-top: 4px;',
      '}',

      '.garage-page__stats {',
      '  border-left: 1px solid var(--border-subtle);',
      '  padding-left: 24px;',
      '  flex-shrink: 0;',
      '}',

      '.garage-page__stat {',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '}',

      '.garage-page__stat-value {',
      '  font-family: var(--font-display);',
      '  font-size: 36px;',
      '  font-weight: 900;',
      '  color: var(--text-primary);',
      '  line-height: 1;',
      '}',

      '.garage-page__stat-label {',
      '  font-family: var(--font-body);',
      '  font-size: 11px;',
      '  font-weight: 500;',
      '  color: var(--text-dim);',
      '  text-transform: uppercase;',
      '  letter-spacing: 2px;',
      '  margin-top: 4px;',
      '}',

      /* Responsive */
      '@media (max-width: 768px) {',
      '  .garage-page__header {',
      '    flex-direction: column;',
      '    text-align: center;',
      '  }',
      '  .garage-page__stats {',
      '    border-left: none;',
      '    border-top: 1px solid var(--border-subtle);',
      '    padding-left: 0;',
      '    padding-top: 16px;',
      '  }',
      '}',

      ''
    ].join('\n');

    document.head.appendChild(style);
  }

  /* ---- Main render ---- */
  function render() {
    _ensureRefs();
    _injectStyles();

    var container = document.getElementById('view-garage');
    if (!container) return;
    container.innerHTML = '';

    Data.getCurrentUser().then(function (user) {
      if (!user) {
        container.innerHTML = '<div class="garage-page"><div class="container"><p style="color:var(--text-secondary);padding-top:120px;">No user found. Try reloading.</p></div></div>';
        return;
      }

      return Data.getCarsByUser(user.id).then(function (cars) {
        _renderGaragePage(container, user, cars);
      });
    });
  }

  /* ---- Build the page DOM ---- */
  function _renderGaragePage(container, user, cars) {
    var page = document.createElement('div');
    page.className = 'garage-page';

    var inner = document.createElement('div');
    inner.className = 'container';

    /* ---- User header ---- */
    var header = document.createElement('div');
    header.className = 'garage-page__header animate-fade-in-scale';

    // Avatar
    var avatar = document.createElement('div');
    avatar.className = 'garage-page__avatar';
    avatar.textContent = (user.displayName || user.username || '?').charAt(0).toUpperCase();
    header.appendChild(avatar);

    // Info
    var info = document.createElement('div');
    info.className = 'garage-page__info';

    var name = document.createElement('h1');
    name.className = 'garage-page__name';
    name.textContent = user.displayName || user.username;
    info.appendChild(name);

    var handle = document.createElement('p');
    handle.className = 'garage-page__handle';
    handle.textContent = '@' + user.username;
    info.appendChild(handle);

    if (user.bio) {
      var bio = document.createElement('p');
      bio.className = 'garage-page__bio';
      bio.textContent = user.bio;
      info.appendChild(bio);
    }

    if (user.location) {
      var location = document.createElement('p');
      location.className = 'garage-page__location';
      location.textContent = user.location;
      info.appendChild(location);
    }

    header.appendChild(info);

    // Stats
    var stats = document.createElement('div');
    stats.className = 'garage-page__stats';

    var stat = document.createElement('div');
    stat.className = 'garage-page__stat';

    var statVal = document.createElement('span');
    statVal.className = 'garage-page__stat-value';
    statVal.textContent = String(cars.length);
    stat.appendChild(statVal);

    var statLabel = document.createElement('span');
    statLabel.className = 'garage-page__stat-label';
    statLabel.textContent = 'Builds';
    stat.appendChild(statLabel);

    stats.appendChild(stat);
    header.appendChild(stats);
    inner.appendChild(header);

    /* ---- Section title ---- */
    var sectionHeader = document.createElement('div');
    sectionHeader.className = 'section__header';

    var sectionTitle = document.createElement('span');
    sectionTitle.className = 'section__title';
    sectionTitle.textContent = 'My Builds';
    sectionHeader.appendChild(sectionTitle);

    var sectionSub = document.createElement('span');
    sectionSub.className = 'section__subtitle';
    sectionSub.textContent = cars.length + ' vehicle' + (cars.length !== 1 ? 's' : '');
    sectionHeader.appendChild(sectionSub);

    inner.appendChild(sectionHeader);

    /* ---- Card grid ---- */
    var grid = document.createElement('div');
    grid.className = 'card-grid';
    grid.id = 'garage-card-grid';

    cars.forEach(function (car, i) {
      var card = Components.createBuildCard(car, {
        showActions: true,
        onEdit: function (c) {
          window.location.hash = '#editor/' + c.id;
        },
        onDelete: function (c) {
          _handleDelete(c);
        }
      });
      card.classList.add('animate-in');
      card.style.setProperty('--delay', (i * 60) + 'ms');
      grid.appendChild(card);
    });

    // Add card
    var addCard = Components.createAddCard();
    addCard.classList.add('animate-in');
    addCard.style.setProperty('--delay', (cars.length * 60) + 'ms');
    grid.appendChild(addCard);

    inner.appendChild(grid);
    page.appendChild(inner);
    container.appendChild(page);
  }

  /* ---- Delete handler ---- */
  function _handleDelete(car) {
    var displayName = car.nickname || car.name || (car.year + ' ' + car.make + ' ' + car.model);
    var confirmed = confirm('Delete "' + displayName + '"? This cannot be undone.');
    if (!confirmed) return;

    Data.deleteCar(car.id).then(function () {
      // Re-render the garage
      render();
    });
  }

  /* ---- Public API ---- */
  return {
    render: render
  };
})();
