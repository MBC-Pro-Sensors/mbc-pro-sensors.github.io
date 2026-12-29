// 互動教學頁（learn/**，由互動教學技能產生、自己帶樣式和程式）：上線前在這裡換成跟主站一樣的外觀，不改原檔。
//   1. 載入 assets/learn.css（色票、字型、表格）和 assets/learn.js（步驟一次開一個、功能卡收成一列一列）
//   2. 上方導覽：商標＋「主機」「寫法」兩個下拉，回說明頁的連結移到標題下面
//   3. 靜態表格套 tables()，手機不會擠成直排字
import { tables } from './tidy.mjs';

const T = {
  zh: { host: '主機', sw: '寫法', nav: '互動教學' },
  en: { host: 'Host', sw: 'Method', nav: 'Interactive tutorial' },
};
const pick = (label, links) => {
  const now = links.find((a) => /aria-current/.test(a)) || links[0];
  const name = now.replace(/<[^>]+>/g, '');
  if (links.length < 2) return `<span class="lp one">${name}</span>`;
  return `<details class="lp"><summary><span class="vh">${label}：</span>${name}</summary><div class="lp-m">${links.join('')}</div></details>`;
};

const FONTS = `<script>if(matchMedia('(min-width:861px)').matches){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap';document.head.appendChild(l);}</script>`;
export function learnPage(t, { lang, file, v }) {
  const L = T[lang];
  const nav = t.match(/<nav class="learn-nav"[^>]*>([\s\S]*?)<\/nav>/);
  if (!nav) console.warn(`WARN ${file}: 找不到 learn-nav，導覽沒換`);
  else {
    const n = nav[1];
    const brand = n.match(/<a class="brand" href="([^"]+)">([^<]*)<\/a>/);
    const backs = [...n.matchAll(/<a class="back"[^>]*>[^<]*<\/a>/g)].map((m) => m[0].replace(/>\s*←\s*/, '>'));
    const lng = (n.match(/<a class="lang"[^>]*>[^<]*<\/a>/) || [''])[0];
    const tabs = (n.match(/<div class="tabs">([\s\S]*?)<\/div>/) || ['', ''])[1];
    const groups = tabs.split(/<span class="tsep"><\/span>/).map((g) => g.match(/<a\b[^>]*>[^<]*<\/a>/g) || []);
    const sw = groups.length > 1 ? groups[1] : groups[0], hosts = groups.length > 1 ? groups[0] : null;
    const html = `<nav class="learn-nav" aria-label="${L.nav}"><div class="in">` +
      `<a class="brand" href="${brand[1]}"><img src="/images/brand/logo-nav.webp" alt="" width="58" height="40">${brand[2]}</a>` +
      `<div class="lps">${hosts ? pick(L.host, hosts) : ''}${sw.length ? pick(L.sw, sw) : ''}</div>${lng}</div></nav>`;
    t = t.replace(nav[0], () => html);
    // 說明頁連結放到標題區最後一行
    const i = t.indexOf('</header>');
    if (i > 0 && backs.length) t = `${t.slice(0, i)}<p class="links">${backs.reverse().join('')}</p>${t.slice(i)}`;
  }
  // <script> 以外的 HTML 才處理表格
  t = t.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/).map((s, i) => (i % 2 ? s : tables(s, lang))).join('');
  // 字型跟主站一樣：手機用系統字型，電腦才載入思源黑體，而且不擋畫面
  t = t.replace(/<link rel="preconnect" href="https:\/\/fonts\.[^>]*>\s*/g, '').replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, () => FONTS);
  return t.replace(/<html\b(?![^>]*data-theme)/, '<html data-theme="light"')
    .replace(/<\/head>/, `<link rel="stylesheet" href="/assets/learn.css?v=${v}">\n</head>`)
    .replace(/<\/body>(?![\s\S]*<\/body>)/, `<script src="/assets/learn.js?v=${v}" defer></script>\n</body>`);
}
