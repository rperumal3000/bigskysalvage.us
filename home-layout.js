(function(){
  'use strict';

  function applyHomeLayout(){
    var footer = document.querySelector('body > footer');
    var main = document.querySelector('body > main');
    if (!footer || !main) return;

    // Header already contains Get Quote; no duplicate floating quote.
    document.querySelectorAll('.floating-quote').forEach(function(node){ node.remove(); });

    var parts = main.querySelector(':scope > .parts');
    var faq = document.querySelector('.faq:not(.part-specific-faq)');
    var about = document.querySelector('.about-summary');
    var why = document.querySelector('.why-choose');
    var experience = document.querySelector('.customer-experience');
    var how = document.querySelector('.how');
    var journey = document.querySelector('.order-journey');
    var qualityParts = document.querySelector('.footer-parts-row');

    // Home page body order after Popular used OEM auto parts:
    // Common Questions -> About Us -> Why Choose Us -> Customer Experience
    // -> How it works -> Track Your Order -> Quality Used OEM Parts.
    var anchor = parts;
    [faq, about, why, experience, how, journey, qualityParts].forEach(function(section){
      if (!section || !anchor) return;
      if (section.parentElement !== main || anchor.nextElementSibling !== section) {
        anchor.insertAdjacentElement('afterend', section);
      }
      anchor = section;
    });
  }

  function schedule(){ window.setTimeout(applyHomeLayout, 0); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, {once:true});
  else schedule();

  window.addEventListener('salvagepilot:config', schedule);
})();
