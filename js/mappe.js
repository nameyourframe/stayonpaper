/* StayOnPaper – Gästemappe für Ferienwohnungen: Deckblatt, Willkommen, WLAN mit Code zum Scannen, Zeiten, Regeln, Geräte, Müll, Notfall, Tipps, Gästebuch.
   Alle Seiten entstehen als Zeichnung in Millimetern. Eigene Entwicklung, keine fremden Bibliotheken, alle Motive selbst gezeichnet. */
(function (W) {
  'use strict';
  const S = W.SATZ, { esc, breite, txt, umbruch, seite } = S;
  const FARBEN = { meer: '#1f6f7a', blau: '#2f5277', salbei: '#5d7a62', gold: '#9a7426', wein: '#6d2336', schwarz: '#1b1a1f' };
  const STIL = { kueste: { sch: 'Montserrat', fett: 900, gross: 1, ls: '.03em' }, berge: { sch: 'Cinzel', fett: 700, gross: 1, ls: '.02em' }, land: { sch: 'Caveat', fett: 700, mal: 1.42 }, stadt: { sch: 'Dela' }, schlicht: { sch: 'Figtree', fett: 700 } };
  const PAPIER = { a4: [210, 297], letter: [215.9, 279.4] }, GRAU = '#5e5b57', TINTE = '#1b1a1f', R = 20;
  const TEILE = ['deck', 'willkommen', 'wlan', 'zeiten', 'regeln', 'geraete', 'muell', 'notfall', 'tipps', 'buch'];
  const z = n => (+n).toFixed(2);

  // ---------- Motive, alle selbst gezeichnet
  const welle = (x, y, b, a, l, f, st, op = 1) => { let d = `M${z(x)} ${z(y)}Q${z(x + l / 2)} ${z(y - a)} ${z(x + l)} ${z(y)}`; for (let i = 2 * l; i <= b + l; i += l) d += `T${z(x + i)} ${z(y)}`; return `<path d="${d}" fill="none" stroke="${f}" stroke-width="${st}" stroke-linecap="round" opacity="${op}"/>`; };
  const tanne = (x, y, h, f) => `<path d="M${z(x)} ${z(y - h)}L${z(x + h * .3)} ${z(y - h * .2)}H${z(x + h * .06)}V${z(y)}H${z(x - h * .06)}V${z(y - h * .2)}H${z(x - h * .3)}Z" fill="${f}"/>`;
  const haus = (x, y, b, h, f, fenster) => { let s = `<path d="M${z(x)} ${z(y)}V${z(y - h)}H${z(x + b)}V${z(y)}Z" fill="${f}"/>`; const n = Math.max(1, Math.floor(b / 7)), m = Math.max(1, Math.floor(h / 8)), fw = b / (n * 2 + 1); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) if ((i * 7 + j * 3 + Math.round(x)) % 5) s += `<rect x="${z(x + fw * (2 * i + 1))}" y="${z(y - h + 4 + j * 8)}" width="${z(fw)}" height="3.6" fill="${fenster}"/>`; return s; };
  const schluessel = (x, y, g, f) => `<g transform="translate(${z(x)} ${z(y)}) scale(${z(g / 100)})" fill="none" stroke="${f}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><circle cx="-34" cy="0" r="24"/><path d="M-10 0H62M62 0V20M40 0V16"/><circle cx="-34" cy="0" r="6" fill="${f}" stroke="none"/></g>`;
  const motiv = (stil, x, y, b, h, f) => {
    const u = y + h; let s = `<rect x="${z(x)}" y="${z(y)}" width="${z(b)}" height="${z(h)}" fill="${f}" opacity=".13"/>`;
    if (stil === 'kueste') { s += `<circle cx="${z(x + b * .76)}" cy="${z(y + h * .3)}" r="${z(h * .13)}" fill="${f}" opacity=".35"/>`; const bx = x + b * .36, by = u - h * .34, g = h * .3;
      s += `<path d="M${z(bx - g * .62)} ${z(by)}H${z(bx + g * .62)}L${z(bx + g * .42)} ${z(by + g * .22)}H${z(bx - g * .42)}Z" fill="${f}"/><path d="M${z(bx)} ${z(by - g * .1)}V${z(by - g * 1.15)}L${z(bx + g * .52)} ${z(by - g * .1)}Z" fill="${f}"/><path d="M${z(bx - g * .08)} ${z(by - g * .1)}V${z(by - g * .95)}L${z(bx - g * .44)} ${z(by - g * .1)}Z" fill="${f}" opacity=".6"/>`;
      for (const [vx, vy, vg] of [[.58, .2, 1], [.66, .13, .7], [.2, .22, .8]]) s += `<path d="M${z(x + b * vx - 4 * vg)} ${z(y + h * vy)}q${z(2 * vg)} ${z(-2.4 * vg)} ${z(4 * vg)} 0q${z(2 * vg)} ${z(-2.4 * vg)} ${z(4 * vg)} 0" fill="none" stroke="${f}" stroke-width=".7" stroke-linecap="round"/>`;
      s += `<path d="M${z(x)} ${z(u - h * .2)}H${z(x + b)}V${z(u)}H${z(x)}Z" fill="${f}" opacity=".28"/>`; for (let i = 0; i < 4; i++) s += welle(x - 6 - i * 5, u - h * .24 + i * h * .065, b + 12, 2.6, 13, f, 1.1, 1 - i * .18); }
    else if (stil === 'berge') { s += `<circle cx="${z(x + b * .2)}" cy="${z(y + h * .28)}" r="${z(h * .1)}" fill="${f}" opacity=".35"/>`;
      s += `<path d="M${z(x)} ${z(u)}L${z(x + b * .22)} ${z(y + h * .42)}L${z(x + b * .4)} ${z(y + h * .66)}L${z(x + b * .62)} ${z(y + h * .22)}L${z(x + b * .86)} ${z(y + h * .6)}L${z(x + b)} ${z(y + h * .48)}V${z(u)}Z" fill="${f}" opacity=".45"/>`;
      s += `<path d="M${z(x + b * .62)} ${z(y + h * .22)}l${z(-b * .055)} ${z(h * .11)}l${z(b * .03)} ${z(-h * .03)}l${z(b * .025)} ${z(h * .05)}l${z(b * .03)} ${z(-h * .04)}l${z(b * .03)} ${z(h * .03)}Z" fill="#fff"/>`;
      s += `<path d="M${z(x)} ${z(u)}V${z(y + h * .78)}L${z(x + b * .3)} ${z(y + h * .6)}L${z(x + b * .55)} ${z(y + h * .8)}L${z(x + b * .8)} ${z(y + h * .68)}L${z(x + b)} ${z(y + h * .82)}V${z(u)}Z" fill="${f}"/>`;
      for (const [tx, th] of [[.08, .2], [.14, .15], [.44, .16], [.5, .22], [.9, .2], [.95, .14]]) s += tanne(x + b * tx, u - h * .02, h * th, '#fff').replace('fill="#fff"', `fill="#fff" opacity=".85"`); }
    else if (stil === 'land') { s += `<path d="M${z(x)} ${z(u)}V${z(u - h * .28)}Q${z(x + b * .3)} ${z(u - h * .5)} ${z(x + b * .62)} ${z(u - h * .3)}T${z(x + b)} ${z(u - h * .36)}V${z(u)}Z" fill="${f}" opacity=".4"/><path d="M${z(x)} ${z(u)}V${z(u - h * .12)}Q${z(x + b * .4)} ${z(u - h * .3)} ${z(x + b)} ${z(u - h * .1)}V${z(u)}Z" fill="${f}"/>`;
      const hx = x + b * .56, hy = u - h * .26, g = h * .26; s += `<path d="M${z(hx)} ${z(hy)}V${z(hy - g * .6)}L${z(hx + g * .5)} ${z(hy - g)}L${z(hx + g)} ${z(hy - g * .6)}V${z(hy)}Z" fill="#fff"/><path d="M${z(hx - g * .12)} ${z(hy - g * .55)}L${z(hx + g * .5)} ${z(hy - g * 1.08)}L${z(hx + g * 1.12)} ${z(hy - g * .55)}" fill="none" stroke="${f}" stroke-width="${z(g * .09)}" stroke-linecap="round" stroke-linejoin="round"/><rect x="${z(hx + g * .38)}" y="${z(hy - g * .34)}" width="${z(g * .24)}" height="${z(g * .34)}" fill="${f}"/>`;
      const bx = x + b * .26, by = u - h * .3; s += `<rect x="${z(bx - 1.1)}" y="${z(by - h * .16)}" width="2.2" height="${z(h * .2)}" fill="${f}"/><circle cx="${z(bx)}" cy="${z(by - h * .26)}" r="${z(h * .15)}" fill="${f}"/><circle cx="${z(bx + h * .1)}" cy="${z(by - h * .17)}" r="${z(h * .09)}" fill="${f}"/>`;
      s += S.zweig(x + b * .7, y + h * .2, x + b * .94, y + h * .12, .18, 5, 7, f, '#fff'); }
    else if (stil === 'stadt') { s += `<circle cx="${z(x + b * .82)}" cy="${z(y + h * .26)}" r="${z(h * .09)}" fill="${f}" opacity=".35"/>`; let px = x + 6; const H = [.34, .52, .4, .7, .46, .6, .36, .56, .42, .64, .38, .5]; for (let i = 0; px < x + b - 8; i++) { const bw = 13 + (i * 5) % 9, hh = h * H[i % H.length]; s += haus(px, u, Math.min(bw, x + b - 6 - px), hh, f, '#fff').replace(/fill="#fff"/g, 'fill="#fff" opacity=".85"'); px += bw + 2.4; } s += `<rect x="${z(x)}" y="${z(u - 2.4)}" width="${z(b)}" height="2.4" fill="${f}"/>`; }
    else { s += `<circle cx="${z(x + b / 2)}" cy="${z(y + h * .5)}" r="${z(h * .33)}" fill="#fff"/><circle cx="${z(x + b / 2)}" cy="${z(y + h * .5)}" r="${z(h * .33)}" fill="none" stroke="${f}" stroke-width="1.2"/>` + schluessel(x + b / 2 - h * .03, y + h * .5, h * .42, f); }
    return s; };
  // kleines Zeichen oben rechts auf den Innenseiten
  const zeichen = (stil, x, y, f) => stil === 'kueste' ? welle(x - 22, y, 22, 2.2, 7.4, f, 1.1) + welle(x - 22, y + 4, 22, 2.2, 7.4, f, 1.1, .5) : stil === 'berge' ? `<path d="M${z(x - 24)} ${z(y + 5)}L${z(x - 15)} ${z(y - 5)}L${z(x - 10)} ${z(y)}L${z(x - 6)} ${z(y - 3.4)}L${z(x)} ${z(y + 5)}Z" fill="${f}"/>` : stil === 'land' ? S.zweig(x - 24, y + 3, x, y - 2, .16, 4, 5, f, '#fff') : stil === 'stadt' ? `<path d="M${z(x - 22)} ${z(y + 5)}V${z(y - 2)}H${z(x - 16)}V${z(y + 5)}ZM${z(x - 14.6)} ${z(y + 5)}V${z(y - 6)}H${z(x - 8.6)}V${z(y + 5)}ZM${z(x - 7.2)} ${z(y + 5)}V${z(y)}H${z(x)}V${z(y + 5)}Z" fill="${f}"/>` : schluessel(x - 9, y, 16, f);

  // ---------- Text
  const kopfzeile = (a, t, x, y, maxb, gr, o = {}) => { const st = STIL[a.stil] || STIL.schlicht, q = st.gross ? String(t).toLocaleUpperCase(a.sprache) : String(t), g0 = gr * (st.mal || 1), g = Math.min(g0, maxb / Math.max(.01, breite(q, 1, st.sch, st.fett))); return [txt(x, y, q, g, { sch: st.sch, fett: st.fett, a: o.a || 'start', f: o.f || TINTE, ls: st.ls }), g]; };
  // Zeilen des Gastgebers lesen: „Titel: Text“, Zwischenüberschrift oder einfacher Punkt
  const lies = (t, art) => String(t || '').split(/\r?\n/).map(q => q.trim()).filter(Boolean).slice(0, 80).map(q => { const m = /^(.{1,40}?):\s+(\S.*)$/.exec(q); return m ? { a: 'p', titel: m[1].trim(), text: m[2] } : art === 'gruppen' ? { a: 'u', text: q.replace(/:$/, '') } : { a: art === 'haken' ? 'c' : 'b', text: q.replace(/^[-•*]\s*/, '') }; });

  function seiten(a, T, schutz) {
    const [b, h] = PAPIER[a.papier] || PAPIER.a4, f = FARBEN[a.farbe] || FARBEN.meer, B = b - 2 * R, w1 = T.worte[a.sprache] || T.worte.de, w2 = a.zweite && a.zweite !== a.sprache ? T.worte[a.zweite] : null, aus = [], teile = TEILE.filter(t => (a.teile || []).includes(t));
    const blatt = (id, name, inh) => aus.push({ id, name, svg: seite(inh, b, h, { schutz }) });
    const fuss = () => `<path d="M${R} ${z(h - 17)}H${z(b - R)}" stroke="${f}" stroke-width=".5"/>` + txt(b / 2, h - 11, (a.name || '').slice(0, 70), 3.4, { f: GRAU });
    // Kopf einer Innenseite: Überschrift, zweite Sprache, Strich, kleines Zeichen. Liefert die Höhe, ab der der Inhalt beginnt.
    const kopf = (k, nr) => { const [t, g] = kopfzeile(a, w1[k] + (nr > 1 ? ' ' + nr : ''), R, 38, B - 30, 12.5); let s = t + zeichen(a.stil, b - R, 31, f), y = 38; if (w2 && w2[k] !== w1[k]) { y += 7.4; s += txt(R, y, w2[k], 5, { a: 'start', f: GRAU }); } y += 6; s += `<rect x="${R}" y="${z(y)}" width="26" height="1.6" fill="${f}"/>`; void g; return [s, y + 14]; };
    // Liste über mehrere Seiten fließen lassen
    const fluss = (id, k, punkte, vor) => { let nr = 1, [s, y] = kopf(k, nr), n = 0; const unten = h - 26;
      if (vor) { const q = vor(y); s += q[0]; y = q[1]; }
      // Schriftgröße: so groß, wie alles noch auf eine Seite passt, mindestens 4,3 mm
      const messe = g => punkte.reduce((sum, p, i) => sum + (p.a === 'u' ? (i ? g * 1.2 : 0) + g * 2 : (p.a === 'p' ? g * 1.47 : 0) + umbruch(p.text, B - 9, g).length * g * 1.47 + g * .8), 0); let G = 4.3; for (const g of [6.2, 5.8, 5.4, 5, 4.6]) if (messe(g) <= unten - y) { G = g; break; }
      const ZH = G * 1.47, neu = () => { blatt(id + (nr > 1 ? nr : ''), w1[k] + (nr > 1 ? ' ' + nr : ''), s + fuss()); nr++; [s, y] = kopf(k, nr); };
      for (const p of punkte) { const zl = umbruch(p.text, B - (p.a === 'u' ? 0 : 9), G), hoch = p.a === 'u' ? G * 3.2 : (p.a === 'p' ? ZH : 0) + zl.length * ZH + G * .8; if (y + hoch > unten && n) { neu(); n = 0; }
        if (p.a === 'u') { y += n ? G * 1.2 : 0; s += txt(R, y + 1, p.text, G * 1.3, { a: 'start', fett: 1, f }); y += G * 2; }
        else { if (p.a === 'c') s += `<rect x="${R}" y="${z(y - G * .84)}" width="${z(G)}" height="${z(G)}" fill="none" stroke="${f}" stroke-width=".6"/>`; else s += `<circle cx="${z(R + 1.8)}" cy="${z(y - G * .35)}" r="${z(G * .29)}" fill="${f}"/>`;
          if (p.a === 'p') { s += txt(R + 9, y, p.titel, G, { a: 'start', fett: 1 }); y += ZH; } zl.forEach(q => { s += txt(R + 9, y, q, G, { a: 'start', f: p.a === 'p' ? '#3a383d' : TINTE }); y += ZH; }); y += G * .8; } n++; }
      blatt(id + (nr > 1 ? nr : ''), w1[k] + (nr > 1 ? ' ' + nr : ''), s + fuss()); };
    const bild = (cx, cy, g) => { const q = a.bild; if (!q) return ''; const id = 'gb' + Math.round(cx) + Math.round(cy), rund = a.bildform !== 'eckig', v = q.b / q.h, bw = rund ? g : v >= 1 ? g : g * v, bh = rund ? g : v >= 1 ? g / v : g, form = rund ? `<circle cx="${z(cx)}" cy="${z(cy)}" r="${z(g / 2)}"/>` : `<rect x="${z(cx - bw / 2)}" y="${z(cy - bh / 2)}" width="${z(bw)}" height="${z(bh)}" rx="2"/>`;
      return `<clipPath id="${id}">${form}</clipPath>` + form.replace('/>', ` fill="#fff" stroke="#fff" stroke-width="5"/>`) + `<image xlink:href="${q.url}" href="${q.url}" x="${z(cx - bw / 2)}" y="${z(cy - bh / 2)}" width="${z(bw)}" height="${z(bh)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` + form.replace('/>', ` fill="none" stroke="${f}" stroke-width=".9"/>`); };

    for (const t of teile) {
      if (t === 'deck') { const mh = h * .44; let s = motiv(a.stil, 0, 0, b, mh, f), y = mh + 26; if (a.bild) { s += bild(b / 2, mh, 62); y = mh + 50; }
        s += txt(b / 2, y, (w1.mappe + (w2 && w2.mappe !== w1.mappe ? '  ·  ' + w2.mappe : '')).toLocaleUpperCase(a.sprache), 4.4, { fett: 1, f, ls: '.22em' }); y += 21;
        const st = STIL[a.stil] || STIL.schlicht, name = st.gross ? (a.name || '').toLocaleUpperCase(a.sprache) : a.name || '', g0 = 17 * (st.mal || 1), eins = breite(name, g0, st.sch, st.fett) <= B, zl = eins ? [name] : umbruch(name, B, g0 * .78, st.sch, st.fett).slice(0, 3), g = eins ? g0 : g0 * .78;
        zl.forEach(q => { s += kopfzeile(a, q, b / 2, y, B, g / (st.mal || 1), { a: 'middle' })[0]; y += g * (st.mal ? .82 : 1.12); }); y += 3;
        if (a.ort) umbruch(a.ort, B - 20, 5.4).slice(0, 2).forEach(q => { s += txt(b / 2, y, q, 5.4, { f: GRAU }); y += 7.4; });
        s += `<rect x="${z(b / 2 - 13)}" y="${z(h - 44)}" width="26" height="1.6" fill="${f}"/>`; if (a.gast) s += txt(b / 2, h - 33, w1.gastgeber, 3.8, { f: GRAU }) + txt(b / 2, h - 25.5, a.gast.slice(0, 60), 5.2, { fett: 1 });
        blatt('deck', T.teile.deck, s); }
      else if (t === 'willkommen') { let [s, y] = kopf('willkommen', 1); const abs = String(a.will || '').split(/\n\s*\n/).map(q => q.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 12), unten = h - (a.gast || a.tel ? 76 : 28), messe = g => abs.reduce((sum, q) => sum + umbruch(q, B, g).length * g * 1.55 + g, 0); let G = 4.5; for (const g of [7, 6.4, 5.8, 5.2, 4.8]) if (messe(g) <= unten - y) { G = g; break; } const ZH = G * 1.55; for (const ab of abs) { for (const q of umbruch(ab, B, G)) { if (y > unten) break; s += txt(R, y, q, G, { a: 'start' }); y += ZH; } y += G; }
        if (a.gast || a.tel) { const ky = h - 66; s += `<rect x="${R}" y="${z(ky)}" width="${z(B)}" height="34" fill="${f}" opacity=".1"/><rect x="${R}" y="${z(ky)}" width="1.8" height="34" fill="${f}"/>` + txt(R + 9, ky + 10, w1.fragen, 3.8, { a: 'start', f: GRAU }) + txt(R + 9, ky + 19, (a.gast || '').slice(0, 60), 5.4, { a: 'start', fett: 1 }) + (a.tel ? txt(R + 9, ky + 27.5, a.tel.slice(0, 40), 5, { a: 'start' }) : ''); }
        blatt('willkommen', T.teile.willkommen, s + fuss()); }
      else if (t === 'wlan') { let [s, y] = kopf('wlan', 1); const offen = a.art === 'nopass' || !a.pass, q = a.netz && W.QR ? W.QR.matrix(W.QR.wifi(a.netz, a.pass, offen ? 'nopass' : 'WPA')) : null, g = Math.min(96, B * .58), qx = (b - g) / 2;
        if (q) { s += `<rect x="${z(qx - 5)}" y="${z(y - 2)}" width="${z(g + 10)}" height="${z(g + 10)}" fill="none" stroke="${f}" stroke-width="1.4"/>` + W.QR.svg(q, qx, y + 3, g, TINTE); y += g + 21; s += txt(b / 2, y, w1.scan, 4.6, { f: GRAU }); if (w2 && w2.scan !== w1.scan) { y += 6.4; s += txt(b / 2, y, w2.scan, 4, { f: GRAU }); } y += 15; }
        const zeile = (l, v) => { const gr = Math.min(8.4, (B - 10) / Math.max(.01, breite(v, 1, 'Figtree', 1))); s += `<rect x="${R}" y="${z(y - 8)}" width="${z(B)}" height="23" fill="${f}" opacity=".1"/>` + txt(R + 6, y - .6, l, 3.8, { a: 'start', f: GRAU }) + txt(R + 6, y + 9.6, v, gr, { a: 'start', fett: 1 }); y += 28; };
        if (a.netz) zeile(w1.netz + (w2 && w2.netz !== w1.netz ? ' · ' + w2.netz : ''), a.netz.slice(0, 40)); zeile(w1.pass + (w2 && w2.pass !== w1.pass ? ' · ' + w2.pass : ''), offen ? w1.offen : a.pass.slice(0, 63));
        blatt('wlan', T.teile.wlan, s + fuss()); }
      else if (t === 'zeiten') fluss('zeiten', 'zeiten', lies(a.zeiten, 'liste').concat(a.abreise && String(a.abreise).trim() ? [{ a: 'u', text: w1.abreise + (w2 && w2.abreise !== w1.abreise ? ' · ' + w2.abreise : '') }].concat(lies(a.abreise, 'haken')) : []), y => { let s = ''; const kb = (B - 8) / 2; [[w1.an, w2 && w2.an, a.an], [w1.ab, w2 && w2.ab, a.ab]].forEach(([l, l2, v], i) => { const x = R + i * (kb + 8); s += `<rect x="${z(x)}" y="${z(y - 6)}" width="${z(kb)}" height="34" fill="${f}"/>` + txt(x + kb / 2, y + 3.4, l + (l2 && l2 !== l ? ' · ' + l2 : ''), 3.9, { f: '#fff' }) + txt(x + kb / 2, y + 19.5, (v || '').slice(0, 12), Math.min(14, (kb - 8) / Math.max(.01, breite((v || '').slice(0, 12), 1, 'Figtree', 1))), { fett: 1, f: '#fff' }); }); return [s, y + 44]; });
      else if (t === 'regeln') fluss('regeln', 'regeln', lies(a.regeln, 'liste'));
      else if (t === 'geraete') fluss('geraete', 'geraete', lies(a.geraete, 'liste'));
      else if (t === 'muell') fluss('muell', 'muell', lies(a.muell, 'liste'));
      else if (t === 'tipps') fluss('tipps', 'tipps', lies(a.tipps, 'gruppen'));
      else if (t === 'notfall') fluss('notfall', 'notfall', lies(a.notfall, 'liste'), y => { let s = `<rect x="${R}" y="${z(y - 6)}" width="${z(B)}" height="40" fill="${f}"/>` + txt(R + 9, y + 5, w1.notruf + (w2 && w2.notruf !== w1.notruf ? ' · ' + w2.notruf : ''), 4.2, { a: 'start', f: '#fff' }) + txt(R + 9, y + 26, (a.notruf || '').slice(0, 14), 19, { a: 'start', fett: 1, f: '#fff' }); y += 46; const adr = [a.name, a.ort].filter(Boolean).join(', '); if (adr) { s += txt(R, y + 3, w1.adresse + (w2 && w2.adresse !== w1.adresse ? ' · ' + w2.adresse : ''), 3.8, { a: 'start', f: GRAU }); y += 10; umbruch(adr, B, 5.2, 'Figtree', 1).slice(0, 3).forEach(q => { s += txt(R, y, q, 5.2, { a: 'start', fett: 1 }); y += 7.4; }); y += 8; } return [s, y]; });
      else if (t === 'buch') { let [s, y] = kopf('buch', 1); for (const q of umbruch(String(a.buch || '').replace(/\s+/g, ' ').trim(), B, 4.6).slice(0, 4)) { s += txt(R, y, q, 4.6, { a: 'start', f: GRAU }); y += 7; } y += 8; for (; y < h - 28; y += 11) s += `<path d="M${R} ${z(y)}H${z(b - R)}" stroke="${f}" stroke-width=".35" opacity=".7"/>`; blatt('buch', T.teile.buch, s + fuss()); }
    }
    return { seiten: aus, zahl: aus.length };
  }
  W.MAPPE = { FARBEN, STIL, TEILE, seiten, lies };
})(typeof window !== 'undefined' ? window : globalThis);
