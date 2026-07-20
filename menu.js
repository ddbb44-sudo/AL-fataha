/* شريط علوي موحّد (نموذج سورة الفلق) + قائمة التنقل + وضع ليلي تلقائي */
(function () {
  'use strict';

  var PAGES = [
    { name: 'الفاتحة',           url: 'https://ddbb44-sudo.github.io/AL-fataha/' },
    { name: 'الإخلاص',           url: 'https://ddbb44-sudo.github.io/Al-Ikhlas/' },
    { name: 'الفلق',             url: 'https://ddbb44-sudo.github.io/Al-Falaq/' },
    { name: 'الناس',             url: 'https://ddbb44-sudo.github.io/Al-Nas/' },
    { name: 'آية الكرسي',        url: 'https://ddbb44-sudo.github.io/Al-Kursi/' },
    { name: 'آخر آيتين البقرة',  url: 'https://ddbb44-sudo.github.io/alBaqrah_last/' }
  ];

  var SVG_MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4"></path></svg>';
  var SVG_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16m8-8H4"></path></svg>';

  var CSS = [
    '.uhdr-row{display:flex!important;align-items:center!important;',
    'justify-content:space-between!important;gap:10px;min-height:56px}',
    '.uhdr-title{font-size:clamp(16.5px,2.1vw,20px)!important;font-weight:700!important;',
    'line-height:1.5!important;margin:0!important;white-space:nowrap;overflow:hidden;',
    'text-overflow:ellipsis;flex:0 1 auto;min-width:0}',
    '.uhdr-tools{display:flex!important;align-items:center!important;gap:2px!important;',
    'flex:0 0 auto;background:transparent!important;padding:0!important}',
    '.uhdr-btn{width:34px!important;height:34px!important;padding:0!important;',
    'display:inline-flex!important;align-items:center;justify-content:center;',
    'border-radius:999px;background:transparent;border:0;cursor:pointer;color:currentColor;',
    'font-size:13.5px;font-weight:600;line-height:1;transition:background-color .18s ease}',
    '.uhdr-btn:hover{background:rgba(128,128,128,.18)}',
    '.uhdr-btn svg{width:16px;height:16px;display:block}',
    '.uhdr-sep{display:none!important}',

    '#surah-menu-btn{position:static;flex:0 0 auto;width:34px;height:34px;padding:0;margin:0;',
    'display:flex;align-items:center;justify-content:center;',
    'cursor:pointer;border:0;border-radius:999px;background:transparent;',
    'color:currentColor;transition:background-color .2s ease}',
    '#surah-menu-btn:hover{background:rgba(128,128,128,.18)}',
    '#surah-menu-btn.floating{position:fixed;top:10px;left:10px;right:auto;z-index:9997;',
    'border:1px solid rgba(128,128,128,.3);border-radius:12px;',
    'background:var(--bg-card,#fff);color:var(--text-main,#222);',
    'box-shadow:0 2px 10px rgba(0,0,0,.12)}',
    '#surah-menu-btn i{display:block;width:17px;height:2px;border-radius:2px;',
    'background:currentColor;position:relative}',
    '#surah-menu-btn i::before,#surah-menu-btn i::after{content:"";position:absolute;',
    'left:0;width:17px;height:2px;border-radius:2px;background:currentColor}',
    '#surah-menu-btn i::before{top:-5.5px}#surah-menu-btn i::after{top:5.5px}',

    '#surah-menu-overlay{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.45);',
    'backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);',
    'opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}',
    '#surah-menu-overlay.open{opacity:1;visibility:visible}',
    '#surah-menu-panel{position:fixed;top:0;right:0;bottom:0;z-index:99999;',
    'width:min(80vw,286px);padding:70px 18px 24px;overflow-y:auto;',
    'font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;direction:rtl;',
    'background:#fff;color:#1d1d1f;box-shadow:-8px 0 30px rgba(0,0,0,.18);',
    'transform:translateX(100%);transition:transform .28s cubic-bezier(.32,.72,0,1)}',
    'html.dark #surah-menu-panel{background:#1c1c1e;color:#f5f5f7}',
    '#surah-menu-panel.open{transform:translateX(0)}',
    '#surah-menu-panel h2{margin:0 0 14px;padding-bottom:11px;font-size:15px;font-weight:700;',
    'opacity:.62;border-bottom:1px solid rgba(128,128,128,.28)}',
    '#surah-menu-panel a{display:block;padding:12px 14px;margin-bottom:5px;border-radius:11px;',
    'font-size:16.5px;font-weight:500;text-decoration:none;line-height:1.6;color:inherit;',
    'transition:background-color .17s ease}',
    '#surah-menu-panel a:hover{background:rgba(128,128,128,.14)}',
    '#surah-menu-panel a.current{font-weight:700;color:#c0392b;background:rgba(128,128,128,.12)}',
    'html.dark #surah-menu-panel a.current{color:#ff6961}',
    '#surah-menu-close{position:absolute;top:16px;left:16px;width:36px;height:36px;',
    'display:flex;align-items:center;justify-content:center;font-size:26px;line-height:1;',
    'cursor:pointer;border:0;border-radius:999px;background:transparent;color:inherit;opacity:.6}',
    '#surah-menu-close:hover{background:rgba(128,128,128,.16)}'
  ].join('');

  function roleOf(btn) {
    var s = (btn.getAttribute('aria-label') || btn.getAttribute('title') || '').trim();
    if (/تصغير/.test(s)) return 'dec';
    if (/تكبير/.test(s)) return 'inc';
    if (/(استعادة|إعادة ضبط|الافتراضي)/.test(s)) return 'reset';
    if (/(المظهر|الوضع الليلي)/.test(s)) return 'theme';
    if (/(اللغوي|اللغة)/.test(s)) return 'ling';
    return null;
  }

  function headerEl() { return document.querySelector('header'); }

  function toolButtons() {
    var h = headerEl();
    if (!h) return [];
    return [].filter.call(h.querySelectorAll('button'), function (b) { return !!roleOf(b); });
  }

  function findThemeButton() {
    var byId = document.getElementById('btn-theme')
            || document.getElementById('btn-theme-toggle');
    if (byId) return byId;
    var found = null;
    toolButtons().forEach(function (b) { if (!found && roleOf(b) === 'theme') found = b; });
    return found;
  }

  function darkSupported() {
    if (findThemeButton()) return true;
    return !!document.querySelector('[class*="dark:"]');
  }

  function setupAutoTheme() {
    if (!darkSupported()) return;
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var root = document.documentElement;
    var hadLight = root.classList.contains('light');

    function apply() {
      if (mq.matches) {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.remove('dark');
        if (hadLight) root.classList.add('light');
      }
      try { localStorage.setItem('theme', mq.matches ? 'dark' : 'light'); } catch (e) {}
    }

    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else if (mq.addListener) mq.addListener(apply);

    var manual = findThemeButton();
    if (manual) manual.style.setProperty('display', 'none', 'important');
  }

  function isFlex(el) {
    if (!el) return false;
    var d = window.getComputedStyle(el).display;
    return d === 'flex' || d === 'inline-flex';
  }

  var SKIP_TAGS = { BUTTON: 1, A: 1, NAV: 1, SVG: 1, INPUT: 1, SELECT: 1 };

  function titleIn(row, toolsBranch) {
    var found = null;
    [].forEach.call(row.children, function (c) {
      if (found || c === toolsBranch || c.contains(toolsBranch)) return;
      if (SKIP_TAGS[c.tagName]) return;
      if (c.querySelector && c.querySelector('button, a, input')) return;
      if ((c.textContent || '').trim().length > 1) found = c;
    });
    return found;
  }

  function findLayout() {
    var h = headerEl();
    var btns = toolButtons();
    if (!h || !btns.length) return { row: null, tools: null, title: null };

    var node = btns[0].parentElement;
    var row = null, tools = null, title = null;

    while (node && node !== document.body) {
      var parent = node.parentElement;
      if (parent && isFlex(parent)) {
        var t = titleIn(parent, node);
        if (t) { row = parent; tools = node; title = t; break; }
      }
      if (node === h) break;
      node = parent;
    }

    if (!row) {
      tools = btns[0].parentElement;
      row = isFlex(tools.parentElement) ? tools.parentElement : tools;
      title = titleIn(row, tools);
    }

    return { row: row, tools: tools, title: title };
  }

  function normalizeHeader(L) {
    if (L.title) {
      L.title.removeAttribute('style');
      L.title.classList.add('uhdr-title');
    }
    if (L.row) L.row.classList.add('uhdr-row');
    if (L.tools) L.tools.classList.add('uhdr-tools');

    toolButtons().forEach(function (b) {
      var role = roleOf(b);
      if (role === 'dec' || role === 'inc' || role === 'reset') {
        b.removeAttribute('style');
        b.className = 'uhdr-btn';
        if (role === 'dec') b.innerHTML = SVG_MINUS;
        else if (role === 'inc') b.innerHTML = SVG_PLUS;
        else b.textContent = 'ع';
      }
      var wrap = b.parentElement;
      if (wrap && L.tools && wrap !== L.tools && L.tools.contains(wrap)) {
        wrap.classList.add('uhdr-tools');
      }
    });

    if (L.tools) {
      [].forEach.call(L.tools.querySelectorAll('div'), function (c) {
        if (!c.children.length && !(c.textContent || '').trim()) c.classList.add('uhdr-sep');
      });
    }
  }

  function currentBase() {
    var p = location.origin + location.pathname;
    p = p.replace(/index\.html$/i, '');
    return p.replace(/\/?$/, '/').toLowerCase();
  }

  function placeAtVisualLeft(btn, container) {
    container.appendChild(btn);
    var dir = window.getComputedStyle(container).direction;
    btn.style.order = (dir === 'ltr') ? '-1' : '999';
    btn.style.marginInlineStart = '2px';
  }

  function build() {
    if (document.getElementById('surah-menu-btn')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    setupAutoTheme();

    var L = findLayout();
    normalizeHeader(L);

    var btn = document.createElement('button');
    btn.id = 'surah-menu-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'قائمة السور');
    btn.innerHTML = '<i></i>';

    if (L.tools) placeAtVisualLeft(btn, L.tools);
    else if (L.row) placeAtVisualLeft(btn, L.row);
    else { btn.classList.add('floating'); document.body.appendChild(btn); }

    var overlay = document.createElement('div');
    overlay.id = 'surah-menu-overlay';

    var panel = document.createElement('nav');
    panel.id = 'surah-menu-panel';
    panel.setAttribute('aria-label', 'التنقل بين السور');

    var here = currentBase();
    var html = '<button id="surah-menu-close" type="button" aria-label="إغلاق">&times;</button>';
    html += '<h2>التنقل بين التفاسير</h2>';
    for (var i = 0; i < PAGES.length; i++) {
      var isCurrent = PAGES[i].url.toLowerCase() === here;
      html += '<a href="' + PAGES[i].url + '"' + (isCurrent ? ' class="current"' : '') + '>'
            + PAGES[i].name + '</a>';
    }
    panel.innerHTML = html;

    document.body.appendChild(overlay);
    document.body.appendChild(panel);

    function open() { overlay.classList.add('open'); panel.classList.add('open'); }
    function close() { overlay.classList.remove('open'); panel.classList.remove('open'); }

    btn.addEventListener('click', open);
    overlay.addEventListener('click', close);
    document.getElementById('surah-menu-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
