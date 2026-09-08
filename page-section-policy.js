(function () {
  'use strict';

  function removeAll(selector) {
    document.querySelectorAll(selector).forEach(function (node) { node.remove(); });
  }

  function applySectionPolicy() {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    var isShop = path === '/shop';
    var isPolicy = path === '/privacy-policy' || path === '/warranty-terms-and-conditions';
    var isPartPage = /^\/used-[^/]+$/.test(path) && document.body.hasAttribute('data-default-part');

    if (isShop) {
      removeAll('footer > .about-summary, footer > .customer-experience');
    }

    if (isPolicy) {
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }

    if (isPartPage) {
      removeAll('main > .how, main > .faq, main > .part-specific-faq');
      removeAll('footer > .how, footer > .order-journey, footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }
  }

  function schedule() { window.setTimeout(applySectionPolicy, 0); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule, { once: true });
  } else {
    schedule();
  }

  // Shared storefront sections are generated after public config loads.
  window.addEventListener('salvagepilot:config', schedule);
})();
