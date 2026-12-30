// Panchangam engine: Sun, Moon (Meeus ch. 47), tithi, nakshatram, masam, festivals. Lahiri ayanamsa.
const Panchang = (() => {
  const R = Math.PI / 180, sin = d => Math.sin(d * R), cos = d => Math.cos(d * R);
  const mod = (a, n = 360) => ((a % n) + n) % n, DAY = 864e5, HR = 36e5;
  const jd = ms => ms / DAY + 2440587.5;
  const cen = ms => { const j = jd(ms), y = 2000 + (j - 2451545) / 365.25, u = y - 2000;
    // Delta T in seconds (Espenak and Meeus fits)
    const a = y - 1950, b = y - 1975, dt = y < 1920 ? -2.79 + 1.494119 * (y - 1900) - .0598939 * (y - 1900) ** 2 + .0061966 * (y - 1900) ** 3 - .000197 * (y - 1900) ** 4
      : y < 1941 ? 21.2 + .84493 * (y - 1920) - .0761 * (y - 1920) ** 2 + .0020936 * (y - 1920) ** 3
      : y < 1961 ? 29.07 + .407 * a - a * a / 233 + a ** 3 / 2547
      : y < 1986 ? 45.45 + 1.067 * b - b * b / 260 - b ** 3 / 718
      : y < 2005 ? 63.86 + .3345 * u - .060374 * u * u + .0017275 * u ** 3 + .000651814 * u ** 4 + .00002373599 * u ** 5 : 69.2 + (y - 2020) * .1;
    return (j + dt / 86400 - 2451545) / 36525; };
  const ayan = T => 23.85709 + 1.396971 * T + .000308 * T * T;
  const sunTrop = T => { const M = 357.52911 + 35999.05029 * T - .0001537 * T * T;
    return mod(280.46646 + 36000.76983 * T + .0003032 * T * T + (1.914602 - .004817 * T) * sin(M) + (.019993 - .000101 * T) * sin(2 * M) + .000289 * sin(3 * M) - .00569
      + .00134 * cos(22518.7541 * T + 153.23) + .00154 * cos(45037.5082 * T + 216.57) + .002 * cos(32964.3577 * T + 312.69) + .00179 * sin(445267.1142 * T + 297.85)); };
  const LR = [[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]];
  const moonTrop = T => { const L = 218.3164477 + 481267.88123421 * T - .0015786 * T * T, D = 297.8501921 + 445267.1114034 * T - .0018819 * T * T,
      M = 357.5291092 + 35999.0502909 * T - .0001536 * T * T, N = 134.9633964 + 477198.8675055 * T + .0087414 * T * T, F = 93.272095 + 483202.0175233 * T - .0036539 * T * T, E = 1 - .002516 * T;
    let s = 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(L - F) + 318 * sin(53.09 + 479264.29 * T);
    for (const [d, m, n, f, c] of LR) s += c * E ** Math.abs(m) * sin(d * D + m * M + n * N + f * F);
    return mod(L + s / 1e6); };
  const sun = ms => { const T = cen(ms); return mod(sunTrop(T) - ayan(T)); };
  const moon = ms => { const T = cen(ms); return mod(moonTrop(T) - ayan(T)); };
  const elong = ms => { const T = cen(ms); return mod(moonTrop(T) - sunTrop(T)); };
  // time when an increasing angle f reaches target (after ms, less than one turn away)
  const reach = (f, target, ms, rate) => { let t = ms + mod(target - f(ms)) / rate * DAY;
    for (let i = 0; i < 8; i++) { const e = mod(target - f(t) + 180) - 180; t += e / rate * DAY; if (Math.abs(e) < 1e-6) break; } return t; };
  const tithi = ms => Math.floor(elong(ms) / 12) + 1;            // 1..30, 15 = Pournami, 30 = Amavasya
  const nak = ms => Math.floor(moon(ms) * 27 / 360);             // 0..26
  const rasi = ms => Math.floor(moon(ms) / 30);                  // 0..11
  const tithiEnd = ms => reach(elong, mod(tithi(ms) * 12), ms, 12.19);
  const nakEnd = ms => reach(moon, mod((nak(ms) + 1) * 360 / 27), ms, 13.18);
  const masam = ms => { let p = ms - elong(ms) / 12.19 * DAY;
    for (let i = 0; i < 8; i++) p -= (mod(elong(p) + 180) - 180) / 12.19 * DAY;
    const n = reach(elong, 0, p + 5 * DAY, 12.19), a = Math.floor(sun(p) / 30), b = Math.floor(sun(n) / 30);
    return { m: (a + 1) % 12, adhika: a === b }; };
  // rising sign: sidereal longitude of the ascendant
  const lagna = (ms, lat, lon) => { const T = cen(ms), e = 23.4393 - .013 * T, r = mod(280.46061837 + 360.98564736629 * (jd(ms) - 2451545) + .000387933 * T * T + lon);
    return mod(Math.atan2(cos(r), -(sin(r) * cos(e) + Math.tan(lat * R) * sin(e))) / R - ayan(T)); };
  // --- places and local time
  const fm = {};
  const off = (z, ms) => { fm[z] ??= new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = {}; for (const x of fm[z].formatToParts(ms)) p[x.type] = +x.value;
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; };
  const utc = (z, y, m, d, h = 0, mi = 0) => { const g = Date.UTC(y, m, d, h, mi); let t = g - off(z, g); return g - off(z, t); };
  const riseSet = (noonGuess, lat, lon) => { const f = s => { let t = noonGuess;
      for (let i = 0; i < 4; i++) { const T = cen(t), l = sunTrop(T), e = 23.4393 - .013 * T, dec = Math.asin(sin(e) * sin(l)) / R, ra = Math.atan2(cos(e) * sin(l), cos(l)) / R;
        const g = mod(280.46061837 + 360.98564736629 * (jd(t) - 2451545)), H = mod(g + lon - ra + 180) - 180;
        const c = (sin(-.833) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec)), h = Math.acos(Math.max(-1, Math.min(1, c))) / R;
        t += (s * h - H) / 360.9856 * DAY; } return t; }; return [f(-1), f(1)]; };
  const PER = { rise: d => d.rise, noon: d => (d.rise + d.set) / 2, aft: d => d.rise + (d.set - d.rise) * .7, eve: d => d.set + 1.2 * HR, night: d => d.set + (d.next - d.set) / 2 };
  const year = (Y, pl) => { const out = [], n = Date.UTC(Y + 1, 0, 1) - Date.UTC(Y, 0, 1);
    for (let i = -1; i <= n / DAY; i++) { const c = new Date(Date.UTC(Y, 0, 1 + i)), noon = utc(pl.z, c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate(), 12);
      const [rise, set] = riseSet(noon, pl.lat, pl.lon); out.push({ y: c.getUTCFullYear(), m: c.getUTCMonth(), d: c.getUTCDate(), w: c.getUTCDay(), rise, set }); }
    out.forEach((d, i) => { d.next = out[i + 1]?.rise ?? d.rise + DAY; const r = d.rise; d.ti = tithi(r); d.nk = nak(r); d.ra = rasi(r); d.su = Math.floor(sun(r) / 30); d.ma = masam(r); d.te = tithiEnd(r); d.ne = nakEnd(r); d.fest = []; });
    return out; };
  // the day a lunar date is kept: tithi must be running at the given part of the day
  const find = (days, m, t, part = 'rise') => { const ok = d => d.y === days[1].y, at = d => { const x = PER[part](d); return tithi(x) === t && masam(x).m === m && !masam(x).adhika; };
    let r = days.find(d => ok(d) && at(d)); if (r) return r;
    r = days.find(d => ok(d) && d.ti === t && d.ma.m === m && !d.ma.adhika); if (r) return r;
    return days.find(d => ok(d) && mod(t - d.ti, 30) === 1 && d.te < d.next && tithi(d.te + HR) === t && masam(d.te + HR).m === m); };
  const LUN = [[0,1,'rise','ఉగాది','Ugadi'],[0,9,'noon','శ్రీరామ నవమి','Sri Rama Navami'],[1,3,'rise','అక్షయ తృతీయ','Akshaya Tritiya'],[1,25,'rise','హనుమాన్ జయంతి','Hanuman Jayanti (Telugu)'],[3,11,'rise','తొలి ఏకాదశి','Toli Ekadasi'],[3,15,'rise','గురు పౌర్ణమి','Guru Pournami'],
    [4,5,'rise','నాగ పంచమి','Naga Panchami'],[4,15,'rise','రాఖీ పౌర్ణమి','Rakhi Pournami'],[4,23,'rise','కృష్ణాష్టమి','Krishnashtami'],[5,4,'noon','వినాయక చవితి','Vinayaka Chavithi'],[5,30,'aft','మహాలయ అమావాస్య','Mahalaya Amavasya'],[6,1,'rise','శరన్నవరాత్రుల ప్రారంభం','Navaratri begins'],[6,8,'rise','దుర్గాష్టమి, సద్దుల బతుకమ్మ','Durgashtami, Saddula Bathukamma'],[6,10,'aft','విజయదశమి (దసరా)','Vijayadasami (Dasara)'],
    [6,18,'rise','అట్ల తద్ది','Atla Taddi'],[6,29,'rise','నరక చతుర్దశి','Naraka Chaturdasi'],[6,30,'eve','దీపావళి','Deepavali'],[7,4,'noon','నాగుల చవితి','Nagula Chavithi'],[7,15,'rise','కార్తీక పౌర్ణమి','Kartika Pournami'],[8,6,'rise','సుబ్రహ్మణ్య షష్ఠి','Subrahmanya Shashti'],[10,5,'rise','వసంత పంచమి','Vasantha Panchami'],[10,7,'rise','రథ సప్తమి','Ratha Saptami'],[10,29,'night','మహా శివరాత్రి','Maha Sivaratri'],[11,15,'rise','హోలీ','Holi']];
  const CIV = [[0,1,'ఆంగ్ల నూతన సంవత్సరం',"New Year's Day"],[0,26,'గణతంత్ర దినోత్సవం','Republic Day'],[5,2,'తెలంగాణ అవతరణ దినోత్సవం','Telangana Formation Day'],[7,15,'స్వాతంత్ర్య దినోత్సవం','Independence Day'],[9,2,'గాంధీ జయంతి','Gandhi Jayanti'],[10,1,'ఆంధ్రప్రదేశ్ అవతరణ దినోత్సవం','Andhra Pradesh Formation Day'],[11,25,'క్రిస్మస్','Christmas']];
  const calendar = (Y, pl) => { const days = year(Y, pl), add = (d, a, b) => d && d.fest.push([a, b]);
    for (const [m, t, p, a, b] of LUN) add(find(days, m, t, p), a, b);
    for (const [m, d, a, b] of CIV) add(days.find(x => x.y === Y && x.m === m && x.d === d), a, b);
    let s = reach(sun, 270, Date.UTC(Y, 0, 5), 1.019), i = days.findIndex(d => s < d.set);   // after sunset: next day
    add(days[i - 1], 'భోగి', 'Bhogi'); add(days[i], 'మకర సంక్రాంతి', 'Makara Sankranti'); add(days[i + 1], 'కనుమ', 'Kanuma');
    const pu = days.indexOf(find(days, 4, 15)); for (let k = pu; k > pu - 7; k--) if (days[k].w === 5) add(days[k], 'వరలక్ష్మీ వ్రతం', 'Varalakshmi Vratam');
    return days.filter(d => d.y === Y); };
  return { calendar, find, year, tithi, nak, rasi, masam, lagna, sun, moon, utc, off, riseSet, reach, mod, DAY, HR };
})();
if (typeof module !== 'undefined') module.exports = Panchang;
