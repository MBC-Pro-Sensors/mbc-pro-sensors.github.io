// Pybricks 頁的函式庫檔名、感應器孔位統計（讀建好的 _site，先跑 node _build/build.mjs）
//
//   node _build/tests/pybricks_route.mjs            每頁一行：匯入的函式庫、可下載的函式庫、程式裡感應器插的孔
//   node _build/tests/pybricks_route.mjs --check    新手路線（開始使用、讀值、命令、範例四個分頁）不一致就結束碼 1
//   node _build/tests/pybricks_route.mjs --json 檔  另外存成 JSON，改前改後可以比對
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };
const SITE = arg('--site') || path.join(ROOT, '_site');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const isPy = (f) => /^(en\/)?sensors\/[^/]+\/(spike|ev3)\/pybricks(-\w+)?\.html$/.test(f)
  || /^(en\/)?sensors\/[^/]+\/((spike|ev3)-pybricks|(spike|ev3)-examples(-\w+)?)\.html$/.test(f)
  || /^(en\/)?learn\/[^/]+\/(pybricks-\w+|ev3-pybricks|micropython)\.html$/.test(f);
const dec = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const count = (s, re, pick = (m) => m[1]) => { const o = {}; for (const m of s.matchAll(re)) { const k = pick(m); if (k) o[k] = (o[k] || 0) + 1; } return o; };
const show = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}×${n}`).join(' ') || '—';
const num = (h, n) => (/ev3/.test(h) ? `S${n}` : 'ABCDEF'[n - 1]);

export function scan(site = SITE) {
  const rows = [];
  for (const f of walk(site).map((x) => path.relative(site, x).replace(/\\/g, '/')).filter(isPy).sort()) {
    const html = fs.readFileSync(path.join(site, f), 'utf8');
    const text = dec(html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, ''));
    rows.push({
      page: f,
      // 程式裡的 import
      imports: count(text, /from (MBC_\w+) import/g),
      // 頁面上提到的檔名（含說明文字）
      names: count(text, /\b(MBC_\w+)\.py\b/g),
      // 連得到的函式庫檔
      links: count(html, /href="([^"]*\/(MBC_\w+)\.py)"/g, (m) => m[2]),
      // 感應器物件用的孔（馬達不算）
      ports: count(text, /\b(?:PUPDevice|LUMPDevice|Ev3devSensor|InfraredSensor|(?:MBC_[A-Z]\w*|HUE12Sensor))\(\s*(?:port\s*=\s*)?(?:Port\.(S?[A-F1-4])|([1-6]))\b/g, (m) => m[1] || num(f, +m[2])),
      // 文字說的孔：「插 A 孔」「→ C 埠」「C 孔」「port C」
      said: count(text, /(?:([A-F]) ?(?:孔|埠)|\bport ([A-F])\b|([1-4]) 號孔)/gi, (m) => (m[1] || m[2] || (m[3] && 'S' + m[3]) || '').toUpperCase()),
    });
  }
  return rows;
}
export const oldName = (n) => /_obj_Lib$|_Lib$/.test(n) && !/exp6|servo6/i.test(n);

const rows = scan();
if (arg('--json')) fs.writeFileSync(arg('--json'), JSON.stringify(rows, null, 1));
const bad = [];
for (const r of rows) {
  console.log(`${r.page}\n    import ${show(r.imports)}\n    檔名   ${show(r.names)}\n    可下載 ${show(r.links)}\n    孔位   程式 ${show(r.ports)}｜文字 ${show(r.said)}`);
}
// 新手路線：同一個產品的四個分頁，import 只能有 MBC_sensors，程式的孔只能有一個
const groups = {};
for (const r of rows) { const m = r.page.match(/^((?:en\/)?sensors\/[^/]+\/(?:spike|ev3)\/pybricks)(?:-(?:values|commands|examples))?\.html$/); if (m) (groups[m[1]] ||= []).push(r); }
console.log('\n新手路線（四個分頁合起來）');
for (const [g, list] of Object.entries(groups)) {
  const sum = (k) => list.reduce((o, r) => { for (const [a, n] of Object.entries(r[k])) o[a] = (o[a] || 0) + n; return o; }, {});
  const imp = sum('imports'); const ports = sum('ports');
  const own = Object.keys(imp).filter((n) => !/^MBC_(exp6|servo6)/.test(n));   // EXP6、Servo4 有自己的函式庫，不在 MBC_sensors.py 裡
  const no = [own.some(oldName) || own.length > 1 ? '函式庫不一致' : '', Object.keys(ports).length > 1 ? '孔位不一致' : ''].filter(Boolean);
  if (no.length) bad.push(g);
  console.log(`${no.length ? '✗' : '✓'} ${g}（${list.length} 頁）import ${show(imp)}｜孔 ${show(ports)}${no.length ? '　← ' + no.join('、') : ''}`);
}
const tot = (k, f = () => true) => rows.filter(f).reduce((o, r) => { for (const [a, n] of Object.entries(r[k])) o[a] = (o[a] || 0) + n; return o; }, {});
console.log(`\n全站 ${rows.length} 頁：import ${show(tot('imports'))}\nSPIKE 孔：${show(tot('ports', (r) => !/ev3/.test(r.page)))}\nEV3 孔：${show(tot('ports', (r) => /ev3/.test(r.page)))}\n不一致的路線：${bad.length}`);
if (process.argv.includes('--check')) process.exit(bad.length ? 1 : 0);
