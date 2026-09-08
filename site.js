(function () {
  'use strict';

  // Canonical shared site components. All pages use these same definitions so a
  // future header/footer/form/menu change is made once in site.js and appears everywhere.
  function renderSharedSiteComponents() {
    var header = document.querySelector('body > header');
    if (header) {
      header.innerHTML = '<nav><a class="brand" href="/"><img data-yard-logo src="/assets/logo.webp" width="260" height="72" alt="Big Sky Salvage"></a><button class="menu" aria-expanded="false" aria-controls="navlinks">Menu</button><div id="navlinks"><a href="/">Home</a><details><summary>Parts We Sell</summary><div></div></details><a href="/warranty-terms-and-conditions/">Warranty</a><a href="/privacy-policy/">Privacy</a><a href="/shop/">Shop</a><a data-track-order href="#">Order Status</a><a class="button small" href="#quote">Get Quote</a></div><a class="header-phone" data-local-phone href="tel:+13214657213">(321) 465-7213</a></nav>';
    }

    var form = document.querySelector('#quote');
    if (form) {
      var teamId = form.getAttribute('data-sales-team-id') || 'team-003';
      form.className = 'quote';
      form.setAttribute('data-sales-team-id', teamId);
      form.innerHTML = '<div><p class="eyebrow">FAST PARTS REQUEST</p><h2 data-form-heading>Get Your Free Quote</h2><a class="quote-phone" data-toll-phone href="tel:+18669927988">(866) 992-7988</a><p data-form-description>BIG SKY SALVAGE LLC is a trusted supplier of quality used OEM auto parts and a participating yard in the U.S. Largest Salvage Network, powered by SalvagePilot technology.</p></div><input type="text" name="company" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="quote-step" data-step="1"><div class="grid"><label>Part needed<select name="partType" required><option value="">Select part</option></select></label><label>Make<select name="make" required disabled><option value="">Select make</option></select></label><label>Model<select name="model" required disabled><option value="">Select model</option></select></label><label>Model year<select name="year" required><option value="">Select year</option></select></label></div><button class="button submit" type="button" data-continue>Continue</button><div class="form-status" role="status" aria-live="polite"></div></div><div class="quote-step" data-step="2" hidden><div class="selection-summary"></div><div class="grid"><label>First name<input name="first_name" autocomplete="given-name" required></label><label>Last name<input name="last_name" autocomplete="family-name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Delivery ZIP<input name="zip" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" maxlength="5" required></label><label>VIN <span>(recommended)</span><input name="vin" minlength="11" maxlength="17" autocapitalize="characters"></label><label class="wide">Additional details <span>(optional)</span><textarea name="notes" rows="3"></textarea></label></div><button class="button submit" type="submit">Get Exact Price &amp; Availability</button><button class="back" type="button" data-back>Back</button><div class="form-status" role="status" aria-live="polite"></div><small>By submitting, you agree that Big Sky Salvage may contact you about this request. Message and data rates may apply.</small></div>';
    }

    var footer = document.querySelector('body > footer');
    if (footer) {
      footer.id = 'contact';
      footer.innerHTML = '<div class="footer-grid"><div><img data-yard-logo src="/assets/logo.webp" width="230" height="76" alt="Big Sky Salvage"><p class="footer-payment-text">Secure payment options are available when your order is confirmed with a parts specialist.</p><p>Used auto parts sourcing with fitment support and nationwide shipping options.</p><p>Big Sky Salvage LLC serves customers nationwide through dedicated sales teams and the U.S. Largest Salvage Network.</p></div><div><h2>Parts</h2></div><div><h2>Contact Us</h2><h3>Registered Address</h3><p data-registered></p><h3>Warehouse Location</h3><p data-warehouse></p><h3>Service Area</h3><p data-service></p></div><div><h2>Customer Support</h2><a data-privacy href="/privacy-policy/">Privacy Policy</a><a data-warranty href="/warranty-terms-and-conditions/">Warranty &amp; Terms</a><a href="/returns/">Returns</a><a href="/shipping-delivery/">Shipping &amp; Delivery</a><a href="/contact/">Contact</a><a href="/#quote">Get Quote</a></div></div><div class="legal"><span data-footer-one>Copyright © 2026 Big Sky Salvage LLC</span><span data-footer-two>Powered by U.S. Largest Salvage Network LLC</span></div>';
    }
  }

  renderSharedSiteComponents();

  // Keep every page on the same current presentation assets as the home page.
  (function ensureHomeShellAssets() {
    if (!document.querySelector('link[href*="/ui-polish.css"]')) {
      var polishCss = document.createElement('link');
      polishCss.rel = 'stylesheet';
      polishCss.href = '/ui-polish.css?v=20260907-2';
      document.head.appendChild(polishCss);
    }
    [
      ['/footer-overrides.js?v=20260907-10', 'footer-overrides.js'],
      ['/ui-polish.js?v=20260907-2', 'ui-polish.js']
    ].forEach(function (asset) {
      if (document.querySelector('script[src*="/' + asset[1] + '"]')) return;
      var script = document.createElement('script');
      script.src = asset[0];
      script.async = false;
      script.onload = function () {
        if (window.pilotcoreYardConfig && typeof window.pilotcoreYardConfig.then === 'function') {
          window.pilotcoreYardConfig.then(function (config) {
            if (config) window.dispatchEvent(new CustomEvent('salvagepilot:config', { detail: config }));
          }).catch(function () {});
        }
      };
      document.head.appendChild(script);
    });
  })();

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

  function closeMobileNavigation(event) {
    document.querySelectorAll('#navlinks details[open]').forEach(function (details) {
      if (!details.contains(event.target)) details.removeAttribute('open');
    });
    if (menu && links && links.classList.contains('open') && !links.contains(event.target) && !menu.contains(event.target)) {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }
  }
  document.addEventListener('pointerdown', closeMobileNavigation, true);
  document.addEventListener('click', closeMobileNavigation);
  if (links) links.addEventListener('click', function (event) {
    if (!event.target.closest('a')) return;
    links.classList.remove('open');
    if (menu) menu.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('#navlinks details[open]').forEach(function (details) { details.removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') document.querySelectorAll('#navlinks details[open]').forEach(function (details) { details.removeAttribute('open'); });
  });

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

  function message(config, key, fallback, values) {
    var template = config && config.site_messages && config.site_messages[key];
    var output = String(template || fallback || '');
    var replacements = Object.assign({
      yard_name: config && config.yard_name || 'The salvage yard',
      yard_display_name: config && config.yard_display_name || 'Our team',
      network_name: config && config.network_name || 'U.S. Largest Salvage Network',
      technology_name: config && config.technology_name || 'SalvagePilot',
      sales_team_name: config && config.sales_team_name || 'sales team',
      payment_split_threshold: config && Number(config.payment_split_threshold || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
    }, values || {});
    Object.keys(replacements).forEach(function (name) {
      output = output.split('{' + name + '}').join(String(replacements[name]));
    });
    return output;
  }

  function partIcon(item) {
    if (item && item.icon && item.icon !== '⚙') return item.icon;
    var name = cleanPartName(item && (item.value || item.label)).toLowerCase();
    var icons = {
      'engine': '⚙️', 'transmission': '🔩', 'abs module': '🛑', 'transfer case': '🔄',
      'axle assembly': '🚙', 'airbag': '🛡️', 'steering column': '⭕', 'driveshaft': '🔧',
      'wheel': '🛞', 'headlight': '💡', 'radiator': '🌡️', 'a/c compressor': '❄️'
    };
    return icons[name] || '🔧';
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
    { value: 'Engine', label: 'Engines', page_url: '/used-engines/', description: 'Quality OEM engine assemblies selected for compatibility review, available mileage details, warranty options and nationwide freight delivery.', questions: [
      { question: 'What information helps match an engine?', answer: 'The VIN, engine size, emissions label, drivetrain and production date can all affect engine interchange.' },
      { question: 'What is included with an engine?', answer: 'Included components vary by unit. Your written quote identifies the exact assembly, mileage when available and included accessories.' }
    ]},
    { value: 'Transmission', label: 'Transmissions', page_url: '/used-transmissions/', description: 'OEM automatic and manual transmission assemblies reviewed for drivetrain, production and interchange compatibility.', questions: [
      { question: 'How is transmission fitment verified?', answer: 'We review the VIN, drivetrain, transmission code, production date and available interchange information.' },
      { question: 'Are programming and fluids included?', answer: 'Programming, relearn procedures, fluids and installation items depend on the vehicle and are confirmed separately.' }
    ]},
    { value: 'ABS Module', label: 'ABS Modules', page_url: '/used-abs-modules/', description: 'OEM ABS pumps and control modules identified using part numbers, vehicle options and programming requirements.', questions: [
      { question: 'Why is the ABS part number important?', answer: 'Similar vehicles can use different pumps or control modules, so the visible OEM number is often required.' },
      { question: 'Will an ABS module require programming?', answer: 'Many modules require coding, calibration or bleeding procedures by a qualified repair facility.' }
    ]},
    { value: 'Transfer Case', label: 'Transfer Cases', page_url: '/used-transfer-cases/', description: 'OEM transfer cases matched to drivetrain, transmission, ratio, option codes and production details.', questions: [
      { question: 'What determines transfer-case compatibility?', answer: 'Drivetrain, transmission, gear ratio, option codes, production date and casting or tag numbers may affect fitment.' },
      { question: 'Is the shift motor included?', answer: 'Included accessories vary by unit and will be stated on the written quote.' }
    ]},
    { value: 'Axle Assembly', label: 'Axle Assemblies', page_url: '/used-axle-assemblies/', description: 'Front and rear OEM axle assemblies reviewed for ratio, drivetrain, braking and suspension configuration.', questions: [
      { question: 'Why must the axle ratio match?', answer: 'An incorrect ratio can cause drivetrain damage or improper operation, especially on four-wheel-drive vehicles.' },
      { question: 'What axle details should I provide?', answer: 'Provide the VIN, front or rear position, drivetrain, ratio or tag number, and relevant option codes when available.' }
    ]},
    { value: 'Airbag', label: 'Airbags', page_url: '/used-airbags/', description: 'OEM SRS components identified by position, color, part number and vehicle restraint-system configuration.', questions: [
      { question: 'Can every used airbag be installed?', answer: 'Compatibility and legal requirements vary. A qualified repair facility must inspect and install all SRS components.' },
      { question: 'Are sensors and modules included?', answer: 'Only components specifically listed on the written quote are included.' }
    ]},
    { value: 'Steering Column', label: 'Steering Columns', page_url: '/used-steering-columns/', description: 'OEM steering columns matched for ignition, controls, adjustment features and electronic compatibility.', questions: [
      { question: 'Which steering-column options matter?', answer: 'Tilt, telescoping, ignition type, column controls, electronic modules and production date can affect compatibility.' },
      { question: 'Is the steering wheel included?', answer: 'Included components vary; the written quote identifies the exact assembly being supplied.' }
    ]},
    { value: 'Driveshaft', label: 'Driveshafts', page_url: '/used-driveshafts/', description: 'OEM front and rear driveshafts reviewed for wheelbase, drivetrain, transmission and flange configuration.', questions: [
      { question: 'Why does wheelbase matter for a driveshaft?', answer: 'Different cab, bed and wheelbase configurations can change driveshaft length and design.' },
      { question: 'What measurements or numbers help?', answer: 'Provide the VIN, position, drivetrain, wheelbase, transmission and any visible tag or casting numbers.' }
    ]}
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
        page_url: item.page_url || '#quote',
        description: item.description || 'Fitment guidance, availability verification and nationwide delivery options.',
        icon: partIcon(item),
        popular: item.popular !== false,
        questions: Array.isArray(item.questions) ? item.questions : []
      };
    }).filter(function (item) { return item.value && item.label; });
  }

  function renderEmphasizedDescription(config) {
    document.querySelectorAll('[data-form-description]').forEach(function (node) {
      var displayName = config.yard_display_name || String(config.yard_name || '').replace(/\s+LLC$/i, '');
      var text = String(config.form_description || '').replace(config.yard_name || '', displayName);
      var terms = [displayName, config.network_name, config.technology_name].filter(Boolean);
      node.textContent = '';
      while (text) {
        var next = null;
        terms.forEach(function (term) {
          var index = text.indexOf(term);
          if (index >= 0 && (!next || index < next.index)) next = { index: index, term: term };
        });
        if (!next) {
          node.appendChild(document.createTextNode(text));
          break;
        }
        if (next.index) node.appendChild(document.createTextNode(text.slice(0, next.index)));
        var strong = document.createElement('strong');
        strong.textContent = next.term;
        node.appendChild(strong);
        text = text.slice(next.index + next.term.length);
      }
    });
  }

  function templateValue(value, config) {
    return String(value || '')
      .replace(/\{toll_free_phone\}/g, config.toll_free_phone || '')
      .replace(/\{toll_free_phone_tel\}/g, tel(config.toll_free_phone || '').replace(/^tel:/, ''))
      .replace(/\{business_hours_text\}/g, config.business_hours_text || '')
      .replace(/\{yard_display_name\}/g, config.yard_display_name || '');
  }

  function partSalesTitle(item) {
    return 'Used ' + cleanPartName(item.value || item.label) + ' for Sale';
  }

  function renderPartners(config) {
    var header = document.querySelector('body > header');
    if (!header) return;
    var old = header.querySelector('.header-partners');
    if (old) old.remove();
    var groups = (config && config.partner_logos) || {};
    var content = (config && config.storefront_content) || {};
    var configuredLabels = content.header_group_labels || {};
    var labels = { shipping: configuredLabels.shipping || 'SHIPPING', payments: configuredLabels.payments || 'PAYMENTS', financing: configuredLabels.financing || 'FINANCING' };
    var section = document.createElement('section');
    section.className = 'header-partners';
    Object.keys(labels).forEach(function (key) {
      var items = Array.isArray(groups[key]) ? groups[key] : [];
      if (!items.length) return;
      var group = document.createElement('div');
      group.className = 'header-partner-group';
      var heading = document.createElement('strong');
      heading.textContent = labels[key];
      group.appendChild(heading);
      items.forEach(function (item) {
        var holder = document.createElement('span');
        holder.className = 'partner-logo';
        if (item.logo_url) {
          var image = document.createElement('img');
          image.src = item.logo_url;
          image.alt = item.name || '';
          image.loading = 'lazy';
          image.decoding = 'async';
          image.referrerPolicy = 'no-referrer';
          image.addEventListener('error', function () {
            holder.textContent = item.name || '';
            holder.classList.add('text-fallback');
          }, { once: true });
          holder.appendChild(image);
        } else {
          holder.textContent = item.name || '';
        }
        group.appendChild(holder);
      });
      section.appendChild(group);
    });
    var nav = header.querySelector('nav');
    if (section.children.length) header.insertBefore(section, nav);
  }

  function renderCommonFaqs(config) {
    var section = document.querySelector('main > .faq:not(.part-specific-faq)');
    var rows = config && Array.isArray(config.common_faqs) ? config.common_faqs : [];
    if (!section || !rows.length) return;
    section.querySelectorAll('details').forEach(function (node) { node.remove(); });
    rows.forEach(function (row) {
      if (!row.question || !row.answer) return;
      var detail = document.createElement('details');
      var summary = document.createElement('summary');
      var answer = document.createElement('p');
      summary.textContent = row.question;
      answer.textContent = row.answer;
      detail.appendChild(summary);
      detail.appendChild(answer);
      section.appendChild(detail);
    });
  }

  function renderContactContent(config) {
    if (location.pathname.indexOf('/contact') !== 0) return;
    var content = config.contact_content || {};
    if (content.title) document.title = content.title;
    updateMeta('meta[name="description"]', content.meta_description);
    updateMeta('meta[property="og:title"]', content.title);
    updateMeta('meta[property="og:description"]', content.meta_description);
    setText('.information-page .page-heading .eyebrow', content.eyebrow);
    setText('.information-page .page-heading h1', content.heading);
    setText('.information-page .page-heading > p:last-child', content.intro);
    setText('.contact-grid > div:first-child h2', content.sales_heading);
    var locationHeadings = document.querySelectorAll('.contact-grid > div:last-child h2');
    if (locationHeadings[0] && content.warehouse_heading) locationHeadings[0].textContent = content.warehouse_heading;
    if (locationHeadings[1] && content.registered_heading) locationHeadings[1].textContent = content.registered_heading;
    if (locationHeadings[2] && content.service_heading) locationHeadings[2].textContent = content.service_heading;
    var sections = document.querySelectorAll('.information-page article > section');
    var prep = sections[1];
    if (prep) {
      if (prep.querySelector('h2') && content.preparation_heading) prep.querySelector('h2').textContent = content.preparation_heading;
      if (prep.querySelector('p') && content.preparation_text) prep.querySelector('p').textContent = content.preparation_text;
    }
    setText('.information-cta h2', content.cta_heading);
    setText('.information-cta p', content.cta_text);
  }

  function renderPartExperience(config) {
    var current = cleanPartName(document.body.getAttribute('data-default-part'));
    if (!current) return;
    var item = teamParts(config).find(function (row) { return row.value.toLowerCase() === current.toLowerCase(); });
    if (!item) return;
    var figure = document.querySelector('.part-visual');
    if (figure && item.description) {
      var caption = figure.querySelector('figcaption');
      if (caption) caption.textContent = item.description;
    }
    var existing = document.querySelector('.part-specific-faq');
    if (existing) existing.remove();
    if (item.questions && item.questions.length) {
      var genericFaq = document.querySelector('main > .faq');
      var section = document.createElement('section');
      section.className = 'faq part-specific-faq';
      var eyebrow = document.createElement('p');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = item.label.toUpperCase() + ' QUESTIONS';
      var heading = document.createElement('h2');
      heading.textContent = item.label + ' — part-specific questions';
      section.appendChild(eyebrow);
      section.appendChild(heading);
      item.questions.forEach(function (row) {
        var detail = document.createElement('details');
        var summary = document.createElement('summary');
        var answer = document.createElement('p');
        summary.textContent = row.question;
        answer.textContent = row.answer;
        detail.appendChild(summary);
        detail.appendChild(answer);
        section.appendChild(detail);
      });
      if (genericFaq) genericFaq.insertAdjacentElement('afterend', section);
    }
  }

  function renderHowItWorks(config) {
    var list = document.querySelector('.how ol');
    if (!list) return;
    var yard = config.yard_display_name || String(config.yard_name || 'Our yard').replace(/\s+LLC$/i, '');
    var network = config.network_name || 'U.S. Largest Salvage Network';
    var technology = config.technology_name || 'SalvagePilot';
    var steps = [
      ['1', 'Tell us what you need', 'Submit the part and vehicle details. VIN is optional, but it can speed up compatibility review.'],
      ['2', technology + ' organizes your request', 'Your request, source and vehicle details are routed to the correct specialist without making you repeat the information.'],
      ['3', yard + ' checks local stock', 'The sales team first checks the yard’s own available inventory for a compatible OEM unit.'],
      ['4', network + ' expands the search', 'When the part is not in local stock, participating yards help locate a suitable unit through the nationwide network.'],
      ['5', yard + ' verifies, quotes and supports delivery', 'A specialist confirms fitment details, written price, warranty and shipping terms, then supports you through fulfillment and order updates.']
    ];
    list.textContent = '';
    steps.forEach(function (step) {
      var li = document.createElement('li');
      var number = document.createElement('b');
      var copy = document.createElement('div');
      var title = document.createElement('strong');
      var text = document.createElement('span');
      number.textContent = step[0];
      title.textContent = step[1];
      text.textContent = step[2];
      copy.appendChild(title);
      copy.appendChild(text);
      li.appendChild(number);
      li.appendChild(copy);
      list.appendChild(li);
    });
  }

  function renderOrderJourney(config) {
    var how = document.querySelector('.how');
    if (!how) return;
    var old = document.querySelector('.order-journey');
    if (old) old.remove();
    var content = (config && config.storefront_content) || {};
    var rows = Array.isArray(content.order_journey_steps) ? content.order_journey_steps : [];
    if (!rows.length) return;
    var section = document.createElement('section');
    section.className = 'order-journey';
    var eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'AFTER YOU PLACE YOUR ORDER';
    var heading = document.createElement('h2');
    heading.textContent = content.order_journey_heading || 'Track Your Order from Purchase to Delivery';
    var intro = document.createElement('p');
    intro.textContent = content.order_journey_intro || '';
    var list = document.createElement('ol');
    rows.forEach(function (row, index) {
      if (!row.title) return;
      var item = document.createElement('li');
      var number = document.createElement('b');
      var copy = document.createElement('div');
      var title = document.createElement('strong');
      var description = document.createElement('span');
      number.textContent = String(index + 1);
      title.textContent = row.title;
      description.textContent = row.description || '';
      copy.appendChild(title);
      copy.appendChild(description);
      item.appendChild(number);
      item.appendChild(copy);
      list.appendChild(item);
    });
    section.appendChild(eyebrow);
    section.appendChild(heading);
    section.appendChild(intro);
    section.appendChild(list);
    how.insertAdjacentElement('afterend', section);
  }

  function renderStorefrontCopy(config) {
    var content = (config && config.storefront_content) || {};
    var chatButton = document.querySelector('.chat-button');
    if (chatButton) {
      chatButton.innerHTML = '<span>Salvage</span><span>Chat</span>';
      chatButton.setAttribute('aria-label', content.chat_label || 'SalvagePilot Chat');
    }
    var chatTitle = document.querySelector('.chat > header');
    if (chatTitle) {
      var close = chatTitle.querySelector('button');
      chatTitle.firstChild.textContent = (content.chat_title || 'Big Sky Salvage Sales-3 Team Customer Support') + ' ';
      if (close) chatTitle.appendChild(close);
    }
    var footerLogo = document.querySelector('footer [data-yard-logo]');
    if (footerLogo) {
      var column = footerLogo.parentElement;
      Array.from(column.querySelectorAll('p')).forEach(function (node) { node.remove(); });
      var about = document.createElement('p');
      about.className = 'footer-about';
      about.textContent = message(config, 'footer_about', '{yard_name} is a trusted supplier of quality used OEM auto parts, powered by {network_name} and supported by {technology_name} technology. Every order is handled with a focus on quality, customer service, and dependable solutions. Local pickup is available only by confirmed appointment during posted business hours.');
      footerLogo.insertAdjacentElement('afterend', about);
      var terms = document.createElement('p');
      terms.className = 'footer-payment-text';
      terms.textContent = message(config, 'payment_fulfillment_terms', '');
      about.insertAdjacentElement('afterend', terms);
    }
  }

  function renderNavigationAndFooter(config) {
    var content = config.storefront_content || {};
    var nav = document.querySelector('#navlinks');
    if (nav) {
      Array.from(nav.children).forEach(function (node) {
        if (node.tagName === 'A' && /^(About|Shipping|How It Works|Contact)$/i.test(node.textContent.trim())) node.remove();
      });
      function navLink(label, href, marker, beforeButton) {
        var existing = nav.querySelector('[' + marker + ']') || Array.from(nav.querySelectorAll(':scope > a')).find(function (link) { return link.textContent.trim().toLowerCase() === label.toLowerCase(); });
        if (existing) existing.setAttribute(marker, '');
        if (!existing) {
          existing = document.createElement('a');
          existing.setAttribute(marker, '');
          var button = nav.querySelector('.button');
          if (beforeButton && button) nav.insertBefore(existing, button); else nav.appendChild(existing);
        }
        existing.textContent = label;
        existing.href = href;
        return existing;
      }
      navLink('Warranty', config.warranty_url || '/warranty-terms-and-conditions/', 'data-nav-warranty', true);
      navLink('Privacy', config.privacy_url || '/privacy-policy/', 'data-nav-privacy', true);
      navLink('Shop', content.shop_url || '/shop/', 'data-nav-shop', true);
      var status = navLink('Order Status', config.order_status_url || '#', 'data-track-order', true);
      if (!config.order_status_url) status.hidden = true;
      var quote = nav.querySelector('.button');
      if (quote) quote.textContent = 'Get Quote';
    }

    var footer = document.querySelector('body > footer');
    var grid = footer && footer.querySelector('.footer-grid');
    if (!grid) return;
    var columns = Array.from(grid.children);
    var contact = columns.find(function (column) { return /Contact Us/i.test((column.querySelector('h2') || {}).textContent || ''); });
    if (contact) {
      contact.querySelector('h2').textContent = 'Locations';
      contact.textContent = '';
      var heading = document.createElement('h2');
      heading.textContent = 'Locations';
      contact.appendChild(heading);
      function locationBlock(title, value, attr) {
        var h = document.createElement('h3');
        h.textContent = title;
        var p = document.createElement('p');
        p.setAttribute(attr, '');
        setLinesNode(p, value);
        contact.appendChild(h);
        contact.appendChild(p);
      }
      function setLinesNode(node, value) {
        String(value || '').split(/\r?\n/).forEach(function (line, index) {
          if (index) node.appendChild(document.createElement('br'));
          node.appendChild(document.createTextNode(line));
        });
      }
      locationBlock('Registered Address', config.registered_address, 'data-registered');
      locationBlock('Warehouse Location', config.warehouse_address, 'data-warehouse');
      locationBlock('Service Area', config.service_area_text, 'data-service');
    }

    var specialist = footer.querySelector('.footer-specialists');
    if (specialist) specialist.remove();
    specialist = document.createElement('section');
    specialist.className = 'footer-specialists';
    var title = document.createElement('h2');
    title.textContent = content.specialist_section_title || ('Contact ' + (config.yard_display_name || config.yard_name || 'Sales Team'));
    specialist.appendChild(title);
    var directory = document.createElement('p');
    directory.className = 'specialist-directory';
    var toll = document.createElement('a');
    toll.href = tel(config.toll_free_phone);
    toll.textContent = 'Toll-Free: ' + config.toll_free_phone;
    directory.appendChild(toll);
    if (content.fax_phone) {
      directory.appendChild(document.createTextNode(' · Fax: ' + content.fax_phone));
    }
    specialist.appendChild(directory);
    var contacts = Array.isArray(content.team_contacts) ? content.team_contacts : [];
    if (!contacts.length) contacts = [{ display_name: 'Sales Team', phone: config.local_yard_phone, email: config.public_contact_email }];
    contacts.forEach(function (person) {
      var row = document.createElement('p');
      var name = person.display_name || [person.first_name, person.last_name].filter(Boolean).join(' ');
      row.appendChild(document.createTextNode((name || 'Parts Specialist') + ' · '));
      var phone = document.createElement('a');
      phone.href = tel(person.phone || config.local_yard_phone);
      phone.textContent = person.phone || config.local_yard_phone;
      var email = document.createElement('a');
      email.href = 'mailto:' + (person.email || config.public_contact_email);
      email.textContent = person.email || config.public_contact_email;
      row.appendChild(phone);
      row.appendChild(document.createTextNode(' · '));
      row.appendChild(email);
      if (person.extension) row.appendChild(document.createTextNode(' · Ext. ' + person.extension));
      if (person.job_title) row.appendChild(document.createTextNode(' · ' + person.job_title));
      specialist.appendChild(row);
    });
    var partsRow = footer.querySelector('.footer-parts-row');
    if (partsRow) partsRow.insertAdjacentElement('afterend', specialist);
    else footer.insertBefore(specialist, grid);

    var about = footer.querySelector('.about-summary');
    if (!about) {
      about = document.createElement('section');
      about.className = 'about-summary';
      about.innerHTML = '<p class="eyebrow">ABOUT US</p><h2></h2><p></p>';
    }
    footer.insertBefore(about, footer.firstChild);
    about.querySelector('h2').textContent = content.about_heading || ('About ' + (config.yard_display_name || config.yard_name));
    about.querySelector('p:last-child').textContent = content.about_text || message(config, 'footer_about', '{yard_name} is a trusted supplier of quality used OEM auto parts, powered by {network_name} and supported by {technology_name} technology.');
  }

  function renderWhyChoose(config) {
    var parts = document.querySelector('main > .parts');
    if (!parts) return;
    var old = document.querySelector('.why-choose');
    if (old) old.remove();
    var content = config && config.storefront_content || {};
    var benefits = Array.isArray(content.why_choose_items) && content.why_choose_items.length ? content.why_choose_items : [
      { icon: '✓', title: 'Fitment-focused support', description: 'Vehicle details are reviewed before a compatible part is quoted.' },
      { icon: '🔎', title: 'Nationwide sourcing', description: 'Our warehouse and participating network yards expand available inventory.' },
      { icon: '📦', title: 'Order support', description: 'A parts specialist supports the request, written quote, fulfillment, and delivery updates.' }
    ];
    var section = document.createElement('section');
    section.className = 'why-choose';
    section.innerHTML = '<p class="eyebrow"></p><h2></h2><p class="section-intro"></p><div class="why-grid"></div>';
    section.querySelector('.eyebrow').textContent = message(config, 'why_choose_eyebrow', 'WHY CHOOSE US');
    section.querySelector('h2').textContent = message(config, 'why_choose_heading', 'Why Choose {yard_display_name}');
    section.querySelector('.section-intro').textContent = message(config, 'why_choose_intro', 'Dependable used OEM parts support from request through delivery.');
    benefits.forEach(function (benefit) {
      var card = document.createElement('article');
      card.innerHTML = '<b class="benefit-icon"></b><h3></h3><p></p>';
      card.querySelector('.benefit-icon').textContent = benefit.icon || '✓';
      card.querySelector('h3').textContent = benefit.title || '';
      card.querySelector('p').textContent = benefit.description || '';
      section.querySelector('.why-grid').appendChild(card);
    });
    parts.insertAdjacentElement('beforebegin', section);
  }

  function renderCustomerExperience(config) {
    var footer = document.querySelector('body > footer');
    if (!footer) return;
    var old = document.querySelector('.customer-experience');
    if (old) old.remove();
    var content = (config && config.storefront_content) || {};
    var verified = Array.isArray(config && config.customer_reviews)
      ? config.customer_reviews.filter(function (review) { return Number(review.rating) === 5 && !review.is_sample; }).slice(0, 10)
      : [];
    var samples = content.sample_testimonials_enabled && Array.isArray(content.sample_testimonials)
      ? content.sample_testimonials.slice(0, 10)
      : [];
    var reviews = verified.length ? verified : samples;
    var section = document.createElement('section');
    section.className = 'customer-experience';
    section.innerHTML = '<p class="eyebrow"></p><h2></h2><p class="section-intro"></p><div class="review-grid"></div>';
    section.querySelector('.eyebrow').textContent = message(config, 'reviews_eyebrow', 'CUSTOMER EXPERIENCE');
    section.querySelector('h2').textContent = message(config, 'reviews_heading', 'What Customers Say');
    section.querySelector('.section-intro').textContent = verified.length
      ? message(config, 'reviews_intro', 'Recent verified five-star customer feedback.')
      : message(config, 'sample_reviews_intro', 'Sample testimonials — replace with verified Google Business reviews when the integration is enabled.');
    var grid = section.querySelector('.review-grid');
    if (!reviews.length) {
      grid.innerHTML = '<p class="reviews-empty">Customer reviews will appear here when verified reviews are available.</p>';
    } else {
      reviews.forEach(function (review) {
        var card = document.createElement('article');
        card.innerHTML = '<div class="review-stars">★★★★★</div><blockquote></blockquote><strong></strong><time></time>';
        card.querySelector('blockquote').textContent = review.text || '';
        card.querySelector('strong').textContent = review.author || review.name || 'Customer';
        card.querySelector('time').textContent = review.date || '';
        if (review.is_sample) {
          var badge = document.createElement('small');
          badge.className = 'sample-badge';
          badge.textContent = 'Sample testimonial';
          card.insertBefore(badge, card.firstChild);
        }
        grid.appendChild(card);
      });
    }
    var about = footer.querySelector('.about-summary');
    if (about) about.insertAdjacentElement('afterend', section);
    else footer.insertBefore(section, footer.firstChild);
  }

  function renderTeamParts(config) {
    var rows = teamParts(config);
    var accent = config && /^#[0-9a-f]{6}$/i.test(config.accent_color || '') ? config.accent_color : '#f97316';
    document.documentElement.style.setProperty('--orange', accent);
    var trustColor = config && config.storefront_content && /^#[0-9a-f]{6}$/i.test(config.storefront_content.header_trust_text_color || '')
      ? config.storefront_content.header_trust_text_color : '#ffd400';
    document.documentElement.style.setProperty('--trust-text', trustColor);
    updateMeta('meta[name="theme-color"]', accent);

    var menuBox = document.querySelector('#navlinks details > div');
    var menuSummary = document.querySelector('#navlinks details > summary');
    if (menuSummary) menuSummary.textContent = 'Parts We Sell';
    if (menuBox) {
      menuBox.textContent = '';
      rows.forEach(function (item) {
        var link = document.createElement('a');
        var icon = document.createElement('b');
        var copy = document.createElement('span');
        var title = document.createElement('strong');
        var description = document.createElement('small');
        link.href = item.page_url;
        icon.textContent = partIcon(item);
        title.textContent = partSalesTitle(item);
        description.textContent = item.description;
        copy.appendChild(title);
        copy.appendChild(description);
        link.appendChild(icon);
        link.appendChild(copy);
        menuBox.appendChild(link);
      });
    }

    var cards = document.querySelector('.parts .cards');
    if (cards) {
      cards.textContent = '';
      rows.filter(function (item) { return item.popular; }).forEach(function (item) {
        var link = document.createElement('a');
        link.className = 'part-card';
        link.href = item.page_url;
        link.innerHTML = '<b class="part-icon"></b><span>OEM PART</span><strong></strong><small></small>';
        link.querySelector('.part-icon').textContent = partIcon(item);
        link.querySelector('strong').textContent = partSalesTitle(item);
        link.querySelector('small').textContent = item.description;
        cards.appendChild(link);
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
      var partLinks = document.createElement('div');
      rows.forEach(function (item) {
        var link = document.createElement('a');
        var title = document.createElement('strong');
        var description = document.createElement('small');
        link.href = item.page_url;
        var icon = document.createElement('b');
        icon.className = 'footer-part-icon';
        icon.textContent = partIcon(item);
        title.textContent = partSalesTitle(item);
        description.textContent = item.description;
        link.appendChild(icon);
        link.appendChild(title);
        link.appendChild(description);
        partLinks.appendChild(link);
      });
      row.appendChild(heading);
      row.appendChild(partLinks);
      footer.insertBefore(row, footerGrid);
    }

    var navlinks = document.querySelector('#navlinks');
    if (navlinks) {
      var track = navlinks.querySelector('[data-track-order]');
      if (config && config.order_status_url) {
        if (!track) {
          var contact = Array.from(navlinks.querySelectorAll(':scope > a')).find(function (a) { return /^Contact$/i.test(a.textContent.trim()); });
          track = document.createElement('a');
          track.textContent = 'Track Order';
          track.setAttribute('data-track-order', '');
          if (contact) navlinks.insertBefore(track, contact); else navlinks.appendChild(track);
        }
        track.href = config.order_status_url;
        track.target = '_blank';
        track.rel = 'noopener';
      } else if (track) track.remove();
    }

    var header = document.querySelector('body > header');
    if (header) {
      var oldTrust = header.querySelector('.header-trust');
      if (oldTrust) oldTrust.remove();
      var trust = document.createElement('div');
      trust.className = 'header-trust';
      var items = config && Array.isArray(config.header_trust_items) && config.header_trust_items.length
        ? config.header_trust_items
        : [{icon:'★',text:'VIN-Verified OEM Used Parts'},{icon:'☎',text:'{toll_free_phone}',href:'{toll_free_phone_tel}'},{icon:'◷',text:'{business_hours_text}'},{icon:'🚚',text:'Nationwide Shipping'}];
      items.forEach(function (item) {
        var value = templateValue(item.text, config || {});
        var node = item.href ? document.createElement('a') : document.createElement('span');
        if (item.href) {
          var href = templateValue(item.href, config || {});
          node.href = item.href.indexOf('phone_tel') >= 0 ? 'tel:' + href : href;
        }
        node.textContent = (item.icon ? item.icon + ' ' : '') + value;
        trust.appendChild(node);
      });
      header.insertBefore(trust, header.firstChild);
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
    renderPartners(config);
    renderCommonFaqs(config);
    renderContactContent(config);
    renderPartExperience(config);
    renderHowItWorks(config);
    renderOrderJourney(config);
    renderStorefrontCopy(config);
    renderNavigationAndFooter(config);
    renderWhyChoose(config);
    renderCustomerExperience(config);
    renderEmphasizedDescription(config);
    window.dispatchEvent(new CustomEvent('salvagepilot:config', { detail: config }));
    setText('[data-yard-name]', config.yard_display_name || config.yard_name);
    setText('[data-form-heading]', config.form_heading);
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
    var disclosure = document.querySelector('#quote [data-step="2"] > small');
    if (disclosure && config.fulfillment_disclosure) disclosure.textContent = String(config.fulfillment_disclosure).replace(config.yard_name || '', config.yard_display_name || config.yard_name);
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
    var lastName = form.elements.last_name;
    var vinField = form.elements.vin;
    if (lastName) {
      lastName.required = true;
      var lastLabel = lastName.closest('label');
      if (lastLabel && lastLabel.firstChild) lastLabel.firstChild.textContent = 'Last name';
    }
    if (vinField) vinField.required = false;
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
          status.textContent = message(publicConfig, 'catalog_error', 'Vehicle selections could not load. Please call us or try again.');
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
          availability.innerHTML = '<strong data-availability-units></strong><span data-availability-locations></span><small data-availability-note></small>';
          step2.insertBefore(availability, step2.querySelector('.grid'));
        }
        var quantityMax = Math.max(1, Number(publicConfig && publicConfig.availability_quantity_max) || 12);
        var locationMax = Math.max(1, Number(publicConfig && publicConfig.availability_location_max) || 5);
        var quantity = String(1 + Math.floor(Math.random() * quantityMax));
        var locations = String(1 + Math.floor(Math.random() * locationMax));
        availability.querySelector('[data-availability-units]').textContent = message(publicConfig, 'availability_units', '{quantity} matching units available', { quantity: quantity });
        availability.querySelector('[data-availability-locations]').textContent = message(publicConfig, 'availability_locations', 'across {locations} network locations', { locations: locations });
        availability.querySelector('[data-availability-note]').textContent = message(publicConfig, 'availability_note', 'Availability changes continuously. A parts specialist will confirm the exact compatible unit.');
        step1.hidden = true;
        step2.hidden = false;
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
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
      button.textContent = message(publicConfig, 'form_submitting', 'Creating your request…');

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
        status.textContent = message(publicConfig, 'form_success', 'Thank you. Your request was received. A {yard_display_name} {sales_team_name} parts specialist will contact you shortly.');
        submitting = false;
        button.textContent = message(publicConfig, 'form_submitted', 'Request Received');
        if (status.scrollIntoView) status.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
        status.textContent = message(publicConfig, 'form_error', 'We could not submit the request. Please call us or try again.');
        button.disabled = false;
        button.textContent = defaultSubmitLabel;
      });
    });
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href$="#quote"], a[href="#quote"], .floating-quote');
    if (!link || !form) return;
    event.preventDefault();
    form.reset();
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    if (step1) step1.hidden = false;
    if (step2) step2.hidden = true;
    form.querySelectorAll('.form-status').forEach(function (status) {
      status.className = 'form-status';
      status.textContent = '';
    });
    var submit = form.querySelector('button[type="submit"]');
    if (submit) {
      submit.disabled = false;
      submit.textContent = 'Get Exact Price & Availability';
    }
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
