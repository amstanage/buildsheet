window.BuildSheet = window.BuildSheet || {};

BuildSheet.App = (() => {
  let currentView = null;

  function init() {
    BuildSheet.Data.initMockData();

    // Nav links
    document.querySelectorAll('.nav__link[data-view]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        window.location.hash = link.dataset.view;
      });
    });

    // Logo → explore
    document.querySelector('.nav__logo')?.addEventListener('click', () => {
      window.location.hash = 'explore';
    });

    // Create buttons
    document.getElementById('nav-create')?.addEventListener('click', () => {
      window.location.hash = 'editor/new';
    });
    document.getElementById('fab')?.addEventListener('click', () => {
      window.location.hash = 'editor/new';
    });

    // Avatar → garage
    document.getElementById('nav-avatar')?.addEventListener('click', () => {
      window.location.hash = 'garage';
    });

    // Set avatar initial
    BuildSheet.Data.getCurrentUser().then(user => {
      const avatar = document.getElementById('nav-avatar');
      if (avatar && user) {
        avatar.textContent = (user.displayName || user.username || '?').charAt(0).toUpperCase();
      }
    });

    window.addEventListener('hashchange', handleRoute);

    if (!window.location.hash || window.location.hash === '#') {
      navigateTo('explore');
    } else {
      handleRoute();
    }
  }

  function handleRoute() {
    const hash = window.location.hash.slice(1);
    const parts = hash.split('/');
    const view = parts[0];
    const param = parts.slice(1).join('/');

    switch (view) {
      case 'explore':
        showView('explore', () => BuildSheet.Views.Explore.render());
        break;
      case 'build':
        showView('build', () => BuildSheet.Views.Build.render(param));
        break;
      case 'garage':
        showView('garage', () => BuildSheet.Views.Garage.render());
        break;
      case 'editor':
        BuildSheet.Views.Editor.open(param === 'new' ? null : param);
        return;
      default:
        navigateTo('explore');
        return;
    }
  }

  function showView(viewName, renderFn) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav__link').forEach(l => {
      l.classList.toggle('active', l.dataset.view === viewName);
    });

    // Show/hide filter bar (only on explore)
    const filterBar = document.getElementById('filter-bar');
    if (filterBar) {
      filterBar.style.display = viewName === 'explore' ? 'flex' : 'none';
    }

    // Adjust page content offset when filter bar is hidden
    // Views handle their own padding

    currentView = viewName;
    if (renderFn) renderFn();
  }

  function navigateTo(hash) {
    window.location.hash = hash;
  }

  return { init, navigateTo, getCurrentView: () => currentView };
})();

document.addEventListener('DOMContentLoaded', () => BuildSheet.App.init());
