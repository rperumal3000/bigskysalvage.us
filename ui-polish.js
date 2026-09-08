(function(){
  'use strict';

  var nativeScrollIntoView = Element.prototype.scrollIntoView;
  var suppressStepTwoScrollUntil = 0;

  document.addEventListener('click', function(event){
    if (event.target.closest && event.target.closest('#quote [data-continue]')) {
      suppressStepTwoScrollUntil = Date.now() + 1500;
    }
  }, true);

  // Every Get Quote link should land at the top of the lead form, including same-page links.
  document.addEventListener('click', function(event){
    var link = event.target.closest && event.target.closest('a[href$="#quote"]');
    if (!link) return;
    var targetUrl;
    try { targetUrl = new URL(link.href, location.href); } catch (error) { return; }
    if (targetUrl.pathname !== location.pathname) return;
    var quote = document.querySelector('#quote');
    if (!quote) return;
    event.preventDefault();
    if (history.replaceState) history.replaceState(null, '', '#quote');
    nativeScrollIntoView.call(quote, {behavior:'smooth', block:'start'});
  });

  // A Get Quote link arriving from another page uses /#quote; align it to the form top after load.
  function alignQuoteHash(){
    if (location.hash !== '#quote') return;
    var quote = document.querySelector('#quote');
    if (!quote) return;
    window.setTimeout(function(){ nativeScrollIntoView.call(quote, {behavior:'auto', block:'start'}); }, 0);
  }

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
    window.setTimeout(function(){ applyPolish(event.detail || {}); alignQuoteHash(); }, 0);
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

  function init(){ watchSuccess(); alignQuoteHash(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
