// MATRIX Mini R4 Arduino 函式庫頁面的檢查：頁面上寫的函式、常數、錯誤訊息、範例，都要跟 downloads/ 那包 ZIP 裡的原始檔一樣
// 用法：node _build/tests/r4lib_check.mjs         有問題結束碼 1
//       node _build/tests/r4lib_check.mjs --size  換了 ZIP 之後，把 matrix.md、downloads.md（中英）手寫的檔案大小改成跟新 ZIP 一樣
import fs from 'node:fs';
import path from 'node:path';
import { ZIP, readZip, R4, shortest } from '../r4lib.mjs';
import { ROOT, BUILD } from '../gen-lib.mjs';

const z = Object.fromEntries(Object.entries(readZip(ZIP.abs)).map(([k, v]) => [k.replace(/^MBC_MiniR4_Sensors\//, ''), v.toString('utf8').replace(/\r\n/g, '\n')]));
const src = Object.entries(z).filter(([k]) => /^src\/.*\.(h|cpp)$/.test(k));
const all = src.map(([, v]) => v).join('\n');
let bad = 0, nCode = 0, nFn = 0;
const err = (m) => { bad++; console.log('✗ ' + m); };

// 類別 → 公開函式（含父類別）
const cls = {};
for (const [, text] of src) for (const m of text.matchAll(/^class (\w+)(?:\s*:\s*public (\w+))? \{([\s\S]*?)^\};/gm)) {
  const pub = m[3].split(/^(?=public:|protected:|private:)/m).filter((s) => s.startsWith('public:')).join('\n').replace(/\/\/.*$/gm, '');
  cls[m[1]] = { base: m[2], fns: new Set([...pub.matchAll(/^\s*(?:virtual |explicit |static )?(?:const )?\w+\s*\*?\s+\*?(\w+)\s*\(/gm)].map((x) => x[1])) };
}
const fnsOf = (c) => (c && cls[c] ? new Set([...cls[c].fns, ...fnsOf(cls[c].base)]) : new Set());
const consts = new Set(all.match(/\bMBC_[A-Z0-9_]+\b/g));
const allowed = new Set(['getState']);   // 原廠 MiniR4 的按鈕

const PAGES = { ...R4, unicam: { cls: 'MBC_MiniR4_SmartCam', obj: 'cam' } };
for (const [key, d] of Object.entries(PAGES)) for (const lang of ['zh', 'en']) {
  const dir = `${lang === 'en' ? 'en/' : ''}sensors/${key}/matrix/`, file = `${dir}arduino.md`;
  const api = fnsOf(d.cls);
  if (!api.size) { err(`${file}：ZIP 裡沒有類別 ${d.cls}`); continue; }
  const page = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
  const more = [`_build/guides/product/${key}/matrix-arduino.${lang}.md`, `${dir}index.md`].map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  // 整支範例要跟 ZIP 一字不差
  const ex = [...page.matchAll(/^### .*<small>(\w+)<\/small>\n\n[\s\S]*?```cpp\n([\s\S]*?)\n```/gm)].filter((m) => z[`examples/${m[1]}/${m[1]}.ino`]);
  for (const m of ex) { nCode++; if (z[`examples/${m[1]}/${m[1]}.ino`].trimEnd() !== m[2]) err(`${file}：範例 ${m[1]} 跟 ZIP 不同`); }
  const want = Object.keys(z).filter((k) => k.startsWith('examples/') && z[k].includes(d.cls + ' ')).map((k) => k.split('/')[1]).filter((n) => !/^Line_Calibrate$/.test(n));
  for (const n of want) if (!ex.some((m) => m[1] === n)) err(`${file}：少了 ZIP 裡的範例 ${n}`);
  if (!page.includes(shortest(key, lang))) err(`${file}：最短的程式不見了`);
  // 程式碼裡的 物件.函式()
  for (const code of page.matchAll(/```cpp\n([\s\S]*?)\n```/g)) for (const m of code[1].replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '').matchAll(new RegExp(`\\b${d.obj}\\.(\\w+)\\(`, 'g'))) { nFn++; if (!api.has(m[1])) err(`${file}：${d.cls} 沒有 ${m[1]}()`); }
  // 內文 `函式()`
  const prose = (page.replace(/```[\s\S]*?```/g, '') + more).replace(/<!--[\s\S]*?-->/g, '');
  const said = new Set();
  for (const m of prose.matchAll(/(?:`|<small>)(\w+)\([^`<]*\)(?:`|<\/small>)/g)) { nFn++; said.add(m[1]); if (!api.has(m[1]) && !allowed.has(m[1])) err(`${file}：內文寫了 ${d.cls} 沒有的 ${m[1]}()`); }
  for (const f of api) if (!said.has(f) && !cls[f]) err(`${file}：沒有介紹 ${f}()`);
  for (const m of (page + more).matchAll(/\bMBC_(?:MINIR4|CAM|PAD)_[A-Z0-9_]+\b/g)) if (!consts.has(m[0])) err(`${file}：沒有常數 ${m[0]}`);
  for (const m of page.matchAll(/^\| `([a-zA-Z][^`]* [^`]*)` \| /gm)) if (!/\(/.test(m[1].replace('begin() has', '')) && !all.includes(`"${m[1]}"`)) err(`${file}：沒有錯誤訊息 ${m[1]}`);
}
// 測試狀態只寫「測試中」（2026-12-29 使用者決定）；頁面、範例程式碼、ZIP 裡的檔都要看
const OLD = /對照過|都能編譯|編譯通過|還沒有?全部|接上 Mini R4 測試|放到車上跑|還沒有在 Mini R4|訂購前|everything compiles|not (?:been|yet|fully) (?:tested|run)|not been run|before you order|還沒上車|only compiled|NOT tested/i;
for (const [k, v] of Object.entries(z)) for (const x of v.split('\n')) if (OLD.test(x)) err(`ZIP ${k}：測試狀態只能寫「測試中」：${x.trim().slice(0, 60)}`);
for (const l of ['', 'en/']) for (const f of [...Object.keys(PAGES).flatMap((k) => [`sensors/${k}/matrix/index.md`, `sensors/${k}/matrix/arduino.md`]), 'matrix.md', 'downloads.md', 'llms.txt']) {
  const lines = fs.readFileSync(path.join(ROOT, l + f), 'utf8').split('\n');
  const own = /^(?:matrix|downloads|llms)/.test(f) ? lines.filter((x) => /Arduino 函式庫|Arduino library|MBC_MiniR4_Sensors|測試狀態|Status:|status:/.test(x)) : lines;
  for (const x of own) if (OLD.test(x)) err(`${l}${f}：測試狀態只能寫「測試中」：${x.slice(0, 60)}`);
}
// 原本就有的 MATRIX 相關頁：舊句子也一起改成「測試中」（同一天的決定）
const OLD2 = /v1 尚未上機|v1 not yet hardware|還沒上車|not been run on a robot|訂購前|before you order/i;
for (const l of ['', 'en/']) for (const f of ['matrix.md', 'sensors/unicam/matrix/mvision.md', 'sensors/unicam/matrix-examples.md', 'learn/unicam/matrix.html', ...Object.keys(PAGES).filter((k) => k !== 'unicam').flatMap((k) => [`sensors/${k}/matrix.md`, `sensors/${k}/matrix/matrixblock.md`])]) {
  const m = fs.readFileSync(path.join(ROOT, l + f), 'utf8').match(OLD2);
  if (m) err(`${l}${f}：還有舊句子「${m[0]}」`);
}
const mxEx = path.join(ROOT, 'examples/unicam/matrix');
for (const l of ['', 'en/']) { const md = fs.readFileSync(path.join(ROOT, `${l}sensors/unicam/matrix-examples.md`), 'utf8').replace(/\r\n/g, '\n'); for (const d of fs.readdirSync(mxEx)) if (!md.includes(fs.readFileSync(path.join(mxEx, d, `${d}.ino`), 'utf8').replace(/\r\n/g, '\n').trim())) err(`${l}sensors/unicam/matrix-examples.md：${d} 跟 .ino 不同`); }
// 手寫頁面上的檔案大小
const kb = Math.round(fs.statSync(ZIP.abs).size / 1024);
for (const f of ['matrix.md', 'en/matrix.md', 'downloads.md', 'en/downloads.md']) {
  const abs = path.join(ROOT, f), s = fs.readFileSync(abs, 'utf8');
  const next = s.split('\n').map((l) => (l.includes(ZIP.name) ? l.replace(/\b\d+ KB\b/g, `${kb} KB`) : l)).join('\n');
  if (!s.includes(ZIP.name)) err(`${f}：沒有 ${ZIP.name} 的連結`);
  else if (next !== s) { if (process.argv.includes('--size')) { fs.writeFileSync(abs, next); console.log(`已改大小：${f}`); } else err(`${f}：檔案大小跟 ZIP（${kb} KB）不同，請加 --size 重跑`); }
}
// 內部用語、晶片型號、別人的名字不能出現
const BAN = /大通道|big[ -]?channel|老莫|laumo|STM32|ESP32|0x70|PCA9548|HOST_MATRIX|02_MBC產品開發|D:\\|\.bin\b|實測通過，Arduino/i;
const files = [];
for (const l of ['', 'en/']) for (const k of Object.keys(PAGES)) for (const f of ['index.md', 'arduino.md']) files.push(`${l}sensors/${k}/matrix/${f}`);
for (const f of fs.readdirSync(path.join(BUILD, 'guides/software')).filter((x) => /^matrix-arduino\./.test(x))) files.push(`_build/guides/software/${f}`);
for (const k of Object.keys(R4)) for (const l of ['zh', 'en']) { const f = `_build/guides/product/${k}/matrix-arduino.${l}.md`; if (fs.existsSync(path.join(ROOT, f))) files.push(f); }
for (const f of files) { const m = fs.readFileSync(path.join(ROOT, f), 'utf8').match(BAN); if (m) err(`${f}：出現「${m[0]}」`); }
for (const [k, v] of Object.entries(z)) { const m = v.match(/大通道|老莫|laumo|STM32|ESP32|HOST_MATRIX/i); if (m) err(`ZIP ${k}：出現「${m[0]}」`); }

console.log(bad ? `問題 ${bad} 項` : `通過：16 頁、範例 ${nCode} 段跟 ZIP 相同、函式 ${nFn} 處都在 ZIP 裡、禁用字 0（${files.length} 個檔）`);
process.exit(bad ? 1 : 0);
