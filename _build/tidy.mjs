// 內文整理（2026-12 排版改版）：build.mjs 把 Markdown 轉成 HTML 之後，在這裡統一處理，不用逐頁改原稿。
//   tables()    表格照內容分三種，手機上不會再擠成直排字：
//               tb-fit＝放得下，維持表格；tb-x＝全是短字的寬表，左右滑、第一欄固定；tb-card＝有長文字，手機上一列變一塊
//   codes()     程式碼加上標題列（語言、複製鈕的位置），超過 LONG 行的先收起來
//   refItems()  「讀值」「命令」每一項收成一列：名稱＋範圍，點開才看說明和程式
//   files()     下載表變清單：名稱、大小、下載鈕
//   foldBy()    把同一層標題底下的內容收成一列一列；foldPage() 是手寫長頁的設定，foldExamples() 給範例分頁用
//   splitParts() 軟體說明頁拆成 開始｜讀值｜命令｜範例 四頁
// 沒有 JavaScript 時內容都還在、都點得開（<details>）。樣式在 assets/content.css。

const strip = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#126;/g, '~').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// 標題裡的「跳到這一段」連結拿掉：放進 <summary> 會搶走點擊
const bare = (h) => h.replace(/<a href="#[^"]*" data-id="[^"]*" class="anchor"><span>([\s\S]*?)<\/span><\/a>/, '$1');

// ---------------------------------------------------------------- 表格
// 字寬用 em 估：中文字 1、英數 0.56；圖片當 6
const emWidth = (html) => Math.max(0, ...html.split(/<br\s*\/?>|<\/(?:p|li|div)>/).map((line) => {
  const img = /<img\b/.test(line) ? 6 : 0;
  return img + [...strip(line)].reduce((n, c) => n + (c.codePointAt(0) > 0x2e7f ? 1 : 0.56), 0);
}));
const PHONE = 23; // 手機內文寬（約 350px）除以表格字級 15px
const SHORT = 7.5; // 這個寬度以內的欄位不換行
const addClass = (tag, cls) => (/\bclass="/.test(tag) ? tag.replace(/\bclass="/, `class="${cls} `) : tag.replace(/^<(\w+)/, `<$1 class="${cls}"`));
const CELL = /<(t[hd])\b([^>]*)>([\s\S]*?)<\/\1>/g;

const FILE_LINK = /^\s*<a\b([^>]*?)href="([^"]+\.(?:zip|mext|pdf|py|ino|ev3|lmsp|llsp3?|bp|abp))"([^>]*)>((?:(?!<\/a>)[\s\S])*)<\/a>\s*$/;

// 「檔案｜內容｜版本｜大小…」的下載表改成清單：看得懂的名稱、大小日期、下載鈕；檔名和細節收起來，舊版集中在最後
export function files(html, lang) {
  const en = lang === 'en', T = en ? { dl: 'Download', more: 'What is inside', old: 'Older files, for firmware shipped before 2026-10', fw: 'For ' } : { dl: '下載', more: '裡面有什麼', old: '舊版檔案（搭配 2026-10 以前的韌體）', fw: '搭配 ' };
  return html.replace(/<table\b[^>]*>\s*<thead>\s*<tr>\s*<th[^>]*>\s*(?:檔案|File)\s*<\/th>[\s\S]*?<\/table>/g, (all) => {
    const rows = [...all.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(CELL)].map((c) => c[3].trim()));
    const head = rows.shift().map(strip), li = [], old = [];
    for (const r of rows) {
      const a = r[0].match(/^<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*([\s\S]*)$/);
      if (!a) return all;
      const file = strip(a[2]), at = (re) => { const i = head.findIndex((h) => re.test(h)); return i > 0 ? r[i] : ''; };
      let text = at(/^(內容|說明|Contents|Notes|Description)/i), rest = '';
      const status = at(/^(狀態|Status)/i), size = at(/^(大小|Size)/i), date = at(/^(日期|Date)/i), fw = at(/^(搭配|Firmware)/i), ver = at(/^(版本|Version)/i);
      // 名稱＝說明的第一截；後面的檔案清單、匯入方法收進「裡面有什麼」
      const v = file.match(/(mBlock5|Pybricks_Blocks)_v([\d.]+?)(?=_|\.[a-z])/);
      if (v) { rest = text; text = (v[1] === 'mBlock5' ? (en ? 'mBlock 5 extension v' : 'mBlock 5 擴展 v') : en ? 'Pybricks blocks extension v' : 'Pybricks 積木擴充 v') + v[2]; } else {
        const cut = text.search(/\s*[（(](?=[^）)]*<code|SPIKE_|`)|[（(](?=[^（）()]{24,}[）)])|\s+—\s|。|；|; /);
        if (cut > 6) { rest = text.slice(cut).replace(/^\s*(?:—|。|；|;)\s*/, ''); text = text.slice(0, cut); }
      }
      const legacy = /old-tag/.test(a[3]) || /^(舊版|Legacy)$/i.test(strip(status));
      const facts = [strip(status) && !legacy ? status : '', size, date, fw && fw !== '—' ? T.fw + fw : ''].filter(Boolean);
      const inside = [rest && `<p>${rest}</p>`, `<p><code>${file}</code>${ver && ver !== '—' ? (en ? `, version ${ver}` : `，版本 ${ver}`) : ''}</p>`].filter(Boolean).join('');
      (legacy ? old : li).push(`<li><div class="f-t"><b>${text}</b>${facts.length ? `<span class="f-m">${facts.map((f) => `<span>${f}</span>`).join('')}</span>` : ''}</div><a class="f-dl" href="${a[1]}" download aria-label="${T.dl} ${esc(file)}">${T.dl}</a><details class="adv"><summary>${T.more}</summary>${inside}</details></li>`);
    }
    if (!li.length) return `<ul class="files">${old.join('')}</ul>`;
    return `<ul class="files">${li.join('')}</ul>${old.length ? `<details class="adv f-old"><summary>${T.old}</summary><ul class="files">${old.join('')}</ul></details>` : ''}`;
  });
}

export function tables(html, lang) {
  return html.replace(/<(pre|script|style|noscript)\b[\s\S]*?<\/\1>|<table\b([^>]*)>([\s\S]*?)<\/table>/g, (all, skip, attrs, body) => {
    if (skip || /mbc-blockref|class="pt"|data-tidy="no"/.test(attrs)) return all;
    const rows = [...body.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(CELL)].map((c) => ({ tag: c[1], attrs: c[2], html: c[3] })));
    if (!rows.length) return all;
    const span = /\b(?:row|col)span="(?!1")/.test(body);
    const headed = /<thead/.test(body) || rows[0].every((c) => c.tag === 'th');
    const head = headed ? rows[0] : [];
    const data = headed ? rows.slice(1) : rows;
    const n = Math.max(...rows.map((r) => r.length));
    // 一格一欄、只放連結的表（單一軟體的下載列）：不用表格
    if (n === 1 && data.length === 1 && /<a\b/.test(data[0][0].html)) return `<p class="dl-line">${data[0][0].html}</p>`;
    for (const r of data) for (const [i, c] of r.entries()) if (i && FILE_LINK.test(c.html)) c.html = lang === 'en' ? 'Download' : '下載';
    const col = Array.from({ length: n }, (_, i) => Math.max(0, ...data.map((r) => (r[i] ? emWidth(r[i].html) : 0))));
    // 欄名可以在空格、斜線的地方換行，所以只看最長的那一截
    const headMin = head.map((c) => Math.max(...strip(c.html).split(/[\s/／（(]+/).map((x) => emWidth(x)), 0) * 0.93).concat(Array(n).fill(0));
    const short = col.map((w, i) => w <= SHORT && headMin[i] <= SHORT);
    const need = col.reduce((s, w, i) => s + (short[i] ? Math.max(w, headMin[i], 2) : n === 2 ? 9 : 10) + (i < n - 1 ? 1.1 : 0), 0);
    const kind = span ? 'x' : need <= PHONE ? 'fit' : col.every((w) => w <= SHORT + 1.5) ? 'x' : 'card';
    // 每格的欄名：手機上一列變一塊時，每行前面要看得出是哪一欄
    const labels = head.map((c) => esc(strip(c.html)));
    let out = body.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/g, (tr) => {
      let i = -1;
      return tr.replace(CELL, (c, tag, at, inner) => {
        i++;
        let a = at.replace(/\s+align="left"/, '');
        if (kind !== 'x' && tag === 'td' && short[i] && !/<img\b/.test(inner)) a = addClass(`<x${a}>`, 'nw').slice(2, -1);
        // 整格只有一個檔案連結：檔名太長，改成「下載」，檔名留給滑鼠提示和報讀軟體
        if (tag === 'td' && i > 0) inner = inner.replace(FILE_LINK, (m, at1, href, at2, text) => (strip(text) === decodeURIComponent(href.split('/').pop()) ? `<a${at1}href="${href}"${at2} title="${esc(strip(text))}" aria-label="${lang === 'en' ? 'Download' : '下載'} ${esc(strip(text))}">${lang === 'en' ? 'Download' : '下載'}</a>` : m));
        if (kind === 'card' && tag === 'td') {
          if (!strip(inner) && !/<(?:img|svg|input)\b/.test(inner)) a = addClass(`<x${a}>`, 'no-v').slice(2, -1);
          // 內容就是欄名（一欄一個平台的連結）：手機上不重複寫，連結排成一行
          else if (n > 2 && i > 0 && labels[i] && esc(strip(inner)) === labels[i]) a = addClass(`<x${a}>`, 'same').slice(2, -1);
          else if (n > 2 && i > 0 && labels[i]) a += ` data-l="${labels[i]}"${/^[—–-]$/.test(strip(inner)) ? ' data-none' : ''}`;
          a += ' role="cell"';
        }
        return `<${tag}${a}>${inner}</${tag}>`;
      });
    });
    if (kind === 'card') out = out.replace(/<tr\b/g, '<tr role="row"').replace(/<(thead|tbody)\b/g, '<$1 role="rowgroup"');
    const t = addClass(`<table${attrs}>`, `tb tb-${kind}`).replace(/>$/, `${kind === 'card' ? ' role="table"' : ''}>`);
    return kind === 'x'
      ? `<div class="tb-wrap" tabindex="0" role="region" aria-label="${lang === 'en' ? 'Wide table, scroll sideways' : '寬表格，可以左右滑'}">${t}${out}</table></div>`
      : kind === 'card' && n > 5
        // 六欄以上又有長文字：電腦上左右滑，手機上照樣一列變一塊
        ? `<div class="tb-wide" tabindex="0" role="region" aria-label="${lang === 'en' ? 'Wide table, scroll sideways' : '寬表格，可以左右滑'}">${t}${out}</table></div>`
        : `${t}${out}</table>`;
  });
}

// ---------------------------------------------------------------- 標題層級
// 拆成分頁後，有些頁的大標下面直接是 h3：樣式不動，用 aria-level 告訴報讀軟體真正的層級
export function levels(html) {
  const stack = [];
  return html.split(/(<(?:script|style|template)\b[\s\S]*?<\/(?:script|style|template)>)/).map((s, i) => (i % 2 ? s : s.replace(/<h([1-6])\b([^>]*)>/g, (m, n, at) => {
    const l = +n;
    while (stack.length && stack[stack.length - 1] >= l) stack.pop();
    stack.push(l);
    return stack.length === l || /aria-level|role=/.test(at) || (stack[0] !== 1) ? m : `<h${n}${at} aria-level="${stack.length}">`;
  }))).join('');
}

// ---------------------------------------------------------------- 程式碼
const LONG = 18;
const LANG_NAME = { cpp: 'Arduino C++', c: 'C++', ino: 'Arduino C++', python: 'Python', py: 'Python', typescript: 'MakeCode', js: 'JavaScript', javascript: 'JavaScript', basic: 'Clev3r', vb: 'Clev3r', bash: 'Terminal', json: 'JSON' };
export function codes(html, lang) {
  const plain = lang === 'en' ? 'Output' : '畫面輸出';
  return html.replace(/<pre data-lang="([^"]*)"([^>]*)>([\s\S]*?)<\/pre>/g, (all, l, at, body) => {
    if (/\bclass="[^"]*\bblocks\b/.test(at) || /class="[^"]*\bblocks\b/.test(body.slice(0, 80))) return all;
    const lines = body.replace(/\s+(?=<\/code>)/, '').split('\n').length;
    const name = LANG_NAME[l] || (l === 'text' ? plain : '');
    // 一兩行的指令不用標題列
    if (!name && lines < 3) return all;
    const long = lines > LONG;
    const more = lang === 'en' ? `Show all ${lines} lines` : `展開全部 ${lines} 行`;
    return `<div class="code${long ? ' long' : ''}"><div class="code-h"><span>${name || (lang === 'en' ? 'Code' : '程式')}</span></div>${all}${long ? `<button type="button" class="code-more" aria-expanded="false">${more}</button>` : ''}</div>`;
  });
}

// ---------------------------------------------------------------- 收成一列一列
// 標題文字開頭的「範例 3：」「3️⃣ 」拿出來當左邊的編號
function headParts(inner) {
  inner = inner.replace('🔟', '1️⃣0️⃣');
  const text = strip(inner);
  const kc = text.match(/^((?:\d️?⃣\s*)+)/);
  if (kc) return { no: kc[1].replace(/[^\d]/g, ''), html: inner.replace(/(?:\d️?⃣\s*)+/, '') };
  const ex = text.match(/^(?:範例|Example)\s*(\d+)\s*[：:.–-]?\s*/i);
  if (ex) return { no: ex[1], html: inner.replace(/(?:範例|Example)\s*\d+\s*[：:.–-]?\s*/i, '') };
  return { no: '', html: inner };
}
const balanced = (s) => ['div', 'section', 'details', 'table', 'ul', 'ol', 'blockquote'].every((t) =>
  (s.match(new RegExp(`<${t}[\\s>]`, 'g')) || []).length === (s.match(new RegExp(`</${t}>`, 'g')) || []).length);

// 這一段在做什麼：第一段文字的第一句，放在標題下面一行
function lead(body) {
  const p = (body.match(/^\s*<p>([\s\S]*?)<\/p>/) || [])[1];
  if (!p || /<img|<a\b[^>]*class/.test(p)) return '';
  let t = strip(p).replace(/^(?:這個範例會做什麼|這支程式會做什麼|做什麼|What it does|What (?:this example|it|this program) does|What does (?:this example|it) do\??)\s*[：:]?\s*/i, '');
  t = (t.match(/^[^。！？]*?(?:[。！？]|[.!?](?=\s|$))/) || [t])[0].replace(/[。.]$/, '').trim();
  return t.length < 4 || t.length > 130 || /[：:]$/.test(t) ? '' : esc(t);
}

// 一段（標題＋內容）收成一列。no 沒給就用標題自己的編號
function rowOf(level, tag, inner, rest, { no, open = false, desc = true } = {}) {
  const p = headParts(bare(`${tag}${inner}</h${level}>`));
  const d = desc ? lead(rest) : '', num = no === undefined ? p.no : no;
  return `<details class="row"${open ? ' open' : ''}><summary>${num ? `<span class="no">${num}</span>` : ''}${p.html}${d ? `<span class="d">${d}</span>` : ''}</summary><div class="row-b">${rest.replace(/<hr\s*\/?>\s*$/, '')}</div></details>`;
}
export function foldBy(html, level, { min = 3, only = null, ids = null, stop = null, open = 0, desc = true } = {}) {
  // 已經收成一列的標題（在 <summary> 裡）不能再拿來切
  const re = new RegExp(`(?<!<summary>(?:<span class="no">\\d+</span>)?)(?=<h${level} id=)`);
  const chunks = html.split(re);
  const intro = chunks[0].startsWith(`<h${level} id=`) ? '' : chunks.shift();
  if (chunks.length < min) return html;
  const heading = new RegExp(`^(<h${level}\\b[^>]*>)([\\s\\S]*?)</h${level}>([\\s\\S]*)$`);
  // 比這一層高的標題（下一大段）不能被收進來
  const upper = level > 2 ? new RegExp(`<h[1-${level - 1}]\\b`) : null;
  let n = 0;
  const out = chunks.map((c) => {
    const m = c.match(heading);
    if (!m) return c;
    let rest = m[3], after = '';
    const u = stop || upper ? rest.search(stop || upper) : -1;
    if (u > -1) { after = rest.slice(u); rest = rest.slice(0, u); }
    if ((only && !only.test(strip(m[2]))) || (ids && !ids.test(m[1])) || !balanced(rest)) return c;
    n++;
    return rowOf(level, m[1], m[2], rest, { open: n <= open, desc }) + after;
  });
  return n >= min ? intro + out.join('') : html;
}

// 舊稿裡寫死的漸層、陰影、霓虹色拿掉，改用網站自己的樣式；段落開頭的裝飾圖示也拿掉（紅黃藍綠圓點、打勾打叉是有意思的，留著）
const LOUD = /gradient|shadow|rgba\(0, ?210, ?255|rgba\(10, ?186, ?181|rgba\(255, ?107, ?53|rgba\(0, ?0, ?0, ?0\.0|#0abab5|#007a75|#0b7fab|border-radius: ?30px/i;
const KEEP = /^(?:display|flex|flex-wrap|flex-direction|align-items|justify-content|gap|text-align|max-width|max-height|width|height|aspect-ratio|min-width)$/;
const DECO = /(>\s*)(?:🐍|🟨|🟧|🟦|🟥|🔧|👉|💡|⚙️?|⚡|🔬|🎨|🎯|📍|🔦|🔀|📦|🖥️?|💾|🔭|⭐|🔒|🧱|🔙|📋)\s*/gu;
export function plain(html) {
  const out = html.replace(/<(\w+)\b([^>]*?) style="([^"]*)"([^>]*)>/g, (all, tag, a, style, b) => {
    const t = tag.toLowerCase();
    if (!LOUD.test(style) && !(/^(?:table|tr|t[hd])$/.test(t) && /padding|color|font/.test(style))) return all;
    if (t === 'a') return /gradient|border-radius: ?30px/i.test(style) && !/\bclass="[^"]*btn-download/.test(a + b) ? addClass(`<a${a}${b}>`, 'btn-download') : `<a${a}${b}>`;
    const kept = /^(?:table|tr|t[hd]|span|p)$/.test(t) ? '' : style.split(';').map((x) => x.trim()).filter((x) => KEEP.test(x.split(':')[0].trim())).join('; ');
    const tagHtml = `<${tag}${a}${b}${kept ? ` style="${kept}"` : ''}>`;
    return t === 'div' && /background/.test(style) && !/#000/.test(style) ? addClass(tagHtml, 'panel') : tagHtml;
  });
  // 「回到產品｜讀法說明｜讀值參考」這種只有連結的一行：排成一列連結，不用豎線
  return out.split(/(<pre[\s\S]*?<\/pre>)/).map((s, i) => (i % 2 ? s : s.replace(DECO, '$1')
    .replace(/<p>((?:\s*(?:<svg[\s\S]*?<\/svg>)?\s*<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>\s*[｜|]?)+)<\/p>/g, (all, t) => (/[｜|]/.test(t.replace(/<[^>]*>/g, '')) ? `<p class="links">${t.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/a>\s*[｜|]\s*/g, '</a>')}</p>` : all)))).join('');
}

// 手寫的長頁：哪一層標題收成一列（由裡到外）。open＝前幾列先打開
const FOLD = [
  [/^downloads\.md$/, [[2, { desc: false }]]],
  [/^(makeblock|matrix|i2c-protocol)\.md$/, [[2, { open: 1 }]]],
  [/^microbit\.md$/, [[3, {}], [2, { open: 1 }]]],
  [/^pybricks-blocks\.md$/, [[4, { min: 2, desc: false }], [2, { open: 1, desc: false }]]],
  [/^guide\.md$/, [[3, { min: 2, desc: false }], [2, { min: 1, desc: false, only: /已經有感應器|[Aa]lready/ }]]],
  [/^faq\.md$/, [[3, { min: 1, desc: false }]]],
  [/^sensors\/unicam\/(?!(?:matrix\/)?index\.md)/, [[2, {}]]],   // matrix/index.md 是入口頁，兩種用法要直接看得到
];
export function foldPage(html, file) {
  const f = FOLD.find(([re]) => re.test(file.replace(/^en\//, '')));
  if (!f) return null;
  for (const [level, o] of f[1]) html = foldBy(html, level, o);
  // 收成一列一列之後，本身就是目錄，頁面上方的跳轉列不用再放一次
  return html.replace(/<nav class="(?:jump|mbc-jump)"[\s\S]*?<\/nav>/g, '');
}
// 範例分頁：一段裡有好幾個「範例 N」就逐個收；沒有的話一段收一列
// 最後一個範例後面的共用範例、常見問題不屬於那個範例
const AFTER_EX = /<details class="row"><summary>(?:<span class="no">\d+<\/span>)?<h3 id="[^"]*(?:共用命令範例|shared-command-examples|常見問題|faq)/i;
export function foldExamples(html) {
  // 總覽表跟下面的範例清單重複：收成一列，要看「另外要準備什麼」再點開
  return html.split(/(?=<h2 id="(?:更多寫法|more-ways)")/).map((b) => {
    const secs = b.split(/(?=<h2 id=)/);
    if (secs.length < 2 || secs.some((s) => (s.match(/<h3 id=/g) || []).length > 2)) return foldBy(secs.map((s) => foldBy(s, 3, { min: 1 })).join(''), 2, { min: 2, ids: /\bid="ex\d+"/, stop: AFTER_EX });
    return foldBy(foldBy(b, 3, { min: 1, desc: false, only: /範例總覽|All Examples|Examples at a Glance|常見問題|^\W*(?:FAQ|接線|Wiring)/i }), 2, { min: 2, stop: AFTER_EX });
  }).join('');
}

// 讀值／命令：<section class="ref-item"> 裡的「範圍｜意思」表改成一列的右邊＋一句說明，技術細節收起來
export function refItems(html, lang) {
  const adv = lang === 'en' ? 'Data format (advanced)' : '資料格式（進階）';
  return html.replace(/<section id="([^"]+)" class="ref-item([^"]*)">([\s\S]*?)<\/section>/g, (all, id, cls, body) => {
    const h = body.match(/<h([34])\b[^>]*>[\s\S]*?<\/h\1>/);
    if (!h || !balanced(body)) return all;
    let rest = body.slice(h.index + h[0].length), range = '';
    rest = rest.replace(/<table>\s*<thead>\s*<tr>\s*<th[^>]*>(?:範圍|Range)<\/th>\s*<th[^>]*>(?:意思|Meaning)<\/th>\s*<\/tr>\s*<\/thead>\s*<tbody>\s*<tr>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<\/tr>\s*<\/tbody>\s*<\/table>/, (t, r, mean) => { range = r; return `<p class="mean">${mean}</p>`; });
    // 圖放在說明後面：先看意思，再看圖
    const fig = rest.match(/^\s*<figure class="ref-fig">[\s\S]*?<\/figure>/);
    if (fig && /<p class="mean">/.test(rest)) rest = rest.slice(fig[0].length).replace(/(<p class="mean">[\s\S]*?<\/p>)/, `$1${fig[0].trim()}`);
    rest = rest.replace(/<p class="ref-note">([\s\S]*?)<\/p>/g, (n, t) => (/^\s*(?:模式|Mode)/.test(strip(t)) || strip(t).length > 120 ? `<details class="adv"><summary>${adv}</summary><p class="ref-note">${t}</p></details>` : n));
    const d = range ? `<span class="d rg">${range.replace(/<\/?code>/g, '')}</span>` : /ref-cmd/.test(cls) ? (lead(rest) ? `<span class="d">${lead(rest)}</span>` : '') : '';
    return `<section id="${id}" class="ref-item${cls}"><details class="row"><summary>${bare(h[0])}${d}</summary><div class="row-b">${rest}</div></details></section>`;
  });
}

// 有標題又很長的提示：只留標題一行，點開看全文（警告、小心不收）
export const longNotes = (html) => html.replace(/<blockquote class="callout callout-(?:note|tip|important)">\s*<p class="callout-title">[^<]*<\/p>\s*<p><strong>([\s\S]{2,120}?)<\/strong>([\s\S]*?)<\/blockquote>/g, (all, title, rest) => {
  if (strip(rest).length < 150 || strip(title).length > 60 || /<\/p>/.test(title) || !balanced(rest)) return all;
  const body = rest.replace(/^\s*(?:<br\s*\/?>)?\s*[：:]?\s*(?:<br\s*\/?>)?/, '');
  return `<details class="note"><summary>${title.replace(/[。.：:]\s*$/, '')}</summary><div class="row-b">${/^<\/p>/.test(body) ? body.replace(/^<\/p>/, '') : `<p>${body}`}</div></details>`;
});

// 「2026-11-06 實測通過」這類測試紀錄：留一行，想看細節再點開
export const testedNotes = (html) => html.replace(/<blockquote class="callout callout-\w+"><p class="callout-title">[^<]*<\/p><p><strong>([^<]*(?:實測通過|上機通過|已上機驗證)[^<]*|(?:SPIKE|EV3|官方 App|The official App|Official App)[^<]*(?:tested|verified)[^<]*|Tested on [^<]*)<\/strong>[：:]?\s*([\s\S]*?)<\/blockquote>/g, (all, title, rest) => (balanced(rest) ? `<details class="tested"><summary>${title}</summary><p>${rest}</details>` : all));

// ---------------------------------------------------------------- 說明頁拆頁
export const PARTS = ['', 'values', 'commands', 'examples'];
export const PART_NAME = {
  zh: { '': '開始使用', values: '讀值', commands: '命令', examples: '範例' },
  en: { '': 'Get started', values: 'Values', commands: 'Commands', examples: 'Examples' },
};
const kindOf = (t, seenEx) => (/^(讀值|Reading values|指令總覽|Command overview)/i.test(t) ? 'values'
  : /^(命令|下命令改設定|Commands\b|Change the settings with commands)/i.test(t) ? 'commands'
  : /^(範例|(?:All )?Examples\b)/i.test(t) ? 'examples'
  : /^(其他問題|下載|安裝與設定|要買哪個版本|第一次用|More questions|Downloads|Setup|Which edition|First time)/i.test(t) ? ''
  : seenEx ? 'examples' : '');

// 內文（不含切換列和 h1）→ { '': html, values: html, … }；只有一種內容、或段落沒有成對的標籤就不拆
export function splitParts(body, file) {
  const i = body.search(/<h2 id=/);
  if (i < 0) return null;
  // 「範例總覽」有時是別段裡的小標題，自己成一段才會跟範例放在一起
  const chunks = body.slice(i).split(/(?=<h2 id=|<h3 id="[^"]*(?:範例總覽|all-examples|examples-at-a-glance|📋-examples")[^"]*")/);
  const bad = chunks.find((c) => !balanced(c));
  if (bad) { console.warn(`WARN ${file}: 段落的標籤沒有成對，這頁不拆（${strip(bad).slice(0, 30)}）`); return null; }
  const out = { '': body.slice(0, i) };
  let seenEx = false;
  for (const c of chunks) {
    const t = strip((c.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/) || [])[1] || '').replace(/^(?:\d️?⃣\s*)+/, '').replace(/^[^\p{L}\p{N}]+/u, '');
    const numbered = /^<h2[^>]*>(?:<a[^>]*><span>)?\s*\d️?⃣/.test(c);
    const k = numbered ? 'examples' : kindOf(t, seenEx);
    if (k === 'examples') seenEx = true;
    out[k] = (out[k] || '') + c;
  }
  arrangeStart(out);
  return Object.keys(out).length > 1 ? out : null;
}
// 開始使用：安裝步驟照順序編號、一步一列（第一步先打開）；不是安裝步驟的（示範程式、其他寫法）搬到範例頁最後
const STEP = /^(你需要|安裝|讓軟體認得|接線|先校準|左右怎麼分|開機要等|讓手把連上|配對手把|先在感應器上設定|第一次|兩種 EV3 韌體|放進函式庫|匯入 EXP6|What you need|Install|Make the software|Wiring|Calibrate|Which side|Wait |Connect the gamepad|Pair the gamepad|Set the colou?r|First |Two EV3|Import the EXP6|Add .* library|Put .* library)/i;
const FAQ = /^(常見問題|FAQ)/i;
function arrangeStart(out) {
  const chunks = out[''].split(/(?=<h2 id=)/), en = /<h2 id="setup"/.test(out['']);
  let extra = '';
  out[''] = chunks.map((c) => {
    const m = c.match(/^(<h2\b[^>]*>)([\s\S]*?)<\/h2>([\s\S]*)$/);
    if (!m) return c;
    const t = strip(m[2]);
    if (/^(其他問題|下載|More questions|Downloads)/i.test(t)) return rowOf(2, m[1], m[2], m[3], { desc: false });
    if (!/^(安裝與設定|Setup)/i.test(t)) return c;
    // 「你需要」直接放在最上面，其他小節才是步驟
    let [intro, ...subs] = m[3].split(/(?=<h3 id=)/);
    if (/^<h3 id=/.test(intro) && !/^<h3\b[^>]*>(?:<a[^>]*><span>)?(?:你需要|What you need)/.test(intro)) { subs.unshift(intro); intro = ''; }
    if (subs.length < 3 || subs.some((s) => !balanced(s))) return c;
    let n = 0, faq = '', steps = '';
    for (const s of subs) {
      const h = s.match(/^(<h3\b[^>]*>)([\s\S]*?)<\/h3>([\s\S]*)$/), name = strip(h[2]);
      if (FAQ.test(name)) faq += rowOf(3, h[1], h[2], h[3], { no: '', desc: false });
      else if (STEP.test(name)) { n++; steps += rowOf(3, h[1], h[2], h[3], { no: String(n), open: n === 1, desc: false }); }
      else extra += s;
    }
    return `${m[1]}${m[2]}</h2>${intro}${steps}${faq}`;
  }).join('');
  if (extra) out.examples = `${out.examples || ''}<h2 id="${en ? 'more-ways' : '更多寫法'}">${en ? 'More ways to write it' : '更多寫法和說明'}</h2>${extra}`;
}
// 某一頁的第一個 h2 跟頁面標題一樣（讀值、命令、範例）：標題已經在 h1，h2 只留錨點
export const dropFirstH2 = (html) => html.replace(/^\s*<h2 id="([^"]+)"[^>]*>[\s\S]*?<\/h2>/, '<span id="$1" class="at"></span>');
// 讀值頁：第一段標題跟分頁名稱一樣就不重複；很長的「指令總覽」收成一列
export const tidyValues = (html, name) => {
  const m = html.match(/^\s*<h2 id="[^"]+"[^>]*>([\s\S]*?)<\/h2>/);
  return foldBy(m && strip(m[1]) === name ? dropFirstH2(html) : html, 2, { min: 1, only: /指令總覽|Command overview/i });
};
export const plainText = strip;
