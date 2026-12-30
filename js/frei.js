/* Gutscheincode und Originaldateien. Der Code wird nur auf dem Gerät geprüft: Aus ihm entsteht ein Schlüssel (PBKDF2), und nur der richtige passt.
   Freigeschaltet zeichnet die Seite ohne Schutz und schreibt alle Blätter in eine PDF-Datei. */
(function (W) {
  'use strict';
  const MERK = 'koberfrei', hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), vonHex = t => Uint8Array.from(t.match(/../g) || [], x => parseInt(x, 16));
  let bits = null;
  const passt = async (b, q) => hex(await crypto.subtle.digest('SHA-256', b.slice(32))) === q.h;
  const F = W.FREI = {
    an: false,
    async pruefe(code, q) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(code).trim().toLowerCase().normalize('NFC')), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: vonHex(q.s), iterations: q.n }, k, 512)); if (!await passt(b, q)) return false; bits = b; F.an = true; try { sessionStorage.setItem(MERK, hex(b)); } catch (e) { /* ohne Merken */ } return true; },
    // Im selben Tab schon eingelöst? Gilt für alle Seiten unter dieser Adresse
    async erinnere(q) { let t = ''; try { t = sessionStorage.getItem(MERK) || ''; } catch (e) { return false; } if (!/^[0-9a-f]{128}$/.test(t)) return false; const b = vonHex(t); if (!await passt(b, q)) return false; bits = b; F.an = true; return true; },
    async lade(adresse) { const r = await fetch(adresse); if (!r.ok) throw Error('laden'); const d = new Uint8Array(await r.arrayBuffer()), k = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['decrypt']); return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, k, d.slice(12))); },
    async daten(adresse) { return JSON.parse(new TextDecoder().decode(await F.lade(adresse))); },
    sichere(blob, name) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); },
    // ZIP ohne Verdichtung: [[Name, Blob], …]
    async zip(L) { const CT = Array.from({ length: 256 }, (_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; }), te = new TextEncoder(), T = [], Z = []; let pos = 0; for (const [n, b] of L) { const d = new Uint8Array(await b.arrayBuffer()), nm = te.encode(n); let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = CT[(c ^ d[i]) & 255] ^ (c >>> 8); c = (c ^ 0xffffffff) >>> 0; const kopf = z => { const v = new DataView(new ArrayBuffer(z ? 46 : 30)), o = z ? 2 : 0; v.setUint32(0, z ? 0x02014b50 : 0x04034b50, true); if (z) v.setUint16(4, 20, true); v.setUint16(4 + o, 20, true); v.setUint16(6 + o, 0x0800, true); v.setUint16(12 + o, 0x5c21, true); v.setUint32(14 + o, c, true); v.setUint32(18 + o, d.length, true); v.setUint32(22 + o, d.length, true); v.setUint16(26 + o, nm.length, true); if (z) v.setUint32(42, pos, true); return new Uint8Array(v.buffer); }; Z.push(kopf(true), nm); T.push(kopf(false), nm, d); pos += 30 + nm.length + d.length; } const g = Z.reduce((q, x) => q + x.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, L.length, true); e.setUint16(10, L.length, true); e.setUint32(12, g, true); e.setUint32(16, pos, true); return new Blob([...T, ...Z, new Uint8Array(e.buffer)], { type: 'application/zip' }); },
    /* PDF aus Bildern: je Blatt ein JPEG in voller Seitengröße. blaetter = [{ b, h }] in Millimetern, bild(i) liefert { daten, w, h } */
    async pdf(blaetter, bild, titel, stand) {
      const T = [], O = []; let pos = 0; const te = new TextEncoder(), rein = x => { const u = typeof x === 'string' ? te.encode(x) : x; T.push(u); pos += u.length; }, obj = (n, x) => { O[n] = pos; rein(`${n} 0 obj\n${x}\nendobj\n`); }, pt = mm => (mm * 72 / 25.4).toFixed(3), n = blaetter.length, esc = t => '<FEFF' + [...String(t)].map(c => c.length > 1 ? '003F' : c.charCodeAt(0).toString(16).padStart(4, '0')).join('') + '>';
      rein('%PDF-1.4\n'); rein(new Uint8Array([37, 226, 227, 207, 211, 10]));
      obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${n}/Kids[${blaetter.map((_, i) => `${4 + i * 3} 0 R`).join(' ')}]>>`); obj(3, `<</Title${esc(titel)}/Author${esc('Lars Kober Digitale Medien')}/Creator${esc('Lars Kober Digitale Medien')}>>`);
      for (let i = 0; i < n; i++) { if (stand) stand(i + 1, n); const q = await bild(i), a = 4 + i * 3, b = pt(blaetter[i].b), h = pt(blaetter[i].h), s = `q ${b} 0 0 ${h} 0 0 cm /B Do Q`; obj(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${b} ${h}]/Resources<</XObject<</B ${a + 2} 0 R>>>>/Contents ${a + 1} 0 R>>`); obj(a + 1, `<</Length ${s.length}>>stream\n${s}\nendstream`); O[a + 2] = pos; rein(`${a + 2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${q.w}/Height ${q.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${q.daten.length}>>stream\n`); rein(q.daten); rein('\nendstream\nendobj\n'); }
      const x = pos, m = 4 + n * 3; rein(`xref\n0 ${m}\n0000000000 65535 f \n` + Array.from({ length: m - 1 }, (_, i) => String(O[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${m}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${x}\n%%EOF\n`); return new Blob(T, { type: 'application/pdf' });
    }
  };
})(window);
