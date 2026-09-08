(function(){
  'use strict';

  if (window.__bigSkyUiPolishInstalled) return;
  window.__bigSkyUiPolishInstalled = true;

  var nativeScrollIntoView = Element.prototype.scrollIntoView;
  var suppressStepTwoScrollUntil = 0;

  function resetQuoteForm(form){
    if (!form) return;
    form.reset();
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    if (step1) step1.hidden = false;
    if (step2) step2.hidden = true;
    form.querySelectorAll('.form-status').forEach(function(status){
      status.className = 'form-status';
      status.textContent = '';
    });
    var submit = form.querySelector('button[type="submit"]');
    if (submit) {
      submit.disabled = false;
      submit.textContent = 'Get Exact Price & Availability';
    }
  }

  document.addEventListener('click', function(event){
    if (event.target.closest && event.target.closest('#quote [data-continue]')) {
      suppressStepTwoScrollUntil = Date.now() + 1800;
    }
  }, true);

  // Handle same-page Get Quote links before the older form handler can scroll to the form.
  document.addEventListener('click', function(event){
    var link = event.target.closest && event.target.closest('a[href$="#quote"]:not(.skip)');
    if (!link) return;
    var targetUrl;
    try { targetUrl = new URL(link.href, location.href); } catch (error) { return; }
    if (targetUrl.pathname !== location.pathname) return;
    var form = document.querySelector('#quote');
    if (!form) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    resetQuoteForm(form);
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#quote');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, true);

  // Cross-page /#quote navigation should settle at the page top, not halfway through the form.
  function alignQuoteHash(){
    if (location.hash !== '#quote') return;
    window.setTimeout(function(){ window.scrollTo(0, 0); }, 0);
  }

  Element.prototype.scrollIntoView = function(options){
    if (Date.now() < suppressStepTwoScrollUntil && this.matches && this.matches('#quote [data-step="2"]')) return;
    return nativeScrollIntoView.call(this, options);
  };

  function keepStepOneExpanded(){
    var form = document.querySelector('#quote');
    if (!form || form.dataset.keepStepOneExpanded === 'true') return;
    form.dataset.keepStepOneExpanded = 'true';
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    if (!step1 || !step2) return;

    var observer = new MutationObserver(function(){
      if (!step2.hidden && step1.hidden) step1.hidden = false;
    });
    observer.observe(step1, { attributes: true, attributeFilter: ['hidden'] });
    observer.observe(step2, { attributes: true, attributeFilter: ['hidden'] });
  }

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

  function applyPolish(config){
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
      if (specialistTitle) specialistTitle.textContent = 'Big Sky Sales-3 Team Contacts';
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
    window.setTimeout(function(){ applyPolish(event.detail || {}); keepStepOneExpanded(); alignQuoteHash(); }, 0);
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

  function init(){ keepStepOneExpanded(); watchSuccess(); alignQuoteHash(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();