// XII Studios: intro, hero dial and reveal on scroll. No third-party code.
(function () {
  var root = document.documentElement;
  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  // Twelve-hour dial: ticks and roman numerals.
  var g = document.getElementById('dialTicks');
  if (g) {
    var N = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'], ns = 'http://www.w3.org/2000/svg', out = '';
    for (var i = 0; i < 60; i++) {
      var a = i / 60 * Math.PI * 2, major = i % 5 === 0, r1 = 190, r2 = major ? 176 : 184;
      out += '<line x1="' + (200 + Math.sin(a) * r1).toFixed(1) + '" y1="' + (200 - Math.cos(a) * r1).toFixed(1) +
             '" x2="' + (200 + Math.sin(a) * r2).toFixed(1) + '" y2="' + (200 - Math.cos(a) * r2).toFixed(1) + '"/>';
      if (major) out += '<text x="' + (200 + Math.sin(a) * 160).toFixed(1) + '" y="' + (200 - Math.cos(a) * 160).toFixed(1) + '">' + N[i / 5] + '</text>';
    }
    g.innerHTML = out;
  }

  // Intro: runs once per visit, skips on click or key, never blocks the page for long.
  var intro = document.getElementById('intro');
  function finish() {
    if (root.classList.contains('intro-done')) return;
    root.classList.add('intro-done');
    root.classList.remove('intro-on');
    store('xiiSeen', '1');
  }
  if (intro && root.classList.contains('intro-on')) {
    intro.addEventListener('animationend', function (e) { if (e.target === intro) finish(); });
    intro.addEventListener('click', finish);
    addEventListener('keydown', finish, { once: true });
    setTimeout(finish, 3600);
  }

  // Sections rise in as they scroll into view.
  if ('IntersectionObserver' in window) {
    root.classList.add('js-reveal');
    var els = document.querySelectorAll('main > section:not(.hero), .case, .card, .steps li, .ticks li');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
