/* Dartpfeil über dem Entwurf: Unter Pfeil und Schild wird das Motiv nicht gezeichnet. Was dort fehlt, steht in keiner Vorschau und keiner Entwurfsdatei.
   Ein Programm kann es deshalb nicht freilegen, nur erfinden. Das Original nach der Bezahlung entsteht ohne diesen Schritt. */
(function (root) {
  'use strict';
  var TAU = 6.283185, KAM = 2.7, SPITZE = [-.6, .5], LANG = 1.5, KLEINER = .44; /* Abstand der Kamera, Einstichstelle, Länge, Verkleinerung */
  /* Logo auf den Flügeln, gleiche Zeichnung wie img/biene.svg */
  var B = {}; function biene(x) {
    if (!B.k) { var P = function (d) { return new Path2D(d); }; B.k = P('M24 50C24 33 38 24 55 24C75 24 92 36 96 51C91 66 75 78 55 78C38 78 24 67 24 50Z'); B.f1 = P('M61 29C63 14 74 2 83 6C92 11 81 26 69 33Z'); B.f2 = P('M52 27C41 15 37 4 45 -1C54 -6 63 9 62 26Z'); B.s = P('M47.4 15H57.9L49.4 90H38.9ZM69.5 15H80L71.5 90H61ZM89.5 15H100L91.5 90H81Z'); B.l = P('M-20 -20H61L50 120H-20Z'); B.r = P('M61 -20H140V120H50Z'); B.a = P('M30 57.5c2.5 3.500 7 4 10.500 1.500M34 31C31 22 25 17 18 17M41 27C39 19 34 11 27 9'); B.p = P('M39.400 46a3.900 3.900 0 1 1-7.800 0a3.900 3.900 0 1 1 7.800 0ZM19.900 17.200a3.400 3.400 0 1 1-6.800 0a3.400 3.400 0 1 1 6.800 0ZM28.900 8.600a3.400 3.400 0 1 1-6.800 0a3.400 3.400 0 1 1 6.800 0Z'); }
    x.lineJoin = x.lineCap = 'round'; x.lineWidth = 4; x.strokeStyle = '#1b1a1f'; x.fillStyle = '#fff'; [B.f1, B.f2].forEach(function (f) { x.fill(f); x.stroke(f); }); [[B.l, 0, 0], [B.r, 1.4, 5]].forEach(function (h) { x.save(); x.clip(h[0]); x.translate(h[1], h[2]); x.fillStyle = '#ffcf1a'; x.fill(B.k); x.save(); x.clip(B.k); x.fillStyle = '#1b1a1f'; x.fill(B.s); x.restore(); x.stroke(B.k); x.restore(); }); x.stroke(B.a); x.fillStyle = '#1b1a1f'; x.fill(B.p);
  }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  /* Flügel: Lage auf der Achse und Abstand davon. Körper: Lage und Radius je Abschnitt, dazu Farben quer über die Rundung */
  var FLUEGEL = [[.63, .012], [.665, .08], [.73, .215], [.79, .285], [.92, .315], [.985, .29], [1.01, .22], [.99, .012]];
  var STAHL = ['#4b4f57', '#f4f6f8', '#a8adb6', '#3a3d44'], GOLD = ['#7d4a00', '#ffe9a0', '#ffcf1a', '#8a5200'], SCHWARZ = ['#0d0d10', '#77757f', '#2a2930', '#0a0a0c'];
  var KOERPER = [[0, .004, .09, .012, STAHL], [.09, .012, .17, .015, STAHL], [.17, .02, .192, .043, STAHL], [.192, .043, .24, .054, GOLD], [.24, .056, .33, .059, SCHWARZ], [.33, .059, .37, .059, GOLD], [.37, .059, .45, .054, SCHWARZ], [.45, .052, .485, .031, GOLD], [.485, .026, .58, .022, SCHWARZ], [.58, .022, .68, .026, SCHWARZ], [.68, .026, 1.0, .022, SCHWARZ]];
  var BLATT = [['#ff2e7e', '#ff8a00'], ['#ff5a3c', '#ffd500'], ['#d4145f', '#ff5a3c'], ['#ff8a00', '#ffcf1a']];
  /* Lage im Raum: x nach rechts, y nach unten, z zum Betrachter. o: neigung a, b, drehung, abstand entlang der Achse */
  function lage(o) {
    var a = o.a || 0, b = o.b || 0, d = norm([.51 + a, -.52 + b, .70]), u = norm(kreuz(d, [0, 0, 1])), v = kreuz(d, u), w = (o.dreh || 0) + .62, weg = o.weg || 0;
    function punkt(l, r, phi) { var c = Math.cos(phi) * r, s = Math.sin(phi) * r, k = (l + weg) * LANG; return [d[0] * k + (u[0] * c + v[0] * s) * LANG, d[1] * k + (u[1] * c + v[1] * s) * LANG, d[2] * k + (u[2] * c + v[2] * s) * LANG]; }
    function auf(p) { var s = KAM / Math.max(.12, KAM - p[2]); return [SPITZE[0] + p[0] * s, SPITZE[1] + p[1] * s, s]; }
    function schatten(p) { return [SPITZE[0] + p[0] * .92 + p[2] * .3, SPITZE[1] + p[1] * .92 + p[2] * .62]; }
    return { d: d, w: w, punkt: punkt, auf: auf, schatten: schatten, kipp: Math.abs(d[2]) };
  }
  function vieleck(x, P) { var i, f = 0, n = P.length; for (i = 0; i < n; i++) { var q = P[(i + 1) % n]; f += P[i][0] * q[1] - q[0] * P[i][1]; } if (f < 0) P = P.slice().reverse(); x.moveTo(P[0][0], P[0][1]); for (i = 1; i < n; i++) x.lineTo(P[i][0], P[i][1]); x.closePath(); }
  function rundweg(P) { var A = [], n = P.length, i, k; for (i = 0; i < n; i++) { if (i === 0 || i === n - 1) { A.push(P[i]); continue; } var a = P[i - 1], b = P[i], c = P[i + 1]; for (k = 1; k <= 5; k++) { var t = k / 6, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; if (i === 1) m = a; if (i === n - 2) e = c; A.push([(1 - t) * (1 - t) * m[0] + 2 * t * (1 - t) * b[0] + t * t * e[0], (1 - t) * (1 - t) * m[1] + 2 * t * (1 - t) * b[1] + t * t * e[1]]); } } return A; }
  function blatt(L, i, art, klein) { return rundweg(FLUEGEL).map(function (q) { var p = L.punkt(klein ? .84 + (q[0] - .84) * klein : q[0], q[1] * (klein || 1), L.w + i * TAU / 4); return L[art](p); }); }
  /* Abschnitt des Körpers als Viereck quer zur Achse */
  function stueck(L, q, art) { var a = L[art](L.punkt(q[0], 0, 0)), b = L[art](L.punkt(q[2], 0, 0)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r = q[1] * LANG * (a[2] || 1), s = q[3] * LANG * (b[2] || 1); return { P: [[a[0] + nx * r, a[1] + ny * r], [b[0] + nx * s, b[1] + ny * s], [b[0] - nx * s, b[1] - ny * s], [a[0] - nx * r, a[1] - ny * r]], a: a, b: b, r: r, s: s, nx: nx, ny: ny, w: Math.atan2(dy, dx) }; }
  /* Schild, vom Pfeil angeheftet */
  var SW = 1.2, SH = .3, SD = -.075;
  function schildecken(dreh) { var c = Math.cos(dreh), s = Math.sin(dreh), X = SPITZE[0] + .13, Y = SPITZE[1] - .07; return [[-SW * .22, 0], [SW * .78, 0], [SW * .78, SH], [-SW * .22, SH]].map(function (p) { return [X + p[0] * c - p[1] * s, Y + p[0] * s + p[1] * c]; }); }
  function umriss(x, L, klein, dreh) { vieleck(x, schildecken(dreh)); KOERPER.forEach(function (q) { vieleck(x, stueck(L, q, 'auf').P); }); for (var i = 0; i < 4; i++) vieleck(x, blatt(L, i, 'auf', klein)); }
  function schild(x, dreh, q) {
    if (q <= 0) return; var WORT = { de: 'ENTWURF', en: 'DRAFT', es: 'BORRADOR', fr: 'ÉBAUCHE', nl: 'CONCEPT', pt: 'RASCUNHO' }[document.documentElement.lang], X = SPITZE[0] + .13, Y = SPITZE[1] - .07; x.save(); x.globalAlpha *= Math.min(1, q * 1.6); x.translate(X, Y); x.rotate(dreh); x.scale(.6 + .4 * q, .6 + .4 * q);
    x.save(); x.shadowColor = 'rgba(20,18,26,.45)'; x.shadowBlur = 9; x.shadowOffsetY = 4; x.fillStyle = '#1b1a1f'; x.fillRect(-SW * .22, 0, SW, SH); x.restore(); x.strokeStyle = '#ffcf1a'; x.lineWidth = .02; x.strokeRect(-SW * .22 + .025, .025, SW - .05, SH - .05);
    x.scale(.01, .01); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffcf1a'; x.font = "400 19px Dela,'Arial Black',sans-serif"; x.fillText(WORT, SW * 28, SH * 53, SW * 86); x.restore();
  }
  function quer(x, s, F, glanz) { var r = Math.max(s.r, s.s), g = x.createLinearGradient(s.a[0] - s.nx * r, s.a[1] - s.ny * r, s.a[0] + s.nx * r, s.a[1] + s.ny * r); g.addColorStop(0, F[0]); g.addColorStop(.32, F[1]); g.addColorStop(.6, F[2]); g.addColorStop(1, F[3]); return g; }
  function zeichne(x, L, schau) {
    var i, B = []; for (i = 0; i < 4; i++) { var m = L.punkt(.85, .15, L.w + i * TAU / 4), n = L.punkt(.85, 0, 0); B.push({ i: i, z: m[2] - n[2] }); } B.sort(function (a, b) { return a.z - b.z; });
    /* Das Logo liegt in der Ebene des Flügels und steht im Ruhebild aufrecht */
    function logo(q) {
      var w = q.i * TAU / 4, M = q.i % 2 ? [.838, .17] : [.838, .165], R0 = lage({ dreh: 0 }), f = function (K, l, r) { return K.auf(K.punkt(l, r, K.w + w)); }, jac = function (K) { var o = f(K, M[0], M[1]), a = f(K, M[0] + .01, M[1]), b = f(K, M[0], M[1] + .01); return [a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o]; };
      var j = jac(R0), det = j[0] * j[3] - j[1] * j[2], hl = j[2] / det, hr = -j[0] / det, n = Math.hypot(hl, hr); hl /= n; hr /= n; var rl = hr, rr = -hl; if (j[0] * rl + j[2] * rr < 0) { rl = -rl; rr = -rr; }
      j = jac(L); var g = .00265 / .01; x.save(); x.transform((j[0] * rl + j[2] * rr) * g, (j[1] * rl + j[3] * rr) * g, -(j[0] * hl + j[2] * hr) * g, -(j[1] * hl + j[3] * hr) * g, j[4][0], j[4][1]); x.translate(-53, -39); biene(x); x.restore();
    }
    function fluegel(q) {
      var P = blatt(L, q.i, 'auf'), a = L.auf(L.punkt(.68, 0, 0)), e = L.auf(L.punkt(.95, .27, L.w + q.i * TAU / 4)), F = BLATT[q.i], g = x.createLinearGradient(a[0], a[1], e[0], e[1]); g.addColorStop(0, F[0]); g.addColorStop(1, F[1]); x.beginPath(); vieleck(x, P); x.fillStyle = g; x.fill();
      x.save(); x.clip(); /* Logo und Schein auf dem Flügel */
if (q.z >= 0) logo(q);
      if (q.z < 0) { x.beginPath(); vieleck(x, P); x.fillStyle = 'rgba(60,0,30,.28)'; x.fill(); }
      var h = (schau % 5.2) / 1.1; if (h < 1) { var l = .6 + h * .5, p1 = L.auf(L.punkt(l, 0, 0)), p2 = L.auf(L.punkt(l + .02, .3, L.w + q.i * TAU / 4)); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = .06; x.beginPath(); x.moveTo(p1[0], p1[1]); x.lineTo(p2[0], p2[1]); x.stroke(); }
      x.restore(); x.strokeStyle = '#1b1a1f'; x.lineWidth = .022; x.lineJoin = 'round'; x.beginPath(); vieleck(x, P); x.stroke();
    }
    function koerper() {
      x.lineJoin = 'round'; x.beginPath(); KOERPER.forEach(function (q) { vieleck(x, stueck(L, q, 'auf').P); }); x.strokeStyle = '#1b1a1f'; x.lineWidth = .02; x.stroke();
      KOERPER.forEach(function (q) { var s = stueck(L, q, 'auf'); x.fillStyle = quer(x, s, q[4]); x.beginPath(); vieleck(x, s.P); x.fill(); x.beginPath(); x.ellipse(s.b[0], s.b[1], Math.max(.001, s.s * L.kipp), Math.max(.001, s.s), s.w, 0, TAU); x.fill(); });
      x.strokeStyle = 'rgba(0,0,0,.55)'; x.lineWidth = .009; for (var l = .255; l < .445; l += .018) { if (l > .322 && l < .378) continue; var c = L.auf(L.punkt(l, 0, 0)), r = .058 * LANG * c[2]; x.beginPath(); x.ellipse(c[0], c[1], r * L.kipp, r, Math.atan2(L.d[1], L.d[0]), -1.5708, 1.5708); x.stroke(); }
      var e = L.auf(L.punkt(1, 0, 0)), R = .03 * LANG * e[2]; x.fillStyle = '#1b1a1f'; x.beginPath(); x.ellipse(e[0], e[1], R * L.kipp, R, Math.atan2(L.d[1], L.d[0]), 0, TAU); x.fill(); x.fillStyle = '#ffcf1a'; x.beginPath(); x.ellipse(e[0], e[1], R * L.kipp * .55, R * .55, Math.atan2(L.d[1], L.d[0]), 0, TAU); x.fill();
    }
    B.forEach(function (q) { if (q.z < 0) fluegel(q); }); koerper(); B.forEach(function (q) { if (q.z >= 0) fluegel(q); });
  }
  function schlag(x, L, st) { if (st <= 0) return; x.save(); x.globalAlpha *= st; x.fillStyle = '#14121a'; x.shadowColor = '#14121a'; x.shadowBlur = 16; x.beginPath(); for (var i = 0; i < 4; i++) vieleck(x, blatt(L, i, 'schatten')); KOERPER.forEach(function (q) { var a = L.schatten(L.punkt(q[0], 0, 0)), b = L.schatten(L.punkt(q[2], 0, 0)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, r = Math.max(q[1], q[3]) * LANG; vieleck(x, [[a[0] - dy / l * r, a[1] + dx / l * r], [b[0] - dy / l * r, b[1] + dx / l * r], [b[0] + dy / l * r, b[1] - dx / l * r], [a[0] + dy / l * r, a[1] - dx / l * r]]); }); x.fill(); x.restore(); }
  /* Splitter und Stoßwelle beim Einschlag */
  function einschlag(x, t) { if (t > .6) return; var q = t / .6, e = 1 - Math.pow(1 - q, 3), i; x.save(); x.translate(SPITZE[0], SPITZE[1]); x.globalAlpha *= 1 - q; x.strokeStyle = '#ffffff'; x.lineWidth = .07 * (1 - q); x.beginPath(); x.ellipse(0, 0, .15 + e * 1.0, .15 + e * 1.0, 0, 0, TAU); x.stroke(); x.strokeStyle = '#1b1a1f'; x.lineWidth = .025 * (1 - q); x.beginPath(); x.arc(0, 0, .1 + e * 1.12, 0, TAU); x.stroke(); for (i = 0; i < 11; i++) { var a = i * .571 + .3, l = .12 + e * (.5 + (i * 37 % 10) / 18), g = .035 + (i * 53 % 7) / 160; x.save(); x.translate(Math.cos(a) * l, Math.sin(a) * l + q * q * .3); x.rotate(a + t * 14); x.fillStyle = i % 3 ? i % 2 ? '#1b1a1f' : '#ffcf1a' : '#ff2e7e'; x.beginPath(); x.moveTo(-g, -g * .6); x.lineTo(g, 0); x.lineTo(-g * .4, g); x.fill(); x.restore(); } x.restore(); }
  /* Schwingen nach dem Einschlag, danach ganz leichtes Wippen */
  function feder(t) { return t <= 0 ? 0 : Math.exp(-3.6 * t) * Math.sin(27 * t); }
  function stellung(t) { if (t === undefined) return { a: 0, b: 0, s: SD }; var f = feder(t); return { a: f * .1 + Math.sin(t * .9) * .006, b: f * .19 + Math.sin(t * 1.3) * .009, s: SD + f * .1 }; }
  /* Pfeil im Motiv zeichnen. X, Y = Mitte, R = Größe, t = Sekunden seit dem Einschlag, undefined = ruhendes Bild */
  function male(x, X, Y, R, o) {
    o = o || {}; var t = o.t, z = stellung(t), L = lage(z); x.save(); x.translate(X, Y); x.scale(R, R); if (t !== undefined && t < 1.4) { x.fillStyle = '#26242c'; x.beginPath(); umriss(x, lage({}), KLEIN, SD); x.fill(); }
    schlag(x, L, .34); if (o.text !== false) schild(x, z.s, t === undefined ? 1 : Math.min(1, t / .16)); else { x.fillStyle = '#1b1a1f'; x.beginPath(); vieleck(x, schildecken(SD)); x.fill(); }
    x.fillStyle = '#0b0b0d'; x.beginPath(); x.ellipse(SPITZE[0], SPITZE[1], .035, .022, -.5, 0, TAU); x.fill(); zeichne(x, L, t === undefined ? 4 : t); if (t !== undefined) einschlag(x, t); x.restore();
  }
  /* Umriss, unter dem das Motiv fehlt: etwas kleiner als der Pfeil, damit beim Wippen nichts hervorschaut */
  var KLEIN = .93; function pfad(x, X, Y, R) { x.save(); x.translate(X, Y); x.scale(R, R); x.beginPath(); umriss(x, lage({}), KLEIN, SD); x.restore(); }
  /* Anflug vom Betrachter her, q = 0..1 bis zum Einschlag. Sein Schatten liegt schon auf der leeren Stelle */
  function flug(x, X, Y, R, q) { q = Math.max(0, Math.min(1, q)); var L = lage({ weg: (1 - q) * 1.02, dreh: (1 - q) * 5, a: (1 - q) * .1, b: (1 - q) * -.16 }); x.save(); x.translate(X, Y); x.scale(R, R); x.fillStyle = '#26242c'; x.beginPath(); umriss(x, lage({}), KLEIN, SD); x.fill(); schlag(x, L, .3 * q); x.globalAlpha *= Math.min(1, q * 3); zeichne(x, L, 4); x.restore(); }
  /* Platz: Schwerpunkt der Form, Größe nach der Form. K = Raster { W, H, a } */
  function platz(K) {
    if (K.kl) return K.kl; var n = 0, sx = 0, sy = 0, i, j, M = Math.max(K.W, K.H); for (j = 0; j < K.H; j++) for (i = 0; i < K.W; i++) if (K.a[j * K.W + i]) { n++; sx += i + .5; sy += j + .5; } if (!n) return (K.kl = { x: .5, y: .5, r: .3 * Math.min(K.W, K.H) / M }); var mx = sx / n, my = sy / n, D = []; for (j = 0; j < K.H; j++) for (i = 0; i < K.W; i++) if (K.a[j * K.W + i]) D.push(Math.hypot(i + .5 - mx, j + .5 - my)); D.sort(function (a, b) { return a - b; });
    var r = D[Math.floor((D.length - 1) * (K.teil || .4))] / .95; r = Math.max(M * .15, Math.min(M * .33, r)) * KLEINER;
    /* Möglichst in der Mitte, aber dort, wo die Form gefüllt ist: Sonst träfe der kleine Pfeil bei Ring oder Buchstaben daneben */
    var best = -1, bx = mx, by = my, u = Math.max(2, Math.round(r * .9)), st = Math.max(1, Math.round(M / 48)), X, Y; for (Y = u; Y < K.H - u; Y += st) for (X = u; X < K.W - u; X += st) { var d = Math.hypot(X + .5 - mx, Y + .5 - my) / M; if (d > .3) continue; var z = 0, g = 0; for (j = -u; j <= u; j += 2) for (i = -u; i <= u; i += 2) { g++; if (K.a[(Y + j) * K.W + X + i]) z++; } z = z / g - d * 1.5; if (z > best) { best = z; bx = X + .5; by = Y + .5; } }
    return (K.kl = { x: bx / K.W, y: by / K.H, r: r / M });
  }
  function ort(K, X, Y, w, h) { var p = platz(K); return { x: X + p.x * w, y: Y + p.y * h, r: p.r * Math.max(w, h) }; }
  root.Pfeil = { male: male, pfad: pfad, flug: flug, ort: ort, platz: platz, mk: mk };
})(window);
