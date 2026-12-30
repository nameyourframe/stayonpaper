/* QR-Code aus eigenem Programm, ohne fremde Bibliothek. Bytemodus (UTF-8), Fehlerkorrektur M, Versionen 1 bis 10 (bis 213 Bytes).
   Aufbau nach ISO/IEC 18004: Daten, Reed-Solomon-Prüfwörter, Verschränkung, Platzierung, acht Masken mit Bewertung, Format- und Versionsangabe. */
(function (W) {
  'use strict';
  // je Version: Prüfwörter je Block, [Anzahl, Datenwörter] je Blockgruppe
  const BL = [null, [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]], [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]], [26, [4, 43], [1, 44]]];
  const AUS = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  // Rechnen im Körper GF(256) mit dem Polynom x^8+x^4+x^3+x^2+1
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256); for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const mal = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
  const erzeuger = n => { let g = [1]; for (let i = 0; i < n; i++) { const h = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { h[j] ^= g[j]; h[j + 1] ^= mal(g[j], EXP[i]); } g = h; } return g; };
  const pruef = (d, n) => { const g = erzeuger(n), r = new Array(n).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); for (let i = 0; i < n; i++) r[i] ^= mal(g[i + 1], f); } return r; };
  const utf8 = t => { const o = []; for (const z of String(t)) { const c = z.codePointAt(0); if (c < 0x80) o.push(c); else if (c < 0x800) o.push(0xc0 | c >> 6, 0x80 | c & 63); else if (c < 0x10000) o.push(0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63); else o.push(0xf0 | c >> 18, 0x80 | c >> 12 & 63, 0x80 | c >> 6 & 63, 0x80 | c & 63); } return o; };
  const platz = v => BL[v].slice(1).reduce((s, [n, d]) => s + n * d, 0);
  const bch = (w, g, n) => { let r = w << n; const hoch = b => 31 - Math.clz32(b); while (r && hoch(r) >= hoch(g)) r ^= g << hoch(r) - hoch(g); return w << n | r; };

  function matrix(text) {
    const B = utf8(text); let v = 1; while (v <= 10 && B.length > platz(v) - (v < 10 ? 2 : 3)) v++; if (v > 10) return null;
    // Datenstrom: Modus 0100, Länge, Bytes, Abschluss, Füllwörter
    const bits = []; const rein = (w, n) => { for (let i = n - 1; i >= 0; i--) bits.push(w >> i & 1); };
    rein(4, 4); rein(B.length, v < 10 ? 8 : 16); B.forEach(b => rein(b, 8)); const voll = platz(v) * 8; rein(0, Math.min(4, voll - bits.length)); while (bits.length % 8) bits.push(0);
    const D = []; for (let i = 0; i < bits.length; i += 8) D.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let i = 0; D.length < platz(v); i++) D.push(i % 2 ? 0x11 : 0xec);
    // Blöcke bilden, Prüfwörter rechnen, verschränken
    const ec = BL[v][0], bl = []; let o = 0; BL[v].slice(1).forEach(([n, d]) => { for (let i = 0; i < n; i++) { const dat = D.slice(o, o + d); o += d; bl.push([dat, pruef(dat, ec)]); } });
    const C = []; for (let i = 0; i < Math.max(...bl.map(b => b[0].length)); i++) bl.forEach(b => { if (i < b[0].length) C.push(b[0][i]); }); for (let i = 0; i < ec; i++) bl.forEach(b => C.push(b[1][i]));
    // Feld mit festen Mustern
    const n = 17 + 4 * v, M = new Uint8Array(n * n), F = new Uint8Array(n * n), setz = (x, y, w) => { M[y * n + x] = w; F[y * n + x] = 1; };
    const sucher = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= n || y >= n) continue; const a = Math.max(Math.abs(dx), Math.abs(dy)); setz(x, y, a !== 2 && a !== 4 ? 1 : 0); } };
    sucher(3, 3); sucher(n - 4, 3); sucher(3, n - 4);
    const P = AUS[v]; for (const cy of P) for (const cx of P) { if (F[cy * n + cx]) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setz(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1 ? 1 : 0); }
    for (let i = 8; i < n - 8; i++) { if (!F[6 * n + i]) setz(i, 6, i % 2 ? 0 : 1); if (!F[i * n + 6]) setz(6, i, i % 2 ? 0 : 1); }
    setz(8, n - 8, 1);   // dunkles Modul
    // Plätze für Format- und Versionsangabe freihalten
    for (let i = 0; i < 9; i++) { if (!F[8 * n + i]) setz(i, 8, 0); if (!F[i * n + 8]) setz(8, i, 0); } for (let i = 0; i < 8; i++) { if (!F[8 * n + n - 1 - i]) setz(n - 1 - i, 8, 0); if (!F[(n - 1 - i) * n + 8]) setz(8, n - 1 - i, 0); }
    if (v >= 7) { const w = bch(v, 0x1f25, 12); for (let i = 0; i < 18; i++) { const b = w >> i & 1, a = Math.floor(i / 3), c = i % 3 + n - 11; setz(a, c, b); setz(c, a, b); } }
    // Daten im Zickzack von unten rechts, die Spalte 6 wird übersprungen
    let k = 0; const alle = C.length * 8; for (let x = n - 1, auf = true; x > 0; x -= 2, auf = !auf) { if (x === 6) x--; for (let i = 0; i < n; i++) { const y = auf ? n - 1 - i : i; for (const xx of [x, x - 1]) if (!F[y * n + xx]) { M[y * n + xx] = k < alle ? C[k >> 3] >> 7 - (k & 7) & 1 : 0; k++; } } }
    // acht Masken probieren, die mit der besten Bewertung gewinnt
    const MASKE = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const fertig = m => { const Q = M.slice(); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y * n + x] && MASKE[m](x, y)) Q[y * n + x] ^= 1;
      const w = bch(m, 0x537, 10) ^ 0x5412;   // Stufe M hat die Kennung 00
      for (let i = 0; i < 15; i++) { const b = w >> i & 1; if (i < 6) Q[i * n + 8] = b; else if (i < 8) Q[(i + 1) * n + 8] = b; else Q[8 * n + (i === 8 ? 7 : 14 - i)] = b; if (i < 8) Q[8 * n + n - 1 - i] = b; else Q[(n - 15 + i) * n + 8] = b; }
      return Q; };
    const strafe = Q => { let s = 0; const g = (x, y) => Q[y * n + x];
      for (let a = 0; a < n; a++) for (const quer of [true, false]) { let l = 1; for (let b = 1; b <= n; b++) { const gleich = b < n && (quer ? g(b, a) === g(b - 1, a) : g(a, b) === g(a, b - 1)); if (gleich) l++; else { if (l >= 5) s += l - 2; l = 1; } } }
      for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = g(x, y); if (c === g(x + 1, y) && c === g(x, y + 1) && c === g(x + 1, y + 1)) s += 3; }
      const mu = [[1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]]; for (let a = 0; a < n; a++) for (let b = 0; b <= n - 11; b++) for (const q of mu) { let h = true, w = true; for (let i = 0; i < 11; i++) { if (g(b + i, a) !== q[i]) h = false; if (g(a, b + i) !== q[i]) w = false; } if (h) s += 40; if (w) s += 40; }
      let d = 0; for (let i = 0; i < n * n; i++) d += Q[i]; s += Math.floor(Math.abs(d * 20 - n * n * 10) / (n * n)) * 10; return s; };
    let best = null, bs = Infinity; for (let m = 0; m < 8; m++) { const Q = fertig(m), s = strafe(Q); if (s < bs) { bs = s; best = Q; } }
    return { n, m: best, v };
  }
  /* Anmeldung am WLAN als Text, den Handys beim Scannen verstehen. Sonderzeichen werden mit \ geschützt. */
  const wifi = (netz, pass, art) => { const s = t => String(t).replace(/([\\;,:"])/g, '\\$1'); return art === 'nopass' || !pass ? `WIFI:T:nopass;S:${s(netz)};;` : `WIFI:T:WPA;S:${s(netz)};P:${s(pass)};;`; };
  /* Zeichnung als ein Pfad, mit vier Modulen Rand ringsum */
  const svg = (q, x, y, g, f = '#1b1a1f') => { const r = 4, e = g / (q.n + 2 * r); let d = ''; for (let j = 0; j < q.n; j++) for (let i = 0; i < q.n; i++) if (q.m[j * q.n + i]) { let l = 1; while (i + l < q.n && q.m[j * q.n + i + l]) l++; d += `M${((i + r) * e).toFixed(3)} ${((j + r) * e).toFixed(3)}h${(l * e).toFixed(3)}v${e.toFixed(3)}h${(-l * e).toFixed(3)}z`; i += l - 1; } return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})"><rect width="${g}" height="${g}" fill="#fff"/><path d="${d}" fill="${f}"/></g>`; };
  W.QR = { matrix, wifi, svg };
})(typeof window !== 'undefined' ? window : globalThis);
