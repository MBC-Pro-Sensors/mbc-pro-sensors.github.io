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

// Pybricks 三種寫法（積木、MicroPython、EV3）的函式庫選項：預設改成 MBC_sensors.py，跟說明頁、範例同一個檔；只含一款的小檔放第二個。
// 原檔兩種都做好了，只換預設，不改程式。找不到對應的字會在建置時警告，不會做一半。
const LIB_OPT = {
  zh: '<b>函式庫 MBC_sensors.py（建議）</b><small>說明頁和範例都用這個檔，一個檔適用全部 MBC 感應器。已經匯入過就不用再裝。</small>',
  en: '<b>Library MBC_sensors.py (recommended)</b><small>The guide pages and examples use this file; one file for every MBC sensor. Already imported it? Nothing more to install.</small>',
};
function sharedLib(t, lang, file) {
  if (/\/pybricks-builtin\.html$/.test(file)) return t.replace(/<code>MBC_(?:line8|line16|laser2|laser8|gamepad|cam_school)\.py<\/code>/g, '<code>MBC_sensors.py</code>');
  const own = (t.match(/id="libfile">(MBC_\w+)\.py</) || [])[1];
  if (!own || !/id="lib-single"/.test(t)) return t;
  let n = 0;
  const sub = (re, to) => { t = t.replace(re, (...m) => { n++; return to(...m); }); };
  sub(/(<button\b[^>]*id="lib-single"[^>]*aria-pressed=")true("[^>]*>[\s\S]*?<\/button>)(\s*)(<button\b[^>]*id="lib-all"[^>]*aria-pressed=")false("[^>]*>)[\s\S]*?(<\/button>)/, (all, a, b, gap, c, d, e) => `${c}true${d}${LIB_OPT[lang]}${e}${gap}${a}false${b}`);
  sub(/(id="libfile">)MBC_\w+\.py/, (all, a) => `${a}MBC_sensors.py`);
  sub(new RegExp(`(<a [^>]*>${own}\\.py</a>[^<]*?) ?(?:或|or) ?(<a [^>]*>MBC_sensors\\.py</a>)(（[^）]*）| \\([^)]*\\))`), (all, a, b) => `${b}${lang === 'en' ? ' or ' : ' 或 '}${a.trimEnd()}`);
  sub(/(var S = \{[^}]*?\blib: ?')(?:single|MBC_\w+)'/, (all, a) => `${a}${/lib: ?'single'/.test(all) ? 'all' : 'MBC_sensors'}'`);
  if (n !== 4) console.warn(`WARN ${file}: 函式庫預設只換到 ${n}／4 處`);
  return t.replace(new RegExp(`(<li><b>[^<]*</b>[^<]*)<code>${own}\\.py</code>`, 'g'), '$1<code>MBC_sensors.py</code>');
}

const FONTS = `<script>if(matchMedia('(min-width:861px)').matches){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap';document.head.appendChild(l);}</script>`;
export function learnPage(t, { lang, file, v }) {
  t = sharedLib(t, lang, file);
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
