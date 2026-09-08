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

    if (existing.nextElementSibling !== local) local.parentNode.insertBefore(existing, local);
    removeAll('.floating-call');
  }

  function addLine(parent, label, value, href) {
    var row = document.createElement('div');
    row.className = 'specialist-line';
    var key = document.createElement('strong');
    key.textContent = label;
    row.appendChild(key);
    row.appendChild(document.createTextNode(' : '));
    if (href) {
      var link = document.createElement('a');
      link.href = href;
      link.textContent = value;
      row.appendChild(link);
    } else {
      row.appendChild(document.createTextNode(value || ''));
    }
    parent.appendChild(row);
  }

  function formatSpecialistContacts(config) {
    var specialist = document.querySelector('footer .footer-specialists');
    if (!specialist) return;
    var content = (config && config.storefront_content) || {};
    var toll = (config && config.toll_free_phone) || '(866) 992-7988';
    var fax = content.fax_phone || '+1 (321) 900-4322';
    var mainEmail = (config && config.public_contact_email) || 'sales3@bigskysalvage.com';
    var contacts = Array.isArray(content.team_contacts) && content.team_contacts.length
      ? content.team_contacts
      : [{display_name:'Steve Adams', job_title:'Delivery Manager', extension:'101', phone:'+1 (321) 465-7213', email:'steve@bigskysalvage.com'}];

    specialist.textContent = '';
    var heading = document.createElement('h2');
    heading.textContent = 'Big Sky Sales-3 Team Contacts';
    specialist.appendChild(heading);

    var grid = document.createElement('div');
    grid.className = 'specialist-contact-grid';

    var main = document.createElement('article');
    main.className = 'specialist-card specialist-main';
    var mainTitle = document.createElement('h3');
    mainTitle.textContent = 'Sales-3 Team Main';
    main.appendChild(mainTitle);
    addLine(main, 'Main', toll, tel(toll));
    addLine(main, 'Fax', fax, null);
    addLine(main, 'Email', mainEmail, 'mailto:' + mainEmail);
    grid.appendChild(main);

    contacts.forEach(function (person, index) {
      var card = document.createElement('article');
      card.className = 'specialist-card specialist-person-card';
      var name = person.display_name || [person.first_name, person.last_name].filter(Boolean).join(' ') || 'Parts Specialist';
      var title = document.createElement('h3');
      title.textContent = String(index + 1) + '. ' + name + (person.job_title ? ', ' + person.job_title : '');
      card.appendChild(title);

      var phoneLine = document.createElement('div');
      phoneLine.className = 'specialist-phone-line';
      if (person.extension) phoneLine.appendChild(document.createTextNode('Ext ' + person.extension));
      var phoneValue = person.phone || (config && config.local_yard_phone) || '';
      if (person.extension && phoneValue) phoneLine.appendChild(document.createTextNode(' or '));
      if (phoneValue) {
        var phone = document.createElement('a');
        phone.href = tel(phoneValue);
        phone.textContent = phoneValue;
        phoneLine.appendChild(phone);
      }
      card.appendChild(phoneLine);

      var emailValue = person.email || mainEmail;
      var email = document.createElement('a');
      email.className = 'specialist-email';
      email.href = 'mailto:' + emailValue;
      email.textContent = emailValue;
      card.appendChild(email);
      grid.appendChild(card);
    });

    specialist.appendChild(grid);
  }

  function updateLabels(config) {
    formatSpecialistContacts(config || {});
    var chatHeader = document.querySelector('.chat > header');
    if (chatHeader) {
      var close = chatHeader.querySelector('button');
      if (chatHeader.firstChild && chatHeader.firstChild.nodeType === 3) chatHeader.firstChild.textContent = 'Big Sky Sales-3 Team Customer Support ';
      else chatHeader.insertBefore(document.createTextNode('Big Sky Sales-3 Team Customer Support '), chatHeader.firstChild);
      if (close) chatHeader.appendChild(close);
    }
  }

  function ensureOrderStatusLink() {
    document.querySelectorAll('[data-track-order]').forEach(function (link) {
      link.href = '/order-status/';
      link.hidden = false;
    });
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

  function setFindLabel() {
    document.querySelectorAll('#quote [data-continue]').forEach(function (button) {
      button.textContent = 'Find';
    });
  }

  function replacePartFormWithVisual(config) {
    if (!config) return;
    var form = document.querySelector('main .hero #quote');
    var hero = document.querySelector('main .hero');
    var visual = document.querySelector('main .part-visual');
    if (!form || !hero || !visual) return;

    visual.classList.add('hero-part-visual');
    form.replaceWith(visual);
    var skip = document.querySelector('a.skip[href="#quote"]');
    if (skip) skip.href = '/#quote';
  }

  function installQuoteTopBehavior() {
    if (document.documentElement.dataset.quoteTopInstalled === 'true') return;
    document.documentElement.dataset.quoteTopInstalled = 'true';
    document.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a[href$="#quote"]');
      if (!link) return;
      var target;
      try { target = new URL(link.href, location.href); } catch (error) { return; }
      if (target.pathname === location.pathname) {
        event.preventDefault();
        if (history.replaceState) history.replaceState(null, '', '#quote');
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    });
    function topForQuoteHash() {
      if (location.hash === '#quote') window.setTimeout(function () { window.scrollTo(0, 0); }, 50);
    }
    window.addEventListener('hashchange', topForQuoteHash);
    window.addEventListener('load', topForQuoteHash, {once:true});
    topForQuoteHash();
  }

  function installMobileKeyboardHeaderCollapse() {
    if (document.documentElement.dataset.mobileKeyboardHeaderInstalled === 'true') return;
    document.documentElement.dataset.mobileKeyboardHeaderInstalled = 'true';
    var vv = window.visualViewport;
    if (!vv) return;
    var baseline = Math.max(window.innerHeight || 0, vv.height || 0);
    var focused = false;
    function isEditable(node) { return !!(node && node.matches && node.matches('input, textarea, select, [contenteditable="true"]')); }
    function refreshBaseline() { if (!focused) baseline = Math.max(window.innerHeight || 0, vv.height || 0); }
    function updateState() {
      if (window.innerWidth > 900) { document.documentElement.classList.remove('mobile-keyboard-open'); return; }
      if (!focused) { refreshBaseline(); document.documentElement.classList.remove('mobile-keyboard-open'); return; }
      document.documentElement.classList.toggle('mobile-keyboard-open', baseline - vv.height > 120);
    }
    document.addEventListener('focusin', function (event) { focused = isEditable(event.target); if (focused) window.setTimeout(updateState, 60); });
    document.addEventListener('focusout', function () { window.setTimeout(function () { focused = isEditable(document.activeElement); updateState(); }, 120); });
    vv.addEventListener('resize', updateState);
    vv.addEventListener('scroll', updateState);
    window.addEventListener('orientationchange', function () { document.documentElement.classList.remove('mobile-keyboard-open'); focused = false; baseline = window.innerHeight || vv.height; });
    window.addEventListener('resize', function () { if (!focused) refreshBaseline(); updateState(); });
  }

  function applySectionPolicy(config) {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    var isShop = path === '/shop';
    var isOrderStatus = path === '/order-status';
    var isPolicy = path === '/privacy-policy' || path === '/warranty-terms-and-conditions';
    var isShippingOrReturns = path === '/shipping-delivery' || path === '/returns';
    var isPartPage = /^\/used-[^/]+$/.test(path) && document.body.hasAttribute('data-default-part');

    removeAll('.floating-quote');
    moveTollFreeToHeader(config);
    updateLabels(config);
    ensureOrderStatusLink();
    cleanFooterLinks();
    setFindLabel();
    installQuoteTopBehavior();
    installMobileKeyboardHeaderCollapse();

    if (isShop || isOrderStatus) {
      removeAll('main > .information-cta');
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    }
    if (isPolicy) {
      removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
      removeAll('main > .information-cta');
    }
    if (isShippingOrReturns) removeAll('footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
    if (isPartPage) {
      removeAll('main > .how, main > .faq:not(.part-specific-faq)');
      removeAll('footer > .how, footer > .order-journey, footer > .about-summary, footer > .customer-experience, footer > .footer-parts-row');
      replacePartFormWithVisual(config);
    }
    numberPrivacySections();
  }

  function schedule(config) { window.setTimeout(function () { applySectionPolicy(config || null); }, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { schedule(null); }, { once: true }); else schedule(null);
  window.addEventListener('salvagepilot:config', function (event) { schedule(event.detail || null); });
})();
