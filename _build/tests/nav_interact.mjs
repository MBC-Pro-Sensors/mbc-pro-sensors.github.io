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
const PAIRS = JSON.parse(fs.readFileSync(path.join(BUILD, 'site-ui.json'), 'utf8')).order; // 有「產品 × 主機」頁的產品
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
  if (hs.length === 1 && !PAIRS.includes(p)) return `${pre(en)}/sensors/${p}/${h}/${hs[0]}.html`;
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
  ['/sensors/line8/mblock/mblock5.html', 'h', 'microbit', '換主機到 micro:bit → 產品 × 主機頁'],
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

// ---------- 4. 教學頁：先點主機、再點產品（桌機、手機），點完到「產品 × 主機」頁
// 主機頁籤：索引有這個主機、不在未驗證／未推出名單；site-ui.json 的 ask、testing 另外標示
const listed = (m, k, h) => (UI[m][k] || []).includes(h);
const hasHost = (k, h) => (k === 'unicam' ? h in UNICAM : !!hostsOf(k)[h]);
const onHost = (h) => UI.order.filter((k) => hasHost(k, h) && !listed('unverified', k, h) && !listed('coming', k, h));
const askOn = (h) => onHost(h).filter((k) => listed('ask', k, h));
const testOn = (h) => onHost(h).filter((k) => listed('testing', k, h)); // 標「測試中」
const tagOf = (k, h) => (!hasHost(k, h) ? '沒有' : listed('ask', k, h) || listed('unverified', k, h) ? '請先問' : listed('testing', k, h) ? '測試中' : listed('coming', k, h) ? '即將推出' : '');
const PROD = `[...document.querySelectorAll('.lp-ps button')].map((b) => b.dataset.key + ':' + (b.querySelector('.hp-tag').hidden ? '' : b.querySelector('.hp-tag').textContent.slice(0, 4).trim()) + (b.classList.contains('off') ? '-' : '')).join()`;
const shownId = (id) => `!!document.getElementById('${id}').getClientRects().length`;
for (const [label, setVp] of [run('desktop') && ['桌機 1280', desktop], run('mobile') && ['手機 390', mobile]].filter(Boolean)) {
  await setVp();
  await tab.goto(BASE + '/learn/');
  await tab.eval('localStorage.clear(), 1');
  await tab.goto(BASE + '/learn/');
  ok(`${label}：有 JS 時顯示選擇按鈕、對照表收起`, await tab.eval(`!document.querySelector('.finder-table').open && getComputedStyle(document.querySelector('.finder-pick')).display !== 'none'`));
  ok(`${label}：一打開只問主機，產品還沒出現`, await tab.eval(`${shownId('pick-h')} && !${shownId('pick-p')}`));
  // 每台主機：9 款都列出來，沒有的寫「沒有 X 版」，要先問、測試中、即將推出的有標示
  for (const h of GI.hosts.map((x) => x.id)) {
    await tab.click(`.lp-hs button[data-h="${h}"]`); await sleep(120);
    const got = await tab.eval(PROD), want = UI.order.map((k) => { const s = tagOf(k, h); return `${k}:${s === '沒有' ? `沒有 ${UI.hosts[h][0]}`.slice(0, 4).trim() + '-' : s.slice(0, 4)}`; }).join();
    ok(`${label}：點 ${h}，產品和標示都對`, got === want && await tab.eval(shownId('pick-p')), got === want ? '' : `${got}｜預期 ${want}`);
  }
  // 沒有的組合：說清楚，列出這款有的版本
  await tab.click('.lp-hs button[data-h="ev3"]'); await sleep(120);
  await tab.click('.lp-ps button[data-key="exp6"]'); await sleep(120);
  const none = await tab.eval(`(() => { const n = document.querySelector('.lp-no'); return { on: !n.hidden, text: n.querySelector('b').textContent, links: [...n.querySelectorAll('.bt a')].map((a) => a.getAttribute('href')).join() } })()`);
  ok(`${label}：EXP6 沒有 EV3 版，說明並給有的版本`, none.on && /沒有 EV3 版/.test(none.text) && none.links === '/sensors/exp6/spike/' && (await path_()) === '/learn/', JSON.stringify(none));
  await shot(`finder-${label.includes('手機') ? 'mobile' : 'desktop'}`);
  await clickNav('.lp-ps button[data-key="line16"]');
  ok(`${label}：點產品直接到那一組`, (await path_()) === '/sensors/line16/ev3/', await path_());
  ls = await tab.eval(`[localStorage.getItem('mbc.product'), localStorage.getItem('mbc.host')]`);
  ok(`${label}：記住選擇`, ls.join() === 'line16,ev3', ls.join());
  // 「換」：帶著另一半回教學頁
  await clickNav('.hp-re:last-of-type');
  ok(`${label}：換產品，主機還在`, await tab.eval(`location.pathname + location.hash === '/learn/#ev3' && document.querySelector('.lp-hs [data-h="ev3"]').getAttribute('aria-pressed') === 'true' && ${shownId('pick-p')}`));
  // #line8、#laser8：產品先選好，點主機就到
  await tab.goto(`${BASE}/learn/?a#laser8`);
  ok(`${label}：#laser8 只問主機`, await tab.eval(`/測距者 8 路/.test(document.querySelector('#pick-h h2').textContent) && !${shownId('pick-p')}`));
  await clickNav('.lp-hs button[data-h="arduino"]');
  ok(`${label}：點主機直接到那一組`, (await path_()) === '/sensors/tof8/arduino/', await path_());
  // 產品 × 主機頁換軟體：只留選到的那一種，網址帶 ?sw=，下一頁記得
  await tab.goto(`${BASE}/sensors/line16/spike/`);
  const PANE = `(() => { const on = [...document.querySelectorAll('#hp [data-pane]')].filter((x) => x.getClientRects().length); return { cur: document.querySelector('.hp-sw [aria-current]').dataset.sw, on: [...new Set(on.map((x) => x.dataset.pane))].join(), q: location.search } })()`;
  let pn = await tab.eval(PANE);
  ok(`${label}：SPIKE 先顯示 Pybricks`, pn.cur === 'pybricks' && pn.on === 'pybricks', JSON.stringify(pn));
  await tab.click('.hp-sw a[data-sw="mbcblocks"]'); await sleep(120);
  pn = await tab.eval(PANE);
  ok(`${label}：換成 MBC 積木網站`, pn.cur === 'mbcblocks' && pn.on === 'mbcblocks' && pn.q === '?sw=mbcblocks', JSON.stringify(pn));
  await tab.goto(`${BASE}/sensors/tof2/spike/`);
  pn = await tab.eval(PANE);
  ok(`${label}：換一款產品還記得軟體`, pn.cur === 'mbcblocks' && pn.on === 'mbcblocks', JSON.stringify(pn));
  await tab.eval('localStorage.clear(), 1');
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
  const wantN = Object.keys(GI.products).filter((p) => !(PRODUCTS[p] || {}).legacy).reduce((n, p) => n + 1 + GI.products[p].hosts.reduce((m, h) => m + 1 + h.sws.length, 0), 0) + 1 + Object.keys(UNICAM).length;
  ok('停用 JS：選擇按鈕藏起、對照表展開、連結全部 200', nojs.open && nojs.pickHidden && miss === 0 && nojs.links.length === wantN, `連結 ${nojs.links.length}（預期 ${wantN}），非 200 ${miss}`);
}
// 產品 × 主機頁：沒有 JS 時每種軟體的內容都看得到
await tab.send('Emulation.setScriptExecutionDisabled', { value: true });
for (const u of ['/sensors/line16/spike/', '/en/sensors/tof8/ev3/']) {
  await tab.goto(BASE + u);
  const r = await tab.eval(`(() => { const p = [...document.querySelectorAll('#hp [data-pane]')]; return { n: p.length, hid: p.filter((x) => !x.getClientRects().length).length, names: [...document.querySelectorAll('#ex .hp-swn')].filter((x) => x.getClientRects().length).length, steps: [...document.querySelectorAll('.hp-steps details')].every((d) => d.open) } })()`, false);
  ok(`停用 JS：${u} 全部軟體都看得到`, r.n > 5 && r.hid === 0 && r.names >= 3 && r.steps, JSON.stringify(r));
}
await tab.send('Emulation.setScriptExecutionDisabled', { value: false });
}
await tab.goto(BASE + '/');
await tab.eval('localStorage.clear(), 1');
await tab.close();

ok('過程中沒有 JS 例外', jsErrors.length === 0, jsErrors.slice(0, 3).join(' | '));
const fail = results.filter((r) => !r.pass);
console.log(`\n共 ${results.length} 項，通過 ${results.length - fail.length}，失敗 ${fail.length}`);
process.exit(fail.length ? 1 : 0);
