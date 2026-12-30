// Day ratings for one person or a family, and the good-day finder. Shared by the web page and the printed calendar.
const Family = ((P, F) => {
  const has = (h, ...a) => a.includes(h), house = (s, r) => P.mod(s - r, 12) + 1;
  const REL = { me: ['మీరు', 'You'], amma: ['అమ్మ', 'Amma'], nanna: ['నాన్న', 'Nanna'], wife: ['భార్య', 'Wife'], husband: ['భర్త', 'Husband'], son: ['కొడుకు', 'Son'], daughter: ['కూతురు', 'Daughter'], anna: ['అన్నయ్య', 'Elder brother'], tammudu: ['తమ్ముడు', 'Younger brother'], akka: ['అక్క', 'Elder sister'], chelli: ['చెల్లి', 'Younger sister'], tata: ['తాతయ్య', 'Grandfather'], ammamma: ['అమ్మమ్మ', "Mother's mother"], nanamma: ['నానమ్మ', "Father's mother"], other: ['ఇతరులు', 'Other'] };
  const OF = { son: 'కొడుకు', daughter: 'కూతురి', tammudu: 'తమ్ముడి' };   // forms used before జాతకం
  const chart = (ms, known, bp) => ({ ms, known, n: P.nak(ms), r: P.rasi(ms), pada: Math.floor(P.moon(ms) * 108 / 360) % 4 + 1, ti: P.tithi(ms), ma: P.masam(ms), lg: known ? Math.floor(P.lagna(ms, bp.lat, bp.lon) / 30) : null });
  // g: 0 good, 1 ordinary, 2 careful
  const rate = (d, me) => { const h = house(d.ra, me.r), ta = P.mod(d.nk - me.n, 27) % 9; let s = has(h, 1, 3, 6, 7, 10, 11) ? 1 : h === 8 ? -2 : has(h, 4, 12) ? -1 : d.ti <= 15 ? 1 : 0; s += [0, 1, -1, 1, -1, 1, -1, 1, 1][ta]; return { h, ta, s, g: s >= 1 ? 0 : s === 0 ? 1 : 2 }; };
  const all = (d, mes) => { const r = mes.map(m => rate(d, m)); const c = r.filter(x => x.g === 2).length, k = r.filter(x => x.g === 0).length, n = r.length;
    return { r, g: c * 2 >= n && c ? 2 : !c && k * 2 >= n ? 0 : 1 }; };   // family: careful when half or more are; good when nobody is
  const label = (p, i) => { const n = (p.nm || '').trim(), R = REL[p.rel]; return p.rel === 'me' ? (n ? [n, n] : REL.me) : p.rel === 'other' || !R ? (n ? [n, n] : [`వ్యక్తి ${i + 1}`, `Person ${i + 1}`]) : R; };
  // "This is shown based on your amma's, nanna's and your fortune"
  const basis = (ps, out) => { const te = [], en = []; let me = false; ps.forEach(({ p, i }) => { if (p.rel === 'me' && !(out && (p.nm || '').trim())) { me = true; return; } const n = (p.nm || '').trim(), R = REL[p.rel], fam = R && p.rel !== 'other' && p.rel !== 'me'; te.push(fam ? (OF[p.rel] || R[0]) + (n ? ` (${n})` : '') : label(p, i)[0]); en.push(fam ? (/^(Amma|Nanna)$/.test(R[1]) ? R[1] : R[1].toLowerCase()) + (n ? ` (${n})` : '') : label(p, i)[1]); });
    const fam = !out && ps.some(({ p }) => p.rel !== 'me' && p.rel !== 'other'), many = ps.length > 1;
    const T = te.length ? (fam ? 'మీ ' : '') + te.join(', ') + (me ? ', మీ' : '') : 'మీ';
    const w = en.map((x, k) => (k === 0 && fam ? 'your ' : '') + x), L = me ? [...w, 'you'] : w, E = L.length > 1 ? L.slice(0, -1).join(', ') + ' and ' + L.at(-1) : L[0];
    return [`ఈ ఫలితాలు ${T} ${many ? 'జాతకాల' : 'జాతకం'} ఆధారంగా చెప్పినవి`, !te.length ? 'This is shown based on your fortune' : many ? `This is shown based on the fortunes of ${E}` : `This is shown based on the fortune of ${E}`]; };
  const part = (d, n) => { const q = (d.set - d.rise) / 8; return [d.rise + q * (n - 1), d.rise + q * n]; };
  const rahu = d => part(d, [8, 2, 7, 5, 6, 4, 3][d.w]), yama = d => part(d, [5, 4, 3, 2, 1, 7, 6][d.w]);
  // Varjyam: 4 ghatis (a ghati is 1/60 of the star's length) starting after these ghatis of each star. Moola has two.
  const VJ = [50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, [20, 56], 24, 20, 10, 10, 18, 16, 24, 30];
  // all varjyams touching the day (sunrise to next sunrise); one that began before sunrise is included
  const varj = d => d.vj ??= (() => { const o = []; let t = d.rise; while (t < d.next) { const n = P.nak(t + 1e3), e = P.reach(P.moon, P.mod((n + 1) * 40 / 3), t + 1e3, 13.18), s = P.reach(P.moon, n * 40 / 3, t - 1.2 * P.DAY, 13.18), g = (e - s) / 60;
    for (const v of [VJ[n]].flat()) { const a = s + v * g, b = a + 4 * g; if (b > d.rise + 6e4 && a < d.next) o.push([a, b]); } t = e + 1e3; } return o; })();
  // Durmuhurtham: fixed fifteenths of the day by weekday; Tuesday also has the 7th fifteenth of the night. Saturday's two run together.
  const dur = d => { const q = (d.set - d.rise) / 15, u = (d.next - d.set) / 15, o = [[[14, 14]], [[9, 9], [12, 12]], [[4, 4]], [[8, 8]], [[6, 6], [12, 12]], [[4, 4], [9, 9]], [[1, 2]]][d.w].map(([a, b]) => [d.rise + q * (a - 1), d.rise + q * b]); if (d.w === 2) o.push([d.set + 6 * u, d.set + 7 * u]); return o; };
  // longest daytime stretch while the day's star and tithi last, outside rahukalam, yamagandam, varjyam and durmuhurtham
  const slot = (d, z, hour) => { const end = Math.min(d.set, d.te, d.ne), open = z ? Math.max(d.rise, P.utc(z, d.y, d.m, d.d, hour)) : d.rise, cuts = [rahu(d), yama(d), ...varj(d), ...dur(d)].sort((a, b) => a[0] - b[0]); let a = open, best = [a, a]; for (const [x, y] of [...cuts, [end, end]]) { const b = Math.min(x, end); if (b - a > best[1] - best[0]) best = [a, b]; a = Math.max(a, y); } return best; };
  // Customary stars and weekdays for each purpose. Rikta tithis (4, 9, 14), Ashtami and Amavasya are left out for all.
  const WANT = [
    { k: 'car', h: 9, t: ['వాహనం కొనడానికి', 'Buy a vehicle'], n: [0, 3, 4, 6, 7, 12, 13, 14, 16, 21, 22, 23, 26], w: [1, 3, 4, 5] },
    { k: 'gold', h: 10, t: ['బంగారం కొనడానికి', 'Buy gold'], n: [0, 3, 4, 6, 7, 12, 13, 14, 16, 21, 22, 26], w: [1, 3, 4, 5] },
    { k: 'trip', h: 5, t: ['ప్రయాణానికి', 'Travel'], n: [0, 4, 6, 7, 12, 16, 21, 22, 26], w: [1, 3, 4, 5] },
    { k: 'shop', h: 7, t: ['వ్యాపారం మొదలుపెట్టడానికి', 'Start a business'], n: [0, 3, 4, 6, 7, 11, 12, 13, 16, 20, 25, 26], w: [1, 3, 4, 5] },
    { k: 'puja', h: 5, t: ['ఇంట్లో పూజకు, వేడుకకు', 'Puja or function at home'], n: [3, 4, 6, 7, 11, 12, 14, 16, 20, 21, 22, 25, 26], w: [1, 3, 4, 5], skip: [3, 5, 9] },
    { k: 'study', h: 7, t: ['చదువు లేదా కోర్సు మొదలుపెట్టడానికి', 'Start studies or a course'], n: [0, 4, 6, 7, 12, 13, 14, 21, 22, 23, 26], w: [1, 3, 4, 5] }];
  const find = (D, mes, want, z, { month = -1, from = 0, max = 6 } = {}) => { const out = [];
    for (const d of D) { if (d.set < from || (month >= 0 && d.m !== month)) continue; const t = (d.ti - 1) % 15 + 1; if (has(t, 4, 8, 9, 14) || d.ti === 30 || !want.w.includes(d.w) || !want.n.includes(d.nk) || (want.skip && (want.skip.includes(d.ma.m) || d.ma.adhika))) continue;
      const sl = slot(d, z, want.h); if (sl[1] - sl[0] < 1.5 * P.HR || sl[1] < from) continue; const a = all(d, mes); out.push({ d, r: a.r, g: a.g, bad: a.r.filter(x => x.g === 2).length, good: a.r.filter(x => x.g === 0).length, s: a.r.reduce((q, x) => q + x.s, 0), slot: sl }); }
    out.sort((a, b) => a.bad - b.bad || b.good - a.good || b.s - a.s || a.d.rise - b.d.rise); const ok = out.filter(x => !x.bad), pick = (ok.length ? ok : out.slice(0, 3)).slice(0, max); if (pick[0] && ok.length) pick[0].top = 1; return { days: pick.sort((a, b) => a.d.rise - b.d.rise), clash: !ok.length && out.length > 0 }; };
  return { REL, chart, rate, all, label, basis, rahu, yama, varj, dur, slot, WANT, find, house, has };
})(typeof Panchang !== 'undefined' ? Panchang : require('./panchang.js'), typeof F !== 'undefined' ? F : require('./fortunes.js'));
if (typeof module !== 'undefined') module.exports = Family;
