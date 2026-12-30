// Draws one day's fortune as a picture for WhatsApp. o: {scene,date,day,fest[],g,title,text,people:[{g,name,text}],avoidTitle,avoid:[[label,[times]]],basis,te}
const Card = (() => {
  const W = 1080, M = 60, A = '"Anek Telugu","Noto Sans Telugu","Telugu Sangam MN",sans-serif', INK = '#2b0a08', RED = '#a50f18', SUN = '#ffc526';
  const TONE = [['#cdeab8', '#17652c'], ['#fff3d2', INK], ['#fbd3cc', RED]], MARK = ['M4 13l5.500 6L20 6', 'M6 12h12', 'M12 4v10M12 19.500v.5'];
  const picture = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="324" viewBox="0 0 1000 300">${svg}</svg>`); });
  return async o => {
    const head = o.te ? '400 {}px Ramabhadra,' + A : '800 {}px ' + A, words = [o.title, o.basis, o.date].join(' ');
    await Promise.all([...['500', '600', '700', '800'].map(w => document.fonts.load(`${w} 40px "Anek Telugu"`, words + ' Aa1')), document.fonts.load('400 40px Ramabhadra', words)]).catch(() => {});
    const img = await picture(o.scene), cv = document.createElement('canvas'), c = cv.getContext('2d'), ops = []; let y = 324;
    const font = (w, s) => w === 'h' ? head.replace('{}', s) : `${w} ${s}px ${A}`;
    const wrap = (t, f, w) => { c.font = f; const L = []; let l = ''; for (const q of t.split(' ')) { const n = l ? l + ' ' + q : q; if (l && c.measureText(n).width > w) { L.push(l); l = q; } else l = n; } return [...L, l]; };
    const rect = (x, t, w, h, fill, r = 0) => ops.push(() => { c.fillStyle = fill; c.beginPath(); r ? c.roundRect(x, t, w, h, r) : c.rect(x, t, w, h); c.fill(); });
    const text = (t, x, base, f, col, al = 'left') => ops.push(() => { c.font = f; c.fillStyle = col; const w = al === 'left' ? 0 : c.measureText(t).width; c.fillText(t, al === 'center' ? x - w / 2 : x - w, base); });   // Safari misplaces Telugu with textAlign center
    const mark = (g, x, t, s) => ops.push(() => { c.save(); c.translate(x, t); c.scale(s / 24, s / 24); c.strokeStyle = TONE[g][1]; c.lineWidth = 3.4; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(MARK[g])); c.restore(); });
    ops.push(() => c.drawImage(img, 0, 0, W, 324));
    rect(0, y, W, 200, RED); text(o.date, W / 2, y + 92, font('800', 76), '#fff', 'center'); text(o.day, W / 2, y + 162, font('600', 50), '#ffe0c4', 'center'); y += 200;
    let s = 100; for (; s > 50; s -= 4) { c.font = font('h', s); if (c.measureText(o.title).width < W - 2 * M - 130) break; }
    { c.font = font('h', s); const w = c.measureText(o.title).width, x = (W - w - 126) / 2; rect(0, y, W, 190, TONE[o.g][0]); mark(o.g, x, y + 46, 98); text(o.title, x + 126, y + 95 + s * .3, font('h', s), TONE[o.g][1]); } y += 190 + 34;
    if (o.fest.length) { for (const l of wrap(o.fest.join(', '), font('800', 54), W - 2 * M)) { text(l, W / 2, y + 52, font('800', 54), RED, 'center'); y += 72; } y += 18; }
    if (o.text) { for (const l of wrap(o.text, font('600', 48), W - 2 * M)) { text(l, W / 2, y + 48, font('600', 48), INK, 'center'); y += 72; } y += 26; }
    for (const p of o.people) { const L = wrap(p.name, font('800', 48), W - 2 * M - 140), B = p.text ? wrap(p.text, font('500', 38), W - 2 * M - 140) : [], h = 34 + L.length * 62 + B.length * 54; rect(M, y, W - 2 * M, h, TONE[p.g][0], 22); mark(p.g, M + 26, y + 20, 62); let t = y + 62;
      for (const l of L) { text(l, M + 112, t, font('800', 48), TONE[p.g][1]); t += 62; } t -= 6; for (const l of B) { text(l, M + 112, t, font('500', 38), INK); t += 54; } y += h + 18; }
    y += 8; { const n = o.avoid.reduce((s, [, v]) => s + v.length, 0), y0 = y, h = 82 + n * 62 + o.avoid.length * 8 + 10; rect(M, y0, W - 2 * M, h, '#fff', 22); ops.push(() => { c.strokeStyle = '#e3c3a4'; c.lineWidth = 4; c.beginPath(); c.roundRect(M, y0, W - 2 * M, h, 22); c.stroke(); });
      text(o.avoidTitle, W / 2, y + 54, font('700', 38), RED, 'center'); y += 82; for (const [l, v] of o.avoid) { text(l, M + 32, y + 44, font('700', 42), INK); for (const q of v) { text(q, W - M - 32, y + 44, font('800', 42), INK, 'right'); y += 62; } y += 8; } y += 10 + 34; }
    const B = wrap(o.basis, font('700', 40), W - 2 * M), top = y; rect(0, top, W, B.length * 58 + 44, SUN); B.forEach((l, i) => text(l, W / 2, top + 62 + i * 58, font('700', 40), INK, 'center')); y += B.length * 58 + 44;
    cv.width = W; cv.height = y; c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, y); ops.forEach(f => f());
    return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png'));
  };
})();
