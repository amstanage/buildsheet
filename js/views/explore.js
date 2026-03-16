/* ============================================
   BuildSheet — Explore View
   Main landing/browse page with featured,
   trending, and all builds sections.
   ============================================ */
window.BuildSheet = window.BuildSheet || {};
window.BuildSheet.Views = window.BuildSheet.Views || {};

BuildSheet.Views.Explore = (function () {
  'use strict';

  var Data = null;
  var Components = null;

  // Cached data so filter/tab switches don't re-fetch
  var _allCars = [];
  var _featuredCars = [];
  var _trendingCars = [];
  var _activeFilter = 'All';
  var _activeTab = 'popular';

  function _ensureRefs() {
    Data = BuildSheet.Data;
    Components = BuildSheet.Components;
  }

  /* ---- Main render ---- */
  function render() {
    _ensureRefs();

    var container = document.getElementById('view-explore');
    if (!container) return;
    container.innerHTML = '';

    // Page wrapper
    var page = document.createElement('div');
    page.className = 'page-content';

    var inner = document.createElement('div');
    inner.className = 'container';
    inner.id = 'explore-content';
    page.appendChild(inner);
    container.appendChild(page);

    // Fetch all data then build sections
    Promise.all([
      Data.getAllCars(),
      Data.getFeaturedCars(),
      Data.getTrendingCars()
    ]).then(function (results) {
      _allCars = results[0];
      _featuredCars = results[1];
      _trendingCars = results[2];
      _activeFilter = 'All';
      _activeTab = 'popular';

      _buildFilterTags();
      _buildSections(inner);
    });
  }

  /* ---- Filter Tags ---- */
  function _buildFilterTags() {
    var tagContainer = document.getElementById('filter-tags');
    if (!tagContainer) return;
    tagContainer.innerHTML = '';

    // Collect unique makes
    var makes = [];
    _allCars.forEach(function (car) {
      if (car.make && makes.indexOf(car.make) === -1) {
        makes.push(car.make);
      }
    });
    makes.sort();
    makes.unshift('All');

    makes.forEach(function (make) {
      var tag = document.createElement('button');
      tag.className = 'filter-tag' + (make === _activeFilter ? ' active' : '');
      tag.textContent = make;
      tag.addEventListener('click', function () {
        _activeFilter = make;
        // Update active state
        tagContainer.querySelectorAll('.filter-tag').forEach(function (t) {
          t.classList.toggle('active', t.textContent === make);
        });
        // Re-render sections with filter
        var inner = document.getElementById('explore-content');
        if (inner) {
          inner.innerHTML = '';
          _buildSections(inner);
        }
      });
      tagContainer.appendChild(tag);
    });
  }

  /* ---- Filter helper ---- */
  function _filterByMake(cars) {
    if (_activeFilter === 'All') return cars;
    return cars.filter(function (c) { return c.make === _activeFilter; });
  }

  /* ---- Build All Sections ---- */
  function _buildSections(container) {
    _buildFeaturedSection(container);
    _buildHotSection(container);
    _buildAllBuildsSection(container);
  }

  /* ---- Featured Section ---- */
  function _buildFeaturedSection(container) {
    var cars = _filterByMake(_featuredCars);
    if (cars.length === 0) return;

    var section = document.createElement('div');
    section.className = 'section';

    // Header
    var header = document.createElement('div');
    header.className = 'section__header';
    header.innerHTML =
      '<span class="section__icon">\uD83D\uDD25</span>' +
      '<span class="section__title">Featured</span>' +
      '<span class="section__subtitle">curated by BuildSheet</span>';
    section.appendChild(header);

    // Card grid
    var grid = document.createElement('div');
    grid.className = 'card-grid';
    cars.forEach(function (car, i) {
      var card = Components.createBuildCard(car, { badgeType: 'featured' });
      card.classList.add('animate-in');
      card.style.setProperty('--delay', (i * 60) + 'ms');
      grid.appendChild(card);
    });
    section.appendChild(grid);

    container.appendChild(section);
  }

  /* ---- What's Hot Section ---- */
  function _buildHotSection(container) {
    var cars = _filterByMake(_trendingCars);
    if (cars.length === 0) return;

    var section = document.createElement('div');
    section.className = 'section';

    // Header
    var header = document.createElement('div');
    header.className = 'section__header';
    header.innerHTML =
      '<span class="section__icon">\u26A1</span>' +
      '<span class="section__title">What\'s Hot</span>' +
      '<span class="section__subtitle">trending and new builds</span>';
    section.appendChild(header);

    // Card grid
    var grid = document.createElement('div');
    grid.className = 'card-grid';
    cars.forEach(function (car, i) {
      var card = Components.createBuildCard(car, { badgeType: 'trending' });
      card.classList.add('animate-in');
      card.style.setProperty('--delay', (i * 60) + 'ms');
      grid.appendChild(card);
    });
    section.appendChild(grid);

    container.appendChild(section);
  }

  /* ---- All Builds Section ---- */
  function _buildAllBuildsSection(container) {
    var section = document.createElement('div');
    section.className = 'section';
    section.id = 'all-builds-section';

    // Header
    var header = document.createElement('div');
    header.className = 'section__header';
    header.innerHTML =
      '<span class="section__icon">\uD83C\uDFD7\uFE0F</span>' +
      '<span class="section__title">All Builds</span>';
    section.appendChild(header);

    // Tabs
    var tabs = document.createElement('div');
    tabs.className = 'tabs';
    tabs.id = 'all-builds-tabs';

    var tabDefs = [
      { key: 'popular', label: 'Popular' },
      { key: 'community', label: 'Community' },
      { key: 'new', label: 'New' }
    ];

    tabDefs.forEach(function (def) {
      var tab = document.createElement('button');
      tab.className = 'tab' + (def.key === _activeTab ? ' active' : '');
      tab.textContent = def.label;
      tab.setAttribute('data-tab', def.key);
      tab.addEventListener('click', function () {
        _activeTab = def.key;
        // Update active state on tabs
        tabs.querySelectorAll('.tab').forEach(function (t) {
          t.classList.toggle('active', t.getAttribute('data-tab') === def.key);
        });
        // Re-render just the grid
        _renderAllBuildsGrid();
      });
      tabs.appendChild(tab);
    });

    section.appendChild(tabs);

    // Grid container
    var gridWrap = document.createElement('div');
    gridWrap.id = 'all-builds-grid';
    section.appendChild(gridWrap);

    container.appendChild(section);

    // Initial render of the grid
    _renderAllBuildsGrid();
  }

  /* ---- Render / re-render the All Builds card grid ---- */
  function _renderAllBuildsGrid() {
    var gridWrap = document.getElementById('all-builds-grid');
    if (!gridWrap) return;
    gridWrap.innerHTML = '';

    var cars = _filterByMake(_allCars).slice();

    // Sort based on active tab
    switch (_activeTab) {
      case 'popular':
        cars.sort(function (a, b) { return (b.views || 0) - (a.views || 0); });
        break;
      case 'new':
        cars.sort(function (a, b) {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });
        break;
      case 'community':
        // Shuffle deterministically — sort by id for a "community mix" feel
        cars.sort(function (a, b) {
          return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
        });
        break;
    }

    var grid = document.createElement('div');
    grid.className = 'card-grid';

    cars.forEach(function (car, i) {
      var card = Components.createBuildCard(car);
      card.classList.add('animate-in');
      card.style.setProperty('--delay', (i * 60) + 'ms');
      grid.appendChild(card);
    });

    // Add card at the end
    var addCard = Components.createAddCard();
    addCard.classList.add('animate-in');
    addCard.style.setProperty('--delay', (cars.length * 60) + 'ms');
    grid.appendChild(addCard);

    gridWrap.appendChild(grid);
  }

  /* ---- Public API ---- */
  return {
    render: render
  };
})();
