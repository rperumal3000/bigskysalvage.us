(function () {
  'use strict';

  var API = 'https://api.salvagepilot.com';
  var SITE = location.origin;
  var TEAM = 'team-003';
  var FORM = 'Main Contact';
  var menu = document.querySelector('.menu');
  var links = document.querySelector('#navlinks');

  if (menu && links) {
    menu.addEventListener('click', function () {
      var open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('open', !open);
    });
  }

  var keys = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid',
    'google_ads_account_id', 'google_ads_campaign_id',
    'google_ads_ad_group_id', 'google_ads_ad_id',
    'keyword', 'matchtype', 'device', 'network'
  ];
  var params = new URLSearchParams(location.search);

  keys.forEach(function (key) {
    var value = params.get(key);
    if (!value) return;
    try {
      if (!localStorage.getItem('sp_first_' + key)) localStorage.setItem('sp_first_' + key, value);
      sessionStorage.setItem('sp_last_' + key, value);
    } catch (error) {}
  });

  function tracked(key) {
    try {
      return params.get(key) || sessionStorage.getItem('sp_last_' + key) || localStorage.getItem('sp_first_' + key) || '';
    } catch (error) {
      return params.get(key) || '';
    }
  }

  function tel(value) {
    return 'tel:' + String(value || '').replace(/[^+0-9]/g, '');
  }

  function setText(selector, value) {
    if (!value) return;
    document.querySelectorAll(selector).forEach(function (node) { node.textContent = value; });
  }

  function setHref(selector, value) {
    if (!value) return;
    document.querySelectorAll(selector).forEach(function (node) { node.href = value; });
  }

  function setLines(selector, value) {
    if (!value) return;
    document.querySelectorAll(selector).forEach(function (node) {
      node.textContent = '';
      String(value).split(/\r?\n/).forEach(function (line, index) {
        if (index) node.appendChild(document.createElement('br'));
        node.appendChild(document.createTextNode(line));
      });
    });
  }

  function updateMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) node.setAttribute('content', value);
  }

  function renderPolicy(policy) {
    var root = document.querySelector('[data-policy-content]');
    if (!root || !policy) return;
    var intro = document.querySelector('[data-policy-intro]');
    var version = document.querySelector('[data-policy-version]');
    var sections = document.querySelector('[data-policy-sections]');
    var contact = document.querySelector('[data-policy-contact]');
    if (intro) intro.textContent = policy.intro || '';
    if (version) version.textContent = policy.version ? 'Last updated: ' + policy.version : '';
    if (sections) {
      sections.textContent = '';
      (policy.sections || []).forEach(function (item) {
        var section = document.createElement('section');
        var heading = document.createElement('h2');
        heading.textContent = item.heading;
        section.appendChild(heading);
        (item.paragraphs || []).forEach(function (copy) {
          var paragraph = document.createElement('p');
          paragraph.textContent = copy;
          section.appendChild(paragraph);
        });
        sections.appendChild(section);
      });
    }
    if (contact) {
      contact.textContent = '';
      var heading = document.createElement('h2');
      var copy = document.createElement('p');
      heading.textContent = policy.contact_heading || 'Contact';
      copy.textContent = policy.contact_text || '';
      contact.appendChild(heading);
      contact.appendChild(copy);
    }
    if (policy.title) {
      document.title = policy.title;
      updateMeta('meta[property="og:title"]', policy.title);
    }
  }

  var publicConfig = null;
  var defaultTeamParts = [
    { value: 'Engine', label: 'Engines', page_url: '/used-engines/' },
    { value: 'Transmission', label: 'Transmissions', page_url: '/used-transmissions/' },
    { value: 'ABS Module', label: 'ABS Modules', page_url: '/used-abs-modules/' },
    { value: 'Transfer Case', label: 'Transfer Cases', page_url: '/used-transfer-cases/' },
    { value: 'Axle Assembly', label: 'Axle Assemblies', page_url: '/used-axle-assemblies/' },
    { value: 'Airbag', label: 'Airbags', page_url: '/used-airbags/' },
    { value: 'Steering Column', label: 'Steering Columns', page_url: '/used-steering-columns/' },
    { value: 'Driveshaft', label: 'Driveshafts', page_url: '/used-driveshafts/' }
  ];

  function cleanPartName(value) {
    return String(value || '').replace(/^Used\s+/i, '').trim();
  }

  function teamParts(config) {
    var rows = config && Array.isArray(config.parts_catalog) && config.parts_catalog.length
      ? config.parts_catalog : defaultTeamParts;
    return rows.map(function (item) {
      if (typeof item === 'string') return { value: cleanPartName(item), label: cleanPartName(item), page_url: '#quote' };
      return {
        value: cleanPartName(item.value || item.part_key || item.part_name || item.name),
        label: cleanPartName(item.label || item.part_name || item.name || item.value),
        page_url: item.page_url || '#quote'
      };
    }).filter(function (item) { return item.value && item.label; });
  }

  function renderTeamParts(config) {
    var rows = teamParts(config);
    var menuBox = document.querySelector('#navlinks details > div');
    var menuSummary = document.querySelector('#navlinks details > summary');
    if (menuSummary) menuSummary.textContent = 'Parts We Sell';
    if (menuBox) {
      menuBox.textContent = '';
      rows.forEach(function (item) {
        var link = document.createElement('a');
        link.href = item.page_url;
        link.textContent = item.label;
        menuBox.appendChild(link);
      });
    }

    var footer = document.querySelector('footer');
    var footerGrid = footer && footer.querySelector('.footer-grid');
    if (footerGrid) {
      var existingPartsColumn = Array.from(footerGrid.children).find(function (column) {
        return column.querySelector('h2') && /^Parts$/i.test(column.querySelector('h2').textContent.trim());
      });
      if (existingPartsColumn) existingPartsColumn.remove();
      var oldRow = footer.querySelector('.footer-parts-row');
      if (oldRow) oldRow.remove();
      var row = document.createElement('section');
      row.className = 'footer-parts-row';
      var heading = document.createElement('h2');
      heading.textContent = 'Parts We Sell';
      var links = document.createElement('div');
      rows.forEach(function (item) {
        var link = document.createElement('a');
        link.href = item.page_url;
        link.textContent = item.label;
        links.appendChild(link);
      });
      row.appendChild(heading);
      row.appendChild(links);
      footerGrid.insertAdjacentElement('afterend', row);

      var support = Array.from(footerGrid.children).find(function (column) {
        return column.querySelector('h2') && /Customer Support/i.test(column.querySelector('h2').textContent);
      });
      if (support && !support.querySelector('.commerce-support')) {
        var commerce = document.createElement('div');
        commerce.className = 'commerce-support';
        commerce.innerHTML = '<h3>Accepted Payment Methods</h3><p>Major cards and qualifying flexible-financing options.</p><h3>Shipping Partners</h3><p>Nationwide parcel and freight delivery partners.</p>';
        support.appendChild(commerce);
      }
    }

    var navlinks = document.querySelector('#navlinks');
    if (navlinks && !navlinks.querySelector('[data-track-order]')) {
      var contact = Array.from(navlinks.querySelectorAll(':scope > a')).find(function (a) { return /^Contact$/i.test(a.textContent.trim()); });
      var track = document.createElement('a');
      track.href = '/contact/?topic=track-order';
      track.textContent = 'Track Order';
      track.setAttribute('data-track-order', '');
      if (contact) navlinks.insertBefore(track, contact); else navlinks.appendChild(track);
    }

    var header = document.querySelector('body > header');
    if (header && !header.querySelector('.header-trust')) {
      var trust = document.createElement('div');
      trust.className = 'header-trust';
      trust.innerHTML = '<span aria-label="five star service">★★★★★</span><strong>VIN-Verified OEM Used Parts</strong><a data-toll-phone href="tel:+18669927988">Speak With a Parts Specialist</a><span>Flexible Financing Available</span><small>Buy now and pay over time on qualifying purchases.</small>';
      header.appendChild(trust);
    }
  }

  renderTeamParts(null);

  var configPromise = fetch(
    API + '/api/v1/google-ads-forms/public-config?site_url=' +
    encodeURIComponent(SITE) + '&form_name=' + encodeURIComponent(FORM),
    { headers: { Accept: 'application/json' } }
  ).then(function (response) {
    if (!response.ok) throw new Error('Public configuration unavailable');
    return response.json();
  }).then(function (config) {
    publicConfig = config;
    renderTeamParts(config);
    window.dispatchEvent(new CustomEvent('salvagepilot:config', { detail: config }));
    setText('[data-yard-name]', config.yard_name);
    setText('[data-form-heading]', config.form_heading);
    setText('[data-form-description]', config.form_description);
    setText('[data-local-phone]', config.local_yard_phone);
    setHref('[data-local-phone]', tel(config.local_yard_phone));
    setText('[data-toll-phone]', config.toll_free_phone);
    setHref('[data-toll-phone]', tel(config.toll_free_phone));
    setText('[data-email]', config.public_contact_email);
    setHref('[data-email]', 'mailto:' + config.public_contact_email);
    setText('[data-hours]', config.business_hours_text);
    setLines('[data-warehouse]', config.warehouse_address);
    setLines('[data-registered]', config.registered_address);
    setText('[data-service]', config.service_area_text);
    setText('[data-footer-one]', config.footer_line_1);
    setText('[data-footer-two]', config.footer_line_2);
    setHref('[data-privacy]', config.privacy_url);
    setHref('[data-warranty]', config.warranty_url);
    setText('[data-warranty-period]', config.warranty_period_text);

    if (config.logo_url) {
      document.querySelectorAll('[data-yard-logo]').forEach(function (image) {
        image.src = config.logo_url;
        image.alt = config.yard_name || 'Salvage yard';
      });
    }

    if (document.body.getAttribute('data-configure-seo-title') === 'true' && config.seo_title) {
      document.title = config.seo_title;
      updateMeta('meta[property="og:title"]', config.seo_title);
      updateMeta('meta[name="twitter:title"]', config.seo_title);
      var pageSchema = document.querySelector('script[data-page-schema]');
      if (pageSchema) {
        try {
          var schema = JSON.parse(pageSchema.textContent);
          (schema['@graph'] || []).forEach(function (item) {
            if (item['@type'] === 'WebPage') item.name = config.seo_title;
            if (item['@type'] === 'WebSite') item.name = config.yard_name;
            if (Array.isArray(item['@type']) && item['@type'].indexOf('Organization') !== -1) {
              item.name = config.yard_name;
              item.telephone = config.local_yard_phone;
              item.email = config.public_contact_email;
            }
          });
          pageSchema.textContent = JSON.stringify(schema);
        } catch (error) {}
      }
    }

    var policyType = document.body.getAttribute('data-policy');
    if (policyType && config.policies) renderPolicy(config.policies[policyType]);
    return config;
  }).catch(function () {
    document.documentElement.classList.add('config-fallback');
    return null;
  });

  var form = document.querySelector('#quote');
  if (form) initQuoteForm(form);

  function initQuoteForm(form) {
    var year = form.elements.year;
    var make = form.elements.make;
    var model = form.elements.model;
    var part = form.elements.partType;
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    var cont = form.querySelector('[data-continue]');
    var back = form.querySelector('[data-back]');
    var cacheKey = 'bss_lead_bootstrap_v3';
    var catalog = null;
    var vehicleMap = new Map();
    var loading = null;

    function option(select, value, label) {
      var item = document.createElement('option');
      item.value = value;
      item.textContent = label || value;
      select.appendChild(item);
    }

    function reset(select, label) {
      select.textContent = '';
      option(select, '', label);
      select.value = '';
    }

    for (var value = new Date().getFullYear() + 1; value >= 1900; value--) option(year, String(value));

    function hydrate(data) {
      catalog = data;
      vehicleMap = new Map();
      (data.vehicles || data.make_models || []).forEach(function (vehicle) {
        var maker = String(vehicle.make || '').trim();
        if (!maker) return;
        if (!vehicleMap.has(maker)) vehicleMap.set(maker, new Set());
        (Array.isArray(vehicle.models) ? vehicle.models : [vehicle.model].filter(Boolean)).forEach(function (name) {
          vehicleMap.get(maker).add(String(name).replace(new RegExp('^' + maker + '\\s+', 'i'), '').trim());
        });
      });
      var selected = part.value;
      reset(part, 'Select part');
      teamParts(publicConfig).forEach(function (item) {
        option(part, item.value, item.label);
      });
      selected = cleanPartName(selected || document.body.getAttribute('data-default-part'));
      if (selected && Array.from(part.options).some(function (item) { return item.value === selected; })) part.value = selected;
      reset(make, 'Select make');
      Array.from(vehicleMap.keys()).sort().forEach(function (name) { option(make, name); });
      make.disabled = false;
    }

    window.addEventListener('salvagepilot:config', function () {
      if (catalog) hydrate(catalog);
    });

    function load() {
      if (catalog) return Promise.resolve(catalog);
      if (loading) return loading;
      try {
        var cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
        if (cached && (!cached.expires_at || Date.parse(cached.expires_at) > Date.now())) {
          hydrate(cached);
          return Promise.resolve(cached);
        }
      } catch (error) {}
      loading = fetch(API + '/api/public/lead-form/bootstrap', { headers: { Accept: 'application/json' } })
        .then(function (response) {
          if (!response.ok) throw new Error('Catalog unavailable');
          return response.json();
        })
        .then(function (data) {
          try { sessionStorage.setItem(cacheKey, JSON.stringify(data)); } catch (error) {}
          hydrate(data);
          return data;
        })
        .catch(function () {
          var status = form.querySelector('.form-status');
          status.className = 'form-status error';
          status.textContent = 'Vehicle selections could not load. Please call us or try again.';
          throw new Error('Catalog unavailable');
        })
        .finally(function () { loading = null; });
      return loading;
    }

    form.addEventListener('pointerdown', load, { once: true });
    [year, make, model, part].forEach(function (field) {
      field.addEventListener('focus', load, { once: true });
    });
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 1500 });
    } else {
      window.setTimeout(load, 500);
    }

    make.addEventListener('change', function () {
      reset(model, 'Select model');
      Array.from(vehicleMap.get(make.value) || []).sort().forEach(function (name) { option(model, name); });
      model.disabled = model.options.length < 2;
    });

    cont.addEventListener('click', function () {
      load().then(function () {
        var required = [year, part, make, model];
        for (var index = 0; index < required.length; index++) {
          if (!required[index].value) {
            required[index].reportValidity();
            return;
          }
        }
        form.querySelector('.selection-summary').textContent =
          year.value + ' ' + make.value + ' ' + model.value + ' — ' + part.value;
        var availability = step2.querySelector('.availability-summary');
        if (!availability) {
          availability = document.createElement('div');
          availability.className = 'availability-summary';
          availability.innerHTML = '<strong><span data-available-quantity></span> matching units available</strong><span>across <b data-available-locations></b> network locations</span><small>Availability changes continuously. A specialist will confirm the exact compatible unit.</small>';
          step2.insertBefore(availability, step2.querySelector('.grid'));
        }
        var quantityMax = Math.max(1, Number(publicConfig && publicConfig.availability_quantity_max) || 12);
        var locationMax = Math.max(1, Number(publicConfig && publicConfig.availability_location_max) || 5);
        availability.querySelector('[data-available-quantity]').textContent = String(1 + Math.floor(Math.random() * quantityMax));
        availability.querySelector('[data-available-locations]').textContent = String(1 + Math.floor(Math.random() * locationMax));
        step1.hidden = true;
        step2.hidden = false;
        form.elements.first_name.focus({ preventScroll: true });
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }).catch(function () {});
    });

    back.addEventListener('click', function () {
      step2.hidden = true;
      step1.hidden = false;
    });

    var submitButton = form.querySelector('button[type="submit"]');
    var defaultSubmitLabel = submitButton ? submitButton.textContent : 'Get Exact Price & Availability';
    var submitting = false;

    function resetSubmissionState() {
      form.querySelectorAll('.form-status').forEach(function (status) {
        status.className = 'form-status';
        status.textContent = '';
      });
      if (submitButton && !submitting) {
        submitButton.disabled = false;
        submitButton.textContent = defaultSubmitLabel;
      }
    }

    form.addEventListener('input', resetSubmissionState);
    form.addEventListener('change', resetSubmissionState);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var button = form.querySelector('button[type="submit"]');
      var status = step2.querySelector('.form-status');
      var business = {
        year: year.value,
        make: make.value,
        model: model.value,
        part_type: part.value,
        vin: data.get('vin') || null,
        delivery_zip: data.get('zip'),
        notes: data.get('notes') || null,
        landing_page_url: location.href
      };
      keys.forEach(function (key) { business[key] = tracked(key); });
      var payload = {
        tenant_id: null,
        sales_team_id: TEAM,
        site_url: SITE,
        landing_page: location.pathname + location.search,
        referrer: document.referrer || '',
        source: 'sales3_google_ads',
        form_name: FORM,
        form_type: 'Google Ads',
        contact_name: (data.get('first_name') + ' ' + data.get('last_name')).trim(),
        first_name: data.get('first_name'),
        last_name: data.get('last_name'),
        contact_email: data.get('email'),
        contact_phone: data.get('phone'),
        zip: data.get('zip'),
        message: 'Need ' + year.value + ' ' + make.value + ' ' + model.value + ' ' + part.value,
        business_data: business,
        honeypot: data.get('company') || '',
        submitted_at: new Date().toISOString()
      };
      keys.forEach(function (key) { payload[key] = tracked(key); });
      submitting = true;
      button.disabled = true;
      button.textContent = 'Creating your request…';

      fetch(API + '/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).then(function (response) {
        if (!response.ok) return response.text().then(function (text) { throw new Error(text || 'Request failed'); });
        return response.json();
      }).then(function (lead) {
        status.className = 'form-status success';
        status.textContent = 'Thank you. Your request was received. A parts specialist will contact you shortly.';
        submitting = false;
        button.textContent = 'Request Received';
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'salvagepilot_lead_submitted',
          lead_id: lead.lead_id || lead.id || '',
          sales_team_id: TEAM,
          gclid: tracked('gclid'),
          campaign_id: tracked('google_ads_campaign_id') || tracked('utm_campaign')
        });
        if (window.gtag) window.gtag('event', 'generate_lead', { lead_id: lead.lead_id || lead.id || '' });
      }).catch(function () {
        submitting = false;
        status.className = 'form-status error';
        status.textContent = 'We could not submit the request. Please call us or try again.';
        button.disabled = false;
        button.textContent = 'Get Exact Price & Availability';
      });
    });
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href$="#quote"], a[href="#quote"], .floating-quote');
    if (!link || !form) return;
    event.preventDefault();
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#quote');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  var chatButton = document.querySelector('.chat-button');
  var chat = document.querySelector('#chat');
  if (chatButton && chat) initChat(chatButton, chat);

  function initChat(chatButton, chat) {
    var close = chat.querySelector('header button');
    var start = document.querySelector('#chat-start');
    var compose = document.querySelector('#chat-compose');
    var messages = document.querySelector('#chat-messages');
    var token = localStorage.getItem('pilotcore_chat_token') || '';

    function openChat(open) {
      chat.hidden = !open;
      chatButton.setAttribute('aria-expanded', String(open));
      if (open && token) loadChat();
    }

    function render(rows) {
      messages.textContent = '';
      rows.forEach(function (message) {
        var paragraph = document.createElement('p');
        paragraph.textContent = message.body_text;
        paragraph.className = message.direction === 'inbound' ? 'customer-message' : 'support-message';
        messages.appendChild(paragraph);
      });
    }

    function loadChat() {
      return fetch(API + '/api/public/chat/messages', {
        headers: { Authorization: 'Bearer ' + token }
      }).then(function (response) {
        if (!response.ok) throw new Error('Chat unavailable');
        return response.json();
      }).then(function (data) {
        render(data.messages || []);
        start.hidden = true;
        compose.hidden = false;
      });
    }

    chatButton.addEventListener('click', function () { openChat(chat.hidden); });
    close.addEventListener('click', function () { openChat(false); });

    start.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(start);
      fetch(API + '/api/public/chat/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site_url: SITE,
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          resume_token: token || null
        })
      }).then(function (response) {
        if (!response.ok) throw new Error('Chat unavailable');
        return response.json();
      }).then(function (session) {
        token = session.access_token;
        localStorage.setItem('pilotcore_chat_token', token);
        return loadChat();
      });
    });

    compose.addEventListener('submit', function (event) {
      event.preventDefault();
      var field = compose.elements.message;
      var body = field.value.trim();
      if (!body) return;
      fetch(API + '/api/public/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ body_text: body })
      }).then(function (response) {
        if (!response.ok) throw new Error('Message failed');
        field.value = '';
        return loadChat();
      });
    });

    if (token) {
      start.hidden = true;
      compose.hidden = false;
    }
  }

  window.pilotcoreYardConfig = configPromise;
})();