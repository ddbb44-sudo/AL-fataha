/* قائمة التنقل بين صفحات التفسير + وضع ليلي تلقائي — ملف مشترك لكل الصفحات */
(function () {
  'use strict';

  var PAGES = [
    { name: 'الفاتحة',           url: 'https://ddbb44-sudo.github.io/AL-fataha/' },
    { name: 'الإخلاص',           url: 'https://ddbb44-sudo.github.io/Al-Ikhlas/' },
    { name: 'الفلق',             url: 'https://ddbb44-sudo.github.io/Al-Falaq/' },
    { name: 'الناس',             url: 'https://ddbb44-sudo.github.io/Al-Nas/' },
    { name: 'آية الكرسي',        url: 'https://ddbb44-sudo.github.io/Al-Kursi/' },
    { name: 'آخر آيتين البقرة',  url: 'https://ddbb44-sudo.github.io/alBaqrah_last/' },
    { name: 'آية 284',           url: 'https://ddbb44-sudo.github.io/-284/' }
  ];

  /* معرّفات أزرار الأدوات المستعملة في الصفحات المختلفة */
  var ANCHOR_IDS = [
    'btn-theme', 'btn-theme-toggle',
    'btn-font-inc', 'btn-text-increase',
    'btn-toggle-details', 'btn-toggle-linguistics'
  ];

  var CSS = [
    '#surah-menu-btn{position:static;flex:0 0 auto;width:38px;height:38px;padding:0;margin:0;',
    'display:flex;align-items:center;justify-content:center;',
    'cursor:pointer;border:0;border-radius:50%;background:transparent;',
    'color:currentColor;transition:background-color .2s ease}',
    '#surah-menu-btn:hover{background:rgba(128,128,128,.18)}',
    '#surah-menu-btn.floating{position:fixed;top:10px;left:10px;right:auto;z-index:9997;',
    'border:1px solid rgba(128,128,128,.3);border-radius:12px;',
    'background:var(--bg-card,#fff);color:var(--text-main,#222);',
    'box-shadow:0 2px 10px rgba(0,0,0,.12)}',
    '#surah-menu-btn i{display:block;width:18px;height:2px;border-radius:2px;',
    'background:currentColor;position:relative}',
    '#surah-menu-btn i::before,#surah-menu-btn i::after{content:"";position:absolute;',
    'left:0;width:18px;height:2px;border-radius:2px;background:currentColor}',
    '#surah-menu-btn i::before{top:-6px}#surah-menu-btn i::after{top:6px}',

    '#surah-menu-overlay{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.45);',
    'backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);',
    'opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}',
    '#surah-menu-overlay.open{opacity:1;visibility:visible}',

    '#surah-menu-panel{position:fixed;top:0;right:0;bottom:0;z-index:99999;',
    'width:min(80vw,286px);padding:70px 18px 24px;overflow-y:auto;',
    'font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;direction:rtl;',
    'background:#fff;color:#1d1d1f;',
    'box-shadow:-8px 0 30px rgba(0,0,0,.18);',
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
    'cursor:pointer;border:0;border-radius:50%;background:transparent;color:inherit;opacity:.6}',
    '#surah-menu-close:hover{background:rgba(128,128,128,.16)}'
  ].join('');

  function findThemeButton() {
    return document.getElementById('btn-theme')
        || document.getElementById('btn-theme-toggle');
  }

  /* هل الصفحة تدعم الوضع الليلي أصلًا؟ */
  function darkSupported() {
    if (findThemeButton()) return true;
    return !!document.querySelector('[class*="dark:"]');
  }

  /* وضع ليلي تلقائي حسب إعداد الجهاز */
  function setupAutoTheme() {
    if (!darkSupported()) return;

    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var root = document.documentElement;

    function apply() {
      if (mq.matches) {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.remove('dark');
        if (root.classList.contains('light') === false
            && root.getAttribute('data-had-light') === '1') {
          root.classList.add('light');
        }
      }
      try { localStorage.setItem('theme', mq.matches ? 'dark' : 'light'); } catch (e) {}
    }

    if (root.classList.contains('light')) root.setAttribute('data-had-light', '1');
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else if (mq.addListener) mq.addListener(apply);

    /* إخفاء زر التبديل اليدوي — الوضع صار تلقائيًا */
    var manual = findThemeButton();
    if (manual) {
      manual.style.display = 'none';
      var sep = manual.nextElementSibling;
      if (sep && sep.tagName === 'DIV' && !sep.id && sep.children.length === 0) {
        sep.style.display = 'none';
      }
    }
  }

  /* عنوان الصفحة الحالية بدون بارامترات ولا وسم ولا index.html */
  function currentBase() {
    var p = location.origin + location.pathname;
    p = p.replace(/index\.html$/i, '');
    return p.replace(/\/?$/, '/').toLowerCase();
  }

  /* أنسب مكان للزر: بجانب أزرار الأدوات الموجودة في الهيدر */
  function findHost() {
    for (var i = 0; i < ANCHOR_IDS.length; i++) {
      var el = document.getElementById(ANCHOR_IDS[i]);
      if (el && el.parentElement) return el.parentElement;
    }
    var header = document.querySelector('header');
    if (header) {
      var btns = header.querySelectorAll('button');
      if (btns.length) return btns[btns.length - 1].parentElement;
    }
    return null;
  }

  function build() {
    if (document.getElementById('surah-menu-btn')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    setupAutoTheme();

    var btn = document.createElement('button');
    btn.id = 'surah-menu-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'قائمة السور');
    btn.innerHTML = '<i></i>';

    var host = findHost();
    if (host) {
      host.appendChild(btn);
    } else {
      btn.classList.add('floating');
      document.body.appendChild(btn);
    }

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
