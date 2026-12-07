/**
 * site.js — small, dependency-free touches of motion for the static site.
 *  - .reveal        : fades/slides elements in when they scroll into view
 *  - [data-rotate]  : cycles through words (EN/FR aware, follows lang.js)
 *  - [data-count]   : counts a number up when it becomes visible
 *  - .gh-repos      : lists recent public repositories from the GitHub API
 * Everything degrades gracefully: without JS (or with reduced motion) the
 * content is simply shown as is.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  function lang() {
    return root.getAttribute('data-lang') || 'en';
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    root.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Rotating words ---------- */
  function initRotate() {
    document.querySelectorAll('[data-rotate]').forEach(function (el) {
      var idx = 0;
      function words() {
        var raw = el.getAttribute('data-rotate-' + lang()) || el.getAttribute('data-rotate-en') || '';
        return raw.split('|');
      }
      function show() {
        var list = words();
        if (!list.length) return;
        el.textContent = list[idx % list.length];
      }
      show();
      // re-render immediately when the language changes
      new MutationObserver(show).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
      if (reduceMotion) return;
      setInterval(function () {
        el.classList.add('is-out');
        setTimeout(function () {
          idx += 1;
          show();
          el.classList.remove('is-out');
        }, 280);
      }, 2400);
    });
  }

  /* ---------- Count-up numbers ---------- */
  function initCount() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (reduceMotion) { el.textContent = target; return; }
      var start = null, dur = 900;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Live GitHub repositories ---------- */
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function timeAgo(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    var fr = lang() === 'fr';
    if (days < 1) return fr ? "aujourd'hui" : 'today';
    if (days < 30) return fr ? 'il y a ' + days + ' j' : days + 'd ago';
    var months = Math.floor(days / 30);
    if (months < 12) return fr ? 'il y a ' + months + ' mois' : months + 'mo ago';
    var years = Math.floor(months / 12);
    return fr ? 'il y a ' + years + ' an' + (years > 1 ? 's' : '') : years + 'y ago';
  }

  function initRepos() {
    var box = document.querySelector('.gh-repos');
    if (!box || !window.fetch) return;
    var user = box.getAttribute('data-gh-user');
    var limit = parseInt(box.getAttribute('data-gh-limit'), 10) || 6;
    var exclude = (box.getAttribute('data-gh-exclude') || '').split(',');
    var fallback = box.innerHTML;

    fetch('https://api.github.com/users/' + user + '/repos?per_page=100&sort=pushed')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (repos) {
        var list = repos.filter(function (r) {
          return !r.fork && !r.archived && r.description && exclude.indexOf(r.name) === -1;
        }).slice(0, limit);
        if (!list.length) return;
        var html = '<div class="gh-grid">' + list.map(function (r) {
          return '<a class="gh-card reveal is-visible" href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' +
            '<span class="gh-name"><i class="fa-regular fa-folder"></i> ' + esc(r.name) + '</span>' +
            '<span class="gh-desc">' + esc(r.description) + '</span>' +
            '<span class="gh-meta">' +
              (r.language ? '<span class="gh-lang">' + esc(r.language) + '</span>' : '') +
              (r.stargazers_count ? '<span><i class="fa-regular fa-star"></i> ' + r.stargazers_count + '</span>' : '') +
              '<span class="gh-time" data-pushed="' + esc(r.pushed_at) + '">' + timeAgo(r.pushed_at) + '</span>' +
            '</span></a>';
        }).join('') + '</div>' + fallback;
        box.innerHTML = html;
        new MutationObserver(function () {
          box.querySelectorAll('.gh-time').forEach(function (t) { t.textContent = timeAgo(t.getAttribute('data-pushed')); });
        }).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
      })
      .catch(function () { /* keep the plain GitHub link */ });
  }

  /* ---------- Background: drifting particle network ---------- */
  function initBackground() {
    var canvas = document.createElement('canvas');
    canvas.className = 'bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, pts = [], mouse = { x: -9999, y: -9999 };
    var LINK = 130;

    function color() {
      var c = getComputedStyle(root).getPropertyValue('--global-theme-color').trim();
      return c || '#2698ba';
    }
    var stroke = color();
    new MutationObserver(function () { stroke = color(); })
      .observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(70, Math.round((w * h) / 22000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.6 + 0.8
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = stroke;
      ctx.strokeStyle = stroke;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        // gentle push away from the cursor
        var mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
        if (md < 14400 && md > 0.01) { var f = 0.6 / Math.sqrt(md); p.x += mx * f; p.y += my * f; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.globalAlpha = (1 - d / LINK) * 0.28;
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    var running = true;
    function loop() {
      if (!running) return;
      draw();
      requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mouseout', function () { mouse.x = mouse.y = -9999; });

    if (reduceMotion) { draw(); return; }
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) loop();
    });
    loop();
  }

  /* ---------- Lightbox for [data-lb] photos (travels page) ---------- */
  function initLightbox() {
    var box = document.getElementById('lb');
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
    if (!box || !links.length) return;
    var img = box.querySelector('img'), cap = box.querySelector('figcaption'), idx = 0;
    function show(i) {
      idx = (i + links.length) % links.length;
      img.src = links[idx].getAttribute('href');
      cap.textContent = links[idx].getAttribute('data-caption') || '';
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    }
    function close() { box.hidden = true; document.body.style.overflow = ''; }
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(i); });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  function init() {
    initLightbox();
    initBackground();
    initReveal();
    initRotate();
    initCount();
    initRepos();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
