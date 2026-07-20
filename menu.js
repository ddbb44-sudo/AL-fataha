/* قائمة التنقل بين صفحات التفسير — ملف مشترك يمكن استخدامه في كل الصفحات */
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

  var CSS = [
    /* الزر: يُدرج داخل شريط الأدوات الموجود إن وُجد، وإلا يطفو أعلى الصفحة */
    '#surah-menu-btn{width:38px;height:38px;display:flex;align-items:center;justify-content:center;',
    'cursor:pointer;border:0;border-radius:50%;background:transparent;',
    'color:var(--text-main,#1d1d1f);transition:background-color .2s ease}',
    '#surah-menu-btn:hover{background:var(--border-color,rgba(0,0,0,.08))}',
    '#surah-menu-btn.floating{position:fixed;top:12px;right:12px;z-index:9999;',
    'border:1px solid var(--border-color,rgba(0,0,0,.12));border-radius:12px;',
    'background:var(--bg-card,#fff);box-shadow:0 2px 10px rgba(0,0,0,.08)}',
    '#surah-menu-btn i{display:block;width:18px;height:2px;border-radius:2px;',
    'background:currentColor;position:relative}',
    '#surah-menu-btn i::before,#surah-menu-btn i::after{content:"";position:absolute;',
    'left:0;width:18px;height:2px;border-radius:2px;background:currentColor}',
    '#surah-menu-btn i::before{top:-6px}#surah-menu-btn i::after{top:6px}',

    '#surah-menu-overlay{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.42);',
    'backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);',
    'opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}',
    '#surah-menu-overlay.open{opacity:1;visibility:visible}',

    '#surah-menu-panel{position:fixed;top:0;right:0;bottom:0;z-index:99999;',
    'width:min(80vw,286px);padding:70px 18px 24px;overflow-y:auto;',
    'background:var(--bg-card,#fff);color:var(--text-main,#1d1d1f);',
    'border-left:1px solid var(--border-color,rgba(0,0,0,.1));',
    'box-shadow:-8px 0 30px rgba(0,0,0,.14);',
    'transform:translateX(100%);transition:transform .28s cubic-bezier(.32,.72,0,1)}',
    '#surah-menu-panel.open{transform:translateX(0)}',
    '#surah-menu-panel h2{margin:0 0 14px;padding-bottom:11px;font-size:15px;font-weight:700;',
    'color:var(--text-secondary,#86868b);',
    'border-bottom:1px solid var(--border-color,rgba(0,0,0,.1))}',
    '#surah-menu-panel a{display:block;padding:12px 14px;margin-bottom:5px;border-radius:11px;',
    'font-size:16.5px;font-weight:500;text-decoration:none;line-height:1.6;',
    'color:var(--text-main,#1d1d1f);transition:background-color .17s ease}',
    '#surah-menu-panel a:hover{background:var(--border-color,rgba(0,0,0,.06))}',
    '#surah-menu-panel a.current{font-weight:700;color:var(--quran-red,#c0392b);',
    'background:var(--border-color,rgba(0,0,0,.05))}',
    '#surah-menu-close{position:absolute;top:16px;left:16px;width:36px;height:36px;',
    'display:flex;align-items:center;justify-content:center;font-size:26px;line-height:1;',
    'cursor:pointer;border:0;border-radius:50%;background:transparent;',
    'color:var(--text-secondary,#86868b)}',
    '#surah-menu-close:hover{background:var(--border-color,rgba(0,0,0,.07))}'
  ].join('');

  /* عنوان الصفحة الحالية بدون بارامترات ولا وسم ولا index.html */
  function currentBase() {
    var p = location.origin + location.pathname;
    p = p.replace(/index\.html$/i, '');
    return p.replace(/\/?$/, '/').toLowerCase();
  }

  function build() {
    if (document.getElementById('surah-menu-btn')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'surah-menu-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'قائمة السور');
    btn.innerHTML = '<i></i>';

    /* حاول وضع الزر داخل شريط الأدوات الموجود في الهيدر حتى لا يتداخل مع العنوان */
    var anchor = document.getElementById('btn-theme');
    var host = anchor && anchor.parentElement;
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
