(function(){
  'use strict';

  var API = 'https://api.salvagepilot.com/api/public/google-reviews';
  var cachedReviews = null;
  var loading = null;

  function formatDate(value){
    if(!value) return '';
    var date = new Date(value);
    if(Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'});
  }

  function fetchReviews(){
    if(cachedReviews) return Promise.resolve(cachedReviews);
    if(loading) return loading;
    loading = fetch(API,{method:'GET',headers:{Accept:'application/json'}})
      .then(function(response){
        if(!response.ok) throw new Error('Google reviews unavailable');
        return response.json();
      })
      .then(function(payload){
        cachedReviews = Array.isArray(payload && payload.reviews)
          ? payload.reviews.filter(function(review){ return Number(review.rating) === 5; }).slice(0,10)
          : [];
        return cachedReviews;
      })
      .catch(function(){ return []; })
      .finally(function(){ loading = null; });
    return loading;
  }

  function render(reviews){
    if(!reviews.length) return; // Keep configured samples only when no verified review exists.
    var section = document.querySelector('.customer-experience');
    if(!section) return;
    var grid = section.querySelector('.review-grid');
    if(!grid) return;

    var intro = section.querySelector('.section-intro');
    if(intro) intro.textContent = 'Recent verified five-star Google Business Profile reviews.';

    // One verified five-star review is enough to suppress every sample testimonial.
    grid.textContent = '';
    reviews.forEach(function(review){
      var card = document.createElement('article');
      var stars = document.createElement('div');
      var quote = document.createElement('blockquote');
      var author = document.createElement('strong');
      var date = document.createElement('time');
      var source = document.createElement('small');

      stars.className = 'review-stars';
      stars.textContent = '★★★★★';
      quote.textContent = review.text || '';
      author.textContent = review.author || 'Google customer';
      date.textContent = formatDate(review.date);
      if(review.date) date.setAttribute('datetime',review.date);
      source.className = 'verified-review-source';
      source.textContent = 'Verified Google review';

      card.appendChild(stars);
      card.appendChild(quote);
      card.appendChild(author);
      card.appendChild(date);
      card.appendChild(source);
      grid.appendChild(card);
    });
  }

  function refresh(){
    if(location.pathname !== '/' && location.pathname !== '') return;
    fetchReviews().then(function(reviews){
      window.setTimeout(function(){ render(reviews); },0);
      window.setTimeout(function(){ render(reviews); },250);
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',refresh,{once:true});
  else refresh();
  window.addEventListener('salvagepilot:config',refresh);
})();
