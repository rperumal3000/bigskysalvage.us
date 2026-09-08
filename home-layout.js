(function(){
  'use strict';

  function applyHomeLayout(){
    var footer = document.querySelector('body > footer');
    var main = document.querySelector('body > main');
    if (!footer || !main) return;

    // Header already contains Get Quote; keep the floating toll-free action only.
    document.querySelectorAll('.floating-quote').forEach(function(node){ node.remove(); });

    // FAQ belongs directly below Popular used OEM auto parts.
    var parts = main.querySelector(':scope > .parts');
    var faq = main.querySelector(':scope > .faq:not(.part-specific-faq)');
    if (parts && faq && parts.nextElementSibling !== faq) {
      parts.insertAdjacentElement('afterend', faq);
    }

    // Footer row 1: How it works. Footer row 2: Track Your Order...
    var how = document.querySelector('.how');
    var journey = document.querySelector('.order-journey');
    if (how && how.parentElement !== footer) footer.insertBefore(how, footer.firstChild);
    if (journey && journey.parentElement !== footer) {
      if (how && how.parentElement === footer) how.insertAdjacentElement('afterend', journey);
      else footer.insertBefore(journey, footer.firstChild);
    } else if (journey && how && how.parentElement === footer && how.nextElementSibling !== journey) {
      how.insertAdjacentElement('afterend', journey);
    }

    // Why Choose belongs immediately after About BIG SKY SALVAGE.
    var about = footer.querySelector('.about-summary');
    var why = document.querySelector('.why-choose');
    if (about && why && about.nextElementSibling !== why) {
      about.insertAdjacentElement('afterend', why);
    }
  }

  function schedule(){ window.setTimeout(applyHomeLayout, 0); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, {once:true});
  else schedule();

  window.addEventListener('salvagepilot:config', schedule);

  var observer = new MutationObserver(function(){ schedule(); });
  observer.observe(document.documentElement, {childList:true, subtree:true});
})();
