// Static site builder for mbc-pro-sensors.github.io
//
// Renders every Markdown page into its own HTML file (same look as the former
// Docsify site) so search engines can index each product / tutorial page.
//
//   README.md                 -> /
//   en/README.md              -> /en/
//   sensors/line8/index.md    -> /sensors/line8/
//   sensors/line8/foo.md      -> /sensors/line8/foo.html
//
// Usage:  cd _build && npm ci && node build.mjs      (output: ../_site)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { stripHidden } from './site-flags.mjs';
import { createUi } from './site-ui.mjs';
import { createHostPage, EDITION } from './host-page.mjs';
import { createProductPage } from './product-page.mjs';
import { tables, files, codes, refItems, foldBy, foldPage, foldExamples, testedNotes, longNotes, plain, splitParts, dropFirstH2, tidyValues, PARTS, PART_NAME, plainText, levels } from './tidy.mjs';
import { learnPage } from './learn.mjs';
import { createMoved } from './moved.mjs';
import { createImgSizes } from './img-sizes.mjs';

const require = createRequire(import.meta.url);
const marked = require('marked'); // v1.2.9 — same version Docsify 4.13 bundles
const Prism = require('prismjs');
require('prismjs/components/prism-python');
require('prismjs/components/prism-c');
require('prismjs/components/prism-cpp');
require('prismjs/components/prism-typescript'); // micro:bit MakeCode 片段
require('prismjs/components/prism-basic');      // clev3r 片段

const BUILD = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(BUILD, '..');
const OUT = path.join(ROOT, '_site');
const SITE = 'https://mbc-pro-sensors.github.io';
const DEFAULT_OG = '/images/brand/og-image.jpg';
// Google Analytics (GA4): set gaMeasurementId in _build/site-config.json to enable
const SITE_CONFIG = JSON.parse(fs.readFileSync(path.join(BUILD, 'site-config.json'), 'utf8'));
const GA_ID = (SITE_CONFIG.gaMeasurementId || '').trim();
// gtag.js（181 KB）等頁面載入完就自動載，不跟主圖搶網路和處理器；瀏覽紀錄先排進 dataLayer，載好就送出，不用等使用者點擊
const GA_SNIPPET = GA_ID ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);},0);});</script>` : '';

const git = (args) => execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const tracked = git('-c core.quotepath=off ls-files --cached --others --exclude-standard').split('\n').filter(Boolean);

// ---------------------------------------------------------------- URL mapping
const isPage = (f) => f.endsWith('.md') && (f === 'README.md' || f === 'contact.md' || /^(en\/)?(README|contact|i2c-protocol|makeblock|guide|privacy|terms|competitions|faq|support|where-to-buy|distributors|reference|matrix|microbit|downloads|pybricks-blocks)\.md$/.test(f) || /^(en\/)?(sensors|articles)\//.test(f) || /^(en\/)?learn\/index\.md$/.test(f));
const pages = tracked.filter(isPage);

function urlFor(mdPath) {
  let p = mdPath.replace(/^\/+/, '').replace(/\.md$/, '');
  if (p === '' || p === 'README') return '/';
  if (p === 'en' || p === 'en/' || p === 'en/README') return '/en/';
  if (p.endsWith('/')) return '/' + p;
  if (p === 'index' || p.endsWith('/index')) return '/' + p.slice(0, -'index'.length);
  return '/' + p + '.html';
}

// Map any internal link (Docsify hash route, .md path, relative .md) to a static URL
function mapHref(href, fromFile) {
  let m = href.match(/^#\/(.*)$/);
  let target, frag = '';
  if (m) {
    target = m[1];
  } else if (/^[^:#?]+\.md([?#].*)?$/.test(href)) {
    target = href.startsWith('/') ? href : path.posix.join(path.posix.dirname(fromFile), href);
  } else {
    return null;
  }
  const q = target.search(/[?#]/);
  if (q > -1) {
    const id = target.slice(q).match(/id=([^&]+)/) || target.slice(q).match(/^#(.+)/);
    if (id) frag = '#' + id[1];
    target = target.slice(0, q);
  }
  return urlFor(target) + frag;
}

// ------------------------------------------------------------ Docsify slugify
function makeSlugger() {
  const cache = {};
  return (str) => {
    let slug = str.trim().replace(/[A-Z]+/g, (s) => s.toLowerCase()).replace(/<[^>]+>/g, '')
      .replace(/[ -⁯⸀-⹿\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
      .replace(/\s/g, '-').replace(/-+/g, '-').replace(/^(\d)/, '_$1');
    const count = Object.prototype.hasOwnProperty.call(cache, slug) ? cache[slug] + 1 : 0;
    cache[slug] = count;
    return count ? `${slug}-${count}` : slug;
  };
}

// ------------------------------------------------------------------ Markdown
const CALLOUT_LABEL = {
  zh: { NOTE: '注意', TIP: '提示', IMPORTANT: '重要', WARNING: '警告', CAUTION: '危險' },
  en: { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' },
};

// 「0~255」這種範圍寫法會被當成刪除線；全站沒有用刪除線，所以整個關掉
marked.use({ tokenizer: { del: () => undefined } });

// 這版 marked 遇到「**（…）**：」「為 **-1**（」這種粗體（星號裡外夾著標點、括號、程式碼）不會轉，頁面會露出 **。
// 同一行的 ** 剛好成對時直接寫成 <strong>；程式碼、HTML 註解、<pre>／<script> 裡的不動。
// 「`01`~`0A`」的 ~ 會把後面的反引號一起吃掉，程式碼就反過來，所以緊貼反引號的 ~ 先換成 &#126;
function fixInline(src) {
  let fence = '', skip = '';
  return src.split('\n').map((line) => {
    if (skip) { if (line.includes(skip)) skip = ''; return line; }
    const f = line.match(/^[ >]*(```+|~~~+)/);
    if (fence) { if (f && f[1].startsWith(fence)) fence = ''; return line; }
    if (f) { fence = f[1]; return line; }
    for (const [a, b] of [['<!--', '-->'], ['<pre', '</pre>'], ['<script', '</script>'], ['<style', '</style>']]) { const i = line.lastIndexOf(a); if (i > -1 && !line.includes(b, i)) { skip = b; return line; } }
    if (!/\*\*|~`/.test(line) || /<!--|<pre|<script|<style/.test(line)) return line;
    const codes = [], masked = line.replace(/(`+)(?!`)[\s\S]*?[^`]\1(?!`)|<code[\s\S]*?<\/code>/g, (m) => '\u0001' + (codes.push(m) - 1) + '\u0002');
    const back = (s) => s.replace(/~(?=\u0001)/g, '&#126;').replace(/\u0001(\d+)\u0002/g, (m, n) => codes[n]);
    const parts = masked.split('**');
    if (parts.length % 2 === 0 || /\*\*\*|\\\*/.test(masked) || parts.some((p, i) => i % 2 && (!p || /^\s|\s$/.test(p)))) return back(masked);
    return back(parts.map((p, i) => (i % 2 ? `<strong>${p}</strong>` : p)).join(''));
  }).join('\n');
}
function renderMarkdown(src, file, lang) {
  const slug = makeSlugger();
  const renderer = new marked.Renderer();
  renderer.heading = (text, level) => {
    const id = slug(text);
    return `<h${level} id="${id}"><a href="#${encodeURI(id)}" data-id="${id}" class="anchor"><span>${text}</span></a></h${level}>`;
  };
  renderer.code = (code, info) => {
    const lang = (info || '').trim().split(/\s+/)[0] || 'markup';
    const grammar = Prism.languages[lang] || Prism.languages.markup;
    return `<pre data-lang="${lang}"><code class="lang-${lang}">${Prism.highlight(code, grammar, lang)}</code></pre>`;
  };
  renderer.link = (href, title, text) => {
    const mapped = href && mapHref(href, file);
    const t = title ? ` title="${title}"` : '';
    if (mapped) return `<a href="${mapped}"${t}>${text}</a>`;
    if (/^https?:/.test(href)) return `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>`;
    return `<a href="${href}"${t}>${text}</a>`;
  };
  renderer.image = (href, title, text) =>
    `<img src="${href}" alt="${text || ''}"${title ? ` title="${title}"` : ''}>`;

  // MkDocs-style admonition (!!! success "Title" + one line) -> GitHub-style tip callout
  src = src.replace(/^!!! \w+ "([^"]+)"\r?\n([^\r\n]+)/gm, (all, title, body) => `> [!TIP]\n> **${title}**\n> ${body}`);
  let html = marked(fixInline(src), { renderer, gfm: true });

  // Raw-HTML links inside the Markdown (e.g. product cards on the home page)
  html = html.replace(/href="([^"]+)"/g, (all, href) => {
    const mapped = mapHref(href, file);
    return mapped ? `href="${mapped}"` : all;
  });
  // GitHub-style alerts: > [!NOTE] ...
  html = html.replace(/<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/g, (all, kind) =>
    `<blockquote class="callout callout-${kind.toLowerCase()}"><p class="callout-title">${CALLOUT_LABEL[lang][kind]}</p><p>`);
  // Lazy-load everything except the first image (likely the hero / LCP image)
  let imgCount = 0;
  html = html.replace(/<img(?![^>]*\bloading=)/g, (all) => (imgCount++ === 0 ? all : '<img loading="lazy" decoding="async"'));
  html = html.replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"');
  // privacy-enhanced YouTube embeds (no tracking cookies)
  html = html.replace(/https:\/\/www\.youtube\.com\/embed\//g, 'https://www.youtube-nocookie.com/embed/');
  return html;
}

// ------------------------------------------------------------------- icons
// Emoji used as icons (headings, buttons, card icons) -> inline Lucide SVG line icons (_build/icons.json, ISC).
// Status marks (✅ ❌ 🟢 🟡) stay as emoji: their color is the meaning.
const ICONS = JSON.parse(fs.readFileSync(path.join(BUILD, 'icons.json'), 'utf8'));
const icon = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
const EMOJI_ICON = Object.fromEntries(Object.entries({
  '🏆': 'trophy', '🥈': 'medal', '🧩': 'puzzle', '🚀': 'rocket', '🎯': 'target', '🧱': 'blocks', '📋': 'clipboard-list',
  '🔌': 'plug', '📊': 'chart-column', '📤': 'upload', '🐍': 'code', '📥': 'download', '📡': 'radar', '🧠': 'brain',
  '📐': 'ruler', '📏': 'ruler', '🔰': 'book-open', '⬇️': 'download', '🔧': 'wrench', '🧰': 'wrench', '📂': 'folder', '⚠️': 'triangle-alert', '🔄': 'refresh-cw', '⚙️': 'settings', '⚡': 'zap', '❓': 'circle-help',
  '💻': 'laptop', '🎨': 'palette', '📦': 'package', '💓': 'activity', '🤖': 'bot', '🛡️': 'shield', '🎮': 'gamepad-2',
  '🛠️': 'wrench', '🛑': 'octagon-x', '🚗': 'car', '🔬': 'microscope', '📺': 'monitor', '🚦': 'traffic-cone', '🌐': 'languages',
  '🌏': 'earth', '📚': 'book-open', '🔋': 'battery', '🏁': 'flag', '🤝': 'handshake', '🧭': 'compass', '🗂️': 'folder',
  '🧾': 'receipt', '🔒': 'lock', '🎛️': 'sliders-horizontal', '🌈': 'rainbow', '⏳': 'hourglass', '🔗': 'link',
  '💡': 'lightbulb', '🛒': 'shopping-cart', '🎉': 'party-popper', '📝': 'notebook-pen', '🗑️': 'trash-2', '🛤️': 'route',
  '💬': 'message-circle', '✉️': 'mail', '🔍': 'search', '📄': 'file-text', '📖': 'book-open', '🔙': 'arrow-left', '📬': 'inbox',
  '🆘': 'life-buoy', '📈': 'trending-up', '👉': 'arrow-right', '📍': 'map-pin', '🔦': 'flashlight', '🔀': 'shuffle', '👁️': 'eye', '🏫': 'school', '💼': 'briefcase', '📣': 'megaphone', '📸': 'camera', '📞': 'phone', '📌': 'pin', '🧪': 'flask-conical',
}).map(([e, n]) => [e.replace(/️/g, ''), n]));
function iconize(html) {
  const swap = (all, pre, e) => (EMOJI_ICON[e] ? pre + icon(EMOJI_ICON[e]) : all);
  return html
    .replace(/(<(?:div|span) class="(?:lp-ico|lp-noimg|section-title|reason-icon|step-icon|channel-icon-wrap)">)(\p{Extended_Pictographic})️?/gu, swap)
    .replace(/(<h[1-4][^>]*>(?:<a [^>]*>)?(?:<span>)?|<a\b[^>]*>|<(?:p|li)\b[^>]*>(?:<strong>)?|<summary>)(\p{Extended_Pictographic})️?[  ]*/gu, swap)
    // 標題開頭沒有對應線條圖示的 emoji 直接拿掉（錨點名稱照舊，別人貼過的連結不會斷）
    .replace(/(<h[1-4][^>]*>(?:<a [^>]*>)?(?:<span>)?)(?:\p{Extended_Pictographic}|∿)\uFE0F?[  ]*/gu, '$1')
    .replace(/(<a\b[^>]*>)∿[  ]*/gu, '$1');
}

// Intrinsic image size (PNG / JPEG / GIF / WebP) so every <img> reserves its space (no layout shift)
const sizeCache = new Map();
function imageSize(src) {
  if (sizeCache.has(src)) return sizeCache.get(src);
  let size = null;
  try {
    const b = fs.readFileSync(path.join(ROOT, decodeURI(src)));
    if (/\.svg$/i.test(src)) {
      // SVG：先讀根元素的 width/height，沒有就用 viewBox 的寬高（產生器出的圖兩者都有）
      const root = (b.toString('utf8').match(/<svg\b[^>]*>/) || [''])[0];
      const wh = [root.match(/\swidth="(\d+(?:\.\d+)?)(?:px)?"/), root.match(/\sheight="(\d+(?:\.\d+)?)(?:px)?"/)];
      const vb = root.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/);
      if (wh[0] && wh[1]) size = [Math.round(+wh[0][1]), Math.round(+wh[1][1])];
      else if (vb) size = [Math.round(+vb[1]), Math.round(+vb[2])];
    } else if (b.toString('ascii', 1, 4) === 'PNG') size = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b.toString('ascii', 0, 3) === 'GIF') size = [b.readUInt16LE(6), b.readUInt16LE(8)];
    else if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const kind = b.toString('ascii', 12, 16);
      if (kind === 'VP8 ') size = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (kind === 'VP8L') { const n = b.readUInt32LE(21); size = [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
      else if (kind === 'VP8X') size = [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i < b.length - 9;) {
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { size = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch { /* missing or remote image: leave as is */ }
  sizeCache.set(src, size);
  return size;
}
const sizeImages = (html) => html.replace(/<img\b[^>]*>/g, (tag) => {
  if (!/\balt=/.test(tag)) tag = tag.replace('<img', '<img alt=""');
  if (/\bwidth=/.test(tag) || /style="(?:[^"]*[;\s])?(?:width|height)\s*:/.test(tag)) return tag; // inline size wins: adding width/height would distort it
  const src = (tag.match(/\bsrc="(\/[^"?#]+)"/) || [])[1];
  const s = src && imageSize(src);
  return s ? tag.replace('<img', `<img width="${s[0]}" height="${s[1]}"`) : tag;
});
// YouTube embeds -> click-to-load facade: self-hosted thumbnail (images/yt/<ID>.webp, from _build/tools/yt_thumbs.py),
// nothing is fetched from YouTube until the visitor clicks; without JS the link opens the video on YouTube.
const ytMissing = new Set();
const IMG = createImgSizes(ROOT);
const ytLite = (html, en) => html.replace(/<iframe\b([^>]*?)\bsrc="https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})[^"]*"([^>]*)>\s*<\/iframe>/g, (all, a1, id, a2) => {
  const attrs = a1 + a2;
  const title = (attrs.match(/\btitle="([^"]*)"/) || [])[1] || '';
  const style = (attrs.match(/\bstyle="([^"]*)"/) || [])[1];
  if (!fs.existsSync(path.join(ROOT, 'images', 'yt', id + '.webp'))) ytMissing.add(id);
  const label = (en ? 'Play video' : '播放影片') + (title && !/^YouTube video player$/i.test(title) ? (en ? ': ' : '：') + title : '');
  return `<a class="yt-lite" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" data-title="${escAttr(title || label)}" target="_blank" rel="noopener" aria-label="${escAttr(label)}"${style ? ` style="${style}"` : ''}>` +
    `<img src="/images/yt/${id}.webp" alt="" loading="lazy" decoding="async"><span class="yt-play" aria-hidden="true"></span></a>`;
});
// 原稿裡寫給編輯者看的註解不輸出；沒展開的指令（setup:、examples: 之類）留著，site_static.mjs 才抓得到
const dropNotes = (html) => html.replace(/<(script|style|pre|textarea)\b[\s\S]*?<\/\1>|<!--(?!\s*\/?(?:setup|examples|include|include-fallback|sw-grid|platform-grid|product-hero|finder|pick|ui|ico|specs)\b)[\s\S]*?-->/g, (m, tag) => (tag ? m : ''));
// Page-level post-processing of everything inside <body>
const finishPage = (doc) => {
  const i = doc.indexOf('<body');
  const lang = /<html lang="en/.test(doc) ? 'en' : 'zh';
  return doc.slice(0, i) + IMG.html(levels(sizeImages(iconize(ytLite(codes(tables(files(dropNotes(doc.slice(i)), lang), lang), lang), lang === 'en')))));
};

// ------------------------------------------------------------------- helpers
const stripTags = (html) => html
  .replace(/<(style|script)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ').trim();
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const stripEmoji = (s) => s.replace(/[∿\p{Extended_Pictographic}️‍]/gu, '').replace(/\s+/g, ' ').trim();

function describe(html) {
  // first meaningful paragraph / blockquote text after the H1
  const body = html.replace(/^[\s\S]*?<\/h1>/, '');
  const withoutCallouts = body.replace(/<blockquote class="callout[\s\S]*?<\/blockquote>/g, '');
  const chunks = withoutCallouts.match(/<(p|blockquote)[^>]*>[\s\S]*?<\/\1>/g) || [];
  for (const c of chunks) {
    // skip navigation-only paragraphs such as "← Back to 8-Way Line Follower Home"
    if (/^<p[^>]*>\s*<a [^>]*>[\s\S]*?<\/a>\s*<\/p>$/.test(c)) continue;
    const t = stripEmoji(stripTags(c));
    if (/^(←|Back to|返回)/.test(t)) continue;
    if (t.length >= 20) return t.length > 155 ? t.slice(0, 152) + '…' : t;
  }
  return '';
}

// Dates of every file, read from the history in one pass. One git call per page took minutes on a busy PC.
let history = null;
function fileDates(file) {
  if (!history) {
    history = new Map();
    let date = '';
    let log = '';
    try { log = git('-c core.quotepath=off log --format=@%cs --name-status --no-renames'); } catch { /* no git: today */ }
    for (const line of log.split('\n')) {
      if (line.startsWith('@')) { date = line.slice(1).trim(); continue; }
      const m = line.match(/^([A-Z])\t(.+)$/);
      if (!m) continue;
      const rec = history.get(m[2]) || { last: date, first: '' };
      if (m[1] === 'A') rec.first = date; // the log runs back in time, so the oldest "added" stays
      history.set(m[2], rec);
    }
  }
  return history.get(file.replace(/\\/g, '/')) || {};
}

const firstCommit = (file) => fileDates(file).first || lastmod(file);

function lastmod(file) {
  return fileDates(file).last || new Date().toISOString().slice(0, 10);
}

// Product names from the sidebars: "- [循行者 8 路 (Line8)](/sensors/line8/index.md)" (one line per product)
function productNames(sidebarFile) {
  const names = {};
  const lines = fs.readFileSync(path.join(ROOT, sidebarFile), 'utf8').split('\n');
  for (const line of lines) {
    const m = line.match(/^\s+- \[(?:\*\*)?(.+?)(?:\*\*)?\]\((?:\/en)?\/sensors\/([^/]+)\/index\.md\)\s*$/);
    if (m) names[m[2]] = m[1];
  }
  return names;
}
const PRODUCTS = { zh: productNames('_sidebar.md'), en: productNames('en/_sidebar.md') };

// 分享縮圖由 gen-og.mjs 產生；英文頁用英文圖
function ogImageFor(product, lang) {
  const en = lang === 'en';
  const p = product && `/images/brand/og/${en ? 'en/' : ''}${product}.jpg`;
  return p && fs.existsSync(path.join(ROOT, p)) ? p : en ? DEFAULT_OG.replace('.jpg', '-en.jpg') : DEFAULT_OG;
}


// ----------------------------------------------------------------- template
const HASH_REDIRECT = `(function(){function go(){var h=location.hash;if(h.indexOf('#/')!==0)return;var p=h.slice(2),f='',q=p.search(/[?#]/);if(q>-1){var m=p.slice(q).match(/id=([^&]+)/);f=m?'#'+m[1]:'';p=p.slice(0,q);}p=p.replace(/\\.md$/,'');var u;if(p===''||p==='README')u='/';else if(p==='en'||p==='en/'||p==='en/README')u='/en/';else if(p.slice(-1)==='/')u='/'+p;else if(p==='index'||/\\/index$/.test(p))u='/'+p.slice(0,-5);else u='/'+p+'.html';location.replace(u+f);}go();addEventListener('hashchange',go);})();`;
// 瀏覽器語言不是中文 → 中文頁導向英文版（micro:bit 基金會審核 2026-11-02：英文電腦要預設英文）。
// 按過 🌐 切換就記住（mbc.lang＝zh 不導、en 一律導）；爬蟲／Lighthouse 不導，免得 Google 收錄不到中文頁。
const langScript = (enUrl) => `(function(){var k='mbc.lang';document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.tn-lang');if(a)try{localStorage.setItem(k,a.getAttribute('hreflang')==='en'?'en':'zh');}catch(x){}});` +
  (enUrl ? `var s=null;try{s=localStorage.getItem(k);}catch(x){}if(s==='zh'||location.hash.indexOf('#/')===0||/bot|crawl|spider|slurp|lighthouse|inspectiontool|headless|preview/i.test(navigator.userAgent))return;if(s!=='en'){var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];for(var i=0;i<l.length;i++)if(/^zh/i.test(l[i]))return;}location.replace('${enUrl}'+location.search+location.hash);` : '') + '})();';

const LINE_URL = 'https://line.me/R/ti/p/@692vcvuk';
// Overseas buyers rarely use LINE: English pages take orders and questions by email instead
const QUOTE_MAIL = 'mailto:contactmbcrobot@gmail.com?subject=MBC-Pro%20Sensors%20order%20or%20question';
const UI = { zh: { toc: '目錄', home: '首頁' }, en: { toc: 'Contents', home: 'Home' } };

// Site-wide footer: company name + trademark disclaimer (LEGO Fair Play guidelines)
const FOOTER = {
  zh: `LEGO®、SPIKE™ 與 MINDSTORMS® 是 LEGO Group 的商標，LEGO Group 並未贊助、授權或認可本網站及本公司產品。MBC-Pro Sensors 為少伯創意機器人有限公司（MBC Robot）之獨立產品，其他商標為各自所有人所有。`,
  en: `LEGO®, SPIKE™ and MINDSTORMS® are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this site or our products. MBC-Pro Sensors is an independent product line of Shaobo Creative Robotics Company Limited (MBC Robot). Other trademarks belong to their respective owners.`,
};
const SOCIAL = [
  ['YouTube', 'https://www.youtube.com/@mbc_robot'],
  ['Instagram', 'https://www.instagram.com/mbc.pro.sensors/'],
  ['Threads', 'https://www.threads.com/@mbc.pro.sensors'],
  ['Facebook', 'https://www.facebook.com/mbcprosensors/'],
  ['LINE', LINE_URL],
];

// 訂購連結：訊息先打好產品、版本、數量，LINE 寫成一行，Email 一項一行，內容一樣。edition 是整句，例如「通用 I2C 版，接 micro:bit」
// state 是 ui.orderState()：ok＝直接訂；dev＝還沒開賣，只問上市時間；其他（先詢問、測試中、還沒驗證、即將推出）多一句請先確認能不能出貨
const LINE_ID = '%40692vcvuk';
const lineMessage = (text) => `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(text)}`;
function orderText(lang, name, edition, state) {
  const dev = state === 'dev', check = !dev && state !== 'ok';
  if (lang === 'en') {
    const what = edition ? `${name} (${edition})` : name;
    return [(dev ? 'Release date: ' : 'Order: ') + what, dev ? [`When will the ${what} be available?`] : [`I'd like to order ${what}.`, ...(check ? ['Please confirm first that it is ready to ship.'] : []), 'Quantity:', 'Country:']];
  }
  const what = `${name}${edition ? `（${edition}）` : ''}`;
  return [(dev ? '上市時間：' : '訂購：') + what, dev ? [`您好，我想問上市時間：${what}`] : [`您好，我想訂購：${what}`, ...(check ? ['請先確認能不能出貨'] : []), '數量：']];
}
const orderOnLine = (lang, name, edition, state = 'ok') => { const [, say] = orderText(lang, name, edition, state); return lineMessage(lang === 'en' ? `Hello, ${say.join(' ')}` : say.join('，')); };
// name 不寫＝還沒選產品的地方（上方選單、購買頁、台灣的卡片），留格子給客人填
function orderByMail(lang, name, edition, state = 'ok') {
  if (!name && lang === 'en') return QUOTE_MAIL;
  const [subject, say] = name ? orderText(lang, name, edition, state) : ['訂購', ['您好，我想訂購：', '產品：', '主機（例如 SPIKE Prime、EV3）：', '數量：']];
  return `mailto:contactmbcrobot@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent([...(lang === 'en' ? ['Hello,', ''] : []), ...say, ''].join('\r\n'))}`;
}
// 每個訂購的地方兩種方式都要有。quote＝主要按鈕（中文 LINE、英文 Email），quote2＝另一種
const prefilledQuote = (lang, ...a) => (lang === 'en' ? orderByMail : orderOnLine)(lang, ...a);
const prefilledQuote2 = (lang, ...a) => (lang === 'en' ? orderOnLine : orderByMail)(lang, ...a);

// 價格、規格、版本、下載：_build/products.json
const PRODUCT_DATA = JSON.parse(fs.readFileSync(path.join(BUILD, 'products.json'), 'utf8'));
// 停止支援的舊版（products.json 的 legacy: true，神攝手學校版／WRO 版 = esp32cam）：頁面保留，但不進首頁選擇器、切換列、互動教學總覽
const isLegacy = (k) => !!(PRODUCT_DATA[k] && PRODUCT_DATA[k].legacy);
// 舊版頁頂的提示（/sensors/esp32cam/ 子頁、learn/cam_school、learn/hue12）；舊版總覽頁 sensors/esp32cam/index.md 自己寫
const LEGACY_NOTE = {
  zh: { b: '神攝手舊版已停止支援', t: '2026-10 以前出貨的神攝手（學校版／WRO 版）已停止支援，說明與範例保留供參考。需要升級成目前的神攝手：請聯繫原購買的經銷商寄回，<b>韌體更新免費</b>，來回運費由買家負擔。', a: '你要找的是目前的神攝手 →', href: '/sensors/unicam/', all: '舊版總覽', allHref: '/sensors/esp32cam/' },
  en: { b: 'Legacy edition, no longer supported', t: 'SharpShot Vision units shipped before 2026-10 (School and WRO editions) are no longer supported; their guides and examples stay here for reference. To upgrade to the current SharpShot Vision, contact the distributor you bought it from and send it back: <b>the firmware update is free</b>, and the buyer pays shipping both ways.', a: 'Looking for the current SharpShot Vision? →', href: '/en/sensors/unicam/', all: 'Legacy overview', allHref: '/en/sensors/esp32cam/' },
};
const legacyBar = (lang) => { const N = LEGACY_NOTE[lang]; return `<div class="legacy-bar" role="note"><p><b>${N.b}</b>${lang === 'en' ? ': ' : '：'}${N.t}</p><p class="lgb-links"><a class="lgb-go" href="${N.href}">${N.a}</a><a href="${N.allHref}">${N.all}</a></p></div>`; };
// 互動教學頁不是 build.mjs 排版的，提示用行內樣式（插在頂部導覽列後面）
const legacyLearnBar = (lang) => { const N = LEGACY_NOTE[lang]; return `<div class="legacy-learn" role="note" style="margin:0 0 14px;padding:10px 14px;border-radius:10px;background:#fff7d6;border:1px solid #f0d36b;color:#4a3b00;font-size:0.92rem;line-height:1.55"><b>${N.b}</b>${lang === 'en' ? ': ' : '：'}${N.t} <a href="${N.href}" style="color:#6b5400;font-weight:700;text-decoration:underline">${N.a}</a></div>`; };
const LEARN_LEGACY = /^(en\/)?learn\/(cam_school|hue12)\/[^/]+\.html$/;
// 互動教學頁（wrap_learn.js 產生、不經過 build.mjs 排版）：頁尾補同一段商標聲明（FOOTER，LEGO Fair Play；任務排程 #76）
const LEARN_PAGE = /^(en\/)?learn\/[^/]+\/[^/]+\.html$/;
const learnFooter = (lang) => `<footer class="learn-legal" style="max-width:1240px;margin:32px auto 0;padding:14px 16px 24px;border-top:1px solid var(--rule, #ddd);color:var(--muted, #666);font-size:0.8rem;line-height:1.6"><p style="margin:0 0 4px">${FOOTER[lang]}</p><p style="margin:0">© ${new Date().getFullYear()} ${lang === 'en' ? 'Shaobo Creative Robotics Company Limited (MBC Robot)' : '少伯創意機器人有限公司（MBC Robot）'}</p></footer>`;
// 還沒進三層導覽（guides-index）但要放進首頁選擇器與切換列的產品：每個主機連到 products.json routes 的 start（手寫的平台頁）
const NAV_EXTRA = ['unicam'];

// ------------------------------------------------- 三層導覽：產品 → 主機 → 軟體（2026-10-22；設計見 _build/guides/DESIGN.md）
// 資料：_build/generated/guides-index.json（node _build/gen-guides.mjs 產生）
const GI = JSON.parse(fs.readFileSync(path.join(BUILD, 'generated', 'guides-index.json'), 'utf8'));
const GHOST = Object.fromEntries(GI.hosts.map((h) => [h.id, h]));
const gpre = (lang) => (lang === 'en' ? '/en' : '');
const gProductUrl = (lang, k) => `${gpre(lang)}/sensors/${k}/`;
const gHostUrl = (lang, k, h) => `${gpre(lang)}/sensors/${k}/${h}/`;
const gSwUrl = (lang, k, h, s) => `${gpre(lang)}/sensors/${k}/${h}/${s}.html`;
const gSw = (h, s) => GHOST[h].software.find((x) => x.id === s);
const gHostOf = (k, h) => ((GI.products[k] && GI.products[k].hosts) || []).find((x) => x.id === h);
// 進某個主機的網址：想保留的軟體這裡也有 → 那個軟體頁；有「產品 × 主機」頁 → 那一頁；只有一種軟體 → 軟體頁；其他 → 平台頁
function gEnter(lang, k, h, keepSw) {
  const ah = gHostOf(k, h);
  if (!ah) return null;
  if (keepSw && ah.sws.includes(keepSw)) return gSwUrl(lang, k, h, keepSw);
  if (ah.sws.length === 1 && !ui.stateOf(k, h)) return gSwUrl(lang, k, h, ah.sws[0]);
  return gHostUrl(lang, k, h);
}
const GL = {
  zh: { product: '產品', host: '主機', sw: '軟體', pickSw: '選軟體', overview: '平台總覽：版本與接線', switcher: '切換產品、主機、軟體', none: (h) => `沒有 ${h} 版`,
    pickHost: '① 選你的主機', pickHostSub: '只列出這款產品能用的主機；選好主機再選軟體，之後整頁都只講你的軟體。', pickSwTitle: '選你用的軟體', cont: '繼續用', moved: '這頁內容已整合到新的說明頁：' },
  en: { product: 'Product', host: 'Host', sw: 'Software', pickSw: 'Pick software', overview: 'Host overview: edition and wiring', switcher: 'Switch product, host or software', none: (h) => `no ${h} edition`,
    pickHost: '① Pick your host', pickHostSub: 'Only hosts this product supports are listed; pick one, then your software, and the page covers just that software.', pickSwTitle: 'Pick your software', cont: 'Continue with', moved: 'This page has moved into the new guide: ' },
};
const fileOk = (p) => p && p.startsWith('/') && fs.existsSync(path.join(ROOT, decodeURI(p)));
// 主機圖：guides.json 的 illust（主機實體照片 images/home/h-*.webp）優先，沒有就用 hubs 照片或 Lucide 圖示
function gHostImg(h) {
  const webp = h.illust && h.illust.replace(/.svg$/, ".webp");
  if (fileOk(webp)) return `<img src="${webp}" alt="" loading="lazy">`;
  if (fileOk(h.illust)) return `<img src="${h.illust}" alt="" loading="lazy">`;
  if (fileOk(h.icon)) return `<img src="${h.icon}" alt="" loading="lazy">`;
  return ICONS[h.icon] ? icon(h.icon, 'i gi') : '';
}
function gSwImg(s) {
  if (fileOk(s.icon)) return `<img src="${s.icon}" alt="" loading="lazy">`;
  return ICONS[s.icon] ? icon(s.icon, 'i gi') : '';
}
const swNames = (lang, h, sws) => sws.map((s) => L_(gSw(h, s).name, lang)).join(lang === 'en' ? ' · ' : '・');
function L_(o, lang) { return (o && (o[lang] || o.zh)) || ''; }

// 互動教學（learn/<教學>/<種類>.html，英文在 en/learn/；由互動教學技能的 wrap_learn.js 產生）
// 網站產品 → 教學（神攝手分學校版、WRO 版；PS2／PS4 共用一套）；主機 → 軟體 → 教學種類。只列實際有檔的頁。
const LEARN = { line8: ['line8'], line16: ['line16'], tof2: ['laser2'], tof8: ['laser8'], ps2: ['gamepad'], ps4: ['gamepad'], esp32cam: ['cam_school', 'hue12'], exp6: ['exp6'], servo6: ['servo6'], imu: ['imu'], unicam: ['unicam'] };
const LEARN_KINDS = {
  spike: { pybricks: ['micropython', 'pybricks-blocks', 'pybricks-builtin'], mbcblocks: ['mbc-blocks'], official: ['spike-app', 'spike-app-python', 'robot-inventor'] },
  ev3: { pybricks: ['ev3-pybricks'], clev3r: ['clev3r'], classroom: ['ev3-classroom'], ev3g: ['ev3g'] },
  arduino: { ide: ['arduino'] },
  mblock: { mblock5: ['mblock'] },
  matrix: { matrixblock: ['matrix'], mvision: ['matrix'] },
  microbit: { makecode: ['makecode'] },
};
// 頁面留著、但不列進互動教學清單的（教學 → 種類）。2026-11-06 使用者：EXP6 × Arduino「格子拿掉、頁面留著」（UART 開發與驗證中）
const LEARN_HIDE = { exp6: { arduino: 1 } };
const LEARN_HOST_NAME = { spike: 'SPIKE', ev3: 'EV3', arduino: 'Arduino', mblock: 'mBlock', matrix: 'MATRIX', microbit: 'micro:bit' };
const LK = {
  zh: { title: '互動教學', sub: '不用接主機，先在網頁上點點看：左邊選功能，右邊的程式或積木跟著長出來，還能拖拉模擬感應器看數值。',
    swSub: '第一次用？先跟著互動教學在網頁上做一遍，再照下面的步驟接主機。', all: '全部產品的互動教學', guide: '產品說明',
    kinds: { micropython: 'MicroPython（Pybricks）', 'pybricks-blocks': 'Pybricks 積木', 'pybricks-builtin': 'Pybricks 內建積木（不匯入函式庫）', 'mbc-blocks': 'MBC 積木網站', 'spike-app': '樂高官方 SPIKE App', 'spike-app-python': '官方 SPIKE App Python', 'robot-inventor': 'Robot Inventor App Python（玩具版）',
      'ev3-pybricks': 'Pybricks／EV3 MicroPython', clev3r: 'clev3r', 'ev3-classroom': 'EV3 Classroom', ev3g: 'EV3-G 官方軟體',
      arduino: 'Arduino IDE', mblock: 'mBlock 5', matrix: 'MATRIXblock', makecode: 'MakeCode' },
    eds: { cam_school: '學校版', hue12: 'WRO 版' }, gamepad: '掌控者 PS2／PS4' },
  en: { title: 'Interactive tutorial', sub: 'No hub needed: click through it in your browser. Pick a function on the left, watch the code or blocks build up on the right, and drag the simulated sensor to see the values.',
    swSub: 'First time? Try the interactive tutorial in your browser first, then follow the steps below with your hub.', all: 'Interactive tutorials for all products', guide: 'Product guide',
    kinds: { micropython: 'MicroPython (Pybricks)', 'pybricks-blocks': 'Pybricks blocks', 'pybricks-builtin': 'Pybricks built-in blocks (no library)', 'mbc-blocks': 'MBC Blocks website', 'spike-app': 'LEGO SPIKE App', 'spike-app-python': 'LEGO SPIKE App Python', 'robot-inventor': 'LEGO MINDSTORMS Robot Inventor App Python',
      'ev3-pybricks': 'Pybricks / EV3 MicroPython', clev3r: 'clev3r', 'ev3-classroom': 'EV3 Classroom', ev3g: 'EV3-G (LEGO software)',
      arduino: 'Arduino IDE', mblock: 'mBlock 5', matrix: 'MATRIXblock', makecode: 'MakeCode' },
    eds: { cam_school: 'School edition', hue12: 'WRO edition' }, gamepad: 'Controller PS2 / PS4' },
};
const learnHub = (lang) => `${gpre(lang)}/learn/`;
// [{ t: 教學, host, items: [{ kind, url }] }]；host 不給 = 全部主機，sws 不給 = 該主機全部軟體
function learnOf(lang, key, host, sws) {
  const out = [];
  for (const h of host ? [host] : Object.keys(LEARN_KINDS)) {
    const kinds = [...new Set((sws || Object.keys(LEARN_KINDS[h])).flatMap((s) => LEARN_KINDS[h][s] || []))];
    for (const t of LEARN[key] || []) {
      const items = kinds.filter((kind) => !(LEARN_HIDE[t] || {})[kind]).map((kind) => ({ kind, url: `${learnHub(lang)}${t}/${kind}.html` })).filter((x) => fileOk(x.url));
      if (items.length) out.push({ t, host: h, items });
    }
  }
  return out;
}
function learnLinks(lang, groups, showHost) {
  const K = LK[lang];
  return groups.map((g) => {
    const label = [showHost ? LEARN_HOST_NAME[g.host] : '', K.eds[g.t] || ''].filter(Boolean).join(' ');
    return `<p class="lb-links">${label ? `<span class="lb-ed">${label}</span>` : ''}${g.items.map((x) => `<a href="${x.url}">${K.kinds[x.kind]}</a>`).join('')}</p>`;
  }).join('');
}
// 產品頁（主機格子下面，列全部主機）、平台頁（軟體格子下面，只列這個主機）、軟體頁（最上面，只列這個軟體）共用的入口框
function learnBox(lang, key, host, sws, mode) {
  const groups = learnOf(lang, key, host, sws);
  if (!groups.length) return '';
  const K = LK[lang];
  return `<div class="learn-box${mode === 'sw' ? ' lb-sw' : ''}"><p class="lb-title">${icon('puzzle')}<b>${K.title}</b>${host ? `<span class="lb-tag">${LEARN_HOST_NAME[host]}</span>` : ''}</p>` +
    `<p class="lb-sub">${mode === 'sw' ? K.swSub : K.sub}</p>${learnLinks(lang, groups, !host)}` +
    (mode === 'sw' ? '' : `<p class="lb-all"><a href="${learnHub(lang)}">${K.all} →</a></p>`) + `</div>`;
}
// 全部互動教學的清單（教學頁的 <!-- ui: learn-list -->）：[{ name, hosts: [{ name, items: [[網址, 寫法]] }] }]。舊版不列；PS2／PS4 共用一套，合成一項
function learnItems(lang) {
  const K = LK[lang], seen = new Set(), out = [];
  for (const k of Object.keys(PRODUCT_DATA).filter((x) => LEARN[x] && !isLegacy(x))) {
    for (const t of LEARN[k]) {
      const groups = learnOf(lang, k, null, null).filter((g) => g.t === t);
      if (seen.has(t) || !groups.length) continue;
      seen.add(t);
      const name = t === 'gamepad' ? K.gamepad : GI.products[k] ? L_(GI.products[k].short, lang) : (PRODUCTS[lang][k] || k).replace(/\s*[（(][^）)]*[）)]$/, '');
      out.push({ name, hosts: groups.map((g) => ({ name: LEARN_HOST_NAME[g.host], items: g.items.map((x) => [x.url, K.kinds[x.kind]]) })) });
    }
  }
  return out;
}
// 舊連結 /learn/#laser8 用教學代號：對到產品代號
const learnAlias = Object.fromEntries(Object.entries(LEARN).filter(([k]) => !isLegacy(k)).flatMap(([k, ts]) => ts.map((t) => [t, k])));

// 首頁選擇器與切換列的產品：三層導覽的產品＋NAV_EXTRA，照 products.json 順序；舊版不列（keep＝目前頁面的產品，舊版頁自己的切換列照樣列）
// NAV_EXTRA 的產品沒有軟體頁：每個主機只有一個「讀值教學」選項，連到 routes 的 start
function navProducts(lang, keep) {
  return Object.keys(PRODUCT_DATA).filter((k) => (!isLegacy(k) || k === keep) && (GI.products[k] || NAV_EXTRA.includes(k))).map((k) => {
    if (GI.products[k]) return [k, GI.products[k]];
    const sp = PRODUCT_DATA[k];
    const extra = GI.hosts.map((h) => sp.routes[h.id] && `${gpre(lang)}${sp.routes[h.id].start}`).map((md, i) => md && fileOk(md) && { id: GI.hosts[i].id, url: mapHref(md, 'README.md') }).filter(Boolean);
    return [k, { short: sp.name, color: sp.color, image: sp.image || null, extra }];
  });
}

// 第 2、3 層頁面頂端的切換列：產品 ▾ › 主機 ▾ › 軟體 ▾（<details> 下拉：不用 JS 也能用、鍵盤可操作；連結在建站時算好）
function switcherHtml(lang, g) {
  const T_ = GL[lang];
  const cur = GI.products[g.key];
  const curHost = gHostOf(g.key, g.host);
  const seg = (cls, k, v, items) => `<details class="gsw-seg ${cls}"><summary><span class="gsw-k">${k}</span><span class="gsw-v">${v}</span></summary><ul class="gsw-menu">${items.map(([href, text, on, sub]) =>
    `<li><a href="${href}"${on ? ' aria-current="page"' : ''}>${text}${sub ? `<small>${sub}</small>` : ''}</a></li>`).join('')}</ul></details>`;
  const prodItems = navProducts(lang, g.key).map(([k, p]) => {
    if (p.extra) {
      const x = p.extra.find((e) => e.id === g.host);
      return [x ? x.url : gProductUrl(lang, k), escAttr(L_(p.short, lang)), false, x ? '' : T_.none(GHOST[g.host].name[lang])];
    }
    const has = gHostOf(k, g.host);
    const href = !has ? gProductUrl(lang, k) : g.sw ? gEnter(lang, k, g.host, g.sw) : gHostUrl(lang, k, g.host);
    return [href, escAttr(L_(p.short, lang)), k === g.key, has ? '' : T_.none(GHOST[g.host].name[lang])];
  });
  const hostItems = cur.hosts.map((ah) => [gEnter(lang, g.key, ah.id, g.sw), GHOST[ah.id].name[lang], ah.id === g.host, '']);
  const swItems = curHost.sws.map((s) => [gSwUrl(lang, g.key, g.host, s), L_(gSw(g.host, s).name, lang), s === g.sw, ''])
    .concat([[gHostUrl(lang, g.key, g.host), T_.overview, !g.sw, '']]);
  return `<nav class="gsw gsw-${g.host}" aria-label="${T_.switcher}" data-p="${g.key}" data-h="${g.host}"${g.sw ? ` data-s="${g.sw}"` : ''}><div class="gsw-in">` +
    seg('gsw-p', T_.product, escAttr(L_(cur.short, lang)), prodItems) + '<span class="gsw-sep" aria-hidden="true">›</span>' +
    seg(`gsw-h pg-${g.host}`, T_.host, GHOST[g.host].name[lang], hostItems) + '<span class="gsw-sep" aria-hidden="true">›</span>' +
    seg('gsw-s', T_.sw, g.sw ? L_(gSw(g.host, g.sw).name, lang) : T_.pickSw, swItems) +
    `</div></nav>`;
}

// 平台頁 <!-- sw-grid -->：選你用的軟體（大格子）
function swGridHtml(lang, key, host) {
  const ah = gHostOf(key, host);
  if (!ah) return '';
  return `<div class="pick-grid pick-sw pg-${host}">${ah.sws.map((s) => {
    const d = gSw(host, s);
    return `<a class="pick-tile" href="${gSwUrl(lang, key, host, s)}" data-sw="${s}"><span class="pt-img">${gSwImg(d)}</span><span class="pt-name">${L_(d.name, lang)}</span><span class="pt-tag">${L_(d.tagline, lang)}</span></a>`;
  }).join('')}</div>`;
}

// 產品頁 <!-- platform-grid -->：① 選你的主機（只列可用主機；只有一種軟體的主機直接連軟體頁）＋「繼續用 X › Y →」（site.js 讀 localStorage）
function platformGrid(key, lang) {
  const gp = GI.products[key];
  // 還沒進三層導覽的產品（神攝手：主機格子由 gen-unicam.mjs 產生）也要有互動教學入口
  if (!gp) return LEARN[key] ? learnBox(lang, key, null, null, 'product') : '';
  const T_ = GL[lang];
  const data = {};
  const tiles = gp.hosts.map((ah) => {
    const h = GHOST[ah.id];
    data[ah.id] = { name: h.name[lang], url: gEnter(lang, key, ah.id), sws: Object.fromEntries(ah.sws.map((s) => [s, { name: L_(gSw(ah.id, s).name, lang), url: gSwUrl(lang, key, ah.id, s) }])) };
    return `<a class="pick-tile pg-${ah.id}" href="${gEnter(lang, key, ah.id)}" data-host="${ah.id}"><span class="pt-img">${gHostImg(h)}</span><span class="pt-name">${h.name[lang]}</span><span class="pt-tag">${L_(h.tagline, lang)}</span><span class="pt-sw">${swNames(lang, ah.id, ah.sws)}</span></a>`;
  });
  return `<div class="pick" id="pick-host"><h2 class="pick-title">${T_.pickHost}</h2><p class="pick-sub">${T_.pickHostSub}</p>` +
    `<p class="pick-continue" hidden></p>` +
    `<div class="pick-grid pick-hosts">${tiles.join('')}</div>` + learnBox(lang, key, null, null, 'product') +
    `<script type="application/json" class="pick-data">${JSON.stringify({ cont: T_.cont, hosts: data }).replace(/</g, '\\u003c')}</script></div>`;
}

// 舊頁（<!-- moved: --> 或 guides-index 的 moved 對照）頁首提示條的文字
function movedLabel(target) {
  const m = target.match(/^\/(en\/)?sensors\/([^/]+)\/(?:([^/]+)\/)?([^/]+)\.md$/);
  if (!m || !GI.products[m[2]]) return target;
  const lang = m[1] ? 'en' : 'zh';
  const parts = [L_(GI.products[m[2]].short, lang)];
  if (m[3]) { parts.push(GHOST[m[3]].name[lang]); if (m[4] !== 'index') parts.push(L_(gSw(m[3], m[4]).name, lang)); }
  return parts.join(' › ');
}

// ------------------------------------------------- 「安裝與設定」include 與「範例」抽取（gen-guides.mjs 產的頁面裡的指令，建站時展開）
const readSrc = (rel) => stripHidden(fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/^﻿/, ''));
// 標題整體往下移，最高一層變成 minLevel（include 進來的內容放在 ## 段落底下）
function demote(lines, fence, minLevel) {
  let top = 7;
  lines.forEach((l, i) => { const m = !fence[i] && l.match(/^(#{1,6})\s/); if (m) top = Math.min(top, m[1].length); });
  const shift = top > 6 ? 0 : Math.max(0, minLevel - top);
  return lines.map((l, i) => (!fence[i] && /^#{1,6}\s/.test(l) ? '#'.repeat(Math.min(6, l.match(/^#+/)[0].length + shift)) + l.replace(/^#+/, '') : l));
}
function fenceMap(lines) {
  let inF = false;
  return lines.map((l) => { const f = /^\s*(```|~~~)/.test(l); const r = inF || f; if (f) inF = !inF; return r; });
}
// 相對 .md 連結改成以來源檔為準的絕對路徑
const absLinks = (text, srcRel) => text
  .replace(/\]\((?!https?:|\/|#|mailto:)([^)\s]+\.md(?:[#?][^)\s]*)?)\)/g, (a, h) => `](/${path.posix.join(path.posix.dirname(srcRel), h)})`)
  .replace(/href="(?!https?:|\/|#|mailto:)([^"]+\.md(?:[#?][^"]*)?)"/g, (a, h) => `href="/${path.posix.join(path.posix.dirname(srcRel), h)}"`);
const stripMoved = (t) => t.replace(/^<!-- moved: .* -->\r?\n(?:<p class="moved-note">.*<\/p>\r?\n)?/m, '');

function expandIncludes(src) {
  let resolved = 0;
  const fillVars = (text, v) => text.replace(/^\{\{#(\w+)\}\}(.*(?:\r?\n|$))/gm, (all, k, line) => (v[k] ? line : '')).replace(/\{\{(\w+)\}\}/g, (a, k) => (v[k] != null && typeof v[k] !== 'boolean' ? v[k] : a));
  const prep = (rel, v) => {
    const lines = fillVars(readSrc(rel), v).split(/\r?\n/);
    return absLinks(demote(lines, fenceMap(lines), 3).join('\n'), rel);
  };
  // <!-- setup: 通用.md + 產品.md {vars} -->：產品專屬內文插在通用內文「### 接線」之後、「### 第一次測試」之前；skipWiring 拿掉通用的「接線」節
  src = src.replace(/^<!-- setup: (\S+) \+ (\S+)(?: (\{.*\}))? -->[ \t]*$/gm, (all, swRel, pRel, vars) => {
    const v = vars ? JSON.parse(vars) : {};
    const hasSw = fs.existsSync(path.join(ROOT, swRel));
    const hasP = fs.existsSync(path.join(ROOT, pRel));
    if (!hasSw && !hasP) return '';
    resolved++;
    const prod = hasP ? prep(pRel, v) : '';
    if (!hasSw) return prod + '\n';
    let lines = prep(swRel, v).split('\n');
    const isH = (l, re) => /^###\s/.test(l) && re.test(l);
    if (v.skipWiring) {
      const a = lines.findIndex((l) => isH(l, /接線|Wiring/i));
      if (a > -1) { let b = a + 1; while (b < lines.length && !/^###\s/.test(lines[b])) b++; lines.splice(a, b - a); }
    }
    if (prod) {
      let at = lines.findIndex((l) => isH(l, /第一次測試|First test/i));
      if (at < 0) at = lines.findIndex((l) => isH(l, /常見問題|FAQ/i));
      if (at < 0) at = lines.length;
      lines.splice(at, 0, prod, '');
    }
    return lines.join('\n') + '\n';
  });
  src = src.replace(/^<!-- include: (\S+)(?: (\{.*\}))? -->[ \t]*$/gm, (all, rel, vars) => {
    if (!fs.existsSync(path.join(ROOT, rel))) return '';
    resolved++;
    return prep(rel, vars ? JSON.parse(vars) : {}) + '\n';
  });
  return src.replace(/<!-- include-fallback -->\r?\n([\s\S]*?)<!-- \/include-fallback -->/g, (all, body) => (resolved ? '' : body));
}

// 範例頁 → 只留這個軟體：每個「## 範例 N」段保留共同段落，<details> 只留 summary 符合本軟體的（加 open），下載表／下載連結只留本軟體那欄
const EX_LABEL = { zh: { only: '下面這些範例沒有這個軟體的版本：', }, en: { only: 'These examples have no version for this software: ' } };
function extractExamples(srcRel, host, sw, whole, lang) {
  const text = stripMoved(readSrc(srcRel));
  let lines = text.split(/\r?\n/);
  if (whole) {
    const h1 = lines.findIndex((l) => /^# /.test(l));
    lines = lines.slice(h1 + 1).filter((l) => !/^\[🔙/.test(l));
    return absLinks(demote(lines, fenceMap(lines), 3).join('\n'), srcRel);
  }
  const H = GHOST[host];
  const reOf = (s, k) => (s[k] && s[k][lang] ? new RegExp(s[k][lang], 'i') : null);
  const mine = H.software.find((s) => s.id === sw);
  const sumRe = reOf(mine, 'summaryMatch');
  const colRes = H.software.map((s) => [s.id, reOf(s, 'colMatch')]).filter(([, r]) => r);
  const fence = fenceMap(lines);
  // 切成 ## 段
  const secs = [];
  lines.forEach((l, i) => { if (!fence[i] && /^## /.test(l)) secs.push({ start: i, lines: [] }); if (secs.length) secs[secs.length - 1].lines.push(i); });
  const out = [];
  const skipped = [];
  for (const s of secs) {
    const head = lines[s.start];
    if (!/^##\s.*?(範例|Example)\s*\d+/i.test(head)) continue;
    const idx = s.lines;
    const keep = [];
    let had = 0, kept = 0, only = null;
    for (let j = 0; j < idx.length; j++) {
      const i = idx[j];
      const l = lines[i];
      if (!fence[i] && /^<details\b/.test(l)) {
        // 找對應的 </details>（巢狀計數，程式框內不算）
        let depth = 0, k = j;
        for (; k < idx.length; k++) {
          const t = lines[idx[k]];
          if (fence[idx[k]] && k !== j) continue;
          depth += (t.match(/<details\b/g) || []).length - (t.match(/<\/details>/g) || []).length;
          if (depth <= 0) break;
        }
        const block = idx.slice(j, k + 1).map((x) => lines[x]);
        const sum = (block.join('\n').match(/<summary>([\s\S]*?)<\/summary>/) || [])[1] || '';
        had++;
        if (sumRe && sumRe.test(sum)) { kept++; only = { at: keep.length, n: block.length }; block[0] = block[0].replace(/^<details(?![^>]*\bopen\b)/, '<details open'); keep.push(...block); }
        j = k;
        continue;
      }
      keep.push(fence[i] ? l : l);
    }
    if (had && !kept) { skipped.push(head.replace(/^##\s+/, '')); continue; }
    if (kept === 1) unwrapDetails(keep, only);
    out.push(...filterDownloads(keep, colRes, sw));
  }
  const ofence = fenceMap(out);
  let res = demote(out, ofence, 3).join('\n');
  if (skipped.length) res += `\n\n> [!NOTE]\n> ${EX_LABEL[lang].only}${skipped.join(lang === 'en' ? '; ' : '；')}\n`;
  return absLinks(res, srcRel);
}
// 這個範例只剩一個軟體的程式：<details><summary>…</summary> 拿掉，程式直接看得到（外層那一列已經可以收合）
function unwrapDetails(lines, { at, n }) {
  const b = lines.slice(at, at + n);
  if (!/^<details[^>]*>\s*$/.test(b[0]) || !/^<summary>.*<\/summary>\s*$/.test(b[1] || '') || !/^<\/details>\s*$/.test(b[b.length - 1])) return;
  lines.splice(at, n, '', ...b.slice(2, -1), '');
}
// 下載表（表頭有 2 個以上軟體欄）只留本軟體那欄；「[⬇ A] ｜ [⬇ B]」連結列只留本軟體
function filterDownloads(lines, colRes, sw) {
  const fence = fenceMap(lines);
  const which = (t) => colRes.filter(([, r]) => r.test(t)).map(([id]) => id);
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!fence[i] && /^\|.*\|\s*$/.test(l) && i + 1 < lines.length && /^\|\s*:?-{3,}/.test(lines[i + 1])) {
      const hc = cells(l);
      const tags = hc.map(which);
      if (tags.filter((t) => t.length).length >= 2 || (tags.some((t) => t.length) && !tags.some((t) => t.includes(sw)))) {
        const keepCol = tags.map((t) => !t.length || t.includes(sw));
        let j = i;
        const rows = [];
        while (j < lines.length && /^\|.*\|\s*$/.test(lines[j])) { rows.push(lines[j]); j++; }
        if (keepCol.some((k, c) => k && tags[c].length)) for (const r of rows) out.push('| ' + cells(r).filter((c, n) => keepCol[n]).map((c) => c.trim()).join(' | ') + ' |');
        i = j - 1;
        continue;
      }
    }
    if (!fence[i] && /^\[[^\]]+\]\([^)]+\)(\s*｜\s*\[[^\]]+\]\([^)]+\))+\s*$/.test(l)) {
      const segs = l.split(/\s*｜\s*/);
      const tags = segs.map((s) => which((s.match(/^\[([^\]]+)\]/) || [])[1] || ''));
      if (tags.filter((t) => t.length).length >= 2) {
        const kept = segs.filter((s, n) => !tags[n].length || tags[n].includes(sw));
        if (kept.length) out.push(kept.join(' ｜ '));
        continue;
      }
    }
    out.push(l);
  }
  return out;
}
function expandExamples(src, lang) {
  return src.replace(/^<!-- examples: (\S+) host=(\S+) sw=(\S+)( whole)? -->[ \t]*$/gm, (all, rel, host, sw, whole) =>
    (fs.existsSync(path.join(ROOT, rel)) ? extractExamples(rel, host, sw, !!whole, lang) : ''));
}

// ------------------------------------------------- 右側目錄（h2／h3；≥1200px 固定在右，小螢幕變 <details>）
// 目錄放進文章：有切換列（產品 › 主機 › 軟體）就接在它後面，沒有就放文章最前面
function withToc(body, toc) {
  if (!toc) return body;
  const m = body.match(/<nav class="gsw[\s\S]*?<\/nav>/);
  if (!m) return toc + body;
  const i = m.index + m[0].length;
  return body.slice(0, i) + toc + body.slice(i);
}

// h4：頁面原稿有 <!-- toc: h4 --> 才列（Pybricks 積木頁的 11 個產品）
function tocHtml(html, lang, h4 = false) {
  const items = [];
  for (const m of html.matchAll(h4 ? /<h([234]) id="([^"]+)">(?:<a [^>]*><span>)?([\s\S]*?)(?:<\/span><\/a>)?<\/h\1>/g : /<h([23]) id="([^"]+)">(?:<a [^>]*><span>)?([\s\S]*?)(?:<\/span><\/a>)?<\/h\1>/g)) {
    const text = stripEmoji(stripTags(m[3])).replace(/\s+/g, ' ').trim();
    if (text) items.push({ level: +m[1], id: m[2], text });
  }
  if (items.length < 3) return '';
  const li = items.map((it) => `<li class="toc-h${it.level}"><a href="#${encodeURI(it.id)}">${escAttr(it.text)}</a></li>`).join('');
  // 目錄 HTML 直接放在文章開頭（有切換列就放在切換列下方），預設收起＝手機版的樣子；桌機（≥1200px）由 <details> 裡的小腳本在解析當下
  // 打開並搬到右側欄。以前是先畫在右側／上方、等 site.js 才搬，慢網路下整頁往上跳（Lighthouse 手機 CLS 0.3）。
  const early = `<script>(function(d){if(!matchMedia('(min-width: 1200px)').matches)return;d.open=true;var n=d.parentNode,w=n.closest('.doc-wrap');if(w)w.appendChild(n);})(document.currentScript.parentNode)</script>`;
  return `<nav class="toc" aria-label="${UI[lang].toc}"><details><summary>${UI[lang].toc}</summary>${early}<ol>${li}</ol></details></nav>`;
}

// 舊版神攝手總覽頁：every <h2> section becomes a collapsible <details> (first one open),
// so the page stays short; the text is still in the HTML for search engines and find-in-page.
function collapseSections(html, file) {
  const start = html.search(/<h2 id=/);
  if (start < 0) return html;
  const sections = html.slice(start).split(/(?=<h2 id=)/);
  const count = (s, re) => (s.match(re) || []).length;
  const unbalanced = sections.find((s) => ['div', 'section', 'details', 'table'].some((t) =>
    count(s, new RegExp(`<${t}[\\s>]`, 'g')) !== count(s, new RegExp(`</${t}>`, 'g'))));
  if (unbalanced) { console.warn(`WARN ${file}: section HTML not balanced, sections left open`); return html; }
  return html.slice(0, start) + sections.map((s, i) => {
    const [, h2, rest] = s.match(/^(<h2[^>]*>[\s\S]*?<\/h2>)([\s\S]*)$/);
    // a link inside <summary> would swallow the click: drop the heading's anchor link
    const head = h2.replace(/<a href="#[^"]*" data-id="[^"]*" class="anchor"><span>([\s\S]*?)<\/span><\/a>/, '<span>$1</span>');
    return `<details class="acc"${i === 0 ? ' open' : ''}><summary>${head}</summary><div class="acc-body">${rest}</div></details>`;
  }).join('');
}

// schema.org Product + Offer：中文台幣、英文美金，都讀 products.json 的 msrp。沒有美金價的產品（只在台灣販售），英文頁不輸出
function productLd(key, lang, url, name, description) {
  const p = PRODUCT_DATA[key];
  const en = lang === 'en', price = p && p.msrp && p.msrp[en ? 'usd' : 'twd'];
  if (!price || p.legacy) return null; // 舊版不再販售：不標價格與庫存
  return {
    '@type': 'Product',
    '@id': SITE + url + '#product',
    name,
    description,
    sku: p[lang].badge.split(' · ')[0],
    image: SITE + (p.image || DEFAULT_OG),
    brand: { '@type': 'Brand', name: 'MBC-Pro Sensors' },
    manufacturer: { '@id': SITE + '/#organization' },
    offers: {
      '@type': 'Offer',
      url: SITE + url,
      price: String(price),
      priceCurrency: en ? 'USD' : 'TWD',
      // 每個版本都要先問的產品（site-ui.json 的 ask）不寫 InStock
      availability: 'https://schema.org/' + (p.zh.badge.includes('即將推出') ? 'PreOrder' : ui.hostsIn(key, 'ok').length ? 'InStock' : 'LimitedAvailability'),
      seller: { '@id': SITE + '/#organization' },
      // 台灣零售（使用者 2026-11-02 定）：運費固定 150 元；到貨 30 天內故障換新，不良品運費我們付、其他退貨運費買家付。
      // 海外運費每單另計、退貨照各國經銷商 → 英文頁只寫價格，不寫運送和退貨
      ...(en ? {} : {
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: { '@type': 'MonetaryAmount', value: '150', currency: 'TWD' },
          shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'TW' },
          // 使用者 2026-11-04 定：3～5 個工作天出貨、寄出後台灣本島 1～3 天送達、離島另計（GSC 11-03 通知缺 deliveryTime）。
          // 只放這組 TW；海外不加 shippingDetails／deliveryTime
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 5, unitCode: 'DAY' },
            transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
          },
        },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'TW',
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 30,
          returnMethod: 'https://schema.org/ReturnByMail',
          refundType: 'https://schema.org/ExchangeRefund',
          returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
          itemDefectReturnFees: 'https://schema.org/FreeReturn',
          merchantReturnLink: SITE + '/where-to-buy.html#shipping',
        },
      }),
    },
  };
}

// schema.org FAQPage from a faq.md page: each <h3> is a question, the text up to the next heading is its answer
function faqLd(html) {
  return {
    '@type': 'FAQPage',
    mainEntity: html.split(/<h3[^>]*>/).slice(1).map((part) => {
      const [q, rest] = part.split('</h3>');
      return { '@type': 'Question', name: stripTags(q), acceptedAnswer: { '@type': 'Answer', text: stripTags(rest.split(/<h[23][^>]*>/)[0]) } };
    }),
  };
}


// 字型不擋畫面：Barlow 放在自己網站（shell.css）；思源黑體只給電腦載入（手機系統字型就是同一類），等寬字只有說明文件用
const fontScript = (layout) => `document.documentElement.classList.add('js');if(matchMedia('(min-width:861px)').matches){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600${layout === 'site' ? '' : '&family=JetBrains+Mono:wght@400'}&display=swap';document.head.appendChild(l);}`;

function page({ lang, url, title, description, ogImage, alternates, jsonLd, extraHead = '', sidebar, body, langHref, layout = 'docs', bodyClass = '', noindex = false, toc = '', canonical = null, wide = false }) {
  const htmlLang = lang === 'en' ? 'en' : 'zh-TW';
  const abs = SITE + url;
  const credit = body.includes('/images/home/h-'); // 有主機照片的頁，頁尾帶照片出處（Arduino 那張是 CC BY，一定要標）
  const alt = alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${SITE + a.url}">`).join('\n  ');
  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
  <meta charset="UTF-8">
  <script>${HASH_REDIRECT}</script>
  <script>${langScript(lang === 'zh' ? (alternates.find((a) => a.hreflang === 'en') || {}).url : null)}</script>
  <title>${escAttr(title)}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0">
  <meta name="description" content="${escAttr(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
  <link rel="canonical" href="${canonical ? SITE + canonical : abs}">
  ${alt}
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="apple-touch-icon" href="/images/brand/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${abs}">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:description" content="${escAttr(description)}">
  <meta property="og:image" content="${SITE + ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="MBC-Pro Sensors">
  <meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'zh_TW'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(title)}">
  <meta name="twitter:description" content="${escAttr(description)}">
  <meta name="twitter:image" content="${SITE + ogImage}">
  ${extraHead}
  ${GA_SNIPPET}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <link rel="stylesheet" href="/assets/shell.css?v=${BUILD_ID}">
  <link rel="stylesheet" href="/assets/${layout === 'site' ? 'pages' : 'docs-base'}.css?v=${BUILD_ID}">${layout === 'site' ? '' : `
  <link rel="stylesheet" href="/assets/site.css?v=${BUILD_ID}">
  <link rel="stylesheet" href="/assets/docs.css?v=${BUILD_ID}">`}
  <link rel="stylesheet" href="/assets/content.css?v=${BUILD_ID}">
  <script>${fontScript(layout)}</script>
</head>
${layout === 'site' ? `<body class="ready site${bodyClass ? ' ' + bodyClass : ''}">
${ui.header(lang, url, langHref)}
<main id="main">
${body}
</main>
${ui.footer(lang, { credit })}` : `<body class="ready docs theme-light">
${ui.header(lang, url, langHref)}
<main class="dm"><div class="dm-in">
${sidebar}
<div class="doc-wrap${toc ? ' has-toc' : ''}${wide ? ' wide' : ''}"><article class="markdown-section" id="main">
${withToc(body, toc)}
</article></div>
</div></main>
${ui.footer(lang, { credit })}`}${/class="[^"]*\bblocks\b/.test(body) ? `
<script src="https://cdn.jsdelivr.net/npm/scratchblocks@3.6.4/build/scratchblocks.min.js" defer></script>
<script src="/scratchblocks-init.js" defer></script>` : ''}
<script src="/assets/site.js?v=${BUILD_ID}" defer></script>
</body>
</html>
`;
}

// 新版外觀（site-ui.mjs）
const ui = createUi({ BUILD, ROOT, GI, lineMessage, quote: prefilledQuote, quote2: prefilledQuote2, orderByMail, edition: (lang, h) => EDITION[lang][h], orderLine: (...a) => hostPage.orderLine(...a), PRODUCTS: PRODUCT_DATA, LINE_URL, QUOTE_MAIL, SOCIAL, LEGAL: FOOTER, readSidebar: (lang) => stripHidden(fs.readFileSync(path.join(ROOT, lang === 'en' ? 'en/_sidebar.md' : '_sidebar.md'), 'utf8')), mapHref, isLegacy, stripEmoji, navProducts, learnOf, learnItems, learnAlias, version: () => BUILD_ID, hasPage: (f) => pages.includes(f) && !GI.moved[f] });
// 「產品 × 主機」頁：首頁產品卡上的 9 款才有（sensors/<產品>/<主機>/index.md）；舊版和開發中的產品照原來的平台頁
const raw = new Map(); // 原稿檔名 → 建好的內文（html）和分頁（parts），產品 × 主機頁從這裡抽內容
const hostPage = createHostPage({ ui, GI, raw, swHref: gSwUrl, escAttr, plainWords: ui.plain,
  learnLinks: (lang, k, h, s) => learnOf(lang, k, h, s ? [s] : null).flatMap((g) => g.items.map((x) => [x.url, LK[lang].kinds[x.kind]])) });
const hostPageOf = (file) => { const m = file.match(/^(?:en\/)?sensors\/([^/]+)\/([^/]+)\/index\.md$/); return m && ui.stateOf(m[1], m[2]) ? { k: m[1], h: m[2] } : null; };
const productPage = createProductPage({ BUILD, GI, PRODUCTS: PRODUCT_DATA, ui, enter: gEnter, quote: prefilledQuote, quote2: prefilledQuote2, escAttr });

// -------------------------------------------------------------------- build
const BUILD_ID = Date.now().toString(36);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 互動教學頁最下面的「還沒有這款？」：教學代號 → 產品，寫法 → 主機。舊版神攝手介紹現在賣的神攝手
function learnBuy(file, lang) {
  const [, t, kind] = file.match(/learn\/([^/]+)\/([^/]+)\.html$/), legacy = LEARN_LEGACY.test(file);
  const ks = legacy ? ['unicam'] : Object.keys(LEARN).filter((k) => LEARN[k].includes(t)), h = Object.keys(LEARN_KINDS).find((x) => Object.values(LEARN_KINDS[x]).flat().includes(kind));
  if (!ks.length || !h) throw new Error(`${file}: 不知道是哪個產品或主機，LEARN、LEARN_KINDS 要補`);
  return ui.learnBuy(lang, ks, h, { legacy });
}

// 1. copy static assets (everything tracked except sources / tooling)
const SKIP = [/\.md$/, /^_build\//, /^\.github\//, /^\.agents\//, /^\.gitignore$/, /^index\.html$/, /^sitemap\.xml$/];
for (const f of tracked) {
  if (SKIP.some((re) => re.test(f))) continue;
  const src = path.join(ROOT, f);
  if (!fs.existsSync(src)) continue;
  const dst = path.join(OUT, f);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  if (LEARN_PAGE.test(f)) {
    const lang = f.startsWith('en/') ? 'en' : 'zh';
    let t = fs.readFileSync(src, 'utf8');
    // 舊版神攝手的互動教學：頂部導覽列後面插停止支援提示
    if (LEARN_LEGACY.test(f)) {
      const i = t.indexOf('</nav>');
      if (i < 0) console.warn(`WARN ${f}: 找不到 </nav>，沒插舊版提示`);
      else t = t.slice(0, i + 6) + legacyLearnBar(lang) + t.slice(i + 6);
    }
    // 商標聲明：插在 </body> 前（頁面自己的 <script> 都在前面，不影響）
    const j = t.lastIndexOf('</body>');
    if (j < 0) throw new Error(`${f}: 找不到 </body>，沒辦法加商標聲明`);
    fs.writeFileSync(dst, learnPage(t.slice(0, j) + learnBuy(f, lang) + learnFooter(lang) + '\n' + t.slice(j), { lang, file: f, v: BUILD_ID }));
    continue;
  }
  fs.copyFileSync(src, dst);
}
fs.cpSync(path.join(BUILD, 'assets'), path.join(OUT, 'assets'), { recursive: true });
ui.whereAssets(path.join(OUT, 'assets')); // 世界地圖底圖、時區表
// 互動教學頁的樣式：字型跟 shell.css 一樣，表格跟 content.css 一樣，建置時接在後面，不用維護兩份
{
  const css = (f) => fs.readFileSync(path.join(BUILD, 'assets', f), 'utf8');
  const table = (css('content.css').match(/\/\* -+ 表格[\s\S]*?(?=\/\* -+ 程式碼)/) || [''])[0];
  if (!table) throw new Error('content.css 找不到表格段落，互動教學頁會沒有表格樣式');
  fs.writeFileSync(path.join(OUT, 'assets', 'learn.css'), [...(css('shell.css').match(/^@font-face .*$/gm) || []), css('learn.css'), table, css('order-dlg.css')].join('\n'));
  // 按 LINE、Email 的小視窗只有一份，接到一般頁面和互動教學頁都會載入的檔案裡
  fs.writeFileSync(path.join(OUT, 'assets', 'shell.css'), css('shell.css') + css('order-dlg.css'));
  for (const f of ['site.js', 'learn.js']) fs.writeFileSync(path.join(OUT, 'assets', f), css('order-dlg.js') + css(f));
  for (const f of ['order-dlg.css', 'order-dlg.js']) fs.rmSync(path.join(OUT, 'assets', f));
}
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

// 2. render pages
const pageSet = new Set(pages);
const homeHead = JSON.parse(fs.readFileSync(path.join(BUILD, 'home.json'), 'utf8'));
const searchIndex = { zh: [], en: [] };
const sitemap = [];
// 先把每一頁的內文準備好（jobs），全部準備完才輸出：說明頁拆成幾頁、段落搬到哪一頁，別頁的連結要跟著改
const jobs = [];
const partsOf = new Map(); // 原稿檔名 → 這頁拆成哪幾頁（'', values, commands, examples）
const anchorUrl = new Map(); // 「/…/ide.html#錨點」→ 錨點搬到的網址
const partUrl = (url, k) => (k ? url.replace(/\.html$/, `-${k}.html`) : url);
// 已整合到新頁的舊頁：不出頁面，舊網址自動轉過去；新頁沒有的段落搬到軟體說明頁（moved.mjs）
const moved = createMoved({ SITE, GI, files: pages, read: (f) => stripMoved(readSrc(f)), fenceMap, demote, raw, anchorUrl, urlFor, partUrl, hostUrl: gHostUrl, swUrl: gSwUrl, label: movedLabel, order: ui.D.order, nameOf: ui.nameOf,
  combo: (k, h) => !!h && !!ui.stateOf(k, h), render: (md, file, lang) => refItems(longNotes(testedNotes(plain(renderMarkdown(hexBlocks(md), file, lang)))), lang) });
// page＝這份說明的第一頁（同頁錨點「#ex1」是照原稿寫的，要用原稿那一頁去查）
const relink = (doc, url, page = url) => doc.replace(/href="(\/[^"#]*\.html|)#([^"]+)"/g, (all, u, id) => {
  const to = anchorUrl.get(`${u || page}#${decodeURIComponent(id)}`);
  return to && to !== url ? `href="${to}#${id}"` : u && to === url ? `href="#${id}"` : all;
});

// 英文的六角形積木 <Pathfinder …> 會被瀏覽器當成標籤吃掉（圖變空白），先跳脫
const hexBlocks = (src) => src.replace(/(<pre class="blocks"[^>]*>)([\s\S]*?)(<\/pre>)/g, (m, a, b, c) => a + b.replace(/<(?=[A-Za-z])/g, '&lt;') + c);

for (const file of pages) {
  const lang = file.startsWith('en/') ? 'en' : 'zh';
  const url = urlFor(file);
  let src = stripHidden(fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/^﻿/, ''));
  // 三層導覽：<!-- guide: 產品/主機(/軟體) -->；「安裝與設定」include 與「範例」抽取在這裡展開
  const gm = src.match(/^<!-- guide: ([^/\s]+)\/([^/\s]+)(?:\/([^/\s]+))? -->/m);
  const guide = gm ? { key: gm[1], host: gm[2], sw: gm[3] || null } : null;
  if (guide) src = expandExamples(expandIncludes(src), lang);
  src = hexBlocks(src);
  // 舊頁：<!-- moved: 新頁 -->（gen-guides 補的標記；標記被別的產生器蓋掉時用 guides-index 的對照）
  const movedMd = (src.match(/^<!-- moved: (\S+) -->/m) || [])[1] || GI.moved[file] || null;
  const movedUrl = movedMd ? mapHref(movedMd, file) : null;
  let html = renderMarkdown(src, file, lang);
  if (movedUrl) {
    html = html.replace(/<p class="moved-note">[\s\S]*?<\/p>\s*/, '');
    html = `<div class="moved-bar" role="note">${icon('arrow-right')}<span>${GL[lang].moved}<a href="${movedUrl}">${escAttr(movedLabel(movedMd))}</a></span></div>` + html;
  }
  // 舊版（legacy）產品的子頁：最上面放停止支援提示（產品首頁＝舊版總覽，自己寫）
  const legacyM = file.match(/^(?:en\/)?sensors\/([^/]+)\/(.+)$/);
  if (legacyM && isLegacy(legacyM[1]) && legacyM[2] !== 'index.md') html = legacyBar(lang) + html;
  html = refItems(longNotes(testedNotes(plain(html))), lang);
  // 舊的範例頁：每個範例收成一列
  let folded = false;
  if (!guide) {
    const EX = { only: /^(?:App )?(?:範例|Example)\s*\d|^\d\uFE0F?\u20E3/i };
    html = foldBy(html, 3, EX);
    const f = movedUrl ? null : foldPage(html, file);
    if (f) { folded = f !== html; html = f; } else html = foldBy(html, 2, EX);
  }
  for (const tag of ['div', 'section']) {
    const open = (html.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
    const close = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (open !== close) console.warn(`WARN ${file}: ${open} <${tag}> vs ${close} </${tag}> — page layout will break`);
  }

  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
  const h1Text = stripEmoji(stripTags(h1 || '')) || 'MBC-Pro Sensors';
  const product = (file.match(/sensors\/([^/]+)\//) || [])[1];
  const isProductIndex = /sensors\/[^/]+\/index\.md$/.test(file);
  const isArticle = /^(en\/)?articles\/(?!index\.md$)/.test(file);
  const productName = product && PRODUCTS[lang][product];

  // counterpart in the other language
  const otherFile = lang === 'en' ? file.slice(3) : 'en/' + file;
  const hasOther = pageSet.has(otherFile);
  const zhUrl = lang === 'zh' ? url : (hasOther ? urlFor(otherFile) : null);
  const enUrl = lang === 'en' ? url : (hasOther ? urlFor(otherFile) : null);
  const alternates0 = [];
  if (zhUrl) alternates0.push({ hreflang: 'zh-TW', url: zhUrl });
  if (enUrl) alternates0.push({ hreflang: 'en', url: enUrl });
  if (zhUrl) alternates0.push({ hreflang: 'x-default', url: zhUrl });
  const langHref0 = hasOther ? urlFor(otherFile) : (lang === 'en' ? '/' : '/en/');

  // title / description
  const home = homeHead[url];
  // 原稿可以自己寫：<!-- title: … -->、<!-- description: … -->（各一行）
  const meta = (n) => ((src.match(new RegExp(`^<!-- ${n}: (.+?) -->`, 'm')) || [])[1] || '');
  // 第 2、3 層頁面的 H1 已經含產品名，不再重複
  let title = home ? home.title : meta('title') || `${h1Text}${productName && !isProductIndex && !h1Text.includes(productName) ? ' – ' + productName : ''} | MBC-Pro Sensors`;
  const pitch = isProductIndex && PRODUCT_DATA[product] && !isLegacy(product) && PRODUCT_DATA[product][lang].pitch;
  let description = home ? home.description : meta('description') || pitch || describe(html) || homeHead[lang === 'en' ? '/en/' : '/'].description;
  // product sub-pages (setup guides) share opening text across products: lead with the product name so each is unique
  if (product && !isProductIndex && productName && !description.includes(productName)) {
    description = `${productName}${lang === 'en' ? ': ' : '：'}${description}`;
    if (description.length > 155) description = description.slice(0, 152) + '…';
  }

  // breadcrumbs
  const crumbs = [{ name: UI[lang].home, url: lang === 'en' ? '/en/' : '/' }];
  if (isArticle) crumbs.push({ name: lang === 'en' ? 'Articles' : '教學文章', url: lang === 'en' ? '/en/articles/' : '/articles/' });
  if (product && !isProductIndex && productName) crumbs.push({ name: productName, url: urlFor(`${lang === 'en' ? 'en/' : ''}sensors/${product}/index.md`) });
  if (guide && guide.sw) crumbs.push({ name: GHOST[guide.host].name[lang], url: gHostUrl(lang, guide.key, guide.host) });
  if (!home) crumbs.push({ name: h1Text, url });
  if (crumbs.length > 2) {
    const trail = crumbs.slice(0, -1).map((c) => `<a href="${c.url}">${escAttr(c.name)}</a>`).join('<span>›</span>');
    html = html.replace(/<\/h1>/, `</h1><nav class="breadcrumbs"${product ? ' data-quiet' : ''} aria-label="breadcrumb">${trail}</nav>`);
  }
  const isProductPage = isProductIndex && !isLegacy(product);
  if (isProductPage) html = productPage.render(product, lang, file, html.replace(/<h1[\s\S]*?<\/h1>/, ''));
  else if (isProductIndex) html = collapseSections(html.replace('<!-- platform-grid -->', platformGrid(product, lang)), file);


  if (guide) {
    const lb = learnBox(lang, guide.key, guide.host, null, 'host'), own = html.includes('<!-- learn-box -->');   // 頁面自己指定互動教學框的位置
    html = html.replace('<!-- sw-grid -->', swGridHtml(lang, guide.key, guide.host) + (own ? '' : lb)).replace('<!-- learn-box -->', lb);
    if (!guide.sw) html = switcherHtml(lang, guide) + html;
  }
  // 沒進三層導覽的平台頁（神攝手 × MATRIX）自己寫格子：<!-- tiles: 主機 [[圖示, 連結, 名稱, 說明], …] -->
  html = html.replace(/<!-- tiles: (\w+) (\[\[.*\]\]) -->/g, (_, h, j) => `<div class="pick-grid pick-sw pg-${h}">${JSON.parse(j).map(([ic, href, n, tag]) => `<a class="pick-tile" href="${mapHref(href, file)}"><span class="pt-img">${icon(ic, 'i gi')}</span><span class="pt-name">${n}</span><span class="pt-tag">${tag}</span></a>`).join('')}</div>`);
  // 軟體頁拆成 開始使用｜讀值｜命令｜範例；段落太少的不拆
  const GUIDE_HEAD = /^[\s\S]*?<\/h1>(?:<nav class="breadcrumbs"[\s\S]*?<\/nav>)?/;
  const guideHead = guide && guide.sw ? (html.match(GUIDE_HEAD) || [''])[0] : '';
  const parts = guideHead ? splitParts(html.slice(guideHead.length), file) || { '': html.slice(guideHead.length) } : null;
  const movedIds = {}; // 錨點 → 搬到哪一頁（values、commands、examples）
  if (parts) {
    partsOf.set(file, Object.keys(parts));
    for (const [k, h] of Object.entries(parts)) for (const m of h.matchAll(/<(?:h[2-6]|section|span)\b[^>]*\bid="([^"]+)"/g)) {
      anchorUrl.set(`${url}#${m[1]}`, partUrl(url, k));
      if (k) movedIds[m[1]] = k;
    }
  }
  raw.set(file, { html, parts: parts && { ...parts, ...(parts.examples ? { examples: foldExamples(dropFirstH2(parts.examples)) } : {}) } });
  if (moved.is(file)) continue;
  const combo = hostPageOf(file);
  const whole = { html, url, title, description, crumbs, langHref: langHref0, alternates: () => alternates0 };
  jobs.push((part) => {
  let { html, url, title, description, crumbs } = whole;
  const alternates = part ? (() => {
    const has = (l) => (partsOf.get(l === lang ? file : otherFile) || []).includes(part);
    return whole.alternates().filter((x) => (x.hreflang === 'en' ? has('en') : has('zh'))).map((x) => ({ ...x, url: partUrl(x.url, part) }));
  })() : whole.alternates();
  const langHref = part ? ((alternates.find((x) => x.hreflang === (lang === 'en' ? 'zh-TW' : 'en')) || {}).url || whole.langHref) : whole.langHref;
  if (parts) {
    const name = PART_NAME[lang], list = PARTS.filter((k) => parts[k] !== undefined);
    let body = parts[part];
    if (part) {
      const names = [...body.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/g)].map((m) => stripEmoji(plainText(m[1].replace(/<small>[\s\S]*?<\/small>/, '')).replace(/^(?:\d\uFE0F?\u20E3\s*)+|^(?:範例|Example)\s*\d+\s*[：:]\s*/i, ''))).filter((x) => x && !Object.values(name).includes(x));
      url = partUrl(url, part);
      title = `${name[part]} – ${h1Text} | MBC-Pro Sensors`;
      description = lang === 'en' ? `${h1Text}, ${name[part].toLowerCase()}: ${names.join(', ')}` : `${h1Text} 的${name[part]}：${names.join('、')}`;
      if (description.length > 155) description = description.slice(0, 152) + '…';
      crumbs = [...crumbs, { name: name[part], url }];
      const h2 = (body.match(/<h2 id=/g) || []).length;
      if ((h2 === 1 || part === 'examples') && !/^\s*<h2 id="(?:更多寫法|more-ways)/.test(body)) body = dropFirstH2(body);
      if (part === 'values') body = tidyValues(body, name[part]);
      if (part === 'examples') body = foldExamples(body);
      const more = moved.extra(file, part);
      body = more.top + body + more.bottom;
    } else {
      body = body.replace(/^\s*<p>(?:這一頁只講|This page covers)[\s\S]*?<\/p>/, '');
      body = learnBox(lang, guide.key, guide.host, [guide.sw], 'sw') + body + moved.extra(file).bottom;
    }
    const at = list.indexOf(part), step = (k, cls, label) => (k === undefined ? '' : `<a class="${cls}" href="${partUrl(whole.url, k)}"><span>${label}</span><b>${name[k]}</b></a>`);
    const tabs = list.length > 1 ? `<nav class="parts" aria-label="${lang === 'en' ? 'Sections of this guide' : '這份說明的四個部分'}">${list.map((k) => `<a href="${partUrl(whole.url, k)}"${k === part ? ' aria-current="page"' : ''}>${name[k]}</a>`).join('')}</nav>` : '';
    const next = list.length > 1 ? `<nav class="nextp" aria-label="${lang === 'en' ? 'Previous and next' : '上一頁、下一頁'}">${step(list[at - 1], 'pv', lang === 'en' ? 'Previous' : '上一頁')}${step(list[at + 1], 'nx', lang === 'en' ? 'Next' : '下一頁')}</nav>` : '';
    // 舊連結的錨點（#讀值、#v01…）搬到別頁了：一打開就轉過去
    const jump = !part && Object.keys(movedIds).length ? `<script>(function(m){function go(){var h=location.hash,k=m[decodeURIComponent(h.slice(1))];if(k)location.replace(location.pathname.replace(/(\\.html)?$/,'-'+k+'.html')+h);}go();addEventListener('hashchange',go);})(${JSON.stringify(movedIds).replace(/</g, '\\u003c')})</script>` : '';
    const h1Html = guideHead.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/, (m, at_) => `<h1${at_}>${list.length > 1 ? `${name[part]}<span class="vh"> – ${escAttr(h1Text)}</span>` : escAttr(h1Text)}</h1>`)
      .replace(/(<nav class="breadcrumbs"[^>]*>[\s\S]*?)<\/nav>/, (m, t) => (part ? `${t}<span>›</span><a href="${whole.url}">${escAttr(h1Text)}</a></nav>` : m));
    html = jump + switcherHtml(lang, guide) + tabs + h1Html + body + next;
  }
  if (combo) {
    html = hostPage.render(combo.k, combo.h, lang, html);
    description = hostPage.description(combo.k, combo.h, lang);
  }
  if (/^(?:en\/)?reference\.md$/.test(file)) html = html.replace(/(?=<h2 id=)/, () => moved.refValues(lang));
  if (isProductIndex && isLegacy(product)) html += collapseSections(moved.legacyValues(product, lang), file).replace(' open>', '>');
  const layout = isProductPage || combo || src.includes('<!-- layout: site -->') ? 'site' : 'docs';
  // 網站版型的標題不當連結（id 還在，別頁照樣連得到）：手機上才不會有一排按不準的小連結
  html = ui.expand(html, lang, file);
  if (layout === 'site') html = html.replace(/<a href="#[^"]*" data-id="[^"]*" class="anchor"><span>([\s\S]*?)<\/span><\/a>/g, '$1');
  // edition chooser pages (SPIKE / EV3 hub) are navigation only: keep them out of the index and the sitemap;
  // micro:bit 範例頁在擴充上機驗證前也先不收錄
  // 只有一種軟體的平台頁標 <!-- noindex -->；產品 × 主機頁（combo）全部收錄
  const noindex = /(spike|ev3)-hub\.md$/.test(file) || /microbit-examples\.md$/.test(file) || (src.includes('<!-- noindex -->') && !combo);
  // 右側目錄：文件頁（非產品 index，產品 index 的 h2 已摺成 details）
  const toc = layout === 'docs' && !isProductIndex && !folded && !(parts && Object.keys(parts).length > 1) && !src.includes('<!-- toc: none -->') ? tocHtml(html, lang, src.includes('<!-- toc: h4 -->')) : '';

  // 首頁的產品清單跟產品卡同一份資料，home.json 只留清單名稱
  if (home) home.jsonLd['@graph'].find((x) => x['@type'] === 'ItemList').itemListElement = ui.itemList(lang, SITE);
  const jsonLd = home ? home.jsonLd : {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isArticle ? 'Article' : product && !isProductIndex ? 'TechArticle' : 'WebPage',
        ...(isArticle ? { headline: h1Text, datePublished: firstCommit(file), author: { '@id': SITE + '/#organization' } } : {}),
        '@id': SITE + url + '#webpage',
        url: SITE + url,
        name: title,
        description,
        inLanguage: lang === 'en' ? 'en' : 'zh-TW',
        image: SITE + ogImageFor(product, lang),
        dateModified: lastmod(file),
        isPartOf: { '@id': SITE + '/#website' },
        publisher: { '@id': SITE + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.url })),
      },
      ...(isProductIndex ? [productLd(product, lang, url, h1Text, description)].filter(Boolean) : []),
      ...(/(^|\/)faq\.md$/.test(file) ? [faqLd(html)] : []),
    ],
  };

  const out = page({
    lang, url, title, description, ogImage: ogImageFor(product, lang), alternates, jsonLd,
    extraHead: home && home.keywords ? `<meta name="keywords" content="${escAttr(home.keywords)}">` : '',
    sidebar: layout === 'site' ? '' : ui.side(lang, whole.url, { product, guide }), body: html, langHref, layout, bodyClass: url === '/' || url === '/en/' ? 'home' : '', noindex, toc, wide: src.includes('<!-- layout: wide -->'),
    canonical: movedUrl ? movedUrl.replace(/#.*$/, '') : null,
  });
  const outFile = path.join(OUT, url.endsWith('/') ? url + 'index.html' : url);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, relink(finishPage(out), url, whole.url));

  // 舊頁（已整合到新頁）不進站內搜尋與 sitemap
  if (!movedUrl) searchIndex[lang].push({ t: (part ? `${PART_NAME[lang][part]}：` : '') + h1Text + (productName && !isProductIndex && !h1Text.includes(productName) ? ` – ${productName}` : ''), u: url, x: stripEmoji(stripTags(html.replace(/<h1[\s\S]*?<\/h1>/, ''))).slice(0, 4000) });
  if (!noindex && !movedUrl) sitemap.push({ url, lastmod: lastmod(file), alternates, priority: home ? '1.0' : isProductIndex ? '0.9' : part ? '0.6' : '0.7' });
  });
  jobs[jobs.length - 1].parts = parts ? PARTS.filter((k) => parts[k] !== undefined) : [''];
}
moved.prepare();
let written = 0;
for (const job of jobs) for (const part of job.parts) { job(part); written++; }

fs.writeFileSync(path.join(OUT, 'search-index-zh.json'), JSON.stringify(searchIndex.zh));
fs.writeFileSync(path.join(OUT, 'search-index-en.json'), JSON.stringify(searchIndex.en));

// 3. sitemap.xml
const sm = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
for (const s of sitemap) {
  sm.push('  <url>', `    <loc>${SITE + s.url}</loc>`, `    <lastmod>${s.lastmod}</lastmod>`, `    <priority>${s.priority}</priority>`);
  for (const a of s.alternates) sm.push(`    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${SITE + a.url}"/>`);
  sm.push('  </url>');
}
sm.push('</urlset>', '');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sm.join('\n'));

// 3.5 拿掉的頁面：舊網址自動轉到新頁（別人貼過的連結不會斷），不進 sitemap 和站內搜尋
const GONE = { '/wro-rules.html': ['/competitions.html', '影片'], '/en/wro-rules.html': ['/en/competitions.html', 'Videos'] };
for (const [from, [to, name]] of Object.entries(GONE)) {
  fs.writeFileSync(path.join(OUT, from), `<!DOCTYPE html>
<html lang="${from.startsWith('/en/') ? 'en' : 'zh-TW'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name} | MBC-Pro Sensors</title><link rel="canonical" href="${SITE + to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">${name}</a></p></body></html>
`);
}

// 3.6 已整合的舊頁：轉到新頁的對應段落；站內（含互動教學頁）連到舊頁的連結直接改連新頁
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    if (!e.name.endsWith('.html')) continue;
    const t = fs.readFileSync(f, 'utf8'), n = moved.relink(t, '/' + path.relative(OUT, f).split(path.sep).join('/').replace(/index\.html$/, ''));
    if (n !== t) fs.writeFileSync(f, n);
  }
})(OUT);
for (const f of moved.files) { const to = path.join(OUT, urlFor(f)); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, moved.page(f)); }

// 4. 404 page — also rescues old .md and Docsify hash URLs
const notFound = page({
  lang: 'zh', url: '/404.html', title: '找不到頁面 | MBC-Pro Sensors', description: '找不到此頁面，請回到首頁或使用上方選單。',
  ogImage: DEFAULT_OG, alternates: [], jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Not found' },
  extraHead: `<meta name="robots" content="noindex"><script>(function(){var p=location.pathname;if(/\\.md$/.test(p)){var u=p.replace(/\\.md$/,'');if(/\\/README$/.test(u))u=u.slice(0,-6);else if(/\\/index$/.test(u))u=u.slice(0,-5);else u+='.html';location.replace(u);}})();</script>`,
  layout: 'site',
  body: '<div class="wrap"><div class="ph"><h1>找不到這個頁面</h1><p>網址可能已經更新，請從上方選單重新找，或回到首頁<br><span lang="en">Page not found. Use the menu above or go back to the home page</span></p></div><p class="bt"><a class="ubtn" href="/">回到首頁</a> <a class="ubtn ghost" href="/en/">English home</a></p></div>',
  langHref: '/en/',
});
fs.writeFileSync(path.join(OUT, '404.html'), finishPage(notFound));

if (IMG.missing.size) console.warn(`WARN 產品照缺小尺寸 ${[...IMG.missing].join(' ')}：跑 py -3 _build/tools/img_sizes.py`);
if (ytMissing.size) console.warn(`WARN YouTube 縮圖缺 ${[...ytMissing].join(' ')}：跑 py -3 _build/tools/yt_thumbs.py ${[...ytMissing].join(' ')}`);
console.log(`Built ${written} pages (+${moved.files.length} 舊網址轉到新頁) -> ${path.relative(ROOT, OUT)}/`);
