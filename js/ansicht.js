/* Barrierefreie Ansicht: große Schrift, starker Kontrast, klare Schrift, ohne Bewegung. Die Auswahl merkt sich nur dieser Browser. */
(function () {
  'use strict';
  var K = 'koberansicht', R = document.documentElement, N = ['gross', 'kontrast', 'klar', 'ruhig'], S = null, mm = window.matchMedia;
  try { S = JSON.parse(localStorage.getItem(K)); } catch (e) {} if (!S) S = { kontrast: !!(mm && mm.call(window, '(prefers-contrast:more)').matches) };
  function setz() { N.forEach(function (n) { R.classList.toggle('a-' + n, !!S[n]); }); [].forEach.call(document.querySelectorAll('[data-ansicht]'), function (b) { var n = b.dataset.ansicht; if (n !== 'alles') b.setAttribute('aria-pressed', String(!!S[n])); }); }
  /* Ohne Bewegung: Filme und Laufbänder fragen beim Start genau diese Einstellung ab */
  if (S.ruhig && mm) window.matchMedia = function (q) { return /reduced-motion/.test(q) ? { matches: !/no-preference/.test(q), media: q, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {}, removeListener: function () {} } : mm.call(window, q); };
  setz(); document.addEventListener('DOMContentLoaded', setz); if (document.readyState !== 'loading') setz();
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ansicht]'); if (!b) return; var n = b.dataset.ansicht; if (n === 'alles') { var an = N.every(function (x) { return S[x]; }); N.forEach(function (x) { S[x] = !an; }); } else S[n] = !S[n];
    var leer = !N.some(function (x) { return S[x]; }); try { if (leer && !(mm && mm.call(window, '(prefers-contrast:more)').matches)) localStorage.removeItem(K); else localStorage.setItem(K, JSON.stringify(S)); } catch (x) {} setz(); dispatchEvent(new Event('resize'));
  });
})();
