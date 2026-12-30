// Turns the wall calendar's pages into pictures and one PDF, inside the browser. Nothing is sent anywhere.
// Print(wall, en, step) -> {pages: [jpeg Blob], pdf: Blob}; step(n, total) returns false to stop.
const Print = (() => {
  const W = 2100, H = 2970, PAGE = '.pg';   // A3 shape, about 180 dots an inch on A3 and 255 on A4
  const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const wait = () => new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = () => { m.port1.close(); r(); }; m.port2.postMessage(0); }), clear = c => /^(transparent|rgba\(\d+, \d+, \d+, 0\))$/.test(c);
  const letters = s => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('te').segment(s)].map(x => x.segment) : [...s];
  async function paint(pg, c) {
    const o = pg.getBoundingClientRect(), k = W / o.width, X = v => (v - o.left) * k, Y = v => (v - o.top) * k;
    const pen = cs => { const f = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * k}px ${cs.fontFamily}`; c.font = f; c.fillStyle = cs.color; };
    const words = (node, cs) => { const run = [], r = document.createRange();
      const add = (a, b, gap) => { r.setStart(node, a); r.setEnd(node, b); const q = [...r.getClientRects()].filter(x => x.width > 0); if (!q.length) return; const s = node.data.slice(a, b), last = run.at(-1);
        if (q.length > 1 && gap) { let p = a; for (const l of letters(s)) { add(p, p + l.length, ''); p += l.length; } return; }
        if (last && Math.abs(last.top - q[0].top) < 2 && (gap || last.solid)) last.s += gap && last.end < a ? ' ' + s : s, last.end = b; else run.push({ s, x: q[0].left, top: q[0].top, end: b, solid: !gap }); };
      for (const m of node.data.matchAll(/\S+/g)) add(m.index, m.index + m[0].length, ' ');
      if (!run.length) return; pen(cs); c.textAlign = 'left'; const up = c.measureText('అ').fontBoundingBoxAscent; for (const l of run) c.fillText(l.s, X(l.x), Y(l.top) + up); };
    const svg = async (el, q, cs) => {
      if (el.classList.contains('mk')) { c.save(); c.translate(X(q.left), Y(q.top)); c.scale(q.width * k / 24, q.height * k / 24); c.strokeStyle = cs.color; c.lineWidth = 3.4; c.lineCap = c.lineJoin = 'round'; for (const p of el.querySelectorAll('path')) c.stroke(new Path2D(p.getAttribute('d'))); c.restore(); return; }
      const n = el.cloneNode(true); n.querySelectorAll('text').forEach(t => t.remove()); n.removeAttribute('class'); n.setAttribute('width', q.width * k); n.setAttribute('height', q.height * k); n.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      c.drawImage(await picture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(n))), X(q.left), Y(q.top), q.width * k, q.height * k);
      for (const t of el.querySelectorAll('text')) { const m = t.getScreenCTM(), z = getComputedStyle(t); c.save(); c.setTransform(m.a * k, m.b * k, m.c * k, m.d * k, X(m.e), Y(m.f)); c.font = `${z.fontWeight} ${parseFloat(z.fontSize)}px ${z.fontFamily}`; c.fillStyle = z.fill; c.textAlign = 'left'; c.fillText(t.textContent, +t.getAttribute('x') - c.measureText(t.textContent).width / 2, +t.getAttribute('y'));   // not textAlign center: Safari misplaces Telugu with it
        c.restore(); }
    };
    const walk = async el => {
      const cs = getComputedStyle(el), q = el.getBoundingClientRect(); if (cs.display === 'none') return;
      if (el.namespaceURI.endsWith('svg')) return svg(el, q, cs);
      const x = X(q.left), y = Y(q.top), w = q.width * k, h = q.height * k, rad = parseFloat(cs.borderTopLeftRadius) * k || 0, B = ['Top', 'Right', 'Bottom', 'Left'].map(s => cs['border' + s + 'Style'] === 'none' ? 0 : parseFloat(cs['border' + s + 'Width']) * k);
      const box = d => { c.beginPath(); rad ? c.roundRect(x + d, y + d, w - 2 * d, h - 2 * d, Math.max(0, rad - d)) : c.rect(x + d, y + d, w - 2 * d, h - 2 * d); };
      if (cs.display !== 'inline' && w && h) { if (!clear(cs.backgroundColor)) { c.fillStyle = cs.backgroundColor; box(0); c.fill(); }
        if (rad && B[0]) { c.strokeStyle = cs.borderTopColor; c.lineWidth = B[0]; box(B[0] / 2); c.stroke(); }
        else B.forEach((b, i) => { if (!b) return; c.fillStyle = cs[['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor'][i]]; i === 0 ? c.fillRect(x, y, w, b) : i === 1 ? c.fillRect(x + w - b, y, b, h) : i === 2 ? c.fillRect(x, y + h - b, w, b) : c.fillRect(x, y, b, h); }); }
      for (const n of el.childNodes) { if (n.nodeType === 3) words(n, cs); else if (n.nodeType === 1) await walk(n); }
    };
    await walk(pg);
  }
  // a plain PDF: one full-page picture on each A3 page
  const pdf = async pics => { const enc = new TextEncoder(), parts = [], at = []; let n = 0; const put = v => { const b = typeof v === 'string' ? enc.encode(v) : v; parts.push(b); n += b.size ?? b.length; }, obj = (i, ...v) => { at[i] = n; put(`${i} 0 obj\n`); v.forEach(put); put('\nendobj\n'); };
    put('%PDF-1.4\n%\u00e2\u00e3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pics.length}/Kids[${pics.map((_, i) => 3 + i * 3 + ' 0 R').join(' ')}]>>`);
    pics.forEach((b, i) => { const p = 3 + i * 3, s = 'q 841.89 0 0 1190.55 0 0 cm /I Do Q'; obj(p, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 1190.55]/Resources<</XObject<</I ${p + 1} 0 R>>>>/Contents ${p + 2} 0 R>>`); obj(p + 1, `<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.size}>>stream\n`, b, '\nendstream'); obj(p + 2, `<</Length ${s.length}>>stream\n${s}\nendstream`); });
    const x = n; put(`xref\n0 ${at.length}\n0000000000 65535 f \n${at.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size ${at.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' }); };
  return async (wall, en, step) => {
    const host = document.createElement('div'); host.setAttribute('aria-hidden', 'true'); host.style.cssText = 'all:initial;position:fixed;left:-20000px;top:0;width:297mm;height:420mm;overflow:hidden;-webkit-text-size-adjust:none;text-size-adjust:none';
    const root = host.attachShadow({ mode: 'open' }), cv = document.createElement('canvas'), pages = []; cv.width = W; cv.height = H; const c = cv.getContext('2d', { alpha: false });
    root.innerHTML = `<style>${wall.css}</style><div${en ? ' class="en"' : ''} style="font:13pt/1.35 'Anek Telugu','Noto Sans Telugu','Telugu Sangam MN',sans-serif;color:#2b0a08"></div>`; const slot = root.lastChild; document.body.append(host);
    try {
      const txt = [...new Set(wall.pages.join('').replace(/<[^>]+>/g, ''))].join('');
      await Promise.all([...[400, 500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Anek Telugu"`, txt)), document.fonts.load('400 40px Ramabhadra', txt)]).catch(() => {});
      for (const [i, h] of wall.pages.entries()) { if (step(i, wall.pages.length) === false) return null; await wait(); slot.innerHTML = h; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); await paint(slot.querySelector(PAGE), c);
        pages.push(await new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/jpeg', .88))); }
      return { pages, pdf: await pdf(pages) };
    } finally { host.remove(); cv.width = cv.height = 0; }
  };
})();
