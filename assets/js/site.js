// CineLane site: theme, menu, tabs, filters and the latest GitHub release. No trackers, no cookies.
(function () {
  'use strict';
  var root = document.documentElement;
  window.__cinelane = true;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  var fmt = function (s, vars) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; }); };

  // Theme: auto -> opposite of the current look -> back.
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    var isDark = function () {
      var t = root.dataset.theme;
      if (t === 'dark') return true;
      if (t === 'light') return false;
      return !window.matchMedia('(prefers-color-scheme: light)').matches;
    };
    var sync = function () { toggle.setAttribute('aria-pressed', String(!isDark())); };
    sync();
    toggle.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      store.set('cinelane-theme', next);
      sync();
    });
  }

  // Header border once the page scrolls.
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 4); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile menu.
  var menuBtn = document.querySelector('[data-menu]');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    var setOpen = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    };
    menuBtn.addEventListener('click', function () { setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setOpen(false); menuBtn.focus(); }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  // Remember a chosen language for the root chooser.
  document.querySelectorAll('[data-lang-switch]').forEach(function (a) {
    a.addEventListener('click', function () { store.set('cinelane-lang', a.getAttribute('data-lang-switch')); });
  });
  store.set('cinelane-lang', root.lang);

  // Tabs (WAI-ARIA tabs pattern, automatic activation).
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  // Searchable / filterable lists.
  document.querySelectorAll('[data-filter-list]').forEach(function (box) {
    var items = Array.prototype.slice.call(box.querySelectorAll('[data-item]'));
    var search = box.querySelector('[data-search]');
    var status = box.querySelector('[data-status-filter]');
    var chips = Array.prototype.slice.call(box.querySelectorAll('.chip[data-cat]'));
    var count = box.querySelector('[data-count]');
    var empty = box.querySelector('[data-empty]');
    var sections = Array.prototype.slice.call(box.querySelectorAll('[data-cat-section]'));
    var cat = '';
    var timer = null;
    var apply = function () {
      var q = search ? search.value.trim().toLowerCase() : '';
      var words = q ? q.split(/\s+/) : [];
      var st = status ? status.value : '';
      var shown = 0;
      items.forEach(function (el) {
        var text = el.getAttribute('data-text') || '';
        var ok = words.every(function (w) { return text.indexOf(w) >= 0; });
        if (ok && cat) ok = el.getAttribute('data-cat') === cat;
        if (ok && st) ok = (' ' + (el.getAttribute('data-statuses') || '') + ' ').indexOf(' ' + st + ' ') >= 0;
        el.hidden = !ok;
        if (ok) shown++;
      });
      sections.forEach(function (s) { s.hidden = !s.querySelector('[data-item]:not([hidden])'); });
      if (count) count.textContent = fmt(count.getAttribute('data-template'), { n: shown });
      if (empty) empty.hidden = shown !== 0;
    };
    if (search) search.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(apply, 80); });
    if (status) status.addEventListener('change', apply);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        cat = chip.getAttribute('data-cat');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        apply();
      });
    });
  });

  // Scroll reveal: elements fade up once as they enter the view (only when motion is allowed, see <head>).
  if (root.classList.contains('motion')) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('[data-reveal], [data-cockpit]').forEach(function (el) { io.observe(el); });

    // Stats count up once when they come into view. The final number is already in the HTML.
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        counter.unobserve(e.target);
        var el = e.target, to = parseInt(el.getAttribute('data-count-to'), 10), start = null;
        if (!(to > 0)) return;
        var step = function (ts) {
          if (start === null) start = ts;
          var p = Math.min(1, (ts - start) / 1400);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = '0';
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count-to]').forEach(function (el) { counter.observe(el); });
  }

  // Cockpit: subtle depth on pointer move, and no animation work while it is off screen.
  var cock = document.querySelector('[data-cockpit]');
  if (cock) {
    var scene = cock.querySelector('.cockpit');
    new IntersectionObserver(function (entries) {
      scene.classList.toggle('paused', !entries[0].isIntersecting);
    }).observe(scene);
    if (root.classList.contains('motion') && window.matchMedia('(pointer: fine)').matches) {
      var raf = 0;
      cock.closest('.hero').addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = scene.getBoundingClientRect();
          var x = ((e.clientX - r.left) / r.width) * 2 - 1;
          var y = ((e.clientY - r.top) / r.height) * 2 - 1;
          scene.style.setProperty('--px', Math.max(-1, Math.min(1, x)).toFixed(3));
          scene.style.setProperty('--py', Math.max(-1, Math.min(1, y)).toFixed(3));
        });
      });
    }
  }

  // Latest public release from GitHub. Only shows what the public releases repository really contains.
  var widgets = document.querySelectorAll('[data-release]');
  if (widgets.length) {
    var repo = widgets[0].getAttribute('data-repo');
    var paint = function (state, rel) {
      widgets.forEach(function (w) {
        var statusEl = w.querySelector('.release-status');
        var actions = w.querySelector('.release-actions');
        w.setAttribute('data-state', state);
        if (state === 'available') {
          var apk = (rel.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0];
          var sums = (rel.assets || []).filter(function (a) { return /sha256/i.test(a.name); })[0];
          statusEl.textContent = fmt(w.getAttribute('data-msg-available'), { version: rel.tag_name || rel.name || '' });
          actions.textContent = '';
          if (apk) {
            var a = document.createElement('a');
            a.className = 'btn btn-primary';
            a.href = apk.browser_download_url;
            a.textContent = w.getAttribute('data-msg-download');
            actions.appendChild(a);
            var meta = document.createElement('span');
            meta.className = 'release-meta';
            meta.textContent = fmt(w.getAttribute('data-msg-size'), { size: (apk.size / 1048576).toFixed(1) });
            actions.appendChild(meta);
          }
          if (sums) {
            var s = document.createElement('a');
            s.className = 'text-link';
            s.href = sums.browser_download_url;
            s.textContent = w.getAttribute('data-msg-checksums');
            actions.appendChild(s);
          }
          actions.hidden = !actions.childNodes.length;
        } else {
          statusEl.textContent = w.getAttribute(state === 'none' ? 'data-msg-none' : 'data-msg-offline');
          actions.hidden = true;
        }
      });
    };
    if (!window.fetch) paint('offline');
    else {
      // The list endpoint answers 200 with [] while nothing is published (the "latest" endpoint would 404).
      fetch('https://api.github.com/repos/' + repo + '/releases?per_page=10', { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) {
          if (!r.ok) return paint('offline');
          return r.json().then(function (list) {
            var rel = (Array.isArray(list) ? list : []).filter(function (x) { return !x.draft && !x.prerelease; })[0];
            paint(rel ? 'available' : 'none', rel);
          });
        })
        .catch(function () { paint('offline'); });
    }
  }
})();
