(function () {
  'use strict';

  var toggle = document.querySelector('[data-nav-toggle]');
  var drawer = document.querySelector('[data-nav-drawer]');
  if (!toggle || !drawer) return;

  function setMenuOpen(isOpen, restoreFocus) {
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

    if (!isOpen && restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', function () {
    var expanded = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!expanded, false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false, true);
    }
  });

  document.addEventListener('click', function (event) {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    if (!drawer.contains(event.target) && !toggle.contains(event.target)) {
      setMenuOpen(false, false);
    }
  });

  drawer.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setMenuOpen(false, false);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768 && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false, false);
    }
  });
})();
