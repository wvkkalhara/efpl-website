/* EnerFab — site interactions and motion.
   Motion uses GSAP + ScrollTrigger + SplitText and Lenis smooth scrolling
   (self-hosted in /js/vendor). Everything degrades to a static, fully
   readable page if those fail to load or the visitor prefers reduced motion. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var motion = root.classList.contains('motion');

  /* ---------- header: solid after scroll, hides on scroll down ---------- */
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('nav');
  var lastY = 0;
  function onScroll(y) {
    if (!header) return;
    header.classList.toggle('is-scrolled', y > 20);
    var hide = y > 400 && y > lastY + 4 && !(nav && nav.classList.contains('is-open'));
    if (y < lastY - 4 || y < 400) hide = false;
    if (Math.abs(y - lastY) > 4) {
      header.classList.toggle('is-hidden', hide);
      root.classList.toggle('header-hidden', hide);
      lastY = y;
    }
  }

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var lenis = null;
  var menuTab = document.querySelector('[data-menu]');
  var scrim = document.querySelector('[data-scrim]');
  var opener = null;
  function setMenu(open) {
    if (!nav) return;
    nav.style.transform = '';
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-raised', open);
    root.classList.toggle('menu-open', open);
    [toggle, menuTab].forEach(function (b) { if (b) b.setAttribute('aria-expanded', String(open)); });
    if (toggle) toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (!open && opener) { opener.focus({ preventScroll: true }); opener = null; }
  }
  if (nav) {
    [toggle, menuTab].forEach(function (b) {
      if (b) b.addEventListener('click', function () { var o = !nav.classList.contains('is-open'); setMenu(o); if (o) opener = b; });
    });
    scrim.addEventListener('click', function () { setMenu(false); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('is-open')) { opener = null; setMenu(false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false); });
    // Drag the sheet down by its grip to close it; a quick flick is enough.
    var grip = nav.querySelector('.nav__grip'), y0 = 0, t0 = 0, dy = 0, dragging = false;
    grip.addEventListener('pointerdown', function (e) { dragging = true; y0 = e.clientY; t0 = e.timeStamp; dy = 0; grip.setPointerCapture(e.pointerId); nav.classList.add('is-dragging'); });
    grip.addEventListener('pointermove', function (e) { if (!dragging) return; dy = Math.max(0, e.clientY - y0); nav.style.transform = 'translateY(' + dy + 'px)'; });
    ['pointerup', 'pointercancel'].forEach(function (n) {
      grip.addEventListener(n, function (e) {
        if (!dragging) return;
        dragging = false; nav.classList.remove('is-dragging');
        var fast = dy > 20 && dy / Math.max(1, e.timeStamp - t0) > 0.4;
        if (dy > 110 || fast) setMenu(false); else nav.style.transform = '';
      });
    });
  }

  /* ---------- home tour: dark header at night, dots on phones ---------- */
  var tour = document.querySelector('.tour');
  if (tour) {
    var night = false;
    var paint = function () { root.classList.toggle('tour-night', night && tour.getBoundingClientRect().bottom > 80); };
    window.addEventListener('tour:night', function (e) { night = e.detail; paint(); });
    window.addEventListener('scroll', function () { if (night) paint(); }, { passive: true });
  }

  /* ---------- divisions: pointing at a name shows its picture ---------- */
  document.querySelectorAll('.divx li').forEach(function (li) {
    var on = function () { li.parentElement.querySelectorAll('.is-active').forEach(function (o) { o.classList.remove('is-active'); }); li.classList.add('is-active'); };
    li.addEventListener('pointerenter', on); li.addEventListener('focusin', on);
  });

  /* ---------- plant chart: bars run from their start year to 2023, once ---------- */
  if (!reduce && 'IntersectionObserver' in window) document.querySelectorAll('.ledger').forEach(function (l) {
    if (l.getBoundingClientRect().top < window.innerHeight) return;
    l.querySelectorAll('li').forEach(function (li, i) { li.style.setProperty('--n', i); });
    l.classList.add('is-armed');
    new IntersectionObserver(function (en, io) { if (en[0].isIntersecting) { io.disconnect(); l.classList.add('is-run'); } }, { threshold: 0.15 }).observe(l);
  });

  document.querySelectorAll('.nav__drop > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.parentElement.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.nav__drop.is-open').forEach(function (d) {
      if (!d.contains(e.target) && window.innerWidth > 1080) { d.classList.remove('is-open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); }
    });
  });

  /* ---------- YouTube facade: nothing loads from YouTube until play ---------- */
  document.querySelectorAll('.video[data-yt]').forEach(function (v) {
    var btn = v.querySelector('.play');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.dataset.yt) + '?autoplay=1&rel=0';
      f.title = v.dataset.title || 'EnerFab video';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      v.innerHTML = '';
      v.appendChild(f);
    });
  });

  /* ---------- lightboxes ---------- */
  var dlg = document.querySelector('.lightbox[data-gallery]');
  if (dlg && dlg.showModal) {
    var dImg = dlg.querySelector('img'), dCap = dlg.querySelector('p');
    document.querySelectorAll('.gallery button').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = b.querySelector('img');
        dImg.src = img.currentSrc || img.src; dImg.alt = img.alt; dCap.textContent = img.alt;
        dlg.showModal();
      });
    });
  }
  document.querySelectorAll('[data-open]').forEach(function (b) {
    var d = document.getElementById(b.dataset.open);
    if (d && d.showModal) b.addEventListener('click', function (e) { e.preventDefault(); d.showModal(); });
  });
  document.querySelectorAll('.lightbox').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.lightbox__close')) d.close(); });
  });

  /* ---------- before / after sliders ---------- */
  document.querySelectorAll('.ba').forEach(function (ba) {
    var r = ba.querySelector('input');
    var set = function () { ba.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', function () { ba.dataset.touched = '1'; set(); });
    set();
  });

  /* ---------- solutions sub-nav highlighting ---------- */
  var sublinks = document.querySelectorAll('.subnav a[href^="#"]');
  if (sublinks.length && 'IntersectionObserver' in window) {
    var map = {};
    sublinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        sublinks.forEach(function (a) { a.classList.remove('is-active'); });
        var a = map[en.target.id];
        if (a) { a.classList.add('is-active'); a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ---------- inquiry form (posts to /api/inquiry, a Cloudflare Pages Function) ---------- */
  document.querySelectorAll('form.js-inquiry').forEach(function (form) {
    var status = form.querySelector('.form__status');
    var submit = form.querySelector('[type="submit"]');
    var want = new URLSearchParams(window.location.search).get('interest');
    var sel = form.querySelector('select[name="interest"]');
    if (want && sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.text.toLowerCase() === want.toLowerCase()) sel.value = o.value || o.text; });
    var show = function (msg) { if (status) { status.textContent = msg; status.classList.add('is-visible'); } };
    var qs = new URLSearchParams(window.location.search);
    if (qs.get('sent')) show('Thank you. Your inquiry has been sent and our engineers will be in touch.');
    if (qs.get('error')) show('Your inquiry could not be sent. Please email info@efpl.org or call +94 11 288 8821.');
    var key = form.dataset.sitekey, email = form.dataset.mailto, prep = null;
    // First touch of the form: ask the server if it can send, then load reCAPTCHA.
    // Resolves to true (send from here) or false (use the visitor's email app).
    var prepare = function () {
      if (!prep) prep = fetch(form.action, { headers: { Accept: 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ready) return false;
        return new Promise(function (ok, no) {
          var x = document.createElement('script');
          x.src = 'https://www.google.com/recaptcha/api.js?render=' + key;
          x.onload = function () { window.grecaptcha.ready(function () { ok(true); }); };
          x.onerror = no;
          setTimeout(no, 10000);
          document.head.appendChild(x);
        });
      }).catch(function () { return false; });
      return prep;
    };
    form.addEventListener('focusin', prepare, { once: true });
    var byEmail = function (d) {
      var lines = [['Name', 'name'], ['Company', 'company'], ['Email', 'email'], ['Phone', 'phone'], ['Interested in', 'interest']]
        .filter(function (f) { return d.get(f[1]); }).map(function (f) { return f[0] + ': ' + d.get(f[1]); });
      var url = 'mailto:' + email + '?subject=' + encodeURIComponent('Website inquiry' + (d.get('interest') ? ': ' + d.get('interest') : '')) +
        '&body=' + encodeURIComponent(lines.join('\r\n') + '\r\n\r\n' + d.get('message'));
      show('Your email app should open with the message ready. Press send there. If it does not open, call +94 11 288 8821 or ');
      var a = document.createElement('a'); a.href = url; a.textContent = 'open the email yourself'; status.append(a, '.');
      window.location.href = url;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      submit.disabled = true;
      show('Sending…');
      prepare().then(function (ready) {
        if (!ready) return byEmail(d);
        return window.grecaptcha.execute(key, { action: 'inquiry' }).then(function (token) {
          d.set('g-recaptcha-response', token);
          return fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' }, credentials: 'same-origin' });
        }).then(function (r) {
          return r.json().then(function (j) {
            if (r.ok && j.ok) { form.reset(); show('Thank you. Your inquiry has been sent and our engineers will be in touch.'); }
            else if (r.status === 422) show(j.error);      // something to correct in the form
            else byEmail(d);
          });
        });
      }).catch(function () { byEmail(d); }).then(function () { submit.disabled = false; });
    });
  });

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 3D plant: a still picture shows first; the model loads when it can ---------- */
  var meta3d = document.querySelector('meta[name="plant3d"]');
  if (meta3d) {
    var wide = window.matchMedia('(min-width: 761px)').matches;
    var saver = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    var fail = function () { document.querySelectorAll('[data-plant3d]').forEach(function (el) { el.classList.add('no-3d'); }); };
    var load3d = function () { import(meta3d.content).catch(fail); };
    var idle = window.requestIdleCallback || function (f) { setTimeout(f, 200); };
    if (saver) fail();                                   // slow or data-saving connection: keep the still
    else if (document.querySelector('[data-tour]')) {
      if (wide) load3d();
      else if (document.readyState === 'complete') idle(load3d, { timeout: 1500 });
      else window.addEventListener('load', function () { idle(load3d, { timeout: 1500 }); });
    } else if ('IntersectionObserver' in window) {
      var near = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { near.disconnect(); load3d(); } }, { rootMargin: '700px' });
      document.querySelectorAll('[data-plant3d]').forEach(function (el) { near.observe(el); });
    } else load3d();
  }

  /* ======================= MOTION =======================
     Phones use CSS scroll-driven animation (see style.css) and skip the
     animation libraries entirely. Only wider screens download them. */
  if (!motion) {
    if (!reduce && 'IntersectionObserver' in window) document.querySelectorAll('[data-count]').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var end = parseFloat(el.dataset.count), from = parseFloat(el.dataset.from || 0), plain = el.dataset.plain;
      var put = function (n) { el.textContent = plain ? String(Math.round(n)) : Math.round(n).toLocaleString('en-US'); };
      new IntersectionObserver(function (en, io) {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        var t0 = performance.now();
        (function step(t) { var k = Math.min(1, Math.max(0, (t - t0) / 1500)); put(from + (end - from) * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); })(t0);
      }, { threshold: 0.6 }).observe(el);
    });
    window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true });
    onScroll(window.scrollY);
    return;
  }

  // Wait for web fonts (max 1.5 s) so split lines match the final layout.
  var fontsReady = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();
  var script = function (n) { return new Promise(function (ok, no) { var x = document.createElement('script'); x.src = '/js/vendor/' + n + '.min.js'; x.onload = ok; x.onerror = no; document.head.appendChild(x); }); };
  script('gsap').then(function () { return Promise.all([script('ScrollTrigger'), script('SplitText'), script('lenis'), fontsReady]); }).then(startMotion).catch(function () {
    root.classList.remove('motion');
    window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true });
  });
  function startMotion() {
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);

  // Smooth scrolling on mouse/trackpad devices; native scrolling on touch.
  if (window.Lenis && finePointer) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', function (e) { ST.update(); onScroll(e.scroll); });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href*="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;
        var t = document.getElementById(url.hash.slice(1));
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { offset: -100 });
        history.replaceState(null, '', url.hash);
      });
    });
  } else {
    window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true });
  }
  onScroll(window.scrollY);

  var ease = 'expo.out';

  // Headlines: lines rise out of a mask. [data-split="load"] plays immediately.
  function splitLines(el) {
    if (!window.SplitText) return null;
    return window.SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
  }
  document.querySelectorAll('[data-split]').forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return;   // already on screen: leave it be
    var s = splitLines(el);
    if (!s) return;
    var tween = { yPercent: 110, duration: 1.3, ease: ease, stagger: 0.1 };
    if (el.dataset.split === 'load') gsap.from(s.lines, Object.assign(tween, { delay: 0.15 }));
    else gsap.from(s.lines, Object.assign(tween, { scrollTrigger: { trigger: el, start: 'top 88%' } }));
  });

  // Parallax.
  gsap.utils.toArray('[data-parallax]').forEach(function (el) {
    var amt = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Counters.
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseFloat(el.dataset.count), obj = { v: el.dataset.from ? parseFloat(el.dataset.from) : 0 };
    var fmt = function (n) { return el.dataset.plain ? String(Math.round(n)) : Math.round(n).toLocaleString('en-US'); };
    el.textContent = fmt(obj.v);
    gsap.to(obj, { v: end, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: function () { el.textContent = fmt(obj.v); } });
  });

  // Timeline line fills as you read.
  document.querySelectorAll('.timeline__fill').forEach(function (f) {
    gsap.to(f, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: f.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: true } });
  });

  // Before/after slider sweeps once as it scrolls into view (until touched).
  document.querySelectorAll('.ba[data-sweep]').forEach(function (ba) {
    var r = ba.querySelector('input'), o = { v: 8 };
    gsap.to(o, { v: 72, ease: 'none', scrollTrigger: { trigger: ba, start: 'top 85%', end: 'bottom 35%', scrub: true }, onUpdate: function () { if (ba.dataset.touched) return; r.value = o.v; ba.style.setProperty('--pos', o.v + '%'); } });
  });

  // Magnetic buttons (mouse only).
  if (finePointer) document.querySelectorAll('[data-magnetic]').forEach(function (b) {
    var xTo = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1, .4)' }), yTo = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1, .4)' });
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
    b.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
  });

  if (document.readyState === 'complete') ST.refresh(); else window.addEventListener('load', function () { ST.refresh(); });
  }
})();
