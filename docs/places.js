// Place search over GeoNames data (places-telugu.csv, places-world.csv). Works in English or Telugu script and forgives spelling.
const Places = (() => {
  const C = { 'క':'k','ఖ':'k','గ':'g','ఘ':'g','ఙ':'n','చ':'ch','ఛ':'ch','జ':'j','ఝ':'j','ఞ':'n','ట':'t','ఠ':'t','డ':'d','ఢ':'d','ణ':'n','త':'t','థ':'t','ద':'d','ధ':'d','న':'n','ప':'p','ఫ':'p','బ':'b','భ':'b','మ':'m','య':'y','ర':'r','ఱ':'r','ల':'l','ళ':'l','వ':'v','శ':'s','ష':'s','స':'s','హ':'h' };
  const V = { 'అ':'a','ఆ':'a','ఇ':'i','ఈ':'i','ఉ':'u','ఊ':'u','ఋ':'ru','ఎ':'e','ఏ':'e','ఐ':'ai','ఒ':'o','ఓ':'o','ఔ':'au','ా':'a','ి':'i','ీ':'i','ు':'u','ూ':'u','ృ':'ru','ె':'e','ే':'e','ై':'ai','ొ':'o','ో':'o','ౌ':'au' };
  const latin = s => { let o = ''; for (let i = 0; i < s.length; i++) { const c = s[i], n = s[i + 1]; if (C[c]) o += C[c] + (n && (n === '్' || (V[n] && n > 'హ')) ? '' : 'a'); else if (V[c]) o += V[c]; else if (c === 'ం') o += 'n'; else if (c !== '్' && !/[\u200c\u200d]/.test(c)) o += c; } return o; };
  const plain = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const norm = s => plain(s).replace(/[^a-z]/g, '').replace(/c(?=[eiy])/g, 's').replace(/([bcdgjkpst])h/g, '$1').replace(/w/g, 'v').replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/[ey]/g, 'i').replace(/o/g, 'u').replace(/z/g, 'j').replace(/m(?=[bcdfgjklnpqrstv])/g, 'n').replace(/(.)\1+/g, '$1');
  let all = [], started = null, state = 'idle';
  const add = (txt, f) => { for (const l of txt.split('\n').slice(1)) if (l) { const p = f(l.split(',')); p.k = p.n.toLowerCase(); p.q = norm(p.n); all.push(p); } };
  const get = async u => { const r = await fetch(u); if (!r.ok) throw Error(u); return r.text(); };
  const load = onPart => started ??= (async () => { state = 'loading';
    const a = get('places-telugu.csv').then(t => { add(t, ([n, te, d, s, lat, lon, p, x]) => ({ n, te, d, s: s === 'TS' ? 'Telangana' : 'Andhra Pradesh', c: 'IN', z: 'Asia/Kolkata', lat: +lat, lon: +lon, p: +p + 1, home: 1, x: x ? x.split('|') : [] })); onPart?.(); });
    const b = get('places-world.csv').then(t => { add(t, ([n, r, c, lat, lon, p, z, x]) => ({ n, te: '', d: '', s: r, c, z, lat: +lat, lon: +lon, p: +p, x: x ? x.split('|') : [] })); });
    const r = await Promise.allSettled([a, b]); state = r.every(x => x.status === 'fulfilled') ? 'ready' : 'failed'; if (state === 'failed') { started = null; all = []; } onPart?.(); })();
  const find = (raw, max = 8) => { const te = /[\u0c00-\u0c7f]/.test(raw), [head, ...more] = raw.split(','), h = plain(te ? latin(head) : head), q = norm(h).replace(te ? /[aiu]$/ : /$^/, ''), rest = plain(te ? more.map(latin).join(' ') : more.join(' ')), out = [];
    if (h.length < 2 || !q) return out;
    for (const p of all) { let t = p.k === h || (te && p.te === head.trim()) ? 0 : p.k.startsWith(h) || (te && p.te.startsWith(head.trim())) ? 1 : p.x.some(a => a.startsWith(h)) ? 2 : p.q === q ? 2 : p.q.startsWith(q) ? 3 : p.x.length && q.length > 3 && p.x.some(a => norm(a).startsWith(q)) ? 3 : 9;
      if (t === 9 || (rest && !rest.split(/\s+/).every(w => (p.d + ' ' + p.s + ' ' + country(p.c)).toLowerCase().includes(w)))) continue;
      out.push([p, t - Math.log10(p.p + 1) * .7 - (p.home ? 1.2 : p.c === 'IN' ? .3 : 0)]); }
    const seen = new Set(); return out.sort((a, b) => a[1] - b[1]).map(x => x[0]).filter(p => { const k = p.n + where(p); return !seen.has(k) && seen.add(k); }).slice(0, max); };
  const names = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames('en', { type: 'region' }) : null, country = c => { try { return names?.of(c) || c; } catch { return c; } };
  const where = p => [p.d && p.d !== p.n ? p.d : '', p.s, p.c === 'IN' ? (p.home ? '' : 'India') : country(p.c)].filter(Boolean).join(', ');
  return { load, find, where, latin, norm, get state() { return state; }, _add: add, get size() { return all.length; } };
})();
if (typeof module !== 'undefined') module.exports = Places;
