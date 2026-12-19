document.addEventListener('DOMContentLoaded', function () {
  var toggleBtn = document.getElementById('mobile-menu-toggle');
  var mobileNav = document.getElementById('mobile-nav-panel');
  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', function () {
      var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('is-open', !expanded);
    });
  }

  var contactBtn = document.getElementById('contact-menu-toggle');
  var contactPanel = document.getElementById('contact-menu-panel');
  if (contactBtn && contactPanel) {
    contactBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var expanded = contactBtn.getAttribute('aria-expanded') === 'true';
      contactBtn.setAttribute('aria-expanded', String(!expanded));
      contactPanel.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('click', function (e) {
      if (!contactPanel.contains(e.target) && e.target !== contactBtn) {
        contactBtn.setAttribute('aria-expanded', 'false');
        contactPanel.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        contactBtn.setAttribute('aria-expanded', 'false');
        contactPanel.classList.remove('is-open');
      }
    });
  }
});
