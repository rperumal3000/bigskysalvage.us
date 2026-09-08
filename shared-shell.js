(function(){
  'use strict';

  function quoteHref(){ return location.pathname === '/' ? '#quote' : '/#quote'; }

  function buildHeader(){
    var header=document.querySelector('body>header');
    if(!header)return;
    header.innerHTML='';
    var nav=document.createElement('nav');
    nav.innerHTML='<a class="brand" href="/"><img data-yard-logo src="/assets/logo.webp" width="260" height="72" alt="Big Sky Salvage"></a>'+
      '<button class="menu" aria-expanded="false" aria-controls="navlinks">Menu</button>'+
      '<div id="navlinks">'+
        '<a href="/">Home</a>'+
        '<details><summary>Parts We Sell</summary><div></div></details>'+
        '<a href="/warranty-terms-and-conditions/">Warranty</a>'+
        '<a href="/privacy-policy/">Privacy</a>'+
        '<a href="/shop/">Shop</a>'+
        '<a data-track-order href="#">Order Status</a>'+
        '<a class="button small" data-shared-quote>Get Quote</a>'+
      '</div>'+
      '<a class="header-phone" data-local-phone href="tel:+13214657213">(321) 465-7213</a>';
    nav.querySelector('[data-shared-quote]').href=quoteHref();
    header.appendChild(nav);
  }

  function buildFooter(){
    var footer=document.querySelector('body>footer');
    if(!footer)return;
    footer.id='contact';
    footer.innerHTML=''+
      '<div class="footer-grid">'+
        '<div><img data-yard-logo src="/assets/logo.webp" width="230" height="76" alt="Big Sky Salvage">'+
          '<p class="footer-payment-text">Secure payment options are available when your order is confirmed with a parts specialist.</p>'+
          '<p>Used auto parts sourcing with fitment support and nationwide shipping options.</p>'+
          '<p><span data-yard-name>Big Sky Salvage LLC</span> serves customers nationwide through dedicated sales teams and the U.S. Largest Salvage Network.</p></div>'+
        '<div><h2>Parts</h2><a href="/used-engines/">Used Engines</a><a href="/used-transmissions/">Used Transmissions</a><a href="/used-abs-modules/">Used ABS Modules</a><a href="/used-transfer-cases/">Used Transfer Cases</a><a href="/used-axle-assemblies/">Used Axle Assemblies</a></div>'+
        '<div><h2>Contact Us</h2><p><b>Local:</b> <a data-local-phone href="tel:+13214657213">(321) 465-7213</a><br><b>Toll-Free:</b> <a data-toll-phone href="tel:+18669927988">(866) 992-7988</a><br><b>Email:</b> <a data-email href="mailto:sales3@bigskysalvage.com">sales3@bigskysalvage.com</a><br><b>Hours:</b> <span data-hours>Monday–Friday: 9:00 AM–5:00 PM EST</span></p><h3>Warehouse Location</h3><p data-warehouse>5255 E Irlo Bronson Memorial Highway<br>Unit S395d<br>St. Cloud, FL 34771<br>United States</p><h3>Service Area</h3><p data-service>Nationwide shipping. Local pickup by appointment or during posted business hours.</p></div>'+
        '<div><h2>Customer Support</h2><a data-privacy href="/privacy-policy/">Privacy Policy</a><a data-warranty href="/warranty-terms-and-conditions/">Warranty &amp; Terms</a><a href="/returns/">Returns</a><a href="/shipping-delivery/">Shipping &amp; Delivery</a></div>'+
      '</div>'+
      '<div class="legal"><span data-footer-one>Copyright © 2026 Big Sky Salvage LLC</span><span data-footer-two>Powered by U.S. Largest Salvage Network LLC</span></div>';
  }

  function ensurePolishCss(){
    if(document.querySelector('link[data-shared-ui-polish]'))return;
    var link=document.createElement('link');
    link.rel='stylesheet';
    link.href='/ui-polish.css?v=20260908-6';
    link.setAttribute('data-shared-ui-polish','true');
    document.head.appendChild(link);
  }

  ensurePolishCss();
  buildHeader();
  buildFooter();
})();
