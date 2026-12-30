// Family dates kept every year. x: {k: kind, nm, by: 'd' (calendar date: d, m 0-11, y optional) or 't' (tithi: ma 0-11, ti 1-30)}
const Dates = (() => {
  const P = typeof Panchang !== 'undefined' ? Panchang : require('./panchang.js');
  const KIND = { ann: ['పెళ్లిరోజు', 'Wedding anniversary'], bday: ['పుట్టినరోజు', 'Birthday'], puja: ['ప్రతి ఏడాది చేసే పూజ', 'Yearly puja'], tad: ['తద్దినం (సంవత్సరీకం)', 'Taddinam (death anniversary)'], other: ['వేరే ముఖ్యమైన రోజు', 'Another important day'] };
  const th = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const int = (v, a, b) => { const n = +v; return v !== '' && v != null && Number.isInteger(n) && n >= a && n <= b; };
  const LEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  // what is missing or wrong, or null
  const bad = x => {
    if (!x || !KIND[x.k]) return ['ఇది ఏ రోజో ఎంచుకోండి.', 'Choose what kind of day this is.'];
    if ((x.k === 'puja' || x.k === 'other') && !String(x.nm || '').trim()) return ['ఆ పూజ లేదా రోజు పేరు రాయండి.', 'Write the name of the puja or day.'];
    if (x.by === 't') return int(x.ma, 0, 11) && int(x.ti, 1, 30) ? null : ['మాసం, తిథి ఎంచుకోండి.', 'Choose the masam and tithi.'];
    if (!int(x.m, 0, 11) || !int(x.d, 1, 31)) return ['తేదీ, నెల ఎంచుకోండి.', 'Choose the date and month.'];
    if (+x.d > LEN[x.m]) return ['ఆ నెలలో ఈ తేదీ ఉండదు.', 'That month does not have this date.'];
    if (x.y && !int(x.y, 1900, 2027)) return ['1900 నుంచి 2027 వరకు ఏదైనా సంవత్సరం రాయండి.', 'Enter a year from 1900 to 2027.'];
    return null;
  };
  const text = x => {
    const nm = String(x.nm || '').trim(), n = x.by === 'd' && x.y ? 2027 - x.y : 0, pre = nm ? nm + ': ' : '';
    if (x.k === 'puja' || x.k === 'other') return [nm, nm];
    if (x.k === 'tad') return [pre + 'తద్దినం', pre + 'taddinam'];
    const w = x.k === 'ann' ? ['పెళ్లిరోజు', 'wedding anniversary'] : ['పుట్టినరోజు', 'birthday'], en = pre + (n > 0 ? th(n) + ' ' : '') + w[1];
    return [pre + (n > 0 ? n + 'వ ' : '') + w[0], en[0].toUpperCase() + en.slice(1)];
  };
  // the days of the year it falls on. A tithi near the new year can come twice (January and December).
  const days = (D, x) => {
    if (x.by !== 't') { const d = +x.m === 1 && +x.d === 29 && !D.some(q => q.m === 1 && q.d === 29) ? 28 : +x.d; return D.filter(q => q.m === +x.m && q.d === d); }
    const part = x.k === 'tad' ? 'aft' : 'rise', a = P.find(D, +x.ma, +x.ti, part); if (!a) return [];
    const rest = D.slice(D.indexOf(a) + 60), b = rest.length > 2 && P.find(rest, +x.ma, +x.ti, part); return b ? [a, b] : [a];
  };
  return { KIND, bad, text, days };
})();
if (typeof module !== 'undefined') module.exports = Dates;
