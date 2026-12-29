/* Modo claro / oscuro. Se carga justo al abrir <body>, antes de pintar nada,
   para que la página no parpadee. Al principio sigue el modo del dispositivo;
   si el visitante usa el interruptor, su elección se recuerda solo en su
   navegador. Al imprimir se usa siempre el modo claro. */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var chosen = null;

  var css =
    '.theme-bar{position:sticky;top:0;z-index:1;display:flex;justify-content:flex-end;' +
    'margin:-20px -20px 0;padding:0 20px;background:#fff}' +
    '.theme-switch{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 4px;' +
    'border:0;background:none;color:#555;cursor:pointer}' +
    '.theme-switch svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;' +
    'stroke-linecap:round;stroke-linejoin:round}' +
    '.theme-track{box-sizing:border-box;width:44px;height:24px;padding:2px;border:2px solid currentColor;border-radius:12px}' +
    '.theme-thumb{display:block;width:16px;height:16px;border-radius:50%;background:currentColor}' +
    '.theme-switch[aria-checked=true] .theme-thumb{transform:translateX(20px)}' +
    '.theme-switch:focus-visible{outline:3px solid #1d4ed8;outline-offset:-3px;border-radius:8px}' +
    '@media (prefers-reduced-motion:no-preference){.theme-thumb{transition:transform .15s}}' +
    'html{scroll-padding-top:52px}' +
    'html[data-theme=light] .mail-btn{color:#1d4ed8}' +
    '@media print{.theme-bar{display:none}}' +
    '@media screen{' +
    'html[data-theme=dark]{color-scheme:dark;background:#121417}' +
    'html[data-theme=dark] body{color:#e3e5e8}' +
    'html[data-theme=dark] a,html[data-theme=dark] h2{color:#6cb2ff}' +
    'html[data-theme=dark] h1,html[data-theme=dark] h2,html[data-theme=dark] hr,' +
    'html[data-theme=dark] .footer{border-color:#343a42}' +
    'html[data-theme=dark] .apps,html[data-theme=dark] .lang-nav{background:#1d2126;border-color:#343a42}' +
    'html[data-theme=dark] .footer,html[data-theme=dark] .muted{color:#a8afb8}' +
    'html[data-theme=dark] .theme-bar{background:#121417}' +
    'html[data-theme=dark] .theme-switch{color:#c3c9d1}' +
    'html[data-theme=dark] .mail-btn{color:#93b4ff}' +
    'html[data-theme=dark] .mail-btn:hover{background:rgba(147,180,255,.14)}' +
    'html[data-theme=dark] .mail-btn:focus-visible,' +
    'html[data-theme=dark] .theme-switch:focus-visible{outline-color:#93b4ff}' +
    '}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var labels = {
    es: 'Modo oscuro', en: 'Dark mode', it: 'Modalità scura', fr: 'Mode sombre',
    pt: 'Modo escuro', de: 'Dunkler Modus', zh: '深色模式', ko: '다크 모드',
    ja: 'ダークモード', ru: 'Тёмная тема'
  };
  var lang = (navigator.language || 'en').slice(0, 2).toLowerCase();
  if (!labels[lang]) lang = 'en';

  var bar = document.createElement('div');
  bar.className = 'theme-bar';
  bar.innerHTML =
    '<button type="button" class="theme-switch" role="switch">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
    '<span class="theme-track"><span class="theme-thumb"></span></span>' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>' +
    '</button>';
  var button = bar.firstChild;
  button.lang = lang;
  button.title = labels[lang];
  button.setAttribute('aria-label', labels[lang]);
  document.body.insertBefore(bar, document.body.firstChild);

  function apply() {
    // El navegador puede tener bloqueado el almacenamiento.
    try { chosen = localStorage.getItem(KEY) || chosen; } catch (e) {}
    var dark = chosen ? chosen === 'dark' : system.matches;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    button.setAttribute('aria-checked', String(dark));
  }

  button.addEventListener('click', function () {
    chosen = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, chosen); } catch (e) {}
    apply();
  });
  if (system.addEventListener) system.addEventListener('change', apply);
  window.addEventListener('storage', apply);
  window.addEventListener('pageshow', apply);
  apply();
})();
