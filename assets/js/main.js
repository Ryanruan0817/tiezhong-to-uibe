/* =========================================================
   从铁中到贸大 · 交互脚本
   依赖：assets/js/content.js（window.SITE_DATA）
   ========================================================= */
(function () {
  'use strict';

  var data = window.SITE_DATA || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------- 顶部导航 ------------------------- */
  var header = $('#siteHeader');
  var nav = $('#primaryNav');
  var navToggle = $('#navToggle');
  var backTop = $('#backTop');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开导航菜单');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '关闭导航菜单' : '打开导航菜单');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
  }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backTop) backTop.classList.toggle('show', y > 560);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* 滚动高亮当前区块 */
  var navLinks = nav ? $$('a[href^="#"]', nav) : [];
  var spySections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    spySections.forEach(function (s) { spy.observe(s); });
  }

  /* ------------------------- 进入动画 ------------------------- */
  var revealEls = $$('.reveal');
  var heroCopyReveals = $$('.hero-copy .reveal');
  heroCopyReveals.forEach(function (el, i) {
    el.style.transitionDelay = (0.08 + i * 0.09) + 's';
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) {
      if (el.classList.contains('in')) return;
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------- 数字滚动 ------------------------- */
  function animateCount(el) {
    var target = Number(el.getAttribute('data-count'));
    if (!isFinite(target) || target >= 1900) return;
    var from = 0;
    var duration = 1100;
    var startTime = null;
    function step(now) {
      if (startTime === null) startTime = now;
      var p = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (target - from) * eased));
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }
    window.requestAnimationFrame(step);
  }

  var counters = $$('.count[data-count]').filter(function (el) {
    /* 只对纯数字内容做滚动，如“约 2/3”保持静态 */
    return el.textContent.trim() === el.getAttribute('data-count');
  });
  if ('IntersectionObserver' in window && !reduceMotion && counters.length) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ------------------------- 辽宁录取数据 ------------------------- */
  var adm = data.admission;
  if (!adm) return;

  var CATEGORY_META = {
    normal: { label: '普通批', cls: 'badge-normal', order: 0 },
    sino: { label: '中外合作办学', cls: 'badge-sino', order: 1 },
    special: { label: '高校专项计划', cls: 'badge-special', order: 2 }
  };
  var FILTERS = [
    { key: 'all', label: '全部' },
    { key: 'normal', label: '普通批' },
    { key: 'sino', label: '中外合作' },
    { key: 'special', label: '高校专项' }
  ];

  var state = { track: 'physics', category: 'all', query: '' };
  var summaryEl = $('#admissionSummary');
  var filtersEl = $('#admissionFilters');
  var searchInput = $('#admissionSearch');
  var tableWrap = $('#admissionTable');
  var pastGrid = $('#pastYears');
  var tabs = $$('.tab[data-track]');
  var sourceLink = $('#admissionSourceLink');
  var footerUpdated = $('#footerUpdated');

  if (sourceLink && adm.sourceUrl) sourceLink.href = adm.sourceUrl;
  if (footerUpdated && data.updated) footerUpdated.textContent = data.updated;

  function getTrack(key) {
    return adm[key] || adm.physics;
  }

  function countByCategory(rows) {
    var counts = { all: rows.length, normal: 0, sino: 0, special: 0 };
    rows.forEach(function (r) { if (counts[r.category] != null) counts[r.category] += 1; });
    return counts;
  }

  function minOf(rows, category) {
    var scores = rows.filter(function (r) { return r.category === category; }).map(function (r) { return r.score; });
    return scores.length ? Math.min.apply(null, scores) : null;
  }

  function renderSummary() {
    if (!summaryEl) return;
    var track = getTrack(state.track);
    var rows = track.rows;
    var normalRows = rows.filter(function (r) { return r.category === 'normal'; });
    var normalRange = track.normalRange || [
      Math.min.apply(null, normalRows.map(function (r) { return r.score; })),
      Math.max.apply(null, normalRows.map(function (r) { return r.score; }))
    ];
    var sinoMin = minOf(rows, 'sino');
    var specialMin = minOf(rows, 'special');

    summaryEl.innerHTML = [
      '<div class="sum-card is-primary">',
      '  <p class="sum-label">' + esc(track.short) + ' · 普通批投档最低分</p>',
      '  <p class="sum-value">' + esc(normalRange[0]) + '<small>最低</small></p>',
      '  <p class="sum-note">最高 ' + esc(normalRange[1]) + ' 分，不含高校专项与中外合作办学</p>',
      '</div>',
      '<div class="sum-card">',
      '  <p class="sum-label">中外合作办学 · 最低</p>',
      '  <p class="sum-value">' + (sinoMin == null ? '—' : esc(sinoMin)) + '<small>分</small></p>',
      '  <p class="sum-note">学费较高，入校后不得转入其他专业</p>',
      '</div>',
      '<div class="sum-card">',
      '  <p class="sum-label">高校专项计划 · 最低</p>',
      '  <p class="sum-value">' + (specialMin == null ? '—' : esc(specialMin)) + '<small>分</small></p>',
      '  <p class="sum-note">仅面向符合条件的考生，单列看待</p>',
      '</div>',
      '<div class="sum-card">',
      '  <p class="sum-label">普通批招生专业（类）</p>',
      '  <p class="sum-value">' + esc(normalRows.length) + '<small>个</small></p>',
      '  <p class="sum-note">按 2026 年辽宁投档专业（类）统计</p>',
      '</div>'
    ].join('');
  }

  function renderFilters() {
    if (!filtersEl) return;
    var track = getTrack(state.track);
    var counts = countByCategory(track.rows);
    filtersEl.innerHTML = FILTERS.map(function (f) {
      var active = state.category === f.key;
      var suffix = f.key === 'all' ? '' : ' ' + (counts[f.key] || 0);
      return '<button type="button" class="filter' + (active ? ' is-active' : '') +
        '" data-category="' + f.key + '" aria-pressed="' + active + '">' +
        esc(f.label) + suffix + '</button>';
    }).join('');

    $$('.filter', filtersEl).forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = btn.getAttribute('data-category');
        renderFilters();
        renderTable();
      });
    });
  }

  function normalize(str) {
    return String(str || '').toLowerCase().replace(/\s+/g, '');
  }

  function renderTable() {
    if (!tableWrap) return;
    var track = getTrack(state.track);
    var q = normalize(state.query);
    var rows = track.rows.filter(function (r) {
      if (state.category !== 'all' && r.category !== state.category) return false;
      if (!q) return true;
      return normalize(r.major + r.detail + r.note + (CATEGORY_META[r.category] ? CATEGORY_META[r.category].label : '')).indexOf(q) !== -1;
    });

    rows = rows.slice().sort(function (a, b) {
      var oa = CATEGORY_META[a.category] ? CATEGORY_META[a.category].order : 9;
      var ob = CATEGORY_META[b.category] ? CATEGORY_META[b.category].order : 9;
      if (oa !== ob) return oa - ob;
      return b.score - a.score;
    });

    var scaleMin = adm.scaleMin != null ? adm.scaleMin : 595;
    var scaleMax = adm.scaleMax != null ? adm.scaleMax : 650;
    var body = rows.map(function (r) {
      var meta = CATEGORY_META[r.category] || { label: r.category, cls: 'badge-normal' };
      var pct = Math.max(6, Math.min(100, ((r.score - scaleMin) / (scaleMax - scaleMin)) * 100));
      return [
        '<tr>',
        '  <td class="col-major">',
        '    <span class="major-name">' + esc(r.major) + '</span>',
        r.detail ? '    <span class="major-detail">' + esc(r.detail) + '</span>' : '',
        '  </td>',
        '  <td class="col-note"><span class="major-note">' + (r.note ? esc(r.note) : '—') + '</span></td>',
        '  <td class="col-cat"><span class="badge ' + meta.cls + '">' + esc(meta.label) + '</span></td>',
        '  <td class="col-score">',
        '    <div class="score-cell">',
        '      <span class="score-bar" aria-hidden="true"><i style="--w:' + pct.toFixed(1) + '%"></i></span>',
        '      <span class="score-num">' + esc(r.score) + '</span>',
        '    </div>',
        '  </td>',
        '</tr>'
      ].join('');
    }).join('');

    if (!rows.length) {
      body = '<tr class="empty-row"><td colspan="4">没有找到匹配的专业，换一个关键词试试。</td></tr>';
    }

    tableWrap.innerHTML = [
      '<table class="admission-table">',
      '  <caption class="visually-hidden">2026 年辽宁普通类本科批对外经济贸易大学投档最低分（' + esc(track.label) + '）</caption>',
      '  <thead>',
      '    <tr>',
      '      <th scope="col">专业（类）及方向</th>',
      '      <th scope="col">说明</th>',
      '      <th scope="col">类别</th>',
      '      <th scope="col" class="th-score">投档最低分</th>',
      '    </tr>',
      '  </thead>',
      '  <tbody>' + body + '</tbody>',
      '</table>'
    ].join('');
  }

  function setTrack(key) {
    if (!adm[key]) return;
    state.track = key;
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-track') === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    if (tableWrap) tableWrap.setAttribute('aria-labelledby', 'tab-' + key);
    renderSummary();
    renderFilters();
    renderTable();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      setTrack(tab.getAttribute('data-track'));
    });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = (index + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      setTrack(tabs[next].getAttribute('data-track'));
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      renderTable();
    });
  }

  /* 近三年数据 */
  if (pastGrid && Array.isArray(data.past)) {
    pastGrid.innerHTML = data.past.map(function (p) {
      return [
        '<article class="past-card">',
        '  <p class="past-year">' + esc(p.year) + '</p>',
        '  <div class="past-row"><span>历史类</span><strong>' + esc(p.history) + '</strong></div>',
        '  <div class="past-row"><span>物理类</span><strong>' + esc(p.physics) + '</strong></div>',
        '  <p class="past-note">' + esc(p.note) + '</p>',
        '</article>'
      ].join('');
    }).join('');
  }

  /* 初始化 */
  setTrack('physics');
})();
