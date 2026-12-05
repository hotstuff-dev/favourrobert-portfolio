/* Favour Robert — portfolio
   Two jobs: scroll-spy for the nav, and fading blocks in as they arrive. */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Hero typewriter ──────────────────────────────────────
     Types the serif phrase out and back in. The underline lives inside
     .uline, so it follows the text's changing width automatically. */

  var phrase = document.querySelector('.uline__text');

  if (phrase && !reduced) {
    var fullPhrase = phrase.textContent;
    var typed = fullPhrase;
    var deleting = true;
    var typeDelay = 55;
    var deleteDelay = 28;
    var holdDelay = 1300;
    var emptyDelay = 180;

    var tick = function () {
      if (deleting) {
        if (typed === '') {
          deleting = false;
          setTimeout(tick, emptyDelay);
          return;
        }

        typed = typed.slice(0, -1);
        phrase.textContent = typed;
        setTimeout(tick, deleteDelay);
        return;
      }

      if (typed === fullPhrase) {
        deleting = true;
        setTimeout(tick, holdDelay);
        return;
      }

      typed = fullPhrase.slice(0, typed.length + 1);
      phrase.textContent = typed;
      setTimeout(tick, typeDelay);
    };

    /* Hold the complete phrase first, then delete and retype it. */
    setTimeout(tick, holdDelay);
  }

  /* ── Scroll reveal ────────────────────────────────────────
     The .js class is what arms the hidden state in CSS, so if this file
     never runs the page still shows everything. */

  document.documentElement.classList.add('js');

  var targets = document.querySelectorAll(
    '.band__inner, .section-head, .project, .role, .skill, .step, .articles, .contact__tile'
  );

  if (targets.length && 'IntersectionObserver' in window && !reduced) {
    /* Anything already on screen stays visible — hiding it now would flash it
       out and back in as the page loads. Only what's still below the fold gets
       armed. */
    var pending = Array.prototype.filter.call(targets, function (el) {
      return el.getBoundingClientRect().top > window.innerHeight * 0.92;
    });

    pending.forEach(function (el) {
      el.setAttribute('data-reveal', '');

      /* Stagger siblings so a list ripples rather than popping in as one block */
      var siblings = el.parentNode ? el.parentNode.children : null;
      if (siblings) {
        var index = Array.prototype.indexOf.call(siblings, el);
        if (index > 0) el.style.transitionDelay = Math.min(index, 5) * 70 + 'ms';
      }
    });

    targets = pending;

    var revealer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          revealer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    Array.prototype.forEach.call(targets, function (el) { revealer.observe(el); });
  }

  /* ── Nav state + reading progress ───────────────────────── */

  var nav = document.querySelector('.nav');
  var bar = document.querySelector('.nav__progress span');

  if (nav) {
    var queued = false;

    var onScroll = function () {
      if (queued) return;
      queued = true;

      requestAnimationFrame(function () {
        queued = false;

        var y = window.pageYOffset || document.documentElement.scrollTop;
        nav.classList.toggle('is-scrolled', y > 40);

        if (!bar) return;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(y / max, 1) : 0;
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* ── Work slider ──────────────────────────────────────────
     One project per view. The buttons scroll by a card width; the counter
     reads the track's own scrollLeft, so a swipe updates it as well as a
     click. Both arrows disable at the ends rather than wrapping around. */

  Array.prototype.forEach.call(
    document.querySelectorAll('[data-projects]'),
    function (root) {
      var track = root.querySelector('.projects');
      var count = root.querySelector('.seq__count');
      var prev = root.querySelector('[data-dir="-1"]');
      var next = root.querySelector('[data-dir="1"]');
      if (!track) return;

      var slides = Array.prototype.slice.call(track.children);
      var last = slides.length - 1;

      function step() {
        var gap = parseFloat(getComputedStyle(track).columnGap) || 12;
        return slides[0].getBoundingClientRect().width + gap;
      }

      function index() {
        return Math.max(0, Math.min(last, Math.round(track.scrollLeft / step())));
      }

      function update() {
        var i = index();
        if (count) count.textContent = i + 1 + ' / ' + slides.length;
        if (prev) prev.disabled = i === 0;
        if (next) next.disabled = i === last;
      }

      function go(dir) {
        track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
      }

      if (prev) prev.addEventListener('click', function () { go(-1); });
      if (next) next.addEventListener('click', function () { go(1); });

      track.addEventListener('scroll', update, { passive: true });
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      });

      window.addEventListener('resize', update);
      update();
    }
  );

  /* ── Nav scroll-spy ─────────────────────────────────────── */

  var links = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"]')
  );
  if (!links.length) return;

  var tracked = links
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !tracked.length) return;

  var visible = new Set();

  function paint() {
    tracked.forEach(function (t) {
      t.link.classList.toggle('is-active', visible.has(t.section.id));
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      paint();
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  tracked.forEach(function (t) { observer.observe(t.section); });
})();
