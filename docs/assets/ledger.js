/* Studwise website: shared behaviour (top bar, menu, smooth scroll, reveals, contents list, footer word). */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = !reduce && !!(window.gsap && window.ScrollTrigger);
  if (!motion) root.classList.add('motion-off');
  var S = (window.Studwise = { reduce: reduce, motion: motion, lenis: null });

  var nav = document.querySelector('.nav');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    if (!nav) return;
    nav.classList.toggle('solid', y > 20);
    var open = root.classList.contains('menu-open');
    if (!open && !reduce && y > 700 && y > lastY + 4) nav.classList.add('hide');
    else if (y < lastY - 4 || y < 700) nav.classList.remove('hide');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Phone menu.
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (S.lenis) { if (open) S.lenis.stop(); else S.lenis.start(); }
    if (open) setTimeout(function () { var a = menu.querySelector('a'); if (a) a.focus(); }, 250);
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); btn.focus(); } });
  }

  // Contents list for long pages, the section in view marked.
  var toc = document.querySelector('[data-toc]');
  if (toc) {
    var heads = document.querySelectorAll('.prose h2');
    var ol = document.createElement('ol');
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 's' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      li.appendChild(a); ol.appendChild(li);
    });
    toc.appendChild(ol);
    var links = toc.querySelectorAll('a');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-15% 0px -75% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }

  // Dark sections turn the page green behind them (works without the animation library too).
  var bgs = document.querySelectorAll('[data-bg]');
  if (bgs.length && 'IntersectionObserver' in window) {
    var bio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) document.body.classList.toggle('dark', e.target.dataset.bg === 'dark'); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    bgs.forEach(function (s) { bio.observe(s); });
  }

  if (!motion) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling.
  if (window.Lenis) {
    var lenis = (S.lenis = new Lenis({ lerp: 0.085, smoothWheel: true }));
    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', onScroll);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: -96 });
      history.replaceState(null, '', a.getAttribute('href'));
    });
    if (location.hash) {
      var t0 = document.querySelector(location.hash);
      if (t0) setTimeout(function () { lenis.scrollTo(t0, { offset: -96, immediate: true }); }, 80);
    }
  }

  // Page titles rise in line by line; the rest of the header follows.
  gsap.from('.page-head .split-line > span', { yPercent: 110, duration: 1.15, ease: 'power4.out', stagger: 0.09, delay: 0.05 });
  gsap.from('.page-head .rise', { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.4 });

  // Reveal on scroll.
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }); },
  });

  // The big Studwise word in the footer rises letter by letter.
  var word = document.querySelector('.wordmark');
  if (word) {
    word.innerHTML = word.textContent.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('');
    gsap.from(word.children, { yPercent: 60, opacity: 0, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: word, start: 'top 98%', end: 'bottom 90%', scrub: 1 } });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
