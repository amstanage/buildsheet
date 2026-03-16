/* ============================================
   BuildSheet — Editor View
   Modal form for creating and editing car builds.
   Slides up from bottom, glassmorphism panel.
   ============================================ */
window.BuildSheet = window.BuildSheet || {};
window.BuildSheet.Views = window.BuildSheet.Views || {};

BuildSheet.Views.Editor = (function () {
  'use strict';

  var Data = null;
  var Components = null;

  var _modalEl = null;
  var _isOpen = false;
  var _currentCar = null;

  function _ensureRefs() {
    Data = BuildSheet.Data;
    Components = BuildSheet.Components;
  }

  /* ---- Inject scoped styles once ---- */
  function _injectStyles() {
    if (document.getElementById('editor-styles')) return;

    var style = document.createElement('style');
    style.id = 'editor-styles';
    style.textContent = [
      '.editor-modal {',
      '  display: none;',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 500;',
      '}',

      '.editor-modal.open {',
      '  display: flex;',
      '  align-items: flex-end;',
      '  justify-content: center;',
      '}',

      '.editor-modal__backdrop {',
      '  position: absolute;',
      '  inset: 0;',
      '  background: var(--bg-overlay);',
      '  animation: fadeIn 0.3s var(--ease-out);',
      '}',

      '.editor-modal__panel {',
      '  position: relative;',
      '  width: 100%;',
      '  max-width: 680px;',
      '  max-height: 88vh;',
      '  background: var(--glass-bg);',
      '  border: 1px solid var(--glass-border);',
      '  backdrop-filter: var(--glass-blur);',
      '  -webkit-backdrop-filter: var(--glass-blur);',
      '  border-radius: var(--radius-xl) var(--radius-xl) 0 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  animation: slideInUp 0.4s var(--ease-out);',
      '  overflow: hidden;',
      '}',

      /* Top glow line */
      '.editor-modal__panel::before {',
      '  content: "";',
      '  position: absolute;',
      '  top: 0;',
      '  left: 0;',
      '  right: 0;',
      '  height: 2px;',
      '  background: linear-gradient(90deg, transparent, var(--accent), transparent);',
      '  opacity: 0.6;',
      '}',

      '.editor-modal__header {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  padding: 20px 24px 16px;',
      '  border-bottom: 1px solid var(--border-subtle);',
      '  flex-shrink: 0;',
      '}',

      '.editor-modal__title {',
      '  font-family: var(--font-display);',
      '  font-size: 20px;',
      '  font-weight: 700;',
      '  color: var(--text-primary);',
      '}',

      '.editor-modal__close {',
      '  width: 32px;',
      '  height: 32px;',
      '  border-radius: 50%;',
      '  background: var(--bg-surface);',
      '  border: 1px solid var(--border-subtle);',
      '  color: var(--text-secondary);',
      '  font-size: 16px;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '}',
      '.editor-modal__close:hover {',
      '  background: var(--bg-card-hover);',
      '  color: var(--text-primary);',
      '}',

      '.editor-modal__body {',
      '  flex: 1;',
      '  overflow-y: auto;',
      '  padding: 24px;',
      '}',

      '.editor-modal__footer {',
      '  padding: 16px 24px 20px;',
      '  border-top: 1px solid var(--border-subtle);',
      '  display: flex;',
      '  justify-content: flex-end;',
      '  gap: 10px;',
      '  flex-shrink: 0;',
      '}',

      /* ---- Form section grouping ---- */
      '.editor-section {',
      '  margin-bottom: 28px;',
      '}',

      '.editor-section__title {',
      '  font-family: var(--font-display);',
      '  font-size: 13px;',
      '  font-weight: 700;',
      '  letter-spacing: 2px;',
      '  text-transform: uppercase;',
      '  color: var(--text-secondary);',
      '  margin-bottom: 14px;',
      '}',

      /* ---- Field row ---- */
      '.editor-field {',
      '  margin-bottom: 14px;',
      '}',

      '.editor-field label {',
      '  display: block;',
      '  font-family: var(--font-body);',
      '  font-size: 12px;',
      '  font-weight: 500;',
      '  color: var(--text-dim);',
      '  margin-bottom: 5px;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.5px;',
      '}',

      '.editor-field input,',
      '.editor-field select,',
      '.editor-field textarea {',
      '  width: 100%;',
      '  padding: 10px 14px;',
      '  font-family: var(--font-body);',
      '  font-size: 14px;',
      '  color: var(--text-primary);',
      '  background: var(--bg-card);',
      '  border: 1px solid var(--border-subtle);',
      '  border-radius: var(--radius-sm);',
      '  outline: none;',
      '  transition: border-color var(--transition-fast);',
      '  box-sizing: border-box;',
      '}',

      '.editor-field input:focus,',
      '.editor-field select:focus,',
      '.editor-field textarea:focus {',
      '  border-color: var(--accent);',
      '}',

      '.editor-field textarea {',
      '  resize: vertical;',
      '  min-height: 60px;',
      '}',

      '.editor-field select {',
      '  cursor: pointer;',
      '  appearance: none;',
      '  -webkit-appearance: none;',
      '  background-image: url("data:image/svg+xml,%3Csvg width=\'10\' height=\'6\' viewBox=\'0 0 10 6\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1l4 4 4-4\' stroke=\'%239898aa\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E");',
      '  background-repeat: no-repeat;',
      '  background-position: right 12px center;',
      '  padding-right: 32px;',
      '}',

      '.editor-field select option {',
      '  background: var(--bg-card);',
      '  color: var(--text-primary);',
      '}',

      /* ---- Two-column row ---- */
      '.editor-row {',
      '  display: grid;',
      '  grid-template-columns: 1fr 1fr;',
      '  gap: 12px;',
      '}',

      '.editor-row--3 {',
      '  grid-template-columns: 1fr 1fr 1fr;',
      '}',

      '@media (max-width: 500px) {',
      '  .editor-row,',
      '  .editor-row--3 {',
      '    grid-template-columns: 1fr;',
      '  }',
      '}',

      /* ---- Range slider for stats ---- */
      '.editor-range {',
      '  margin-bottom: 16px;',
      '}',

      '.editor-range__header {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  align-items: baseline;',
      '  margin-bottom: 6px;',
      '}',

      '.editor-range__label {',
      '  font-family: var(--font-display);',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  letter-spacing: 1px;',
      '  text-transform: uppercase;',
      '  color: var(--text-secondary);',
      '}',

      '.editor-range__value {',
      '  font-family: var(--font-mono);',
      '  font-size: 13px;',
      '  color: var(--accent);',
      '  min-width: 30px;',
      '  text-align: right;',
      '}',

      '.editor-range input[type="range"] {',
      '  width: 100%;',
      '  height: 4px;',
      '  appearance: none;',
      '  -webkit-appearance: none;',
      '  background: rgba(255, 255, 255, 0.04);',
      '  border-radius: 2px;',
      '  outline: none;',
      '  cursor: pointer;',
      '}',

      '.editor-range input[type="range"]::-webkit-slider-thumb {',
      '  appearance: none;',
      '  -webkit-appearance: none;',
      '  width: 16px;',
      '  height: 16px;',
      '  border-radius: 50%;',
      '  background: var(--accent);',
      '  cursor: pointer;',
      '  box-shadow: 0 0 8px rgba(0, 200, 255, 0.3);',
      '}',

      '.editor-range input[type="range"]::-moz-range-thumb {',
      '  width: 16px;',
      '  height: 16px;',
      '  border-radius: 50%;',
      '  background: var(--accent);',
      '  border: none;',
      '  cursor: pointer;',
      '}',

      /* ---- Stat preview bars ---- */
      '.editor-preview-bar {',
      '  height: 3px;',
      '  border-radius: 2px;',
      '  background: rgba(255, 255, 255, 0.04);',
      '  margin-top: 6px;',
      '  overflow: hidden;',
      '}',

      '.editor-preview-bar__fill {',
      '  height: 100%;',
      '  border-radius: 2px;',
      '  transition: width 0.2s var(--ease-out);',
      '}',

      '.editor-preview-bar__fill--power    { background: var(--stat-power); }',
      '.editor-preview-bar__fill--torque   { background: var(--stat-torque); }',
      '.editor-preview-bar__fill--weight   { background: var(--stat-weight); }',
      '.editor-preview-bar__fill--handling { background: var(--stat-handling); }',
      '.editor-preview-bar__fill--style    { background: var(--stat-style); }',

      /* ---- Mods section ---- */
      '.editor-mods__tabs {',
      '  display: flex;',
      '  gap: 4px;',
      '  margin-bottom: 12px;',
      '  flex-wrap: wrap;',
      '}',

      '.editor-mods__tab {',
      '  font-family: var(--font-body);',
      '  font-size: 12px;',
      '  font-weight: 500;',
      '  color: var(--text-secondary);',
      '  padding: 6px 14px;',
      '  border-radius: 20px;',
      '  background: var(--bg-card);',
      '  border: 1px solid var(--border-subtle);',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '}',
      '.editor-mods__tab:hover {',
      '  color: var(--text-primary);',
      '  border-color: var(--border-medium);',
      '}',
      '.editor-mods__tab.active {',
      '  color: var(--accent);',
      '  border-color: var(--accent);',
      '  background: rgba(0, 200, 255, 0.08);',
      '}',

      '.editor-mods__list {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '  margin-bottom: 10px;',
      '}',

      '.editor-mods__item {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  padding: 8px 12px;',
      '  background: var(--bg-card);',
      '  border: 1px solid var(--border-subtle);',
      '  border-radius: var(--radius-sm);',
      '}',

      '.editor-mods__item-name {',
      '  flex: 1;',
      '  font-family: var(--font-body);',
      '  font-size: 13px;',
      '  color: var(--text-primary);',
      '}',

      '.editor-mods__item-remove {',
      '  width: 22px;',
      '  height: 22px;',
      '  border-radius: 50%;',
      '  background: transparent;',
      '  border: 1px solid var(--border-subtle);',
      '  color: var(--text-dim);',
      '  font-size: 12px;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '}',
      '.editor-mods__item-remove:hover {',
      '  background: rgba(255, 77, 141, 0.2);',
      '  color: var(--badge-featured);',
      '  border-color: var(--badge-featured);',
      '}',

      '.editor-mods__add-row {',
      '  display: flex;',
      '  gap: 8px;',
      '}',

      '.editor-mods__add-input {',
      '  flex: 1;',
      '  padding: 8px 12px;',
      '  font-family: var(--font-body);',
      '  font-size: 13px;',
      '  color: var(--text-primary);',
      '  background: var(--bg-card);',
      '  border: 1px solid var(--border-subtle);',
      '  border-radius: var(--radius-sm);',
      '  outline: none;',
      '}',
      '.editor-mods__add-input:focus {',
      '  border-color: var(--accent);',
      '}',

      '.editor-mods__add-btn {',
      '  padding: 8px 14px;',
      '  font-family: var(--font-body);',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  color: var(--accent);',
      '  background: rgba(0, 200, 255, 0.08);',
      '  border: 1px solid var(--border-accent);',
      '  border-radius: var(--radius-sm);',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '}',
      '.editor-mods__add-btn:hover {',
      '  background: rgba(0, 200, 255, 0.15);',
      '}',

      /* ---- Buttons ---- */
      '.editor-btn {',
      '  font-family: var(--font-body);',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  padding: 10px 20px;',
      '  border-radius: var(--radius-sm);',
      '  cursor: pointer;',
      '  transition: all var(--transition-fast);',
      '}',

      '.editor-btn--ghost {',
      '  color: var(--text-secondary);',
      '  background: transparent;',
      '  border: 1px solid var(--border-subtle);',
      '}',
      '.editor-btn--ghost:hover {',
      '  color: var(--text-primary);',
      '  border-color: var(--border-medium);',
      '}',

      '.editor-btn--primary {',
      '  color: var(--bg-primary);',
      '  background: var(--accent);',
      '  border: none;',
      '}',
      '.editor-btn--primary:hover {',
      '  background: var(--accent-hover);',
      '  box-shadow: var(--shadow-glow);',
      '}',

      ''
    ].join('\n');

    document.head.appendChild(style);
  }

  /* ---- Mod category definitions ---- */
  var MOD_CATEGORIES = ['engine', 'suspension', 'exterior', 'interior'];

  /* ---- Open editor ---- */
  function open(carId) {
    _ensureRefs();
    _injectStyles();

    _modalEl = document.getElementById('editor-modal');
    if (!_modalEl) return;

    if (carId) {
      Data.getCarById(carId).then(function (car) {
        _currentCar = car || _blankCar();
        _buildModal();
      });
    } else {
      Data.getCurrentUser().then(function (user) {
        _currentCar = _blankCar();
        if (user) _currentCar.ownerId = user.id;
        _buildModal();
      });
    }
  }

  /* ---- Close editor ---- */
  function close() {
    if (!_modalEl) return;
    _modalEl.innerHTML = '';
    _modalEl.classList.remove('open');
    _isOpen = false;
    _currentCar = null;
  }

  /* ---- Blank car template ---- */
  function _blankCar() {
    return {
      id: null,
      ownerId: null,
      year: '',
      make: '',
      model: '',
      trim: '',
      nickname: '',
      tagline: '',
      heroImage: '',
      gallery: [],
      stats: { horsepower: 50, torque: 50, weight: 50, handling: 50, style: 50 },
      specs: {
        hp: '',
        torque: '',
        weight: '',
        zeroToSixty: '',
        drivetrain: '',
        transmission: ''
      },
      mods: { engine: [], suspension: [], exterior: [], interior: [] },
      status: 'in-progress',
      featured: false,
      trending: false,
      isNew: true,
      views: 0,
      ownerName: '',
      ownerAvatar: ''
    };
  }

  /* ---- Build the modal DOM ---- */
  function _buildModal() {
    _modalEl.innerHTML = '';

    // Backdrop
    var backdrop = document.createElement('div');
    backdrop.className = 'editor-modal__backdrop';
    backdrop.addEventListener('click', close);
    _modalEl.appendChild(backdrop);

    // Panel
    var panel = document.createElement('div');
    panel.className = 'editor-modal__panel';

    // Header
    var header = document.createElement('div');
    header.className = 'editor-modal__header';

    var title = document.createElement('div');
    title.className = 'editor-modal__title';
    title.textContent = _currentCar.id ? 'Edit Build' : 'New Build';
    header.appendChild(title);

    var closeBtn = document.createElement('button');
    closeBtn.className = 'editor-modal__close';
    closeBtn.innerHTML = '\u2715';
    closeBtn.addEventListener('click', close);
    header.appendChild(closeBtn);

    panel.appendChild(header);

    // Body
    var body = document.createElement('div');
    body.className = 'editor-modal__body';

    _buildVehicleInfoSection(body);
    _buildStatusSection(body);
    _buildStatsSection(body);
    _buildSpecsSection(body);
    _buildModsSection(body);
    _buildHeroImageSection(body);

    panel.appendChild(body);

    // Footer
    var footer = document.createElement('div');
    footer.className = 'editor-modal__footer';

    var cancelBtn = document.createElement('button');
    cancelBtn.className = 'editor-btn editor-btn--ghost';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.addEventListener('click', close);
    footer.appendChild(cancelBtn);

    var saveBtn = document.createElement('button');
    saveBtn.className = 'editor-btn editor-btn--primary';
    saveBtn.textContent = 'Save Build';
    saveBtn.addEventListener('click', _handleSave);
    footer.appendChild(saveBtn);

    panel.appendChild(footer);
    _modalEl.appendChild(panel);

    // Show
    _modalEl.classList.add('open');
    _isOpen = true;

    // Escape key
    document.addEventListener('keydown', _handleEscape);
  }

  /* ---- Escape key handler ---- */
  function _handleEscape(e) {
    if (e.key === 'Escape' && _isOpen) {
      close();
      document.removeEventListener('keydown', _handleEscape);
    }
  }

  /* ---- Vehicle Info Section ---- */
  function _buildVehicleInfoSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var sTitle = document.createElement('div');
    sTitle.className = 'editor-section__title';
    sTitle.textContent = 'Vehicle Info';
    section.appendChild(sTitle);

    // Year, Make, Model row
    var row1 = document.createElement('div');
    row1.className = 'editor-row editor-row--3';

    row1.appendChild(_createField('Year', 'number', 'year', _currentCar.year, 'e.g. 2020'));
    row1.appendChild(_createField('Make', 'text', 'make', _currentCar.make, 'e.g. Toyota'));
    row1.appendChild(_createField('Model', 'text', 'model', _currentCar.model, 'e.g. GR Supra'));
    section.appendChild(row1);

    // Trim, Nickname row
    var row2 = document.createElement('div');
    row2.className = 'editor-row';

    row2.appendChild(_createField('Trim', 'text', 'trim', _currentCar.trim, 'e.g. A91'));
    row2.appendChild(_createField('Nickname', 'text', 'nickname', _currentCar.nickname, 'e.g. MK5 Monster'));
    section.appendChild(row2);

    // Tagline
    section.appendChild(_createField('Tagline', 'text', 'tagline', _currentCar.tagline, 'Short description of your build'));

    container.appendChild(section);
  }

  /* ---- Status Section ---- */
  function _buildStatusSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var field = document.createElement('div');
    field.className = 'editor-field';

    var label = document.createElement('label');
    label.textContent = 'Build Status';
    field.appendChild(label);

    var select = document.createElement('select');
    select.setAttribute('data-key', 'status');
    var options = [
      { value: 'in-progress', label: 'In Progress' },
      { value: 'complete', label: 'Complete' },
      { value: 'planned', label: 'Planned' }
    ];
    options.forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.label;
      if (_currentCar.status === opt.value) o.selected = true;
      select.appendChild(o);
    });
    field.appendChild(select);
    section.appendChild(field);
    container.appendChild(section);
  }

  /* ---- Stats Section (Range Sliders) ---- */
  function _buildStatsSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var sTitle = document.createElement('div');
    sTitle.className = 'editor-section__title';
    sTitle.textContent = 'Stats';
    section.appendChild(sTitle);

    var statDefs = [
      { key: 'horsepower', label: 'POWER',    gradient: 'power' },
      { key: 'torque',     label: 'TORQUE',   gradient: 'torque' },
      { key: 'weight',     label: 'WEIGHT',   gradient: 'weight' },
      { key: 'handling',   label: 'HANDLING',  gradient: 'handling' },
      { key: 'style',      label: 'STYLE',    gradient: 'style' }
    ];

    var stats = _currentCar.stats || {};

    statDefs.forEach(function (def) {
      var val = stats[def.key] != null ? stats[def.key] : 50;

      var wrap = document.createElement('div');
      wrap.className = 'editor-range';

      // Header row
      var header = document.createElement('div');
      header.className = 'editor-range__header';

      var lbl = document.createElement('span');
      lbl.className = 'editor-range__label';
      lbl.textContent = def.label;
      header.appendChild(lbl);

      var valueDisplay = document.createElement('span');
      valueDisplay.className = 'editor-range__value';
      valueDisplay.textContent = String(val);
      valueDisplay.id = 'stat-value-' + def.key;
      header.appendChild(valueDisplay);

      wrap.appendChild(header);

      // Range input
      var range = document.createElement('input');
      range.type = 'range';
      range.min = '0';
      range.max = '100';
      range.value = String(val);
      range.setAttribute('data-stat', def.key);
      wrap.appendChild(range);

      // Preview bar
      var previewBar = document.createElement('div');
      previewBar.className = 'editor-preview-bar';

      var fill = document.createElement('div');
      fill.className = 'editor-preview-bar__fill editor-preview-bar__fill--' + def.gradient;
      fill.style.width = val + '%';
      fill.id = 'stat-bar-' + def.key;
      previewBar.appendChild(fill);

      wrap.appendChild(previewBar);

      // Live update
      range.addEventListener('input', function () {
        var v = parseInt(range.value, 10);
        valueDisplay.textContent = String(v);
        fill.style.width = v + '%';
      });

      section.appendChild(wrap);
    });

    container.appendChild(section);
  }

  /* ---- Spec Numbers Section ---- */
  function _buildSpecsSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var sTitle = document.createElement('div');
    sTitle.className = 'editor-section__title';
    sTitle.textContent = 'Spec Numbers';
    section.appendChild(sTitle);

    var specs = _currentCar.specs || {};

    var row1 = document.createElement('div');
    row1.className = 'editor-row';
    row1.appendChild(_createField('Horsepower', 'text', 'spec_hp', specs.hp || '', 'e.g. 520hp'));
    row1.appendChild(_createField('Torque', 'text', 'spec_torque', specs.torque || '', 'e.g. 480 lb-ft'));
    section.appendChild(row1);

    var row2 = document.createElement('div');
    row2.className = 'editor-row';
    row2.appendChild(_createField('Weight', 'text', 'spec_weight', specs.weight || '', 'e.g. 3400 lbs'));
    row2.appendChild(_createField('0-60', 'text', 'spec_zeroToSixty', specs.zeroToSixty || '', 'e.g. 3.4s'));
    section.appendChild(row2);

    var row3 = document.createElement('div');
    row3.className = 'editor-row';
    row3.appendChild(_createField('Drivetrain', 'text', 'spec_drivetrain', specs.drivetrain || '', 'e.g. RWD'));
    row3.appendChild(_createField('Transmission', 'text', 'spec_transmission', specs.transmission || '', 'e.g. 8-Speed Auto'));
    section.appendChild(row3);

    container.appendChild(section);
  }

  /* ---- Modifications Section ---- */
  function _buildModsSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var sTitle = document.createElement('div');
    sTitle.className = 'editor-section__title';
    sTitle.textContent = 'Modifications';
    section.appendChild(sTitle);

    // Tabs
    var tabs = document.createElement('div');
    tabs.className = 'editor-mods__tabs';

    var activeCat = MOD_CATEGORIES[0];

    MOD_CATEGORIES.forEach(function (cat) {
      var tab = document.createElement('button');
      tab.className = 'editor-mods__tab' + (cat === activeCat ? ' active' : '');
      tab.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      tab.setAttribute('data-mod-cat', cat);
      tab.addEventListener('click', function () {
        tabs.querySelectorAll('.editor-mods__tab').forEach(function (t) {
          t.classList.toggle('active', t.getAttribute('data-mod-cat') === cat);
        });
        _renderModCategoryList(listContainer, cat, addRow);
      });
      tabs.appendChild(tab);
    });
    section.appendChild(tabs);

    // List container
    var listContainer = document.createElement('div');
    listContainer.className = 'editor-mods__list';
    listContainer.id = 'editor-mods-list';
    section.appendChild(listContainer);

    // Add row
    var addRow = document.createElement('div');
    addRow.className = 'editor-mods__add-row';

    var addInput = document.createElement('input');
    addInput.className = 'editor-mods__add-input';
    addInput.type = 'text';
    addInput.placeholder = 'Add a modification...';
    addRow.appendChild(addInput);

    var addBtn = document.createElement('button');
    addBtn.className = 'editor-mods__add-btn';
    addBtn.textContent = '+ Add';
    addBtn.addEventListener('click', function () {
      var val = addInput.value.trim();
      if (!val) return;

      // Find active category
      var activeTab = tabs.querySelector('.editor-mods__tab.active');
      var cat = activeTab ? activeTab.getAttribute('data-mod-cat') : MOD_CATEGORIES[0];

      if (!_currentCar.mods) _currentCar.mods = {};
      if (!Array.isArray(_currentCar.mods[cat])) _currentCar.mods[cat] = [];
      _currentCar.mods[cat].push(val);

      addInput.value = '';
      _renderModCategoryList(listContainer, cat, addRow);
    });
    addRow.appendChild(addBtn);

    // Enter key to add
    addInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addBtn.click();
      }
    });

    section.appendChild(addRow);
    container.appendChild(section);

    // Initial render
    _renderModCategoryList(listContainer, activeCat, addRow);
  }

  /* ---- Render mods for a category ---- */
  function _renderModCategoryList(listEl, category) {
    listEl.innerHTML = '';
    var mods = (_currentCar.mods && _currentCar.mods[category]) || [];

    if (mods.length === 0) {
      var empty = document.createElement('div');
      empty.style.cssText = 'font-size:13px;color:var(--text-dim);padding:8px 0;';
      empty.textContent = 'No ' + category + ' mods yet.';
      listEl.appendChild(empty);
      return;
    }

    mods.forEach(function (mod, i) {
      var item = document.createElement('div');
      item.className = 'editor-mods__item';

      var nameEl = document.createElement('span');
      nameEl.className = 'editor-mods__item-name';
      nameEl.textContent = typeof mod === 'string' ? mod : (mod.name || 'Unknown');
      item.appendChild(nameEl);

      var removeBtn = document.createElement('button');
      removeBtn.className = 'editor-mods__item-remove';
      removeBtn.innerHTML = '\u2715';
      removeBtn.addEventListener('click', function () {
        _currentCar.mods[category].splice(i, 1);
        _renderModCategoryList(listEl, category);
      });
      item.appendChild(removeBtn);

      listEl.appendChild(item);
    });
  }

  /* ---- Hero Image Section ---- */
  function _buildHeroImageSection(container) {
    var section = document.createElement('div');
    section.className = 'editor-section';

    var sTitle = document.createElement('div');
    sTitle.className = 'editor-section__title';
    sTitle.textContent = 'Hero Image';
    section.appendChild(sTitle);

    section.appendChild(_createField('Image URL', 'text', 'heroImage', _currentCar.heroImage || '', 'https://example.com/photo.jpg'));

    container.appendChild(section);
  }

  /* ---- Create a form field ---- */
  function _createField(labelText, type, key, value, placeholder) {
    var field = document.createElement('div');
    field.className = 'editor-field';

    var label = document.createElement('label');
    label.textContent = labelText;
    field.appendChild(label);

    var input = document.createElement('input');
    input.type = type;
    input.value = value != null ? value : '';
    input.placeholder = placeholder || '';
    input.setAttribute('data-key', key);
    field.appendChild(input);

    return field;
  }

  /* ---- Save handler ---- */
  function _handleSave() {
    if (!_currentCar) return;
    var modal = _modalEl;
    if (!modal) return;

    // Collect basic fields
    var fieldMap = {
      year: 'year',
      make: 'make',
      model: 'model',
      trim: 'trim',
      nickname: 'nickname',
      tagline: 'tagline',
      heroImage: 'heroImage'
    };

    Object.keys(fieldMap).forEach(function (key) {
      var input = modal.querySelector('[data-key="' + key + '"]');
      if (input) {
        var val = input.value.trim();
        if (key === 'year') {
          _currentCar[key] = val ? parseInt(val, 10) : '';
        } else {
          _currentCar[key] = val;
        }
      }
    });

    // Status
    var statusSelect = modal.querySelector('[data-key="status"]');
    if (statusSelect) {
      _currentCar.status = statusSelect.value;
    }

    // Stats from range sliders
    var statKeys = ['horsepower', 'torque', 'weight', 'handling', 'style'];
    if (!_currentCar.stats) _currentCar.stats = {};
    statKeys.forEach(function (key) {
      var range = modal.querySelector('[data-stat="' + key + '"]');
      if (range) {
        _currentCar.stats[key] = parseInt(range.value, 10);
      }
    });

    // Spec numbers
    var specMap = {
      spec_hp: 'hp',
      spec_torque: 'torque',
      spec_weight: 'weight',
      spec_zeroToSixty: 'zeroToSixty',
      spec_drivetrain: 'drivetrain',
      spec_transmission: 'transmission'
    };

    if (!_currentCar.specs) _currentCar.specs = {};
    Object.keys(specMap).forEach(function (dataKey) {
      var input = modal.querySelector('[data-key="' + dataKey + '"]');
      if (input) {
        _currentCar.specs[specMap[dataKey]] = input.value.trim();
      }
    });

    // Build name for card display
    _currentCar.name = _currentCar.nickname ||
      [_currentCar.year, _currentCar.make, _currentCar.model].filter(Boolean).join(' ') ||
      'Untitled Build';

    // Set owner name from current user
    Data.getCurrentUser().then(function (user) {
      if (user) {
        _currentCar.ownerId = _currentCar.ownerId || user.id;
        _currentCar.ownerName = user.displayName || user.username;
        _currentCar.ownerAvatar = user.avatar || '';
      }

      return Data.saveCar(_currentCar);
    }).then(function (savedCar) {
      close();
      if (savedCar && savedCar.id) {
        window.location.hash = '#build/' + savedCar.id;
      }
    });
  }

  /* ---- Public API ---- */
  return {
    open: open,
    close: close
  };
})();
