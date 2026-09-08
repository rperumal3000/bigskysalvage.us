(function(){
  'use strict';

  var nativeScrollIntoView = Element.prototype.scrollIntoView;
  var suppressStepTwoScrollUntil = 0;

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
    installHeaderPhones(config || {});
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
      var specialistTitle = footer.querySelector('.footer-specialists h2');
      if (specialistTitle) specialistTitle.textContent = 'Big Sky Salvage Sales-3 Team Contacts';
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
    installHeaderPhones({});
    installMobileHeaderActions();
    installMobileKeyboardHeaderCollapse();
    window.addEventListener('resize', installMobileHeaderActions);
    watchSuccess();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();
