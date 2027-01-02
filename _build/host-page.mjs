// 「產品 × 主機」頁（sensors/<產品>/<主機>/，48 組）：接線、第一次用、範例和函式庫、讀值、命令都在同一頁，上方可以換主機、產品、軟體。
// 內容全部在建置時從說明頁抽出來，這裡不另外存一份：
//   有軟體頁的產品   → 軟體頁的四個分頁（開始使用、讀值、命令、範例）
//   神攝手           → sensors/unicam/<主機>/index.md、<主機>-examples.md、matrix/*.md、產品頁的「各上位機給幾色」表
// 每種軟體一塊 <div data-pane="軟體">，全部寫在 HTML 裡；沒有 JS 就一塊一塊往下排，有 JS 只顯示選到的那一塊（site.js）。
// 樣式在 pages.css 的「產品 × 主機頁」。
import { plainText } from './tidy.mjs';

const T = {
  zh: {
    on: (p, h) => `${p}<br>接 ${h}`, desc: (p, h, s) => `${p}接 ${h}：接線、第一次用、範例和函式庫下載、讀值、命令都在這一頁${s ? `。軟體可以選${s}` : ''}。`,
    host: '主機', product: '產品', sw: '軟體', change: '換', pickSw: '選軟體', bar: '現在看的組合', jump: '這一頁有什麼',
    mount: '裝到車上', caseText: (t) => `外殼不附，<a href="${t}">檔案免費下載</a>，用 3D 印表機自己印`, trial: '。先印一組試裝，這一版還在測試', fw: { yes: '要換韌體', no: '不用換韌體' }, fwCam: { yes: '主機要換韌體', no: '主機不用換' }, edu: '教育版（黃色主機）', home: '家用版（藍綠色主機）',
    wire: '接線', first: '第一次用', ex: '範例和函式庫', exNav: '範例', val: '讀值', cmd: '命令', more: '完整說明', other: '其他說明',
    play: '不用接線，先在網頁上玩', full: '看完整用法', fullOf: (s) => `看 ${s} 的完整用法`, dl: '下載', open: '打開', see: '看程式',
    exAll: '看全部範例和程式碼', valAll: '看每個讀值的程式寫法', cmdAll: '看命令的完整用法', moreEx: (n) => `另外 ${n} 個範例和說明`, moreVal: (n) => `另外 ${n} 個讀值`, moreCmd: (n) => `另外 ${n} 個命令`, files: (n) => `其他檔案，共 ${n} 個`,
    fix: '插上去沒反應？', fixText: (n) => `先照${n}的檢查方法試一次，還是不行再填表報修，3 個工作天內回覆`, faq: (t) => `看${t || '常見問題'}`, repair: '填表報修',
    noWire: '接線方式寫在完整說明裡', noFirst: '安裝步驟寫在完整說明裡', noEx: '這個軟體還沒有整支的範例', noVal: '讀值寫在完整說明裡', noCmd: '這個組合目前沒有可以下的命令', waysCmd: '命令寫在完整說明裡', camSpike: '這種讀法不能下命令，要改設定請用 Pybricks 函式庫，或在相機的 MODE 選單選', camCmd: '這個主機不能下命令。相機模式在相機的 MODE 選單選',
    ev3: 'EV3 讀到的是換算值，算法看程式寫法', buy: '還沒買？', order: (n, e) => `這個組合要訂「${n}，${e}」`, state: { ok: '', ask: '，訂購前請先問我們', unverified: '，還沒上機驗證，訂購前請先問我們', testing: '，這個版本測試中', coming: '，這個版本即將推出' },
    quote: 'LINE 訂購', intro: '產品介紹和規格', center: '下載中心', zip: '打包下載', lib: '函式庫', colon: '：', sep: '、',
  },
  en: {
    on: (p, h) => `${p}<br>on ${h}`, desc: (p, h, s) => `${p} on ${h}: wiring, first run, example and library downloads, every value and command on one page${s ? `. Pick your software: ${s}` : ''}.`,
    host: 'Hub', product: 'Product', sw: 'Software', change: 'Change', pickSw: 'Pick your software', bar: 'Your setup', jump: 'On this page',
    mount: 'Mount it on the robot', caseText: (t) => `The enclosure is not included. <a href="${t}">Download the files for free</a> and print it on a 3D printer`, trial: '. This version is still in testing, so print one set as a trial fit first', fw: { yes: 'Pybricks firmware', no: 'LEGO firmware' }, edu: 'Education version (yellow hub)', home: 'Home version (teal hub)',
    wire: 'Wiring', first: 'First run', ex: 'Examples and library', exNav: 'Examples', val: 'Values', cmd: 'Commands', more: 'Full guide', other: 'More details',
    play: 'Try it in the browser, no wiring needed', full: 'See the full guide', fullOf: (s) => `See the full ${s} guide`, dl: 'Download', open: 'Open', see: 'View code',
    exAll: 'See every example with its code', valAll: 'See how to read each value in code', cmdAll: 'See how to send each command', moreEx: (n) => `${n} more examples and notes`, moreVal: (n) => `${n} more values`, moreCmd: (n) => `${n} more commands`, files: (n) => `${n} other files`,
    fix: 'No response after plugging in?', fixText: (n) => `Go through the ${n} checks first. Still stuck? Send the report form and we reply within 3 business days`, faq: (t) => (t ? `See “${t}”` : 'See the checks'), repair: 'Report a problem',
    noWire: 'The wiring is in the full guide', noFirst: 'The setup steps are in the full guide', noEx: 'There is no full example program for this software yet', noVal: 'The values are in the full guide', noCmd: 'There are no commands for this combination at the moment', waysCmd: 'The commands are in the full guide', camSpike: 'This way of reading cannot send commands. Use the Pybricks library, or pick the mode in the MODE menu on the camera', camCmd: 'This hub cannot send commands. Pick the camera mode in the MODE menu on the camera',
    ev3: 'The EV3 gives a scaled value, see the code for the formula', buy: 'Haven’t bought it yet?', order: (n, e) => `Order “${n}, ${e}” for this setup`, state: { ok: '', ask: '. Please ask us before you order', unverified: '. Not tested on hardware yet, please ask us before you order', testing: '. This edition is in testing', coming: '. This edition is coming soon' },
    quote: 'Order or ask', intro: 'Product page and specs', center: 'Download centre', zip: 'Everything in one ZIP', lib: 'Library', colon: ': ', sep: ', ',
  },
};
export const EDITION = {
  zh: { spike: 'SPIKE 版', ev3: 'EV3 版', arduino: '通用 I2C 版', mblock: 'MakeBlock 版', matrix: 'MATRIX 版', microbit: '通用 I2C 版' },
  en: { spike: 'SPIKE edition', ev3: 'EV3 edition', arduino: 'Universal I2C edition', mblock: 'MakeBlock edition', matrix: 'MATRIX edition', microbit: 'Universal I2C edition' },
};
// 神攝手 × SPIKE 的四種讀法，順序跟 CAM_COLS 的四欄一樣；名稱用產品頁那張表的欄名
const UNICAM_SPIKE = ['pybricks', 'official', 'ri', 'pyblk'];
const UNICAM_MX = { zh: [['mvision', 'MATRIXblock 積木'], ['arduino', 'Arduino 函式庫']], en: [['mvision', 'MATRIXblock blocks'], ['arduino', 'Arduino library']] };
// 產品頁「各上位機給幾色」表：這個主機看哪幾欄（從 0 起算，不含第一欄）。mBlock 走同一套 I2C 值編號
const CAM_COLS = { spike: [0, 1, 2, 3], ev3: [4], matrix: [5], arduino: [6], microbit: [6], mblock: [6] };

// ---------------------------------------------------------------- 從建好的 HTML 抽內容
// 符合開頭標籤的元素（只取最外層，照標籤數到對應的結尾）
export function elements(html, open) {
  const out = [], re = new RegExp(open.source, 'g');
  for (let m; (m = re.exec(html));) {
    const tag = m[0].match(/^<(\w+)/)[1], t = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
    t.lastIndex = m.index;
    let d = 0, x;
    while ((x = t.exec(html))) { d += x[0][1] === '/' ? -1 : 1; if (!d) break; }
    const end = x ? x.index + x[0].length : html.length;
    out.push(html.slice(m.index, end));
    re.lastIndex = end;
  }
  return out;
}
const inner = (el) => el.replace(/^<[^>]+>/, '').replace(/<\/\w+>\s*$/, '');
const text = (s) => plainText(s || '').trim();
const ROW = /<details class="row"[^>]*>/;
function row(el) {
  const sum = (el.match(/<summary>([\s\S]*?)<\/summary>/) || ['', ''])[1], h = sum.match(/<h([2-4])\b([^>]*)>([\s\S]*?)<\/h\1>/) || [];
  return {
    id: (String(h[2]).match(/\bid="([^"]+)"/) || [])[1] || '', no: (sum.match(/<span class="no">(\d+)<\/span>/) || [])[1] || '',
    title: text(String(h[3] || '').replace(/<small>[\s\S]*?<\/small>/, '')), d: (sum.match(/<span class="d[^"]*">([\s\S]*?)<\/span>(?=$|<)/) || [])[1] || '',
    body: inner(elements(el, /<div class="row-b">/)[0] || '<div></div>'),
  };
}
const rows = (html) => elements(html || '', ROW).map(row);
// 標題切段：[{ id, title, body }]。收成一列的（details.row）也算一段
function sections(html) {
  const out = [], keep = [];
  let flat = (html || '').replace(/<\/?section\b[^>]*>/g, '');
  for (const el of elements(flat, ROW)) flat = flat.replace(el, () => `<!--row ${keep.push(el) - 1}-->`);
  for (const c of flat.split(/(?=<!--row \d+-->|<h[23] id=)/)) {
    const k = c.match(/^<!--row (\d+)-->/);
    if (k) { const r = row(keep[k[1]]); if (r.title) out.push(r); continue; }
    const m = c.match(/^<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>([\s\S]*)$/);
    if (m) out.push({ id: m[2], no: '', title: text(m[3].replace(/<small>[\s\S]*?<\/small>/, '')), d: '', body: m[4] });
  }
  return out;
}
const without = (html, open) => elements(html, open).reduce((h, el) => h.replace(el, () => ''), html); // 拿掉符合的元素
const firstList = (html) => elements(html, /<ol\b[^>]*>/)[0] || elements(html, /<ul\b[^>]*>/)[0] || '';
const items = (list) => elements(inner(list), /<li\b[^>]*>/).map(inner);
const anchors = (html) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({ href: (m[1].match(/\bhref="([^"]+)"/) || [])[1] || '', t: text(m[2]) }));
const isFile = (u) => /^\/(?:examples|downloads)\/.+\.\w+$/.test(u);
const isLib = (f) => /(?:^|\/)MBC_[^/]*\.py$|_Lib[^/]*\.\w+$/i.test(decodeURIComponent(f));
const fileName = (u) => decodeURIComponent(u.split('/').pop());
function table(html) {
  const t = elements(html || '', /<table\b[^>]*>/)[0];
  if (!t) return null;
  const tr = elements(t, /<tr\b[^>]*>/).map((r) => elements(r, /<t[hd]\b[^>]*>/).map(inner));
  return { head: tr[0].map(text), rows: tr.slice(1) };
}
// 一句話：到第一個句號或分號，長的補充說明留在細節頁
const short = (s, lang) => {
  const t = text(s).replace(/\s*[（(]= ?v1[^）)]*[）)]/g, ''), m = lang === 'en' ? t.match(/^[\s\S]*?(?=; |\. (?=[A-Z])|$)/) : t.match(/^[^；。]*/);
  return (m ? m[0] : t).replace(/[。.：:]$/, '').trim();
};

const RE = {
  wire: /^(接線|怎麼接|要買哪個版本|Wiring|How to connect|Connect|Which edition)/i, faq: /^(常見問題|其他問題|下載|FAQ|More questions|Downloads|Frequently)/i,
  need: /^(你需要|What you need)/i, downloads: /^(下載|Downloads)/i, edition: /^(要買哪個版本|Which edition)/i,
  known: /^(要買哪個版本|怎麼接|選你用的軟體|其他資料|Which edition|Wiring|How to connect|How it connects|Pick your software|Choose your software|More)$/i,
};

export function createHostPage({ ui, GI, raw, swHref, learnLinks, plainWords, escAttr, quoteButton }) {
  const pre = (lang) => (lang === 'en' ? '/en' : '');
  const md = (lang, rel) => raw.get(`${lang === 'en' ? 'en/' : ''}sensors/${rel}`);

  // 範例：一個範例一列。編號的是教學範例，其他有檔案可以下載的（綜合示範、命令範例）排後面
  function examples(html, url) {
    const list = [], rest = [];
    const walk = (h) => { for (const el of elements(h, ROW)) { const r = row(el); if (!r.no && /<span class="no">/.test(r.body) && elements(r.body, ROW).length) walk(r.body); else (r.no ? list : rest).push(r); } };
    walk(html || '');
    const one = (r) => {
      const seen = new Set(), dl = [];
      for (const a of anchors(r.body)) if (isFile(a.href) && !seen.has(a.href)) { seen.add(a.href); dl.push(a); }
      const files = dl.filter((a) => !isLib(a.href));
      return { ...r, url: `${url}#${r.id}`, dl: files.slice(0, 4) };
    };
    return { list: list.map(one), rest: rest.filter((r) => !/^(?:常見問題|FAQ|接線|Wiring|範例總覽|All Examples|Examples at a Glance)/i.test(r.title)).map(one) };
  }
  // 軟體頁的「下載」清單：[{ href, t }]，不含下載中心
  const fileList = (html) => { const s = sections(html).find((x) => RE.downloads.test(x.title)); return s ? anchors(s.body).filter((a) => !/\/downloads\.html$/.test(a.href)) : []; };
  function values(html, url, k, lang) {
    const out = [];
    for (const el of elements(html || '', /<section id="[^"]+" class="ref-item[^"]*">/)) {
      const r = row(el), id = el.match(/id="([^"]+)"/)[1], key = text((el.match(/<small>([\s\S]*?)<\/small>/) || [])[1] || '');
      const mean = (el.match(/<p class="mean">([\s\S]*?)<\/p>/) || [])[1] || '', rg = text(r.d), scaled = /換算值|scaled value/.test(rg);
      const plain = ((plainWords[k] || {}).values || {})[key];
      out.push({ t: r.title, url: `${url}#${id}`, r: rg.replace(/\s*[（(][\s\S]*$/, '').replace(/~/g, lang === 'en' ? '~' : '～').replace(/(^|[～~])-(\d)/g, '$1−$2').replace(lang === 'en' ? /\s*(?:[\u4e00-\u9fff]+|channels|times)$/ : /$^/, '').trim(), d: `${plain ? plain[lang] : short(mean, lang)}${scaled ? (lang === 'en' ? `. ${T.en.ev3}` : `。${T.zh.ev3}`) : ''}` });
    }
    if (out.length) return out;
    // 函式庫的頁面（MATRIX Arduino）：函式｜範圍｜說明 的表
    for (const s of sections(html)) {
      const t = table(s.body);
      if (!t || t.head.length < 3) continue;
      const rg = t.head.findIndex((x) => /^(範圍|Range)$/i.test(x)), d = t.head.length - 1, fn = t.head.findIndex((x) => /^(函式|Function)/i.test(x));
      for (const c of t.rows) out.push({ t: text(c[0]), code: fn === 0, url: `${url}#${s.id}`, r: rg > -1 ? text(c[rg]).replace(/ ?~ ?/g, lang === 'en' ? '~' : '～').replace(/(^|[～~])-(\d)/g, '$1−$2') : '', d: `${fn > 0 ? c[fn] + ' ' : ''}${c[d]}`, html: true });
    }
    return out;
  }
  function commands(html, url, k, lang) {
    const out = [];
    for (const el of elements(html || '', /<section id="[^"]+" class="ref-item[^"]*">/)) {
      const r = row(el), id = el.match(/id="([^"]+)"/)[1], key = text((el.match(/<small>([\s\S]*?)<\/small>/) || [])[1] || ''), hex = id.match(/c(e[0-9a-f]|f[0-9a-f])$/i);
      const src = elements(r.body, /<pre\b[^>]*>/).map((p) => p.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')).join('\n');
      const line = hex && src.split('\n').find((l) => new RegExp(`\\(\\s*0x${hex[1]}\\b`, 'i').test(l) && !/^\s*(?:def|void|bool)\b/.test(l));
      const code = line ? (line.match(/[\w.]+\(\s*0x[^)]*\)/) || [''])[0] : '', plain = ((plainWords[k] || {}).commands || {})[key];
      out.push({ t: r.title, url: `${url}#${id}`, d: plain ? plain[lang] : short((r.body.match(/<p>([\s\S]*?)<\/p>/) || [])[1] || r.d, lang), code });
    }
    if (out.length) return { list: out, note: '' };
    for (const m of (html || '').matchAll(/<h3 id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) out.push({ t: text(m[2].replace(/<small>[\s\S]*?<\/small>/, '')), url: `${url}#${m[1]}`, d: short(m[3], lang), code: text((m[2].match(/<small>([\s\S]*?)<\/small>/) || [])[1] || '') });
    // 手寫的命令表（測距者 8 路 × Arduino）：命令｜參數｜會做什麼
    if (!out.length) for (const x of elements(html || '', /<table\b[^>]*>/).map((e) => table(e))) {
      const does = x.head.findIndex((c) => /^(會做什麼|What it does)/i.test(c));
      if (!/^(命令|Command)$/i.test(x.head[0]) || does < 0) continue;
      for (const c of x.rows) { const hex = text((c[0].match(/<code>([\s\S]*?)<\/code>/) || [])[1]); out.push({ t: text(c[0]).replace(hex, '').trim(), url, d: c[does], code: hex }); }
    }
    return { list: out, note: out.length ? '' : (without(html || '', /<(?:details|blockquote)\b[^>]*>/).match(/<p>[\s\S]*?<\/p>/) || [''])[0] };
  }

  // 一種軟體要放的東西
  function fromSoftware(k, h, sw, lang) {
    const p = md(lang, `${k}/${h}/${sw}.md`), base = swHref(lang, k, h, sw), part = (x) => base.replace(/\.html$/, `-${x}.html`);
    const secs = sections(p.parts['']), wires = secs.filter((s) => s.no && /^(接線|Wiring)/i.test(s.title)), wire = wires[0] || secs.find((s) => RE.wire.test(s.title));
    const steps = secs.filter((s) => s.no && s !== wire && !wires.includes(s) && !RE.faq.test(s.title) && !RE.need.test(s.title)).map((s) => ({ t: s.title, html: firstList(s.body) || (s.body.match(/<p>[\s\S]*?<\/p>/) || [''])[0], btn: (s.body.match(/<p class="dl-btns">[\s\S]*?<\/p>/) || [''])[0] }));
    const files = fileList(p.parts['']), cmd = commands(p.parts.commands, part('commands'), k, lang);
    return {
      url: base, wire: wires.length > 1 && wires.every((s) => firstList(s.body)) ? `<ol>${wires.map((s) => inner(firstList(s.body))).join('')}</ol>` : wire ? elements(wire.body, /<table\b[^>]*>/).join('') + firstList(wire.body) || wire.body : '', steps, ex: examples(p.parts.examples, part('examples')), exUrl: part('examples'),
      val: values(p.parts.values, part('values'), k, lang), valUrl: part('values'), cmd: cmd.list, cmdNote: cmd.note, cmdUrl: part('commands'), files,
      // 沒有讀值表的產品（EXP6）：寫法在範例頁的「更多寫法和說明」
      ways: p.parts.values ? '' : ((m) => (m ? `${part('examples')}#${m[1]}` : base))(String(p.parts.examples).match(/id="(更多寫法|more-ways)"/)),
    };
  }
  // 神攝手：每個主機一份說明（MATRIX 兩份），範例另外一頁
  function fromCamera(h, sw, lang, col = 0) {
    const host = md(lang, `unicam/${h}/index.md`), page = sw ? md(lang, `unicam/matrix/${sw}.md`) : host, exPage = sw === 'arduino' ? page : md(lang, `unicam/${h}-examples.md`);
    const url = sw ? `${pre(lang)}/sensors/unicam/matrix/${sw}.html` : '', exUrl = sw === 'arduino' ? url : `${pre(lang)}/sensors/unicam/${h}-examples.html`;
    const secs = sections(page.html), exSecs = exPage ? sections(exPage.html) : [];
    const wire = secs.find((s) => /^(接線|怎麼接|Wiring|How to connect)/i.test(s.title)) || secs.find((s) => RE.wire.test(s.title)), steps = [];
    // 安裝（一段一步）、在相機上教色和切模式（一項一步）
    for (const s of secs) if (/^(安裝擴展|安裝 Arduino|放進函式庫|Install|Add the library|Put the library)/i.test(s.title) && firstList(s.body)) steps.push({ t: s.title, html: firstList(s.body), btn: '' });
    const before = exSecs.find((s) => /(開始之前|先在相機上做|Before you start|on the camera first)/i.test(s.title) && /<ol/.test(s.body));
    for (const li of before ? items(firstList(before.body)) : []) {
      const m = li.match(/^(?:<p>)?\s*<strong>([\s\S]*?)<\/strong>\s*[：:]?\s*([\s\S]*)$/);
      if (m) steps.push({ t: text(m[1]).replace(/[：:.]$/, ''), html: `<p>${m[2].replace(/<\/p>\s*$/, '')}</p>`, btn: '' });
    }
    // 這個主機的說明沒寫教色和切模式：用產品頁「在相機上設定」的那兩項，每種主機都一樣
    if (!steps.length) {
      const cam = sections(md(lang, 'unicam/index.md').html).find((s) => /^(在相機上設定|Setting it up on the camera|Set(?:tings|up)? .*camera|On the camera)/i.test(s.title));
      for (const li of cam ? items(firstList(cam.body)).slice(1, 3) : []) { const m = li.match(/^(?:<p>)?\s*<strong>([\s\S]*?)<\/strong>\s*[：:]?\s*([\s\S]*)$/); if (m) steps.push({ t: text(m[1]).replace(/[：:.]$/, ''), html: `<p>${m[2].replace(/<\/p>\s*$/, '')}</p>`, btn: '' }); }
    }
    // 讀值：產品頁的「各上位機給幾色」表，只留這個主機的欄位；MATRIX 的 Arduino 函式庫用它自己的函式表
    let val = [], colName = '';
    if (sw === 'arduino') val = values(page.html, url, 'unicam', lang);
    else {
      const t = elements(md(lang, 'unicam/index.md').html, /<table\b[^>]*>/).map((x) => table(x)).find((x) => x && x.rows.some((r) => r.some((c) => /reference\.html#i2c-/.test(c))));
      if (!t) throw new Error('unicam/index.md 找不到「各上位機給幾色」表');
      const i = CAM_COLS[h][col] + 1;
      colName = t.head[i];
      val = t.rows.map((c) => { const a = anchors(c[i])[0]; return { t: text(c[0]), url: a.href, r: a.t, d: '' }; });
    }
    // 命令：說明頁的命令表（micro:bit 跟 Arduino 用同一套 I2C 命令）
    const src = h === 'microbit' ? md(lang, 'unicam/arduino/index.md') : col ? { html: '' } : page, cmd = []; // SPIKE 只有 Pybricks 函式庫送得了命令
    for (const x of elements(src.html, /<table\b[^>]*>/).map((e) => table(e))) {
      // mBlock 的積木一覽：沒有傳回值的積木就是命令
      const blk = x.head.findIndex((c) => /^(積木|Block)$/i.test(c)), ret = x.head.findIndex((c) => /^(傳回|Returns)$/i.test(c));
      if (blk === 0 && ret === 1) { for (const c of x.rows) if (/^[—–-]$/.test(text(c[1]))) cmd.push({ t: text(c[0]).replace(/^.*?[］\]]\s*/, ''), code: '', d: c[c.length - 1], html: true, url: '' }); continue; }
      const a = x.head.findIndex((c) => /^(命令|Command)$/i.test(c)), b = x.head.findIndex((c) => /^(寫法|Code|Call|How to write it|Syntax)$/i.test(c));
      if (a < 0) continue;
      for (const c of x.rows) cmd.push({ t: text(c[b > -1 ? b : a]), mono: true, code: b > -1 ? text(c[a]) : '', d: c[c.length - 1], html: true, url: h === 'microbit' ? `${pre(lang)}/sensors/unicam/arduino/` : '' });
    }
    return {
      url, wire: wire ? wire.body : '', steps, ex: examples(exPage ? exPage.html : '', exUrl), exUrl, val, valUrl: sw === 'arduino' ? url : `${pre(lang)}/sensors/unicam/reference.html`, cmd, colName, cmdNote: cmd.length ? '' : `<p>${h === 'spike' ? T[lang].camSpike : T[lang].camCmd}</p>`, cmdUrl: '',
      files: [...new Map((exPage ? anchors(exPage.html) : []).concat(anchors(page.html)).filter((a) => /^\/(?:downloads\/.*\.(?:zip|mext)|examples\/unicam\/.*(?:\.zip|\/MBC_UniCam[^/]*\.py))$/.test(a.href)).map((a) => [a.href, a])).values()], full: sw ? '' : host.html,
    };
  }

  const go = (href, label) => `<a class="hp-go" href="${href}">${label}${ui.ico('right')}</a>`;
  const dlBtn = (a, L) => `<a class="ubtn" href="${a.href}"${isFile(a.href) ? ' download' : ' target="_blank" rel="noopener"'} aria-label="${escAttr(`${isFile(a.href) ? L.dl : L.open} ${a.label || a.t}`)}">${ui.ico(isFile(a.href) ? 'file' : 'right')}<span>${isFile(a.href) ? L.dl : L.open}</span></a>`;

  function pieces(d, lang, name) {
    const L = T[lang];
    const wire = d.wire ? `<div class="hp-txt dt">${d.wire}</div>` : `<p class="hp-none">${L.noWire}${d.url ? go(d.url, L.full) : ''}</p>`;
    const first = (d.steps.length ? `<div class="hp-steps n${Math.min(d.steps.length, 6)}">${d.steps.map((s, i) => `<details open><summary><b>${i + 1}</b><h3>${s.t}</h3></summary><div class="hp-txt dt">${s.html}${s.btn}</div></details>`).join('')}</div>` : `<p class="hp-none">${L.noFirst}</p>`) +
      `<p class="hp-l">${d.url ? go(d.url, name ? L.fullOf(name) : L.full) : d.full ? go('#more', L.full) : ''}</p>`;
    // 函式庫先下載；其他檔案（打包、積木檔）收成一列
    const main = d.files.filter((a) => !/_block\.py$/i.test(a.href)), pin = main.slice(0, 2), others = d.files.filter((a) => !pin.includes(a));
    const label = (a) => { if (!isFile(a.href)) return [a.t, '']; const f = fileName(a.href); if (/\.(?:llsp3|lms)$/i.test(f)) return [/\.lms$/i.test(f) ? L.home : L.edu, f]; const t = a.t.replace(f, '').trim().replace(/\s*[（(][^）)]*$/, '').replace(/^[（(]([\s\S]*)[)）]$/, '$1').replace(/^(?:下載|Download)$/i, '') || (/\.zip$/i.test(f) ? L.zip : isLib(a.href) || /\/MBC_UniCam[^/]*\.py$/.test(a.href) ? L.lib : ''); return t ? [t, f] : /\.zip$/i.test(f) ? [L.zip, f] : [f, '']; };
    const file = (a) => { const [t, s] = label(a); return `<li><div><h3>${t}</h3>${s ? `<p>${s}</p>` : ''}</div>${dlBtn({ ...a, label: t }, L)}</li>`; };
    const exRow = (e) => `<li><span class="n">${e.no}</span><div><h3><a href="${e.url}">${e.title}</a></h3>${e.d ? `<p>${e.d}</p>` : ''}${e.dl.length > 1 ? `<p class="alt">${e.dl.slice(1).map((a) => `<a class="link" href="${a.href}" download>${/\.lms$/i.test(a.href) ? `${L.home} ` : ''}${a.t}</a>`).join('')}</p>` : ''}</div>${e.dl.length ? dlBtn({ ...e.dl[0], label: e.title }, L) : `<a class="ubtn ghost" href="${e.url}" aria-label="${escAttr(`${L.see} ${e.title}`)}">${ui.ico('right')}<span>${L.see}</span></a>`}</li>`;
    const exs = d.ex.list.length ? d.ex.list : d.ex.rest, show = exs.slice(0, 6), hide = exs.slice(6).concat(d.ex.list.length ? d.ex.rest : []);
    const ex = (pin.length ? `<ul class="hp-ex pin">${pin.map(file).join('')}</ul>` : '') +
      (show.length ? `<ul class="hp-ex">${show.map(exRow).join('')}</ul>` : `<p class="hp-none">${L.noEx}</p>`) +
      (hide.length ? `<details class="hp-more"><summary>${L.moreEx(hide.length)}${ui.ico('chev')}</summary><ul class="hp-ex">${hide.map(exRow).join('')}</ul></details>` : '') +
      (others.length ? `<details class="hp-more"><summary>${L.files(others.length)}${ui.ico('chev')}</summary><ul class="hp-ex">${others.map(file).join('')}</ul></details>` : '') +
      (d.exUrl && (show.length || d.ex.rest.length) ? `<p class="hp-l">${go(d.exUrl, L.exAll)}</p>` : '');
    const vRow = (v) => `<li><h3><a href="${v.url}">${v.code ? `<code>${v.t}</code>` : v.t}</a></h3><b>${v.r}</b><p>${v.d}</p></li>`;
    const cut = (a) => (a.length > 8 ? 6 : 8); // 超過 8 個只先列 6 個，其他收起來
    const cRow = (c) => `<li><h3>${((t) => (c.url ? `<a href="${c.url}">${t}</a>` : t))(c.mono ? `<code>${c.t}</code>` : c.t)}</h3><p>${c.d}</p>${c.code ? `<code>${escAttr(c.code)}</code>` : ''}</li>`;
    const val = d.val.length ? `<ul class="hp-vt${d.val.every((v) => !v.d) ? ' nod' : ''}">${d.val.slice(0, cut(d.val)).map(vRow).join('')}</ul>${d.val.length > cut(d.val) ? `<details class="hp-more"><summary>${L.moreVal(d.val.length - cut(d.val))}${ui.ico('chev')}</summary><ul class="hp-vt${d.val.every((v) => !v.d) ? ' nod' : ''}">${d.val.slice(cut(d.val)).map(vRow).join('')}</ul></details>` : ''}<p class="hp-l">${go(d.valUrl, L.valAll)}</p>` : `<p class="hp-none">${L.noVal}${go(d.ways || d.url || '#more', L.full)}</p>`;
    const cmd = d.cmd.length ? `<ul class="hp-vt c">${d.cmd.slice(0, cut(d.cmd)).map(cRow).join('')}</ul>${d.cmd.length > cut(d.cmd) ? `<details class="hp-more"><summary>${L.moreCmd(d.cmd.length - cut(d.cmd))}${ui.ico('chev')}</summary><ul class="hp-vt c">${d.cmd.slice(cut(d.cmd)).map(cRow).join('')}</ul></details>` : ''}${d.cmdUrl ? `<p class="hp-l">${go(d.cmdUrl, L.cmdAll)}</p>` : ''}` : `<div class="hp-none">${d.ways ? `<p>${L.waysCmd}</p>${go(d.ways, L.full)}` : d.cmdNote || `<p>${L.noCmd}</p>`}</div>`;
    return { wire, first, ex, val, cmd };
  }

  const data = (k, h, lang) => (GI.products[k]
    ? GI.products[k].hosts.find((x) => x.id === h).sws.map((s) => { const x = GI.hosts.find((y) => y.id === h).software.find((y) => y.id === s); return { id: s, name: x.name[lang] || x.name.zh, play: learnLinks(lang, k, h, s), ...fromSoftware(k, h, s, lang) }; })
    : h === 'matrix' ? UNICAM_MX[lang].map(([s, n]) => ({ id: s, name: n, play: s === 'mvision' ? learnLinks(lang, k, h, s) : [], ...fromCamera(h, s, lang) }))
    : h === 'spike' ? UNICAM_SPIKE.map((id, i) => { const c = fromCamera(h, '', lang, i); return { id, name: c.colName, play: learnLinks(lang, k, h, null), ...c }; })
    : [{ id: 'guide', name: '', play: learnLinks(lang, k, h, null), ...fromCamera(h, '', lang) }]);
  const description = (k, h, lang) => T[lang].desc(ui.nameOf(k, lang), ui.hostName(h, lang), data(k, h, lang).map((s) => s.name).filter(Boolean).join(T[lang].sep));

  function render(k, h, lang, hostHtml) {
    const L = T[lang], name = ui.nameOf(k, lang), hn = ui.hostName(h, lang), sws = data(k, h, lang), many = sws.length > 1, P = pre(lang);
    const def = (sws.find((s) => s.id === 'official') || sws[0]).id, st = ui.stateOf(k, h);
    const body = hostHtml.replace(/<h1[\s\S]*?<\/h1>(?:<nav class="breadcrumbs"[\s\S]*?<\/nav>)?/, '').replace(/<nav class="gsw[\s\S]*?<\/nav>/, ''), i = body.search(/<h2 id=|<details class="row"/), intro = i < 0 ? body : body.slice(0, i);
    const hs = sections(body), ed = hs.find((s) => RE.edition.test(s.title)), introP = (without(intro, /<(?:details|blockquote)\b[^>]*>/).match(/<p>[\s\S]*?<\/p>/) || [''])[0];
    const lead = ed ? ed.body.replace(/<figure[\s\S]*?<\/figure>/g, '') : introP.replace(/(?:這一頁|This page)[\s\S]*(?=<\/p>)/, '');
    const notice = k === 'unicam' ? '' : elements(intro, /<blockquote class="callout[^"]*">/).join('');
    const fig = (body.match(/<figure class="ref-fig"><img src="\/images\/figures\/[^"]*wiring-[\s\S]*?<\/figure>/) || [''])[0];
    // 平台頁原本就有、上面沒放到的段落（例如 MATRIX 兩種用法差在哪、函式庫下載）
    const extra = k === 'unicam' && h !== 'matrix' ? '' : hs.filter((s) => s !== ed && !RE.known.test(s.title)).map((s) => `<details class="row"><summary><h3 id="${s.id}">${s.title}</h3></summary><div class="row-b">${s.body}</div></details>`).join('');
    const swSec = hs.find((s) => /^(選你用的軟體|Pick your software|Choose your software)/i.test(s.title)), swNote = swSec ? without(without(swSec.body, /<div class="(?:pick-grid|learn-box)[^"]*">/), /<p>(?=\s*<a class="btn-download)/).replace(/<!--[\s\S]*?-->/g, '').trim() : '';
    const ids = [...new Set([...hostHtml.matchAll(/<h[12] id="([^"]+)"/g)].map((m) => m[1]))].filter((x) => !extra.includes(`id="${x}"`) && !(sws[0].full && body.includes(`id="${x}"`)));
    const ps = sws.map((s) => [s, pieces(s, lang, s.name)]);
    // MATRIX：「這包函式庫不能跟通用 I2C 版混用」只跟 Arduino 函式庫有關
    if (swNote) for (const [s, p] of ps) if (s.id === 'arduino') p.ex = `<div class="hp-txt hp-swnote dt">${swNote}</div>${p.ex}`;
    const block = (key) => {
      const same = ps.every(([, p]) => p[key] === ps[0][1][key]);
      return !many || same ? ps[0][1][key] : ps.map(([s, p]) => `<div class="hp-pane${s.id === def ? ' on' : ''}" data-pane="${s.id}"><h3 class="hp-swn">${s.name}</h3>${p[key]}</div>`).join('');
    };
    const one = ps.every(([s]) => JSON.stringify(s.play) === JSON.stringify(ps[0][0].play));
    const play = (one ? ps.slice(0, 1) : ps).map(([s]) => (s.play.length ? `<p class="hp-play${many && !one ? ` hp-pane${s.id === def ? ' on' : ''}" data-pane="${s.id}` : ''}"><b>${L.play}</b>${s.play.map(([u, n]) => `<a class="link" href="${u}">${n}</a>`).join('')}</p>` : '')).join('');
    const sec = (id, cls, title, html, right = '') => `<section class="hp-s${cls}" id="${id}"><div class="wrap"><div class="hp-h"><h2>${title}</h2>${right}</div>${html}</div></section>`;
    // 教學頁的人最常卡在這裡：連到這款產品的常見問題和報修表單
    const help = `<div class="hp-fix" id="fix"><div><h3>${L.fix}</h3><p>${L.fixText(name)}</p></div><p class="bt"><a class="ubtn ghost" href="${ui.fixHref(k, lang)}">${L.faq(ui.fixTitle(k, lang))}</a><a class="ubtn ghost" href="${P}/support.html#repair">${L.repair}</a></p></div>`;
    // 裝到車上：site-ui.json 的 mount，外殼連到產品頁的下載段落
    const mount = () => {
      const li = (ui.mount[k] || []).filter((m) => !m.hosts || m.hosts.includes(h)).map((m) => {
        if (!m.case) return m[lang];
        const c = sections(md(lang, `${k}/index.md`).html).find((s) => /3D.*(?:外殼|enclosure)/i.test(s.title));
        if (!c) throw new Error(`${k}/index.md 找不到 3D 外殼那一段，site-ui.json 的 mount 不能寫 case`);
        return L.caseText(`${P}/sensors/${k}/#${c.id}`) + (m.trial ? L.trial : '');
      });
      return li.length ? `<div class="hp-mount" id="mount"><h3>${L.mount}</h3><ul>${li.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : '';
    };
    // 神攝手的說明寫「相機不用換韌體」，小字要講清楚是主機
    const fw = (id) => (h === 'spike' && ui.D.firmware[id] ? `<span class="fw">${((k === 'unicam' && L.fwCam) || L.fw)[ui.D.firmware[id]]}</span>` : '');
    const full = sws[0].full ? body.replace(/<!-- [\s\S]*? -->/g, '') : '';
    return `<div class="hp" id="hp" data-p="${k}" data-h="${h}" data-def="${def}">${ids.map((x) => `<span class="at" id="${x}"></span>`).join('')}` +
      `<nav class="hp-bar" aria-label="${L.bar}"><div class="wrap"><a class="hp-re" href="${P}/learn/#${k}"><small>${L.host}</small><b>${hn}</b><span>${L.change}</span></a><i></i><a class="hp-re" href="${P}/learn/#${h}"><small>${L.product}</small><b>${ui.nb(lang, name)}</b><span>${L.change}</span></a>` +
      (many ? `<i></i><div class="hp-sw"><small>${L.sw}</small><div role="group" aria-label="${L.pickSw}">${sws.map((s) => `<a href="${s.url || `?sw=${s.id}`}" data-sw="${s.id}"${s.id === def ? ' aria-current="true"' : ''}>${s.name}${fw(s.id)}</a>`).join('')}</div></div>` : '') + `</div></nav>` +
      `<div class="wrap hp-top"><div><h1>${L.on(ui.nb(lang, name), hn)}</h1>${ui.stateTag(st, lang)}<div class="hp-lead">${lead}</div><nav class="hp-nav" aria-label="${L.jump}"><a href="#wire">${L.wire}</a><a href="#ex">${L.exNav}</a><a href="#val">${L.val}</a><a href="#cmd">${L.cmd}</a></nav></div><div class="hp-pic"><img src="/images/home/p-${k}.webp" alt="${escAttr(name)}" width="800" height="600" fetchpriority="high"></div></div>` +
      (notice ? `<div class="wrap hp-note dt">${notice}</div>` : '') +
      sec('wire', ' g', L.wire, (fig ? `<div class="hp-wr">${fig}<div>${block('wire')}</div></div>` : block('wire')) + mount()) +
      sec('first', '', L.first, (play ? `<div class="hp-plays">${play}</div>` : '') + block('first') + help) +
      sec('ex', ' g', L.ex, block('ex')) + sec('val', '', L.val, block('val')) + sec('cmd', ' g', L.cmd, block('cmd')) +
      (full ? sec('more', '', L.more, `<div class="hp-full dt">${full}</div>`) : extra ? sec('more', '', L.other, `<div class="hp-full dt">${extra}</div>`) : '') +
      `<div class="wrap"><div class="hp-buy"><p><b>${L.buy}</b> ${L.order(name, EDITION[lang][h])}${L.state[st]}</p>${quoteButton(lang, L.quote)}</div><p class="hp-links"><a class="link" href="${P}/sensors/${k}/">${name}${lang === 'en' ? ': ' : ''}${L.intro}</a><a class="link" href="${P}/downloads.html">${L.center}</a></p></div>` +
      `<script>(function(d){if(matchMedia('(max-width:860px)').matches)d.querySelectorAll('.hp-steps').forEach(function(g){[].slice.call(g.children,1).forEach(function(x){x.open=false})})})(document)</script></div>`;
  }
  // 互動教學頁的「還沒有這款」用：這台主機要訂哪個版本
  const orderLine = (lang, k, h) => `${lang === 'en' ? `For ${ui.hostName(h, lang)}, order the ${EDITION.en[h]}` : `接 ${ui.hostName(h, lang)} 要訂${EDITION.zh[h].replace(/^(?=[A-Z])/, ' ')}`}${T[lang].state[ui.stateOf(k, h)] || ''}`;
  return { render, description, data, orderLine };
}
