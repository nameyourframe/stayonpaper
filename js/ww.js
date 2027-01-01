/* StayOnPaper – Westerwald-Ausgabe: Titelseite, Innenseiten und Notfallseite in Grün. Logos, Schriftzug und Welle stehen in ww-ci.js (derzeit Platzhalter).
   Sonderfall nur für die Urlaubsregion Westerwald. Schrift: Selawik (SIL OFL), maßgleich zur Hausschrift. */
(function (W) {
  'use strict';
  const S = W.SATZ, { breite, txt, umbruch } = S, CI = W.WWCI, z = n => (+n).toFixed(2);
  const HELL = '#80cc28', GRUEN = '#1b6e44', MITTE = '#28983a', DUNKEL = '#4b4849', GRAU = '#706d6e', ROT = '#b3261e', SCH = 'Selawik', APP = 'https://wirtschaftsfoerderung-ak.de/wwapp/';
  // Solange die Erlaubnis für die Zeichen fehlt (CI.frei = 0), steht an ihrer Stelle ein neutraler Platzhalter
  const platz = (x, y, w, h, f) => `<rect x="${z(x)}" y="${z(y)}" width="${z(w)}" height="${z(h)}" fill="${f === '#fff' ? '#0b2a44' : '#fff'}" fill-opacity="${f === '#fff' ? '.28' : '1'}" stroke="${f}" stroke-width=".35" stroke-dasharray="1.6 1.2"/>` + txt(x + w / 2, y + h / 2 + 1.5, 'Logo', 4.2, { sch: SCH, f });
  const logo = (x, y, w) => CI.frei ? `<g transform="translate(${z(x)} ${z(y)}) scale(${(w / 100).toFixed(4)})">${CI.logo}</g>` : platz(x, y + 4, w, w * .7, GRAU);
  const schatten = (x, y, t, g, o) => txt(x + g * .035, y + g * .045, t, g, { ...o, f: '#0b2a44', x: ' fill-opacity=".45"' }) + txt(x, y, t, g, { ...o, f: '#fff' });
  const passend = (t, b, g, fett) => Math.min(g, b / Math.max(.01, breite(t, 1, SCH, fett)));

  // Titelseite: Bild oben im Anschnitt, Titel weiß, Welle mit Marken-Claim, Logos auf Weiß
  const deck = (a, w1, b, h, eigen, frei) => { const V = -12, dy = h - 297, q = b / 210, bh = 263 + V + dy + .5; let s = '';
    s += eigen ? `<image xlink:href="${eigen.url}" href="${eigen.url}" x="0" y="0" width="${z(b)}" height="${z(bh)}" preserveAspectRatio="xMidYMid slice"/><linearGradient id="wwv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a44" stop-opacity=".62"/><stop offset="1" stop-color="#0b2a44" stop-opacity="0"/></linearGradient><rect width="${z(b)}" height="${z(h * .42)}" fill="url(#wwv)"/>` : `<g transform="translate(0 ${z(bh * .34)})">${W.REGION.bild('westerwald', 0, 0, b, bh * .56)}</g><rect width="${z(b)}" height="${z(bh * .34 + .4)}" fill="${GRUEN}"/><rect y="${z(bh * .88)}" width="${z(b)}" height="${z(bh * .14)}" fill="${GRUEN}"/>`;
    s += `<g transform="translate(0 ${z(V + dy)}) scale(${q.toFixed(4)} 1)"><path d="${CI.rand}V320H-3Z" fill="#fff"/><path d="${CI.welle}" fill="${HELL}"/></g>` + (CI.frei ? `<image xlink:href="bild:ww-claim-p" href="bild:ww-claim-p" x="10" y="${z(190 + V + dy)}" width="156" height="64"/>` : platz(15, 200 + V + dy, 62, 24, '#fff'));
    const B = b - 30, name = a.name || w1.mappe, eins = passend(name, B, 12) > 8.6, zl = eins ? [name] : umbruch(name, B, 10, SCH).slice(0, 2), g = eins ? passend(name, B, 12) : Math.min(...zl.map(t => passend(t, B, 10))); let y = 15 + g;
    zl.forEach(t => { s += schatten(b / 2, y, t, g, { sch: SCH }); y += g * 1.05; }); y += 4; s += schatten(b / 2, y, w1.mappe.toLocaleUpperCase(a.sprache), 7, { sch: SCH, fett: 1, ls: '.03em' }); y += 11;
    if (a.ort) umbruch(a.ort, B, 4.8, SCH).slice(0, 2).forEach(t => { s += schatten(b / 2, y, t, 4.8, { sch: SCH }); y += 6.6; }); if (a.gast) s += schatten(b / 2, y + 1, `${w1.gastgeber}: ${a.gast}`.slice(0, 80), 4.2, { sch: SCH });
    if (frei) s += `<g transform="translate(${z(b - 2.4)} ${z(200 + dy)}) rotate(-90)">${txt(0, 0, w1.q.foto.replace('{a}', frei.autor).replace('{l}', frei.lizenz).slice(0, 150), 2.3, { sch: SCH, a: 'start', f: '#fff' })}</g>`;
    const uy = h - 10; s += logo(b - 15 - 37.5, uy - 32, 37.5) + (CI.frei ? `<image xlink:href="bild:ww-wir" href="bild:ww-wir" x="${z(b - 15 - 37.5 - 42)}" y="${z(uy - 28.6)}" width="36" height="28.3"/>` : platz(b - 15 - 37.5 - 42, uy - 28, 36, 26.25, GRAU));
    s += W.QR.svg(W.QR.matrix(APP), 15, uy - 25, 25, DUNKEL) + w1.ww.app.map((t, i) => txt(44, uy - 20.6 + i * 5.6, t, passend(t, b - 146, 4.7, 1), { sch: SCH, fett: 1, a: 'start', f: GRUEN })).join('') + txt(44, uy - 9, 'WESTERWALD.INFO', 3.9, { sch: SCH, fett: 1, a: 'start', f: DUNKEL }) + txt(44, uy - .4, 'wirtschaftsfoerderung-ak.de/wwapp', 2.6, { sch: SCH, a: 'start', f: GRAU });
    return s; };

  // Innenseite: hellgrüner Seitenstreifen, Kopfzeile rechts, Überschrift in Versalien
  const rahmen = (a, w1, b, h, nr) => `<rect width="9" height="${z(h)}" fill="${HELL}"/>` + txt(4.5, 15, String(nr), 3.4, { sch: SCH, fett: 1, f: '#fff' }) + `<path d="M1.5 17.4H9" stroke="#fff" stroke-width=".3"/>` + txt(b - 18, 14.2, w1.mappe.toLocaleUpperCase(a.sprache), 2.8, { sch: SCH, a: 'end', f: GRAU }) + `<path d="M${z(b - 16.6)} 13.2H${z(b)}M${z(b - 16.6)} ${z(h - 10)}H${z(b)}" stroke="${DUNKEL}" stroke-width=".3"/>` + txt(b - 18, h - 9, (a.name || '').slice(0, 70).toLocaleUpperCase(a.sprache), 2.8, { sch: SCH, a: 'end', f: GRAU });
  const kopf = (a, titel, x, B) => { const t = titel.toLocaleUpperCase(a.sprache); return [txt(x, 31, t, passend(t, B, 8.6, 1), { sch: SCH, fett: 1, a: 'start', f: DUNKEL, ls: '.01em' }), 44]; };

  // Notfallseite: gleiche Angaben wie in der Westerwald-App
  const NOT = [['leben', '112'], ['rettung', '112'], ['polizei', '110'], ['apotheke', '0800 0022833', 'aponet.de'], ['arzt', '116 117'], ['praxis', '116117.de'], ['gift', '06131 19240', 'Giftinformationszentrum Mainz'], ['zahn', '116117.de', 'zahn2'], ['seele', '0800 111 0 111', '0800 111 0 222']];
  const notfall = (a, w1, x, y, B) => { const N = w1.ww.not, lu = 4, kb = (B - lu * 2) / 3, kh = 29; let s = '';
    const karte = (q, kx, ky, bb, hh, f, gr) => { const t = umbruch(N[q[0]], bb - 8, 3.5, SCH, 1).slice(0, 2), z3 = q[2] ? N[q[2]] || q[2] : ''; s += `<rect x="${z(kx)}" y="${z(ky)}" width="${z(bb)}" height="${z(hh)}" fill="${f}" fill-opacity=".09"/><rect x="${z(kx)}" y="${z(ky)}" width="1.4" height="${z(hh)}" fill="${f}"/>`; let yy = ky + 7; t.forEach(v => { s += txt(kx + 5.5, yy, v, 3.5, { sch: SCH, fett: 1, a: 'start', f: DUNKEL }); yy += 4.6; }); s += txt(kx + 5.5, ky + hh - (z3 ? 9 : 5.4), q[1], passend(q[1], bb - 9, gr, 1), { sch: SCH, fett: 1, a: 'start', f }); if (z3) s += txt(kx + 5.5, ky + hh - 3.4, z3, passend(z3, bb - 8, 3.1), { sch: SCH, a: 'start', f: GRAU }); };
    karte(NOT[0], x, y, B, 27, ROT, 13); y += 31; NOT.slice(1).forEach((q, i) => karte(q, x + (i % 3) * (kb + lu), y + Math.floor(i / 3) * (kh + lu), kb, kh, GRUEN, 6.6)); y += Math.ceil((NOT.length - 1) / 3) * (kh + lu) + 2;
    umbruch(w1.ww.notquelle, B, 2.7, SCH).forEach(t => { s += txt(x, y, t, 2.7, { sch: SCH, a: 'start', f: GRAU }); y += 3.8; }); return [s, y + 4]; };

  W.WW = { HELL, GRUEN, MITTE, DUNKEL, GRAU, SCH, APP, deck, rahmen, kopf, notfall, logo };
})(typeof window !== 'undefined' ? window : globalThis);
