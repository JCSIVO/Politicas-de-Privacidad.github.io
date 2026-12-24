/* Correo protegido: la dirección no está escrita en la página. Cada botón
   la monta al pulsarlo (las dos mitades están al revés en data-u / data-d)
   y se cambia por un enlace mailto: que abre la app de correo. */
(function () {
  var css = '.mail-btn{font:inherit;font-weight:600;color:#1d4ed8;background:transparent;' +
    'border:1.5px solid currentColor;border-radius:999px;padding:.2em .8em;margin:0 .1em;' +
    'cursor:pointer;line-height:1.4}' +
    '.mail-btn:hover{background:rgba(29,78,216,.08)}' +
    '.mail-btn:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}' +
    '.mail-link{font-weight:600;overflow-wrap:anywhere}' +
    '@media (prefers-color-scheme:dark){.mail-btn{color:#93b4ff}.mail-btn:focus-visible{outline-color:#93b4ff}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function rev(s) { return s.split('').reverse().join(''); }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.mail-btn') : null;
    if (!btn) return;
    var box = btn.parentNode;
    var addr = rev(box.getAttribute('data-u')) + String.fromCharCode(64) + rev(box.getAttribute('data-d'));
    var q = box.getAttribute('data-q');
    var a = document.createElement('a');
    a.className = 'mail-link';
    a.href = 'mailto:' + addr + (q ? '?' + q : '');
    a.textContent = addr;
    box.replaceChild(a, btn);
    var ns = box.querySelector('noscript');
    if (ns) box.removeChild(ns);
    a.focus();
  });
})();
