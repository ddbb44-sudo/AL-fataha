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
    '#surah-menu-btn{position:fixed;top:14px;right:14px;z-index:9999;width:44px;height:44px;',
    'display:flex;align-items:center;justify-content:center;cursor:pointer;',
    'border:1px solid var(--border-color,rgba(0,0,0,.12));border-radius:12px;',
    'background:var(--bg-card,#fff);color:var(--text-main,#1d1d1f);',
    'box-shadow:0 2px 10px rgba(0,0,0,.08);transition:transform .18s ease,box-shadow .18s ease}',
    '#surah-menu-btn:hover{transform:scale(1.05);box-shadow:0 4px 16px rgba(0,0,0,.12)}',
    '#surah-menu-btn span{display:block;width:19px;height:2px;border-radius:2px;',
    'background:currentColor;position:relative}',
    '#surah-menu-btn span::before,#surah-menu-btn span::after{content:"";position:absolute;',
    'left:0;width:19px;height:2px;border-radius:2px;background:currentColor;transition:transform .22s ease}',
    '#surah-menu-btn span::before{top:-6px}#surah-menu-btn span::after{top:6px}',
    '#surah-menu-overlay{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.42);',
    'backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);',
    'opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}',
    '#surah-menu-overlay.open{opacity:1;visibility:visible}',
    '#surah-menu-panel{position:fixed;top:0;right:0;bottom:0;z-index:9999;',
    'width:min(80vw,286px);padding:74px 18px 24px;overflow-y:auto;',
    'background:var(--bg-card,#fff);color:var(--text-main,#1d1d1f);',
    'border-left:1px solid var(--border-color,rgba(0,0,0,.1));',
    'box-shadow:-8px 0 30px rgba(0,0,0,.14);',
    'transform:translateX(100%);transition:transform .28s cubic-bezier(.32,.72,0,1)}',
    '#surah-menu-panel.open{transform:translateX(0)}',
    '#surah-menu-panel h2{margin:0 0 14px;padding-bottom:11px;font-size:15px;font-weight:700;',
    'letter-spacing:.2px;color:var(--text-secondary,#86868b);',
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
    '#surah-menu-close:hover{background:var(--border-color,rgba(0,0,0,.07))}',
    '@media(max-width:640px){#surah-menu-btn{top:10px;right:10px;width:40px;height:40px}}'
  ].join('');

  function build() {
    if (document.getElementById('surah-menu-btn')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'surah-menu-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'قائمة السور');
    btn.innerHTML = '<span></span>';

    var overlay = document.createElement('div');
    overlay.id = 'surah-menu-overlay';

    var panel = document.createElement('nav');
    panel.id = 'surah-menu-panel';
    panel.setAttribute('aria-label', 'التنقل بين السور');

    var here = location.href.replace(/(index\.html)?(#.*)?$/, '').replace(/\/?$/, '/');
    var html = '<button id="surah-menu-close" type="button" aria-label="إغلاق">&times;</button>';
    html += '<h2>التنقل بين التفاسير</h2>';
    for (var i = 0; i < PAGES.length; i++) {
      var isCurrent = PAGES[i].url.toLowerCase() === here.toLowerCase();
      html += '<a href="' + PAGES[i].url + '"' + (isCurrent ? ' class="current"' : '') + '>'
            + PAGES[i].name + '</a>';
    }
    panel.innerHTML = html;

    document.body.appendChild(btn);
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
