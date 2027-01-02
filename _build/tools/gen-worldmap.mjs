// 產生 _build/worldmap.json：世界地圖輪廓、每個國家和地區的位置、中英文名稱、時區。「哪裡買得到」區塊（ui: where）用。
// 平常建置不用跑，改底圖、國名或時區時才跑：
//   1. 找一個空資料夾：npm i world-atlas@2 d3-geo@3 topojson-client@3
//   2. node _build/tools/gen-worldmap.mjs <那個資料夾>/node_modules <zone.tab 路徑（Python 的 tzdata 套件裡有）>
// 底圖：Natural Earth（公共領域）。輪廓用 1:110m，座標取整數；太小、底圖上沒有輪廓的國家只有位置。
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';

const [NM, ZONE_TAB] = process.argv.slice(2).map((p) => path.resolve(p));
const need = createRequire(path.join(NM, 'x.js'));
const mod = (n) => import(pathToFileURL(need.resolve(n)).href);
const d3 = await mod('d3-geo'), topo = await mod('topojson-client');
const atlas = (n) => JSON.parse(fs.readFileSync(path.join(NM, 'world-atlas', n), 'utf8'));
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'worldmap.json');
const W = 1000;

// ---------- 國家和地區：ISO 3166 代碼，拿掉沒有居民的地方；XK 是科索沃
const NO = 'AQ BV TF HM UM IO GS CP DG AC TA EA IC EU EZ UN ZZ XA XB QO CQ KP'.split(' ');
const code3 = {}; // ISO 數字碼 → 兩碼，對照表在 iso3166.txt
for (const s of fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'iso3166.txt'), 'utf8').trim().split(/\s+/)) code3[s.slice(2)] = s.slice(0, 2);
const codes = [...new Set([...Object.values(code3), 'XK'])].filter((c) => !NO.includes(c));
const FIX = {
  zh: { TW: '台灣', HK: '香港', MO: '澳門', CN: '中國', PS: '巴勒斯坦' },
  en: { TW: 'Taiwan', HK: 'Hong Kong', MO: 'Macau', CN: 'China', PS: 'Palestine', MM: 'Myanmar', CG: 'Congo (Republic)', CD: 'Congo (DRC)', CI: 'Côte d’Ivoire' },
};
const names = (loc, lang) => {
  const dn = new Intl.DisplayNames([loc], { type: 'region' });
  return codes.map((c) => [c, FIX[lang][c] || dn.of(c)]).sort((a, b) => a[1].localeCompare(b[1], loc));
};

// ---------- 底圖
const W110 = atlas('countries-110m.json'), W50 = atlas('countries-50m.json');
const join = { 'N. Cyprus': 'CY', Somaliland: 'SO', Kosovo: 'XK' }; // 底圖裡沒有代碼的三塊
const byCode = {};
for (const g of W110.objects.countries.geometries) {
  const c = code3[g.id] || join[g.properties.name];
  if (!c) throw new Error(`底圖沒對到代碼：${g.id} ${g.properties.name}`);
  if (c !== 'AQ' && c !== 'TF') (byCode[c] ||= []).push(g);
}
const shape = Object.fromEntries(Object.entries(byCode).map(([c, gs]) => [c, { type: 'Feature', geometry: topo.merge(W110, gs) }]));
const all = { type: 'FeatureCollection', features: Object.values(shape) };
const fit = (h) => d3.geoNaturalEarth1().rotate([-11, 0]).fitExtent([[2, 2], [W - 2, h - 2]], all);
const b = d3.geoPath(fit(W)).bounds(all), H = Math.ceil(b[1][1] - b[0][1]) + 4, P = fit(H);

// 座標取整數、相對座標，重複的點拿掉；太小的碎島整塊拿掉（最大的那一塊一定留）
function outline(f) {
  const rings = [];
  let cur;
  d3.geoPath(P, { moveTo: (x, y) => { cur = [[x, y]]; rings.push(cur); }, lineTo: (x, y) => cur.push([x, y]), closePath() {}, arc() {} })(f);
  const area = (r) => Math.abs(r.reduce((s, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * y; }, 0)) / 2;
  const max = Math.max(...rings.map(area));
  return rings.filter((r) => area(r) === max || area(r) > 2).map((r) => {
    const q = [];
    for (const p of r.map(([x, y]) => [Math.round(x), Math.round(y)])) {
      const [a, z] = q.slice(-2);
      if (q.length && p[0] === q.at(-1)[0] && p[1] === q.at(-1)[1]) continue;
      if (z && (z[0] - a[0]) * (p[1] - z[1]) === (z[1] - a[1]) * (p[0] - z[0]) && (z[0] - a[0]) * (p[0] - z[0]) + (z[1] - a[1]) * (p[1] - z[1]) > 0) q.pop(); // 同方向的直線只留頭尾
      q.push(p);
    }
    if (q.length > 1 && q[0].join() === q.at(-1).join()) q.pop();
    if (q.length < 3) return '';
    let s = `M${q[0]}l`, [x, y] = q[0];
    q.slice(1).forEach(([u, v], i) => { const dx = u - x, dy = v - y; s += (i && dx >= 0 ? ' ' : '') + dx + (dy >= 0 ? ',' : '') + dy; x = u; y = v; });
    return s + 'z';
  }).join('');
}

// ---------- 位置：最大那塊土地的中心；50m 底圖也沒有的用經緯度
const big = (g) => (g.type === 'Polygon' ? g : { type: 'Polygon', coordinates: g.coordinates.reduce((a, c) => (d3.geoArea({ type: 'Polygon', coordinates: c }) > d3.geoArea({ type: 'Polygon', coordinates: a }) ? c : a)) });
const LL = { GI: [-5.35, 36.14], GF: [-53, 4], GP: [-61.5, 16.2], MQ: [-61, 14.6], RE: [55.5, -21.1], YT: [45.2, -12.8], BQ: [-68.3, 12.2], SJ: [16, 78.5], TK: [-171.8, -9.2], TV: [179.2, -8.5], CX: [105.6, -10.5], CC: [96.8, -12.2] };
const f50 = {};
for (const f of topo.feature(W50, W50.objects.countries).features) { const c = code3[f.id] || join[f.properties.name]; if (c && (!f50[c] || d3.geoArea(f) > d3.geoArea(f50[c]))) f50[c] = f; }
const at = {}, paths = {}, lost = [];
for (const c of Object.keys(shape).sort()) paths[c] = outline(shape[c]);
for (const c of codes) {
  const ll = LL[c] || (f50[c] && d3.geoCentroid(big(f50[c].geometry)));
  if (ll) at[c] = P(ll).map(Math.round); else lost.push(c);
}
if (lost.length) throw new Error('沒有位置：' + lost.join(' '));

// 太小的國家選到時看不出來，另外點一個圓點：沒有輪廓的，或輪廓不到 12 格寬
const small = (c) => { if (!shape[c]) return true; const [[x, y], [u, v]] = d3.geoPath(P).bounds(shape[c]); return Math.max(u - x, v - y) < 12; };
const dots = codes.filter(small).sort();

// ---------- 時區：瀏覽器回報的名稱新舊都有（Asia/Kolkata、Asia/Calcutta），兩邊都收
const tz = {};
for (const line of fs.readFileSync(ZONE_TAB, 'utf8').split(/\r?\n/)) { const m = line.match(/^([A-Z]{2})\t\S+\t(\S+)/); if (m) (tz[m[1]] ||= new Set()).add(m[2]); }
for (const c of codes) for (const z of new Intl.Locale('und-' + c).getTimeZones() || []) if (!Object.values(tz).some((s) => s.has(z))) (tz[c] ||= new Set()).add(z);

const line = (o) => '{\n' + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n }';
const parts = { zh: Object.fromEntries(names('zh-Hant-TW', 'zh')), en: Object.fromEntries(names('en', 'en')), at, tz: Object.fromEntries(codes.filter((c) => tz[c]).sort().map((c) => [c, [...tz[c]].join(' ')])), paths };
fs.writeFileSync(OUT, `{\n "w": ${W}, "h": ${H}, "dots": ${JSON.stringify(dots.join(' '))},\n${Object.entries(parts).map(([k, v]) => ` "${k}": ${line(v)}`).join(',\n')}\n}\n`);
console.log(`${W}×${H}，國家和地區 ${codes.length}，有輪廓 ${Object.keys(paths).length}，輪廓共 ${Object.values(paths).join('').length} bytes`);
