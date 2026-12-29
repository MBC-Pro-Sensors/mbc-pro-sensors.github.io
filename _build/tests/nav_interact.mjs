// 切換列與教學頁選擇器的「真的點擊」測試（Input.dispatchMouseEvent／dispatchKeyEvent，不是只看 href）
//   用 chrome-mbc（CDP 9223）；先在背景跑 py -3 -m http.server 8772 --directory _site
//   node _build/tests/nav_interact.mjs [--base http://localhost:8772] [--shots 截圖資料夾] [--part nav|desktop|mobile|nojs]
//   --part 只跑一段（改東西時先跑相關的那段；上線前要整支跑）。同一個瀏覽器不要同時跑兩支：分頁在背景收不到點擊
// 測：切換列換產品／主機／軟體（≥10 組）、鍵盤 Tab／Enter／Esc、localStorage mbc.product/host/sw、
//     產品頁「繼續用 …」、教學頁三步選擇器（桌機 1280 與手機 390）、停用 JS 時的對照表
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openTab, KEYS, sleep } from './cdp.mjs';

const BUILD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i > -1 ? argv[i + 1] : d; };
const BASE = opt('--base', 'http://localhost:8772').replace(/\/$/, '');
const SHOTS = opt('--shots', '');
const PART = opt('--part', '');
const run = (p) => !PART || PART === p;
if (PART && !['nav', 'desktop', 'mobile', 'nojs'].includes(PART)) { console.error('--part 只能是 nav、desktop、mobile、nojs'); process.exit(2); }
const GI = JSON.parse(fs.readFileSync(path.join(BUILD, 'generated', 'guides-index.json'), 'utf8'));
const PRODUCTS = JSON.parse(fs.readFileSync(path.join(BUILD, 'products.json'), 'utf8'));
const UI = JSON.parse(fs.readFileSync(path.join(BUILD, 'site-ui.json'), 'utf8'));
const hostsOf = (p) => Object.fromEntries(GI.products[p].hosts.map((h) => [h.id, h.sws]));
const pre = (en) => (en ? '/en' : '');
// 神攝手每個主機：有 index.md 就進入口頁（''），不然是那一頁
const UNICAM = Object.fromEntries(fs.readdirSync(path.join(BUILD, '..', 'sensors', 'unicam'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => { const f = fs.readdirSync(path.join(BUILD, '..', 'sensors', 'unicam', d.name)); return [d.name, f.includes('index.md') ? '' : f[0].replace(/\.md$/, '.html')]; }));
function bestFor(en, p, h, s) {
  if (p === 'unicam') return h in UNICAM ? `${pre(en)}/sensors/unicam/${h}/${UNICAM[h]}` : `${pre(en)}/sensors/unicam/`; // 神攝手不在 guides-index，每個主機一個入口
  const hs = hostsOf(p)[h];
  if (!hs) return `${pre(en)}/sensors/${p}/`;
  if (s && hs.includes(s)) return `${pre(en)}/sensors/${p}/${h}/${s}.html`;
  if (hs.length === 1) return `${pre(en)}/sensors/${p}/${h}/${hs[0]}.html`;
  return `${pre(en)}/sensors/${p}/${h}/`;
}

const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`); };
const tab = await openTab('about:blank');
await tab.send('Page.enable'); await tab.send('Runtime.enable');
const jsErrors = [];
tab.on('Runtime.exceptionThrown', (p) => jsErrors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text));
const desktop = () => tab.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
const mobile = () => tab.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
const path_ = () => tab.eval('location.pathname');
const shot = async (name) => { if (!SHOTS) return; const r = await tab.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64')); };
async function clickNav(sel) { const loaded = tab.once('Page.loadEventFired', 15000); await tab.click(sel); await loaded; await sleep(250); }

await desktop();
await tab.goto(BASE + '/');
await tab.eval('localStorage.clear(), 1');

let ls;
if (run('nav')) { // 第 1～3 段
// ---------- 1. 切換列：滑鼠點擊
const seg = { p: 'details.gsw-p', h: 'details.gsw-h', s: 'details.gsw-s' };
const cases = [
  // [起點, 段, 目標(產品 key / 主機 id / 軟體 id), 說明]
  ['/sensors/line8/spike/pybricks.html', 'p', 'tof8', '換產品保留主機與軟體'],
  ['/sensors/tof8/spike/pybricks.html', 'p', 'imu', '新產品沒有 SPIKE → 產品頁'],
  ['/sensors/line8/spike/pybricks.html', 'h', 'ev3', '換主機保留同名軟體 Pybricks'],
  ['/sensors/line8/ev3/classroom.html', 'h', 'spike', 'SPIKE 沒有 Classroom → 平台頁'],
  ['/sensors/line8/spike/pybricks.html', 's', 'official', '換軟體'],
  ['/sensors/line8/spike/official.html', 'p', 'exp6', '換到 EXP6 保留官方 App'],
  ['/sensors/exp6/spike/mbcblocks.html', 'p', 'servo6', 'Servo6 沒有 MBC 積木網站 → 平台頁'],
  ['/sensors/line8/arduino/ide.html', 'p', 'tof2', '換產品保留 Arduino IDE'],
  ['/sensors/imu/matrix/matrixblock.html', 'p', 'unicam', '神攝手 MATRIX → 入口頁（積木、Arduino 函式庫）'],
  ['/sensors/line8/mblock/mblock5.html', 'h', 'microbit', '換主機到只有一種軟體的 micro:bit'],
  ['/en/sensors/line8/spike/pybricks.html', 'p', 'tof2', '英文頁換產品'],
  ['/en/sensors/ps4/ev3/pybricks.html', 'h', 'arduino', '英文頁換主機'],
];
for (const [from, k, target, label] of cases) {
  try {
    await tab.goto(BASE + from);
    const en = from.startsWith('/en/');
    const [, p, h, s] = from.match(/\/sensors\/([^/]+)\/([^/]+)\/([^/.]+)\.html/);
    const exp = k === 'p' ? bestFor(en, target, h, s) : k === 'h' ? bestFor(en, p, target, s) : `${pre(en)}/sensors/${p}/${h}/${target}.html`;
    await tab.click(`${seg[k]} > summary`);
    await sleep(150);
    const open = await tab.eval(`document.querySelector('${seg[k]}').open`);
    const sel = `${seg[k]} a[href="${exp}"]`;
    if (!(await tab.eval(`!!document.querySelector('${sel}')`))) { ok(`切換列 ${label}`, false, `選單裡沒有 ${exp}`); continue; }
    await clickNav(sel);
    const got = await path_();
    ok(`切換列 ${label}`, open && got === exp, `${from} →（${k}:${target}）→ ${got}${got === exp ? '' : '，預期 ' + exp}${open ? '' : '，點 summary 沒打開下拉'}`);
  } catch (e) { ok(`切換列 ${label}`, false, e.message); }
}

// 一次只開一個下拉；點外面關閉
await tab.goto(BASE + '/sensors/line8/spike/pybricks.html');
await tab.click('details.gsw-p > summary'); await sleep(100);
await tab.click('details.gsw-h > summary'); await sleep(100);
let st = await tab.eval(`[...document.querySelectorAll('details.gsw-seg')].map(d => d.open)`);
ok('一次只開一個下拉', st.join() === 'false,true,false', st.join());
await tab.click('article h1'); await sleep(100);
st = await tab.eval(`[...document.querySelectorAll('details.gsw-seg')].map(d => d.open)`);
ok('點外面關閉下拉', st.every((x) => !x), st.join());

// ---------- 2. 鍵盤
await tab.goto(BASE + '/sensors/tof2/spike/pybricks.html');
let found = false;
for (let i = 0; i < 200; i++) {
  await tab.key(...KEYS.Tab);
  if (await tab.eval(`document.activeElement === document.querySelector('details.gsw-p > summary')`)) { found = true; break; }
}
ok('Tab 能走到切換列「產品」', found);
if (found) {
  await tab.key(...KEYS.Enter); await sleep(150);
  const r1 = await tab.eval(`({ open: document.querySelector('details.gsw-p').open, focus: document.activeElement.getAttribute('href') })`);
  ok('Enter 打開下拉、焦點移到目前項目', r1.open && r1.focus === '/sensors/tof2/spike/pybricks.html', JSON.stringify(r1));
  await tab.key(...KEYS.Escape); await sleep(150);
  const r2 = await tab.eval(`({ open: document.querySelector('details.gsw-p').open, onSummary: document.activeElement === document.querySelector('details.gsw-p > summary') })`);
  ok('Esc 關閉下拉、焦點回到 summary', !r2.open && r2.onSummary, JSON.stringify(r2));
  await tab.key(...KEYS.Enter); await sleep(150);
  await tab.key(...KEYS.Tab); await sleep(80);
  const nextHref = await tab.eval('document.activeElement.getAttribute("href")');
  const loaded = tab.once('Page.loadEventFired', 15000);
  await tab.key(...KEYS.Enter); await loaded; await sleep(200);
  const got = await path_();
  ok('下拉裡 Tab 到下一項、Enter 前往', got === nextHref, `${nextHref} → ${got}`);
  // 主機段用空白鍵
  let onH = false;
  for (let i = 0; i < 200; i++) { await tab.key(...KEYS.Tab); if (await tab.eval(`document.activeElement === document.querySelector('details.gsw-h > summary')`)) { onH = true; break; } }
  await tab.key(...KEYS.Space); await sleep(150);
  ok('Tab 到「主機」、空白鍵打開下拉', onH && await tab.eval(`document.querySelector('details.gsw-h').open`), onH ? '' : 'Tab 200 次沒走到主機段');
  await tab.key(...KEYS.Escape); await sleep(100);
}

// ---------- 3. localStorage 與「繼續用 …」
await tab.goto(BASE + '/sensors/tof8/ev3/pybricks.html');
ls = await tab.eval(`[localStorage.getItem('mbc.product'), localStorage.getItem('mbc.host'), localStorage.getItem('mbc.sw')]`);
ok('localStorage 寫入 mbc.product/host/sw', ls.join() === 'tof8,ev3,pybricks', ls.join());
await tab.goto(BASE + '/sensors/line16/');
let cont = await tab.eval(`(() => { const c = document.querySelector('.pick-continue'); const a = c && c.querySelector('a'); return { hidden: c ? c.hidden : null, href: a && a.getAttribute('href'), text: a && a.textContent, last: (document.querySelector('.pick-tile.last') || {}).dataset?.host } })()`);
ok('產品頁出現「繼續用 EV3 › Pybricks」並連對', !cont.hidden && cont.href === '/sensors/line16/ev3/pybricks.html' && /EV3 › Pybricks/.test(cont.text) && cont.last === 'ev3', JSON.stringify(cont));
if (!cont.hidden) { await clickNav('.pick-continue a'); ok('點「繼續用」到軟體頁', (await path_()) === '/sensors/line16/ev3/pybricks.html', await path_()); }
await shot('continue-line16');
// 這款有主機但沒有這個軟體 → 連平台頁
await tab.goto(BASE + '/sensors/exp6/spike/mbcblocks.html');
await tab.goto(BASE + '/sensors/servo6/');
cont = await tab.eval(`(() => { const c = document.querySelector('.pick-continue'); const a = c && c.querySelector('a'); return { hidden: c ? c.hidden : null, href: a && a.getAttribute('href'), text: a && a.textContent } })()`);
ok('沒有同名軟體時「繼續用 SPIKE」連平台頁', !cont.hidden && cont.href === bestFor(false, 'servo6', 'spike', null) && !/›.*›/.test(cont.text), JSON.stringify(cont));
// 這款沒有這個主機 → 不顯示
await tab.goto(BASE + '/sensors/line8/ev3/ev3g.html');
await tab.goto(BASE + '/sensors/exp6/');
cont = await tab.eval(`(() => { const c = document.querySelector('.pick-continue'); return { hidden: c ? c.hidden : null, n: c ? c.children.length : -1 } })()`);
ok('這款沒有 EV3 → 不顯示「繼續用」', cont.hidden === true && cont.n === 0, JSON.stringify(cont));
}

// ---------- 4. 教學頁三步選擇器（桌機、手機）
const PICKED = `(() => { const v = (s, k) => { const e = document.querySelector(s + ' [aria-pressed="true"]'); return e ? e.dataset[k] : null; }; return { p: v('.finder-prods', 'key'), h: v('.finder-hosts', 'host'), s: v('.finder-sws', 'sw'), doc: document.querySelector('.finder-result .go-doc').getAttribute('href'), play: document.querySelector('.finder-result .go-play').getAttribute('href'), shown: [...document.querySelectorAll('.finder-prods .opt')].filter((b) => b.getClientRects().length).length, cnt: getComputedStyle(document.querySelector('.finder .cnt')).display !== 'none' && !document.querySelector('.finder .cnt').hidden } })()`;
// 主機篩選（#spike）列這個主機的產品：索引有這個主機、不在未驗證／未推出名單；site-ui.json 的 ask 照列，但要標「先詢問」
const listed = (m, k, h) => (UI[m][k] || []).includes(h);
const onHost = (h) => UI.order.filter((k) => (k === 'unicam' ? h in UNICAM : !!hostsOf(k)[h]) && !listed('unverified', k, h) && !listed('coming', k, h));
const askOn = (h) => onHost(h).filter((k) => listed('ask', k, h));
const testOn = (h) => onHost(h).filter((k) => listed('testing', k, h)); // 標「測試中」
const TAGGED = `(() => ({ tags: [...document.querySelectorAll('.finder-prods .opt')].filter((b) => { const t = b.querySelector('.tag'); return t && t.getClientRects().length; }).map((b) => b.dataset.key), text: document.querySelector('.finder .cnt span').textContent, note: document.querySelector('.finder-result .mute').textContent }))()`;
const nums = (s) => (s.match(/\d+(?= 款)/g) || []).map(Number).join();
for (const [label, setVp] of [run('desktop') && ['桌機 1280', desktop], run('mobile') && ['手機 390', mobile]].filter(Boolean)) {
  await setVp();
  await tab.goto(BASE + '/learn/');
  await tab.eval('localStorage.clear(), 1');
  await tab.goto(BASE + '/learn/');
  const tableClosed = await tab.eval(`!document.querySelector('.finder-table').open && getComputedStyle(document.querySelector('.finder-pick')).display !== 'none'`);
  ok(`${label}：有 JS 時顯示三步選擇、對照表收起`, tableClosed);
  const first = await tab.eval(PICKED);
  ok(`${label}：一打開就有選好的組合，按鈕直接能用`, first.p === 'line8' && first.h === 'spike' && first.s === 'pybricks' && first.doc === '/sensors/line8/spike/pybricks.html' && /^\/learn\/line8\//.test(first.play), JSON.stringify(first));
  await tab.click('.finder-prods button[data-key="exp6"]'); await sleep(120);
  const hs = await tab.eval(`[...document.querySelectorAll('.finder-hosts button')].map(b => b.dataset.host + ':' + (b.disabled ? 'off' : 'on'))`);
  const wantHs = GI.hosts.map((h) => h.id + ':' + (hostsOf('exp6')[h.id] ? 'on' : 'off'));
  ok(`${label}：EXP6 只開可用主機、其他灰掉`, hs.join() === wantHs.join(), hs.join(' '));
  const greyed = await tab.eval(`(() => { const b = document.querySelector('.finder-hosts button[data-host="ev3"]'); const cs = getComputedStyle(b); return { op: cs.opacity, cursor: cs.cursor, title: b.title } })()`);
  ok(`${label}：灰掉的主機看得出來（透明度／游標／提示）`, +greyed.op < 1 || greyed.cursor === 'not-allowed', JSON.stringify(greyed));
  await tab.click('.finder-hosts button[data-host="ev3"]'); await sleep(100);
  const ev3Picked = await tab.eval(`document.querySelector('.finder-hosts button[data-host="ev3"]').getAttribute('aria-pressed')`);
  ok(`${label}：點灰掉的主機沒有反應`, ev3Picked !== 'true', ev3Picked);
  await tab.click('.finder-hosts button[data-host="spike"]'); await sleep(120);
  const sws = await tab.eval(`[...document.querySelectorAll('.finder-sws button')].map(b => b.dataset.sw)`);
  ok(`${label}：SPIKE 列出 EXP6 的軟體`, sws.join() === hostsOf('exp6').spike.join(), sws.join());
  await tab.click('.finder-sws button[data-sw="pybricks"]'); await sleep(120);
  const res = await tab.eval(`(() => { const a = document.querySelector('.finder-result .go-doc'); return a ? { href: a.getAttribute('href'), text: a.textContent } : null })()`);
  ok(`${label}：結果連結正確`, res && res.href === '/sensors/exp6/spike/pybricks.html', JSON.stringify(res));
  await shot(`finder-${label.includes('手機') ? 'mobile' : 'desktop'}`);
  // 換產品：主機不支援時清掉、只有一種軟體自動選
  await tab.click('.finder-prods button[data-key="tof2"]'); await sleep(100);
  await tab.click('.finder-hosts button[data-host="arduino"]'); await sleep(120);
  const auto = await tab.eval(`(() => { const a = document.querySelector('.finder-result .go-doc'); return a ? a.getAttribute('href') : null })()`);
  ok(`${label}：只有一種軟體時自動選好`, auto === '/sensors/tof2/arduino/ide.html', auto);
  if (res) { await clickNav('.finder-result .go-doc'); ok(`${label}：按「看說明和範例」到軟體頁`, (await path_()) === '/sensors/tof2/arduino/ide.html', await path_()); }
  ls = await tab.eval(`[localStorage.getItem('mbc.product'), localStorage.getItem('mbc.host'), localStorage.getItem('mbc.sw')]`);
  ok(`${label}：選擇器記住選擇`, ls.join() === 'tof2,arduino,ide', ls.join());
  // 首頁「我的主機能不能用」連過來：網址帶主機，只列能用的；按「看全部」還原
  for (const h of GI.hosts.map((x) => x.id)) {
    await tab.eval('localStorage.clear(), 1'); await tab.goto(`${BASE}/learn/?${h}#${h}`); // 第一次來的人；?h 只是讓瀏覽器重新載入
    const f = await tab.eval(PICKED), g = await tab.eval(TAGGED), on = onHost(h), asks = askOn(h), tst = testOn(h), marked = on.filter((k) => asks.includes(k) || tst.includes(k));
    ok(`${label}：#${h} 列出 ${on.length} 款，${asks.length} 款標「先詢問」、${tst.length} 款標「測試中」`, f.shown === on.length && f.h === h && f.cnt && !marked.includes(f.p) && g.tags.join() === marked.join() && nums(g.text) === [on.length - marked.length, ...(asks.length ? [asks.length] : []), ...(tst.length ? [tst.length] : [])].join(), JSON.stringify({ ...f, ...g }));
    if (tst.length) {
      await tab.click(`.finder-prods button[data-key="${tst[0]}"]`); await sleep(120);
      const b = await tab.eval(TAGGED);
      ok(`${label}：#${h} 選到測試中的 ${tst[0]}，結果旁邊寫測試中`, /測試中/.test(b.note) && !/先問/.test(b.note), b.note);
    }
    if (!asks.length) continue;
    await tab.click(`.finder-prods button[data-key="${asks[0]}"]`); await sleep(120);
    const a = await tab.eval(TAGGED);
    ok(`${label}：#${h} 選到要先問的 ${asks[0]}，結果旁邊有提醒`, /先問/.test(a.note) && !/先問/.test(g.note), a.note);
  }
  await tab.click('.finder .cnt button'); await sleep(120);
  const all = await tab.eval(PICKED), allTags = (await tab.eval(TAGGED)).tags;
  ok(`${label}：按「看全部」回到 ${UI.order.length} 款，不標「先詢問」`, all.shown === UI.order.length && !all.cnt && !allTags.length, JSON.stringify(all));
  // 首頁主機方塊的數量跟資料一致（只寫能用的款數；要先問的在教學頁和產品頁標）
  await tab.goto(BASE + '/');
  const tiles = await tab.eval(`[...document.querySelectorAll('.hosts .host')].map((a) => a.getAttribute('href').split('#')[1] + ':' + [...a.querySelectorAll('.small')].map((s) => s.textContent.match(/\\d+/)[0]).join('+')).join(' ')`);
  const wantTiles = GI.hosts.map(({ id: h }) => `${h}:${onHost(h).length - askOn(h).length - testOn(h).length}`).join(' ');
  ok(`${label}：首頁主機方塊的數量對`, tiles === wantTiles, tiles);
  // 產品頁：要先問的主機有標籤，選到才出現提醒
  for (const [en, k] of [[false, 'tof8'], [true, 'tof8'], [false, 'ps4'], [false, 'tof2'], [false, 'line8']]) {
    await tab.goto(`${BASE}${pre(en)}/sensors/${k}/`);
    const got = [];
    for (const h of Object.keys(hostsOf(k))) {
      await tab.eval(`[...document.querySelectorAll('.pd .seg .opt:not(:disabled)')].find((b) => b.querySelector('.hn').getAttribute('style').includes('--h-${h})')).click(), 1`);
      got.push(await tab.eval(`(() => { const b = document.querySelector('.pd .seg .opt[aria-pressed="true"]'), a = document.querySelector('.pd .hint .ask'); return '${h}:' + (b.querySelector('.tag') ? 1 : 0) + (a && a.getClientRects().length ? 1 : 0); })()`));
    }
    const want = Object.keys(hostsOf(k)).map((h) => `${h}:${listed('ask', k, h) ? '11' : ['testing', 'unverified', 'coming'].some((s) => listed(s, k, h)) ? '10' : '00'}`);
    ok(`${label}：${pre(en)}/sensors/${k}/ 要先問的主機有標籤和提醒，其他沒有`, got.join() === want.join(), got.join(' '));
  }
}
await desktop();

// ---------- 5. 停用 JS：對照表
if (run('nojs')) {
await tab.send('Emulation.setScriptExecutionDisabled', { value: true });
await tab.goto(BASE + '/learn/');
const nojs = await tab.eval(`(() => { const t = document.querySelector('.finder-table'); const links = [...t.querySelectorAll('a')].map(a => a.getAttribute('href')); return { open: t.open, pickHidden: getComputedStyle(document.querySelector('.finder-pick')).display === 'none', links } })()`, false).catch((e) => ({ err: e.message }));
await tab.send('Emulation.setScriptExecutionDisabled', { value: false });
if (nojs.err) ok('停用 JS：對照表', false, nojs.err);
else {
  let miss = 0;
  for (const l of nojs.links) { const r = await fetch(BASE + encodeURI(l), { method: 'HEAD' }); if (r.status !== 200) miss++; }
  // 現在賣的和即將推出的都要在；舊版（products.json 的 legacy）不放。神攝手每個主機一個入口
  const wantN = Object.keys(GI.products).filter((p) => !(PRODUCTS[p] || {}).legacy).reduce((n, p) => n + 1 + GI.products[p].hosts.reduce((m, h) => m + h.sws.length, 0), 0) + 1 + Object.keys(UNICAM).length;
  ok('停用 JS：三步選擇藏起、對照表展開、連結全部 200', nojs.open && nojs.pickHidden && miss === 0 && nojs.links.length === wantN, `連結 ${nojs.links.length}（預期 ${wantN}），非 200 ${miss}`);
}
}
await tab.goto(BASE + '/');
await tab.eval('localStorage.clear(), 1');
await tab.close();

ok('過程中沒有 JS 例外', jsErrors.length === 0, jsErrors.slice(0, 3).join(' | '));
const fail = results.filter((r) => !r.pass);
console.log(`\n共 ${results.length} 項，通過 ${results.length - fail.length}，失敗 ${fail.length}`);
process.exit(fail.length ? 1 : 0);
