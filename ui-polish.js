(function(){
  'use strict';

  var nativeScrollIntoView = Element.prototype.scrollIntoView;
  var suppressStepTwoScrollUntil = 0;
  var CONFIG_CACHE_KEY = 'bss_public_config_v1';
  var API_CONFIG = 'https://api.salvagepilot.com/api/v1/google-ads-forms/public-config?site_url=' + encodeURIComponent(location.origin) + '&form_name=' + encodeURIComponent('Main Contact');

  document.addEventListener('click', function(event){
    if (event.target.closest && event.target.closest('#quote [data-continue]')) {
      suppressStepTwoScrollUntil = Date.now() + 1500;
    }
  }, true);

  Element.prototype.scrollIntoView = function(options){
    if (Date.now() < suppressStepTwoScrollUntil && this.matches && this.matches('#quote [data-step="2"]')) return;
    return nativeScrollIntoView.call(this, options);
  };

  function emphasize(node, text, terms){
    if (!node) return;
    node.textContent = '';
    var remaining = String(text || '');
    while (remaining) {
      var best = null;
      terms.forEach(function(term){
        if (!term) return;
        var index = remaining.indexOf(term);
        if (index >= 0 && (!best || index < best.index)) best = {index:index, term:term};
      });
      if (!best) {
        node.appendChild(document.createTextNode(remaining));
        break;
      }
      if (best.index) node.appendChild(document.createTextNode(remaining.slice(0,best.index)));
      var strong = document.createElement('strong');
      strong.textContent = best.term;
      node.appendChild(strong);
      remaining = remaining.slice(best.index + best.term.length);
    }
  }

  function tel(value){
    return 'tel:' + String(value || '').replace(/[^+0-9]/g, '');
  }

  function template(text, config){
    var value = String(text || '');
    var replacements = {
      yard_name: config.yard_name || 'BIG SKY SALVAGE LLC',
      yard_display_name: config.yard_display_name || 'BIG SKY SALVAGE',
      network_name: config.network_name || 'U.S. Largest Salvage Network',
      technology_name: config.technology_name || 'SalvagePilot',
      sales_team_name: config.sales_team_name || 'Sales-3 Team',
      payment_split_threshold: Number(config.payment_split_threshold || 3000).toLocaleString('en-US',{style:'currency',currency:'USD'})
    };
    Object.keys(replacements).forEach(function(key){ value = value.split('{'+key+'}').join(replacements[key]); });
    return value;
  }

  function setLines(node, value){
    if (!node || !value) return;
    node.textContent = '';
    String(value).split(/\r?\n/).forEach(function(line,index){
      if (index) node.appendChild(document.createElement('br'));
      node.appendChild(document.createTextNode(line));
    });
  }

  function cacheConfig(config){
    if (!config || !config.yard_name) return;
    try { localStorage.setItem(CONFIG_CACHE_KEY, JSON.stringify(config)); } catch(error) {}
  }

  function cachedConfig(){
    try { return JSON.parse(localStorage.getItem(CONFIG_CACHE_KEY) || 'null'); } catch(error) { return null; }
  }

  function fallbackConfig(){
    return {
      yard_name:'BIG SKY SALVAGE LLC',
      yard_display_name:'BIG SKY SALVAGE',
      network_name:'U.S. Largest Salvage Network',
      technology_name:'SalvagePilot',
      local_yard_phone:'(321) 465-7213',
      toll_free_phone:'(866) 992-7988',
      public_contact_email:'sales3@bigskysalvage.com',
      business_hours_text:'Mon–Fri 9 AM–5 PM EST',
      warehouse_address:'5255 E Irlo Bronson Memorial Highway\nUnit S395d\nSt. Cloud, FL 34771\nUnited States',
      service_area_text:'Nationwide shipping. Local pickup by appointment or during posted business hours.',
      storefront_content:{
        specialist_section_title:'Big Sky Salvage Sales-3 Team Contacts',
        fax_phone:'+1 (321) 900-4322',
        team_contacts:[{display_name:'Steve Adams',job_title:'Delivery Manager',extension:'101',phone:'+1 (321) 465-7213',email:'steve@bigskysalvage.com'}],
        order_journey_heading:'Track Your Order from Purchase to Delivery',
        order_journey_intro:'Your order moves through clear fulfillment stages from purchase through final delivery.',
        order_journey_steps:[
          {title:'Order confirmed',description:'Your written order and payment details are confirmed.'},
          {title:'Part assigned',description:'The compatible unit is assigned from Big Sky Salvage or a participating network yard.'},
          {title:'Quality and fulfillment review',description:'The assigned unit is reviewed and prepared for shipment.'},
          {title:'Shipment dispatched',description:'Carrier and tracking information are attached to the order when available.'},
          {title:'Delivered and supported',description:'The Sales-3 Team remains available for delivery, warranty and return support.'}
        ],
        sample_testimonials_enabled:true,
        sample_testimonials:[
          {author:'Sample Customer',text:'The parts specialist helped confirm the vehicle details before the order.',is_sample:true},
          {author:'Sample Customer',text:'Clear communication and helpful updates throughout the process.',is_sample:true},
          {author:'Sample Customer',text:'The team made the part, delivery and warranty details easy to understand.',is_sample:true}
        ]
      },
      partner_logos:{
        shipping:[{name:'DHL'},{name:'Amazon Logistics'}],
        payments:[{name:'Mastercard'},{name:'Discover'}],
        financing:[{name:'Affirm'},{name:'Klarna'},{name:'PayTomorrow'}]
      }
    };
  }

  function effectiveConfig(config){
    var base = fallbackConfig();
    var cached = cachedConfig() || {};
    var live = config || {};
    var merged = Object.assign({}, base, cached, live);
    merged.storefront_content = Object.assign({}, base.storefront_content, cached.storefront_content || {}, live.storefront_content || {});
    merged.partner_logos = Object.assign({}, base.partner_logos, cached.partner_logos || {}, live.partner_logos || {});
    return merged;
  }

  function installHeaderPhones(config){
    var nav = document.querySelector('body>header nav');
    var local = nav && nav.querySelector('.header-phone');
    if (!nav || !local) return;
    var group = nav.querySelector('.header-phone-group');
    if (!group) {
      group = document.createElement('span');
      group.className = 'header-phone-group';
      local.parentNode.insertBefore(group, local);
      group.appendChild(local);
    }
    var toll = group.querySelector('.header-toll-phone');
    if (!toll) {
      toll = document.createElement('a');
      toll.className = 'header-toll-phone';
      group.appendChild(toll);
    }
    var tollValue = config && config.toll_free_phone ? config.toll_free_phone : '(866) 992-7988';
    toll.textContent = tollValue;
    toll.href = tel(tollValue);
    var localValue = config && config.local_yard_phone ? config.local_yard_phone : '(321) 465-7213';
    local.textContent = localValue;
    local.href = tel(localValue);
    document.querySelectorAll('.floating-call').forEach(function(node){ node.remove(); });
    installMobileHeaderActions();
  }

  function installMobileHeaderActions(){
    var nav = document.querySelector('body>header nav');
    var group = nav && nav.querySelector('.header-phone-group');
    var chat = document.querySelector('.chat-button');
    var quote = document.querySelector('.floating-quote');
    var floatingActions = document.querySelector('.floating-actions');
    if (!nav || !group) return;

    if (window.innerWidth <= 900) {
      if (chat && chat.parentNode !== group) {
        chat.classList.add('header-chat-button');
        group.appendChild(chat);
      }
      if (quote && quote.parentNode !== nav) {
        quote.classList.add('header-floating-quote');
        nav.appendChild(quote);
      }
    } else {
      if (chat && chat.classList.contains('header-chat-button')) {
        chat.classList.remove('header-chat-button');
        document.body.appendChild(chat);
      }
      if (quote && quote.classList.contains('header-floating-quote')) {
        quote.classList.remove('header-floating-quote');
        if (floatingActions) floatingActions.appendChild(quote);
        else document.body.appendChild(quote);
      }
    }
  }

  function repairHeaderRows(config){
    var header = document.querySelector('body>header');
    var nav = header && header.querySelector('nav');
    if (!header || !nav) return;

    var trust = header.querySelector('.header-trust');
    if (!trust) {
      trust = document.createElement('div');
      trust.className = 'header-trust';
      header.insertBefore(trust, header.firstChild);
    }
    trust.textContent = '';
    [
      {icon:'★',text:'VIN-Verified OEM Used Parts'},
      {icon:'☎',text:config.toll_free_phone || '(866) 992-7988',href:tel(config.toll_free_phone || '(866) 992-7988')},
      {icon:'◷',text:config.business_hours_text || 'Mon–Fri 9 AM–5 PM EST'},
      {icon:'🚚',text:'Nationwide Shipping'}
    ].forEach(function(item){
      var node = item.href ? document.createElement('a') : document.createElement('span');
      if (item.href) node.href = item.href;
      node.textContent = item.icon + ' ' + item.text;
      trust.appendChild(node);
    });

    var partners = header.querySelector('.header-partners');
    if (partners) partners.remove();
    partners = document.createElement('section');
    partners.className = 'header-partners';
    var labels = {shipping:'SHIPPING',payments:'PAYMENTS',financing:'FINANCING'};
    Object.keys(labels).forEach(function(key){
      var items = Array.isArray(config.partner_logos && config.partner_logos[key]) ? config.partner_logos[key] : [];
      if (!items.length) return;
      var group = document.createElement('div');
      group.className = 'header-partner-group';
      var heading = document.createElement('strong');
      heading.textContent = labels[key];
      group.appendChild(heading);
      items.forEach(function(item){
        var holder = document.createElement('span');
        holder.className = 'partner-logo';
        if (item.logo_url) {
          var img = document.createElement('img');
          img.src = item.logo_url;
          img.alt = item.name || '';
          img.loading = 'lazy';
          img.addEventListener('error', function(){ holder.textContent = item.name || ''; holder.classList.add('text-fallback'); }, {once:true});
          holder.appendChild(img);
        } else holder.textContent = item.name || '';
        group.appendChild(holder);
      });
      partners.appendChild(group);
    });
    if (partners.children.length) header.insertBefore(partners, nav);
  }

  function repairOrderJourney(config){
    var how = document.querySelector('.how');
    if (!how) return;
    var content = config.storefront_content || {};
    var rows = Array.isArray(content.order_journey_steps) ? content.order_journey_steps : [];
    if (!rows.length) return;
    var section = document.querySelector('.order-journey');
    if (!section) {
      section = document.createElement('section');
      section.className = 'order-journey';
      how.insertAdjacentElement('afterend', section);
    }
    section.textContent = '';
    var eyebrow = document.createElement('p'); eyebrow.className='eyebrow'; eyebrow.textContent='AFTER YOU PLACE YOUR ORDER';
    var h2=document.createElement('h2'); h2.textContent=content.order_journey_heading || 'Track Your Order from Purchase to Delivery';
    var intro=document.createElement('p'); intro.className='section-intro'; intro.textContent=content.order_journey_intro || '';
    var ol=document.createElement('ol');
    rows.forEach(function(row,index){
      var li=document.createElement('li'); var b=document.createElement('b'); var div=document.createElement('div'); var strong=document.createElement('strong'); var span=document.createElement('span');
      b.textContent=String(index+1); strong.textContent=row.title || ''; span.textContent=row.description || ''; div.appendChild(strong); div.appendChild(span); li.appendChild(b); li.appendChild(div); ol.appendChild(li);
    });
    section.appendChild(eyebrow); section.appendChild(h2); section.appendChild(intro); section.appendChild(ol);
  }

  function repairFooter(config){
    var footer = document.querySelector('body>footer');
    if (!footer) return;
    var content = config.storefront_content || {};

    var about = footer.querySelector('.about-summary');
    if (!about) {
      about=document.createElement('section'); about.className='about-summary'; about.innerHTML='<p class="eyebrow">ABOUT US</p><h2></h2><p></p>'; footer.insertBefore(about, footer.firstChild);
    }
    about.querySelector('h2').textContent=content.about_heading || 'About BIG SKY SALVAGE';
    about.querySelector('p:last-child').textContent=content.about_text || template((config.site_messages && config.site_messages.footer_about) || '{yard_name} is a trusted supplier of quality used OEM auto parts, powered by {network_name} and supported by {technology_name} technology. Every order is handled with a focus on quality, customer service, and dependable solutions. Local pickup is available by appointment or during posted business hours.', config);

    var experience=footer.querySelector('.customer-experience');
    if (!experience) { experience=document.createElement('section'); experience.className='customer-experience'; about.insertAdjacentElement('afterend', experience); }
    experience.textContent='';
    var eye=document.createElement('p'); eye.className='eyebrow'; eye.textContent='CUSTOMER EXPERIENCE';
    var eh=document.createElement('h2'); eh.textContent='What Customers Say';
    var ei=document.createElement('p'); ei.className='section-intro'; ei.textContent='Customer feedback and sample testimonials.';
    var grid=document.createElement('div'); grid.className='review-grid';
    var verified=Array.isArray(config.customer_reviews)?config.customer_reviews.filter(function(r){return Number(r.rating)===5 && !r.is_sample;}).slice(0,10):[];
    var samples=content.sample_testimonials_enabled && Array.isArray(content.sample_testimonials)?content.sample_testimonials.slice(0,10):[];
    (verified.length?verified:samples).forEach(function(review){
      var card=document.createElement('article'); card.innerHTML='<div class="review-stars">★★★★★</div><blockquote></blockquote><strong></strong>';
      card.querySelector('blockquote').textContent=review.text || ''; card.querySelector('strong').textContent=review.author || review.name || 'Customer';
      if (!verified.length) { var badge=document.createElement('small'); badge.className='sample-badge'; badge.textContent='Sample testimonial'; card.insertBefore(badge,card.firstChild); }
      grid.appendChild(card);
    });
    if (!grid.children.length) { var empty=document.createElement('p'); empty.className='reviews-empty'; empty.textContent='Verified customer reviews will appear here when available.'; grid.appendChild(empty); }
    experience.appendChild(eye); experience.appendChild(eh); experience.appendChild(ei); experience.appendChild(grid);

    var parts=footer.querySelector('.footer-parts-row');
    var specialist=footer.querySelector('.footer-specialists');
    if (!specialist) { specialist=document.createElement('section'); specialist.className='footer-specialists'; if (parts) parts.insertAdjacentElement('afterend',specialist); else footer.insertBefore(specialist,footer.querySelector('.footer-grid')); }
    specialist.textContent='';
    var sh=document.createElement('h2'); sh.textContent=content.specialist_section_title || 'Big Sky Salvage Sales-3 Team Contacts'; specialist.appendChild(sh);
    var main=document.createElement('p'); main.appendChild(document.createTextNode('Sales-3 Team Main ')); var tollLink=document.createElement('a'); tollLink.href=tel(config.toll_free_phone); tollLink.textContent='Toll-Free: '+config.toll_free_phone; tollLink.style.fontWeight='800'; main.appendChild(tollLink); if(content.fax_phone) main.appendChild(document.createTextNode('    and    Fax: '+content.fax_phone)); specialist.appendChild(main);
    (Array.isArray(content.team_contacts)?content.team_contacts:[]).forEach(function(person){
      var p=document.createElement('p'); var name=person.display_name || [person.first_name,person.last_name].filter(Boolean).join(' ') || 'Parts Specialist'; p.appendChild(document.createTextNode(name+(person.job_title?', '+person.job_title:'')+(person.extension?' · Ext. '+person.extension:'')+' · Direct Number ')); var phone=document.createElement('a'); phone.href=tel(person.phone||config.local_yard_phone); phone.textContent=person.phone||config.local_yard_phone; p.appendChild(phone); p.appendChild(document.createTextNode(' · ')); var email=document.createElement('a'); email.href='mailto:'+(person.email||config.public_contact_email); email.textContent=person.email||config.public_contact_email; p.appendChild(email); specialist.appendChild(p);
    });

    var registered=footer.querySelector('[data-registered]'); if (config.registered_address) setLines(registered,config.registered_address);
    var warehouse=footer.querySelector('[data-warehouse]'); if (config.warehouse_address) setLines(warehouse,config.warehouse_address);
    var service=footer.querySelector('[data-service]'); if (config.service_area_text) service.textContent=config.service_area_text;

    var footerLogo=footer.querySelector('[data-yard-logo]');
    if (footerLogo && footerLogo.parentElement) {
      var column=footerLogo.parentElement;
      var footerAbout=column.querySelector('.footer-about'); if (!footerAbout){footerAbout=document.createElement('p');footerAbout.className='footer-about';footerLogo.insertAdjacentElement('afterend',footerAbout);} footerAbout.textContent=template((config.site_messages&&config.site_messages.footer_about)||'{yard_name} is a trusted supplier of quality used OEM auto parts, powered by {network_name} and supported by {technology_name} technology. Every order is handled with a focus on quality, customer service, and dependable solutions. Local pickup is available by appointment or during posted business hours.',config);
      var terms=column.querySelector('.footer-payment-text'); if(!terms){terms=document.createElement('p');terms.className='footer-payment-text';footerAbout.insertAdjacentElement('afterend',terms);} if(config.site_messages&&config.site_messages.payment_fulfillment_terms) terms.textContent=template(config.site_messages.payment_fulfillment_terms,config);
    }
  }

  function repairDynamicSections(config){
    config=effectiveConfig(config);
    installHeaderPhones(config);
    repairHeaderRows(config);
    repairOrderJourney(config);
    repairFooter(config);
    installMobileHeaderActions();
  }

  function recoverPublicConfig(){
    var cached=cachedConfig();
    if(cached) repairDynamicSections(cached);
    var attempts=0;
    function tryFetch(){
      attempts += 1;
      fetch(API_CONFIG,{headers:{Accept:'application/json'},cache:'no-store'}).then(function(response){ if(!response.ok) throw new Error('config'); return response.json(); }).then(function(config){ cacheConfig(config); repairDynamicSections(config); window.dispatchEvent(new CustomEvent('salvagepilot:config',{detail:config})); }).catch(function(){ if(attempts<3) window.setTimeout(tryFetch, attempts*1200); else repairDynamicSections(cached || fallbackConfig()); });
    }
    window.setTimeout(tryFetch,500);
  }

  function installMobileKeyboardHeaderCollapse(){
    if (!window.visualViewport || document.documentElement.dataset.keyboardHeaderInstalled === 'true') return;
    document.documentElement.dataset.keyboardHeaderInstalled = 'true';
    var baselineHeight = Math.max(window.innerHeight, window.visualViewport.height);
    var focused = false;

    function isFormEntryField(node){
      return Boolean(node && node.closest && node.closest('#quote') && node.matches('input, textarea, select'));
    }

    function update(){
      if (!focused) baselineHeight = Math.max(baselineHeight, window.innerHeight, window.visualViewport.height);
      var keyboardOpen = focused && window.innerWidth <= 900 && (baselineHeight - window.visualViewport.height > 120);
      document.documentElement.classList.toggle('mobile-keyboard-open', keyboardOpen);
    }

    document.addEventListener('focusin', function(event){
      focused = isFormEntryField(event.target);
      if (focused) window.setTimeout(update, 60);
    });
    document.addEventListener('focusout', function(){
      focused = false;
      window.setTimeout(function(){
        if (!isFormEntryField(document.activeElement)) document.documentElement.classList.remove('mobile-keyboard-open');
      }, 120);
    });
    window.visualViewport.addEventListener('resize', update);
    window.visualViewport.addEventListener('scroll', update);
    window.addEventListener('orientationchange', function(){
      document.documentElement.classList.remove('mobile-keyboard-open');
      baselineHeight = window.innerHeight;
    });
  }

  function getErrorNode(field){
    var label = field && field.closest('label');
    if (!label) return null;
    var error = label.querySelector('.field-error');
    if (!error) {
      error = document.createElement('small');
      error.className = 'field-error';
      error.setAttribute('aria-live', 'polite');
      label.appendChild(error);
    }
    return error;
  }

  function setFieldError(field, message){
    if (!field) return;
    field.setCustomValidity(message || '');
    field.classList.toggle('invalid-field', Boolean(message));
    var error = getErrorNode(field);
    if (error) error.textContent = message || '';
  }

  function validateField(field){
    if (!field) return true;
    var value = String(field.value || '').trim();
    var name = field.name;
    var error = '';

    if ((name === 'first_name' || name === 'last_name')) {
      if (!value) error = (name === 'first_name' ? 'First name' : 'Last name') + ' is required.';
      else if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(value)) error = 'Use alphabetic characters only.';
    } else if (name === 'phone') {
      if (!value) error = 'Phone number is required.';
      else if (!/^\d{10}$/.test(value)) error = 'Enter exactly 10 numeric digits.';
    } else if (name === 'zip') {
      if (!value) error = 'Delivery ZIP is required.';
      else if (!/^\d{5}$/.test(value)) error = 'Enter exactly 5 numeric digits.';
    } else if (name === 'email') {
      if (!value) error = 'Email address is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter a valid email address.';
    } else if (name === 'vin') {
      if (value && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(value)) error = 'VIN must be exactly 17 characters and cannot contain I, O, or Q.';
    }

    setFieldError(field, error);
    return !error;
  }

  function installQuoteValidation(){
    var form = document.querySelector('#quote');
    if (!form || form.dataset.frontendValidationInstalled === 'true') return;
    form.dataset.frontendValidationInstalled = 'true';

    var first = form.elements.first_name;
    var last = form.elements.last_name;
    var phone = form.elements.phone;
    var zip = form.elements.zip;
    var email = form.elements.email;
    var vin = form.elements.vin;

    [first,last].forEach(function(field){
      if (!field) return;
      field.setAttribute('pattern','[A-Za-z]+(?:\\s+[A-Za-z]+)*');
      field.setAttribute('autocomplete', field.name === 'first_name' ? 'given-name' : 'family-name');
    });
    if (phone) {
      phone.setAttribute('inputmode','numeric');
      phone.setAttribute('pattern','[0-9]{10}');
      phone.setAttribute('minlength','10');
      phone.setAttribute('maxlength','10');
    }
    if (zip) {
      zip.setAttribute('inputmode','numeric');
      zip.setAttribute('pattern','[0-9]{5}');
      zip.setAttribute('minlength','5');
      zip.setAttribute('maxlength','5');
    }
    if (email) email.setAttribute('type','email');
    if (vin) {
      vin.setAttribute('minlength','17');
      vin.setAttribute('maxlength','17');
      vin.setAttribute('pattern','[A-HJ-NPR-Za-hj-npr-z0-9]{17}');
      vin.setAttribute('autocapitalize','characters');
    }

    [first,last,phone,zip,email,vin].forEach(function(field){
      if (!field) return;
      field.addEventListener('input', function(){
        if (field === phone || field === zip) field.value = field.value.replace(/\D/g,'').slice(0, Number(field.maxLength) || 20);
        if (field === vin) field.value = field.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,17);
        validateField(field);
      });
      field.addEventListener('blur', function(){ validateField(field); });
      field.addEventListener('invalid', function(event){
        event.preventDefault();
        validateField(field);
      });
    });

    form.addEventListener('submit', function(event){
      var fields = [first,last,phone,zip,email,vin];
      var valid = true;
      fields.forEach(function(field){ if (!validateField(field)) valid = false; });
      if (!valid) {
        event.preventDefault();
        event.stopImmediatePropagation();
        var firstInvalid = form.querySelector('.invalid-field');
        if (firstInvalid) {
          firstInvalid.focus({preventScroll:true});
          nativeScrollIntoView.call(firstInvalid.closest('label') || firstInvalid, {behavior:'smooth',block:'center'});
        }
      }
    }, true);
  }

  function installQuoteNavigation(){
    document.addEventListener('click', function(event){
      var link = event.target.closest && event.target.closest('a[href="#quote"],a[href$="/#quote"],a[href$="#quote"],.floating-quote');
      if (!link) return;
      var form = document.querySelector('#quote');
      if (!form) {
        if (link.getAttribute('href') === '#quote') {
          event.preventDefault();
          location.href = '/#quote';
        }
        return;
      }
      event.preventDefault();
      form.reset();
      form.querySelectorAll('.field-error').forEach(function(node){ node.textContent=''; });
      form.querySelectorAll('.invalid-field').forEach(function(node){ node.classList.remove('invalid-field'); node.setCustomValidity(''); });
      var step1 = form.querySelector('[data-step="1"]');
      var step2 = form.querySelector('[data-step="2"]');
      if (step1) step1.hidden = false;
      if (step2) step2.hidden = true;
      form.querySelectorAll('.form-status').forEach(function(status){ status.className='form-status'; status.textContent=''; });
      window.setTimeout(function(){ nativeScrollIntoView.call(form,{behavior:'smooth',block:'center'}); },50);
    }, true);
  }

  function applyPolish(config){
    config=effectiveConfig(config);
    cacheConfig(config);
    repairDynamicSections(config);
    installQuoteValidation();

    var footer = document.querySelector('body>footer');
    if (footer) {
      var parts = footer.querySelector('.footer-parts-row');
      if (parts && !parts.querySelector('.footer-row-eyebrow')) {
        var eyebrow = document.createElement('p');
        eyebrow.className = 'footer-row-eyebrow';
        eyebrow.textContent = 'QUALITY USED OEM PARTS';
        parts.insertBefore(eyebrow, parts.firstChild);
      }
      var paymentTerms = footer.querySelector('.footer-payment-text');
      if (paymentTerms) {
        paymentTerms.textContent = paymentTerms.textContent.replace(
          /By placing an order, you agree to the written quote, invoice, Warranty & Terms, and other applicable terms\.?/i,
          'By placing an order, you agree to the written quote, invoice, Warranty & Terms, Privacy Policy, Returns, and other applicable terms.'
        );
      }
    }

    var disclosure = document.querySelector('#quote [data-step="2"] > small');
    if (disclosure && config && config.fulfillment_disclosure) {
      var yard = config.yard_display_name || String(config.yard_name || 'BIG SKY SALVAGE').replace(/\s+LLC$/i,'');
      var text = String(config.fulfillment_disclosure).replace(config.yard_name || '', yard);
      emphasize(disclosure, text, [yard, config.network_name || 'U.S. Largest Salvage Network', config.technology_name || 'SalvagePilot']);
    }
  }

  window.addEventListener('salvagepilot:config', function(event){
    window.setTimeout(function(){ applyPolish(event.detail || {}); }, 0);
  });

  function watchSuccess(){
    var quote = document.querySelector('#quote');
    if (!quote) return;
    var observer = new MutationObserver(function(){
      var success = quote.querySelector('.form-status.success');
      if (!success || !success.textContent.trim()) return;
      window.setTimeout(function(){
        nativeScrollIntoView.call(success, {behavior:'smooth', block:'center'});
      }, 50);
    });
    quote.querySelectorAll('.form-status').forEach(function(node){
      observer.observe(node, {attributes:true, childList:true, subtree:true, attributeFilter:['class']});
    });
  }

  function boot(){
    installQuoteNavigation();
    installQuoteValidation();
    repairDynamicSections(cachedConfig() || fallbackConfig());
    installMobileKeyboardHeaderCollapse();
    window.addEventListener('resize', installMobileHeaderActions);
    recoverPublicConfig();
    watchSuccess();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();
