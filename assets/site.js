'use strict';
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const desktop = window.matchMedia('(min-width: 981px)');

  const rockyViewPath = '/service-areas/rocky-view-county/';
  const foothillsLink = nav?.querySelector('.nav-dropdown a[href="/service-areas/foothills-county/"]');
  if (foothillsLink && !nav.querySelector('a[href="' + rockyViewPath + '"]')) {
    const rockyViewLink = document.createElement('a');
    rockyViewLink.href = rockyViewPath;
    rockyViewLink.textContent = 'Rocky View County';
    foothillsLink.after(rockyViewLink);
  }

  const airdriePath = "/service-areas/airdrie/";
  const rockyViewAnchor = nav?.querySelector('.nav-dropdown a[href="/service-areas/rocky-view-county/"]');
  if (rockyViewAnchor && !nav.querySelector('a[href="' + airdriePath + '"]')) {
    const airdrieLink = document.createElement("a");
    airdrieLink.href = airdriePath;
    airdrieLink.textContent = "Airdrie";
    if (window.location.pathname === airdriePath) airdrieLink.setAttribute("aria-current", "page");
    rockyViewAnchor.after(airdrieLink);
  }

  const okotoksPath = "/service-areas/okotoks/";
  const airdrieAnchor = nav?.querySelector('.nav-dropdown a[href="/service-areas/airdrie/"]');
  if (airdrieAnchor && !nav.querySelector('a[href="' + okotoksPath + '"]')) {
    const okotoksLink = document.createElement("a");
    okotoksLink.href = okotoksPath;
    okotoksLink.textContent = "Okotoks";
    if (window.location.pathname === okotoksPath) okotoksLink.setAttribute("aria-current", "page");
    airdrieAnchor.after(okotoksLink);
  }

  function closeNav() {
    if (!nav || !toggle) return;
    nav.dataset.open = 'false';
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      nav.dataset.open = String(!isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a') && !desktop.matches) closeNav();
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.site-header')) {
        closeNav();
        document.querySelectorAll('.nav-list details[open]').forEach(d => d.open = false);
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const menuWasOpen = toggle.getAttribute('aria-expanded') === 'true';
      closeNav();
      document.querySelectorAll('.nav-list details[open]').forEach(d => {
        d.open = false;
        if (!menuWasOpen) d.querySelector('summary').focus();
      });
      if (menuWasOpen) toggle.focus();
    });
    desktop.addEventListener('change', closeNav);
    // Only one header dropdown open at a time (Services / Service Areas).
    document.querySelectorAll('.nav-list details').forEach(d => {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        document.querySelectorAll('.nav-list details[open]').forEach(other => {
          if (other !== d) other.open = false;
        });
      });
    });
  }
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = String(Math.max(2026, new Date().getFullYear())); });
  // These browser events are optional integration hooks, not lead or call counts.
  // No analytics endpoint, advertising tag, personal-data capture or storage runs here.
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-action]');
    if (!link) return;
    window.dispatchEvent(new CustomEvent('shaam:contact-action', {
      detail: {action: link.dataset.action, page: window.location.pathname}
    }));
  });
})();
