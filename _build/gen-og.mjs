// 分享縮圖（LINE、FB 貼網址時跳出的圖，1200×630）：打開網站自己的頁面，讀標題、一句話和產品照，排成一張圖；首頁用比賽影片的定格。
//   改了產品名稱、一句話或產品照之後跑一次。先把網站建好、開本機伺服器，再跑：
//   node _build/gen-og.mjs --base http://127.0.0.1:8792 [--only line8,home]
//   輸出：images/brand/og-image.jpg、og-image-en.jpg（首頁和沒有專屬圖的頁）、images/brand/og/<產品>.jpg、og/en/<產品>.jpg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openTab, sleep } from './tests/cdp.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i > -1 ? argv[i + 1] : d; };
const BASE = opt('--base', 'http://127.0.0.1:8772').replace(/\/$/, '');
const ONLY = opt('--only', '').split(',').filter(Boolean);
const PRODUCTS = ['line8', 'line16', 'tof2', 'tof8', 'unicam', 'ps4', 'ps2', 'exp6', 'imu'];

// 中文照「，」斷行，不從詞中間斷
const phrases = (s) => s.split(/(?<=，)/).map((x) => `<span class="nb">${x}</span>`).join('');
const card = ({ home, h1, h1Html, lead, imgs, lang }) => `<!DOCTYPE html><html lang="${lang === 'en' ? 'en' : 'zh-Hant'}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${BASE}/assets/shell.css">
${lang === 'en' ? '' : '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&display=block">'}
<style>
*{box-sizing:border-box;margin:0} html,body{width:1200px;height:630px;overflow:hidden;background:#fff;color:var(--ink);font-family:Barlow,"Noto Sans TC",sans-serif}
.logo{position:absolute;left:64px;top:52px;height:76px;width:auto}
.t{position:absolute;left:64px;top:${home ? 172 : 190}px;width:540px}
h1{font-size:${h1.length > (lang === 'en' ? 20 : 11) ? 54 : 66}px;line-height:1.22;font-weight:600;text-wrap:balance}
p{margin-top:18px;font-size:32px;line-height:1.5;color:var(--ink-2);text-wrap:balance}
svg{position:absolute;inset:0} path{fill:none;stroke:var(--ink);stroke-width:14} circle{fill:#fff;stroke:var(--ink);stroke-width:11}
.nb{display:inline-block}
.u{position:absolute;left:64px;bottom:40px;font-size:24px;color:var(--ink-3)}
.one{position:absolute;right:44px;top:58px;width:580px;height:435px;object-fit:contain}
.one.home{right:0;top:0;width:560px;height:515px;object-fit:cover} .cr{position:absolute;right:44px;bottom:16px;font-size:20px;color:var(--ink-3)}
</style></head><body>
<img class="logo" src="${BASE}/images/brand/logo-nav.webp">
<div class="t"><h1>${h1Html}</h1><p>${phrases(lead)}</p></div><div class="u">mbc-pro-sensors.github.io</div>
<img class="one${home ? ' home' : ''}" src="${imgs[0]}">${home ? `<div class="cr">${home}</div>` : ''}
<svg viewBox="0 0 1200 630"><path d="${home ? 'M0 522H1200' : 'M0 508H640V572H1200'}"/><circle cx="87" cy="${home ? 522 : 508}" r="18"/></svg>
</body></html>`;

const tab = await openTab('about:blank');
await tab.send('Page.enable');
await tab.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
let n = 0;
for (const lang of ['zh', 'en']) {
  const pre = lang === 'en' ? '/en' : '';
  for (const key of ['home', ...PRODUCTS]) {
    if (ONLY.length && !ONLY.includes(key)) continue;
    await tab.goto(`${BASE}${pre}${key === 'home' ? '/' : `/sensors/${key}/`}`);
    const d = JSON.parse(await tab.eval(`JSON.stringify({ h1: document.querySelector('main h1, h1').textContent.trim(), h1Html: document.querySelector('main h1, h1').innerHTML.trim(), lead: (document.querySelector('.buy .lead, .pb .lead, .a-row .a-lead') || {}).textContent || '', img: (document.querySelector('.pd .tile img, .pb-pic img') || {}).src || '' })`));
    const imgs = [key === 'home' ? `${BASE}/images/home/video/wro-senior-m.webp` : d.img]; // 首頁＝影片定格
    if (!d.h1 || !d.lead.trim() || !imgs[0]) throw new Error(`${lang} ${key}：頁面上找不到標題、一句話或產品照`);
    const html = card({ home: key === 'home' && (lang === 'en' ? 'Video: ZYRIX Robotics' : '影片：ZYRIX Robotics'), h1: d.h1, h1Html: d.h1Html, lead: d.lead.trim().replace(/\s+/g, ' '), imgs, lang });
    await tab.eval(`document.open(); document.write(${JSON.stringify(html)}); document.close(); 1`);
    await sleep(400);
    await tab.eval(`Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => 0))]).then(() => 1)`);
    await sleep(250);
    const bad = await tab.eval(`[...document.images].filter((i) => !i.naturalWidth).map((i) => i.src).join(' ')`);
    if (bad) throw new Error(`${lang} ${key}：圖讀不到 ${bad}`);
    const r = await tab.send('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
    const rel = key === 'home' ? `images/brand/og-image${lang === 'en' ? '-en' : ''}.jpg` : `images/brand/og/${lang === 'en' ? 'en/' : ''}${key}.jpg`;
    fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true });
    const buf = Buffer.from(r.data, 'base64');
    fs.writeFileSync(path.join(ROOT, rel), buf);
    console.log(`${rel}  ${Math.round(buf.length / 1024)} KB  ${d.h1}｜${d.lead.trim()}`); n++;
  }
}
await tab.close();
console.log(`${n} 張`);
