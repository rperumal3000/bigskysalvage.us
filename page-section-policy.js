(function () {
  'use strict';

  function removeAll(selector) {
    document.querySelectorAll(selector).forEach(function (node) { node.remove(); });
  }

  function tel(value) {
    return 'tel:' + String(value || '').replace(/[^+0-9]/g, '');
  }

  function moveTollFreeToHeader(config) {
    var nav = document.querySelector('body > header nav');
    var local = nav && nav.querySelector('[data-local-phone], .header-phone:not(.header-toll-phone)');
    if (!nav || !local) return;

    var existing = nav.querySelector('.header-toll-phone');
    if (!existing) {
      existing = document.createElement('a');
      existing.className = 'header-phone header-toll-phone';
    }

    var number = config && config.toll_free_phone ? config.toll_free_phone : '(866) 992-7988';
    existing.textContent = number;
    existing.href = tel(number);
    existing.setAttribute('aria-label', 'Toll-Free ' + number);

    // Keep the mobile display order: Toll-Free first, then Local number.
    if (existing.nextElementSibling !== local) {
      local.parentNode.insertBefore(existing, local);
    }

    removeAll('.floating-call');
  }

  function updateLabels() {
    var specialist = document.querySelector('footer .footer-specialists h2');
    if (specialist) specialist.textContent = 'Big Sky Sales-3 Team Contacts';

    var chatHeader = document.querySelector('.chat > header');
    if (chatHeader) {
      var close = chatHeader.querySelector('button');
      if (chatHeader.firstChild && chatHeader.firstChild.nodeType === 3) {
        chatHeader.firstChild.textContent = 'Big Sky Sales-3 Team Customer Support ';
      } else {
        chatHeader.insertBefore(document.createTextNode('Big Sky Sales-3 Team Customer Support '), chatHeader.firstChild);
      }
      if (close) chatHeader.appendChild(close);
    }
  }

  function numberPrivacySections() {
    if (document.body.getAttribute('data-policy') !== 'privacy') return;
    var headings = document.querySelectorAll('[data-policy-sections] > section > h2, [data-policy-contact] > h2');
    headings.forEach(function (heading, index) {
      var clean = heading.textContent.replace(/^\s*\d+[.)]?\s*/, '');
      heading.textContent = (index + 1) + '. ' + clean;
    });
  }

  function cleanFooterLinks() {
    removeAll('body > footer a[href="/contact/"], body > footer a[href="/#quote"], body > footer a[href="#quote"]');
  }

  function installMobileKeyboardHeaderCollapse() {
    if (document.documentElement.dataset.mobileKeyboardHeaderInstalled === 'true') return;
    document.documentElement.dataset.mobileKeyboardHeaderInstalled = 'true';

    var vv = window.visualViewport;
    if (!vv) return;

    var baseline = Math.max(window.innerHeight || 0, vv.height || 0);
    var focused = false;

    function isEditable(node) {
      return !!(node && node.matches && node.matches('input, textarea, select, [contenteditable="true"]'));
    }

    function refreshBaseline() {
      if (!focused) baseline = Math.max(window.innerHeight || 0, vv.height || 0);
    }

    function updateState() {
      if (window.innerWidth > 900) {
        document.documentElement.classList.remove('mobile-keyboard-open');
        return;
      }

      if (!focused) {
        refreshBaseline();
        document.documentElement.classList.remove('mobile-keyboard-open');
        return;
      }

      var keyboardHeight = baseline - vv.height;
      var open = keyboardHeight > 120;
      document.documentElement.classList.toggle('mobile-keyboard-open', open);
    }

    document.addEventListener('focusin', function (event) {
      focused = isEditable(event.target);
      if (focused) window.setTimeout(updateState, 60);
    });

    document.addEventListener('focusout', function () {
      window.setTimeout(function () {
        focused = isEditable(document.activeElement);
        updateState();
      }, 120);
    });

    vv.addEventListener('resize', updateState);
    vv.addEventListener('scroll', updateState);
    window.addEventListener('orientationchange', function () {
      document.documentElement.classList.remove('mobile-keyboard-open');
      focused = false;
      baseline = window.innerHeight || vv.height;
    });
    window.addEventListener('resize', function () {
      if (!focused) refreshBaseline();
      updateState();
    });
  }

  function applySectionPolicy(config) {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    var isShop = path === '/shop';
    var isPolicy = path === '/privacy-policy' || path === '/warranty-terms-and-conditions';
    var isShippingOrReturns = path === '/shipping-delivery' || path === '/returns';
    var isPartPage = /^\/used-[^/]+$/.test(path) && document.body.hasAttribute('data-default-part');

    removeAll('.floating-quote');
    moveTollFreeToHeader(config);
    updateLabels();
    cleanFooterLinks();
    installMobileKeyboardHeaderCollapse();

    if (isShop) {
      removeAll('main > .information-cta');
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }

    if (isPolicy) {
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
      removeAll('main > .information-cta');
    }

    if (isShippingOrReturns) {
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }

    if (isPartPage) {
      removeAll('main > .how, main > .faq, main > .part-specific-faq');
      removeAll('footer > .how, footer > .order-journey, footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }

    numberPrivacySections();
  }

  function schedule(config) {
    window.setTimeout(function () { applySectionPolicy(config || null); }, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { schedule(null); }, { once: true });
  } else {
    schedule(null);
  }

  window.addEventListener('salvagepilot:config', function (event) { schedule(event.detail || null); });
})();
