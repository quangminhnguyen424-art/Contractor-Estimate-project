/* Studwise website: shared behaviour for every page (header, menu, smooth scroll, reveals, footer). */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var motion = !reduce && hasGsap;
  if (!motion) root.classList.add('motion-off');
  var S = (window.Studwise = { reduce: reduce, motion: motion, lenis: null });

  var header = document.querySelector('.top');
  var hero = document.querySelector('[data-dark-hero]');

  // Reading progress along the top edge.
  var bar = document.createElement('div');
  bar.className = 'progressbar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // Header: light over the dark top of the page, frosted after it; slides away while reading down.
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.transform = 'scaleX(' + Math.min(1, y / max) + ')';
    if (!header) return;
    var past = hero ? hero.getBoundingClientRect().bottom < 70 : y > 10;
    header.classList.toggle('solid', past);
    var open = root.classList.contains('menu-open');
    header.classList.toggle('hide', !open && !reduce && y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) header.classList.remove('hide');
    lastY = y;
  }

  // Mobile menu.
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    if (btn) btn.setAttribute('aria-expanded', String(open));
    if (menu) menu.setAttribute('aria-hidden', String(!open));
    if (S.lenis) { if (open) S.lenis.stop(); else S.lenis.start(); }
    if (open && menu) { var a = menu.querySelector('a'); if (a) setTimeout(function () { a.focus(); }, 300); }
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); btn.focus(); } });
  }

  // Contents list for long pages: built from the section headings, the current one marked while reading.
  var toc = document.querySelector('[data-toc]');
  if (toc) {
    var heads = document.querySelectorAll('.prose h2');
    var ol = document.createElement('ol');
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 's' + (i + 1);
      var li = document.createElement('li');
      li.innerHTML = '<a href="#' + h.id + '"></a>';
      li.firstChild.textContent = h.textContent;
      ol.appendChild(li);
    });
    toc.appendChild(ol);
    var links = toc.querySelectorAll('a');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!motion) {
    // Without the animation library or with reduced motion, everything is simply shown.
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling.
  if (window.Lenis) {
    var lenis = (S.lenis = new Lenis({ duration: 1.15, smoothWheel: true }));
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
      lenis.scrollTo(t, { offset: -90 });
      history.replaceState(null, '', a.getAttribute('href'));
    });
    if (location.hash) {
      var t0 = document.querySelector(location.hash);
      if (t0) setTimeout(function () { lenis.scrollTo(t0, { offset: -90, immediate: true }); }, 60);
    }
  }

  // Big headings rise in, line by line.
  gsap.utils.toArray('[data-dark-hero] .split-line > span').forEach(function (el, i) {
    gsap.from(el, { yPercent: 115, duration: 1.15, ease: 'power4.out', delay: 0.08 + i * 0.09 });
  });
  gsap.utils.toArray('[data-dark-hero] .rise').forEach(function (el, i) {
    gsap.from(el, { y: 26, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.45 + i * 0.1 });
  });
  // The hero's light drifts as it scrolls away.
  if (hero) {
    gsap.to(hero.querySelector('.inner') || hero, { yPercent: 18, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  // Everything marked .reveal fades up as it comes into view; groups come in one after another.
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }); },
  });

  // Buttons lean toward the pointer.
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      var yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    });
  }

  // The big Studwise word in the footer rises letter by letter.
  var word = document.querySelector('.wordmark');
  if (word) {
    word.innerHTML = word.textContent.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('');
    gsap.from(word.children, { yPercent: 70, opacity: 0, ease: 'power3.out', stagger: 0.04, scrollTrigger: { trigger: word, start: 'top 95%', end: 'bottom 85%', scrub: 1 } });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
