// 新版外觀（2026-12 改版）：上方選單、頁尾、產品卡文字、影片頁、價格表、說明文件左側選單。首頁的區塊在 home-page.mjs。
// build.mjs 把資料和工具傳進來（createUi(ctx)），這個檔只管組 HTML。
// 短文案在 site-ui.json，價格與規格在 products.json；頁面文字在各自的 .md。
// Markdown 裡用 <!-- ui: 名稱 --> 插入清單，名稱見最下面的 blocks。
import fs from 'node:fs';
import path from 'node:path';
import { createWhere } from './where.mjs';
import { createHome } from './home-page.mjs';

const ICO = {
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  play: '<path d="M6 3v18l14-9z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  file: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
};
export const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICO[n]}</svg>`;

const NAV = {
  zh: [['products', '產品', '/#products'], ['learn', '教學', '/learn/'], ['results', '影片', '/competitions.html'], ['buy', '購買', '/where-to-buy.html']],
  en: [['products', 'Products', '/en/#products'], ['learn', 'Tutorials', '/en/learn/'], ['results', 'Videos', '/en/competitions.html'], ['buy', 'Buy', '/en/where-to-buy.html']],
};
// 這個網址算在上方選單的哪一項。支援那幾頁（support）選單上沒有，header() 標在「教學」
function navKey(url) {
  const u = url.replace(/^\/en\//, '/');
  if (/^\/sensors\/\w+\/\w+\/$/.test(u)) return 'learn'; // 產品 × 主機頁
  if (/^\/sensors\//.test(u)) return 'products';
  if (/^\/(learn|articles)\//.test(u)) return 'learn';
  if (/^\/competitions\./.test(u)) return 'results';
  if (/^\/(where-to-buy|guide|distributors)\./.test(u)) return 'buy';
  if (/^\/(support|faq|downloads|pybricks-blocks|i2c-protocol|makeblock|matrix|microbit|reference)\./.test(u)) return 'support';
  return '';
}

const T = {
  zh: {
    home: '/', nav: '主選單', menu: '選單', lang: 'EN', langFull: 'English', cta: 'LINE 訂購', cta2: 'Email 訂購', copy: '複製', gmail: '用 Gmail 開啟',
    ask: '有問題，直接問工程師', askSub: '告訴我們你的主機型號，3 個工作天內回覆', more: '更多', social: '影片和貼文',
    moreLinks: [['支援與報修', '/support.html'], ['常見問題', '/faq.html'], ['經銷合作', '/distributors.html'], ['隱私權政策', '/privacy.html'], ['服務條款', '/terms.html']],
    owner: '少伯創意機器人有限公司（MBC Robot）',
    credit: '照片出處', creditText: 'Arduino <a href="https://www.sparkfun.com/arduino-uno-r3.html">SparkFun Electronics</a>（<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>），已去背；SPIKE 和 EV3 是 LEGO 原廠照片，mBot 是 Makeblock 原廠照片，MATRIX 是 MATRIX Robotics 原廠照片，micro:bit 是賣場商品照',
    search: '搜尋說明文件', intro: '產品介紹', ref: '讀值參考', other: '換產品', sideBtn: '全部說明',
    f1: '你的主機是哪一台', f1p: '{p}接哪一台主機', f2: '你的產品是哪一款', f2h: '接 {h} 的是哪一款產品', reset: '看全部', none: '沒有 {h} 版', no: '{p}沒有 {h} 版', has: '有這些版本，點一台看教學', guideOf: '教學', table: '全部產品和主機一覽', product: '產品', guide: '讀值教學',
    allPlay: '全部互動教學',
    tags: ['請先問', '測試中', '即將推出'],
    tag: { ask: '先詢問', testing: '測試中', unverified: '還沒驗證', coming: '即將推出' }, askTitle: '訂購前請先問',
    used: (a) => `他們用的是${a.length > 1 ? `循行者，看 ${a.join('或 ')}` : a[0]}`, usedShort: { line8: '8 路', line16: '16 路' },
    school: ['學校要報價單？', '傳這些資料給我們：學校全名、統編、產品、數量、主機、希望日期和聯絡人。3 個工作天內回覆', '用 LINE', '用 Email'],
    devAsk: '用 LINE 問上市時間', own: '還沒有這款？', ownMany: '還沒有掌控者？', ownDev: '這款還在開發中', ownOld: '現在賣的是新版神攝手', only: '台灣建議售價，只含產品，不含到校安裝、教學和保養', see: '看產品',
    soon: '開發中', play: '看影片', video: (t) => `${t} 比賽影片`, nt: 'NT$',
  },
  en: {
    home: '/en/', nav: 'Main menu', menu: 'Menu', lang: '中文', langFull: '中文', cta: 'Order or ask', cta2: 'Order on LINE', copy: 'Copy', gmail: 'Open in Gmail',
    ask: 'Questions? Ask our engineers', askSub: 'Tell us your hub or board. We reply within 3 business days', more: 'More', social: 'Follow us',
    moreLinks: [['Support and repairs', '/en/support.html'], ['FAQ', '/en/faq.html'], ['Become a distributor', '/en/distributors.html'], ['Privacy policy', '/en/privacy.html'], ['Terms of use', '/en/terms.html']],
    owner: 'Shaobo Creative Robotics Company Limited (MBC Robot)',
    credit: 'Photo credits', creditText: 'Arduino <a href="https://www.sparkfun.com/arduino-uno-r3.html">SparkFun Electronics</a> (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>), background removed. SPIKE and EV3: LEGO product photos. mBot: Makeblock product photo. MATRIX: MATRIX Robotics product photo. micro:bit: retailer product photo',
    search: 'Search the docs', intro: 'Product page', ref: 'Reading reference', other: 'Change product', sideBtn: 'All pages',
    f1: 'Which hub or board do you have?', f1p: 'Which hub or board will the {p} plug into?', f2: 'Which product do you have?', f2h: 'Which product are you using with {h}?', reset: 'Show all', none: 'No {h} edition', no: 'There is no {h} edition of the {p}', has: 'It comes in these editions. Pick one to open its guide', guideOf: 'Guide', table: 'All products and hosts', product: 'Product', guide: 'Guide',
    allPlay: 'All interactive tutorials',
    tags: ['Ask first', 'In testing', 'Coming soon'],
    tag: { ask: 'Ask first', testing: 'In testing', unverified: 'Not tested yet', coming: 'Coming soon' }, askTitle: 'Ask before you order',
    used: (a) => (a.length > 1 ? `They used the Pathfinder. See the ${a.join(' or the ')}` : `They used the ${a[0]}`), usedShort: { line8: '8-Way', line16: '16-Way' },
    school: ['School, club or team order?', 'For a written quote, send us your school or club name, country, products, quantities, hub, the date you need them and a contact name. We reply within 3 business days', 'LINE', 'Email us'],
    devAsk: 'Ask about the release', own: "Don't have one yet?", ownMany: "Don't have a Controller yet?", ownDev: 'This product is still in development', ownOld: 'The current model is the SharpShot Vision', only: 'Suggested retail price. Shipping, import duty and local tax not included', see: 'See the product',
    soon: 'In development', play: 'Watch the video', video: (t) => `${t}, competition video`, nt: 'US$',
  },
};

const MAIL = 'contactmbcrobot@gmail.com';

export function createUi(ctx) {
  const { BUILD, GI, PRODUCTS, LINE_URL, QUOTE_MAIL, SOCIAL, LEGAL } = ctx;
  const D = JSON.parse(fs.readFileSync(path.join(BUILD, 'site-ui.json'), 'utf8'));
  const pre = (lang) => (lang === 'en' ? '/en' : '');
  const HOSTS = Object.keys(D.hosts);
  const L = (o, lang) => (o && (o[lang] || o.zh)) || '';
  // 產品卡 [品名, 賣點, 主機]；主機那段的 {ok}、{hosts} 照 state() 產生
  const cardText = {};
  const card = (k, lang) => (cardText[lang + k] ||= D.cards[k][lang].map((s) => s.replace('{ok}', () => okLine(k, lang)).replace('{hosts}', () => hostLine(k, lang))));
  // 一段一段斷行；英文品名的「8-Way」「6-Port」不從連字號斷開
  const nb = (lang, ...a) => a.map((x) => `<span class="nb">${lang === 'en' ? x.replace(/\b\d+-[A-Z][a-z]+/g, '<span class="nb">$&</span>') : x}</span>`).join(lang === 'en' ? ' ' : '');
  const hn = (id, lang) => `<span class="hn" style="--c:var(--h-${id})">${D.hosts[id][lang === 'en' ? 1 : 0]}</span>`;
  const ask = (lang, cls, label) => (lang === 'en'
    ? `<a class="${cls}" href="${QUOTE_MAIL}">${label}</a>`
    : `<a class="${cls}" href="${LINE_URL}" target="_blank" rel="noopener">${label}</a>`);
  // 訂購按鈕一組：中文「LINE 訂購」「Email 訂購」，訊息都先寫好產品和版本；英文一顆，帶到購買頁，那裡 Email 和 LINE 都有
  const amp = (href) => href.replace(/&/g, '&amp;');
  const orderBtns = (lang, name, edition, st) => `<div class="od">${lang === 'en' ? `<a class="ubtn" href="/en/where-to-buy.html#quote">${T.en.cta}</a>`
    : `<a class="ubtn" href="${ctx.quote(lang, name, edition, st)}" target="_blank" rel="noopener">${T.zh.cta}</a><a class="ubtn ghost" href="${amp(ctx.quote2(lang, name, edition, st))}">${T.zh.cta2}</a>`}</div>`;
  // 產品的主機和軟體：[{ id, url, sws: [{ id, url, name }] }]。神攝手不在共用索引裡，每個主機只有一頁讀值教學，資料由 build.mjs 的 navProducts 給
  const hostsOf = (k, lang) => {
    const p = GI.products[k], base = `${pre(lang)}/sensors/${k}/`;
    if (p) return p.hosts.map((h) => ({ id: h.id, url: `${base}${h.id}/`, sws: h.sws.map((s) => ({ id: s, url: `${base}${h.id}/${s}.html`, name: L(GI.hosts.find((x) => x.id === h.id).software.find((x) => x.id === s).name, lang) })) }));
    const e = ctx.navProducts(lang).find(([x]) => x === k);
    return ((e && e[1].extra) || []).map((h) => ({ id: h.id, url: h.url, sws: [{ id: 'guide', url: h.url, name: T[lang].guide }] }));
  };
  // 產品在這個主機的狀態：ok＝可以直接訂，ask＝訂購前先問，testing＝測試中，unverified＝還沒上機驗證，coming＝即將推出，''＝沒有版本
  const STATES = ['ask', 'testing', 'unverified', 'coming'];
  const state = (k, h) => (hostsOf(k, 'zh').some((x) => x.id === h) ? STATES.find((s) => (D[s][k] || []).includes(h)) || 'ok' : '');
  const hostsIn = (k, s) => HOSTS.filter((h) => state(k, h) === s);
  const productsIn = (h, s) => D.order.filter((k) => state(k, h) === s);
  for (const s of STATES) for (const [k, hs] of Object.entries(D[s])) for (const h of hs) {
    if (state(k, h) !== s) throw new Error(`site-ui.json：${s} 的 ${k} × ${h} 不對，這個組合${state(k, h) ? '同時列在 ' + state(k, h) : '沒有版本'}`);
  }
  const names = (hs, lang, last) => { const a = hs.map((h) => HN(h, lang)); return lang === 'en' ? a.join(', ').replace(/, ([^,]+)$/, ` ${last} $1`) : a.join('、'); };
  const okLine = (k, lang) => {
    const ok = hostsIn(k, 'ok');
    if (!ok.length) throw new Error(`site-ui.json：${k} 沒有可以直接訂的主機，產品卡不能用 {ok}`);
    return lang === 'en' ? `${names(ok, lang, 'and')} edition${ok.length > 1 ? 's' : ''}` : `${names(ok, lang)} 版`;
  };
  const hostLine = (k, lang) => {
    const ok = hostsIn(k, 'ok').length, all = lang === 'en' ? `Editions for all ${HOSTS.length} hosts` : `${HOSTS.length} 種主機都有版本`;
    if (ok && ok < HOSTS.length) return okLine(k, lang) + (lang === 'en' ? '. Ask us about other hosts' : '，其他主機請先問');
    if (!ok && hostsIn(k, 'ask').length + hostsIn(k, 'testing').length < HOSTS.length) throw new Error(`site-ui.json：${k} 不是每種主機都有版本，產品卡不能用 {hosts}`);
    return ok ? all : all + (lang === 'en' ? '. Ask us before you order' : '，訂購前請先問');
  };
  const tag = (s, lang) => (T[lang].tag[s] ? `<span class="tag">${T[lang].tag[s]}</span>` : '');
  const money = (n) => n.toLocaleString('en-US');
  // 建議售價：中文台幣、英文美金。沒有這個幣別的價格就是空字串（PS2 只在台灣販售，英文不標價）
  const msrp = (k, lang) => { const v = (PRODUCTS[k].msrp || {})[lang === 'en' ? 'usd' : 'twd']; return v ? T[lang].nt + money(v) : ''; };
  // 訂購訊息要不要多一句「請先確認能不能出貨」：有選主機看那個版本，沒選就看這款有沒有任何一個版本可以直接訂
  const orderState = (k, h) => (h ? state(k, h) : hostsIn(k, 'ok').length ? 'ok' : 'ask');

  function header(lang, url, langHref) {
    const t = T[lang], cur = navKey(url).replace('support', 'learn');
    return `<header class="hd"><div class="hd-in"><a class="hd-logo" href="${t.home}"><img src="/images/brand/logo-nav.webp" alt="" width="58" height="40">MBC-Pro Sensors</a>` +
      `<nav class="hd-nav" id="hd-nav" aria-label="${t.nav}">${NAV[lang].map(([k, l, u]) => `<a href="${u}"${k === cur ? ` aria-current="${u === url ? 'page' : 'true'}"` : ''}>${l}</a>`).join('')}` +
      `<a class="hd-lang tn-lang" href="${langHref}" hreflang="${lang === 'en' ? 'zh-TW' : 'en'}" lang="${lang === 'en' ? 'zh-TW' : 'en'}">${t.lang}</a>` +
      // 手機放不下兩顆訂購按鈕，Email 訂購放在打開的選單最下面
      `${lang === 'en' ? '' : `<a class="hd-m" href="${amp(ctx.orderByMail(lang))}">${t.cta2}</a>`}</nav>` +
      // 英文帶到購買頁的「怎麼訂購」：直接開 mailto 的話，電腦沒設郵件程式就沒反應
      (lang === 'en' ? `<a class="ubtn hd-cta" href="/en/where-to-buy.html#quote">${t.cta}</a>` : `${ask(lang, 'ubtn hd-cta', t.cta)}<a class="ubtn ghost hd-mail" href="${amp(ctx.orderByMail(lang))}">${t.cta2}</a>`) +
      `<button class="hd-menu" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="hd-nav">${ico('menu')}</button></div></header>`;
  }

  function footer(lang, { credit = false } = {}) {
    const t = T[lang];
    // 聯絡按鈕：中文 LINE 在前，英文 Email 在前；第一個用主色
    const ct = [[lang === 'en' ? 'LINE' : 'LINE @692vcvuk', `href="${LINE_URL}" target="_blank" rel="noopener"`], [lang === 'en' ? 'Email us' : 'Email', `href="mailto:${MAIL}" title="${MAIL}"`]];
    if (lang === 'en') ct.reverse();
    const links = (a, ext) => a.map(([n, u]) => `<dd><a href="${u}"${ext ? ' target="_blank" rel="noopener me"' : ''}>${n}</a></dd>`).join('');
    return `<footer class="ft"><div class="ft-in"><div class="ft-g">` +
      `<div><p class="q">${t.ask}</p><p class="mute">${t.askSub}</p><div class="ct">${ct.map(([n, a], i) => `<a class="ubtn${i ? ' ghost' : ''}" ${a}>${n}</a>`).join('')}</div></div>` +
      `<dl><dt>${t.more}</dt>${links(t.moreLinks)}</dl><dl><dt>${t.social}</dt>${links(SOCIAL.filter(([n]) => n !== 'LINE'), true)}</dl></div>` +
      `<p class="legal">${LEGAL[lang]}<br>© ${new Date().getFullYear()} ${t.owner}</p>` +
      (credit ? `<details class="cred"><summary>${t.credit}</summary><p>${t.creditText}</p></details>` : '') + '</div></footer>';
  }

  // ---------------------------------------------------------------- 首頁
  // 有台幣價、沒有美金價＝只在台灣販售，英文卡片寫出來
  const price = (k, lang) => (msrp(k, lang) ? `<span class="price">${msrp(k, lang)}</span>` : lang === 'en' && msrp(k, 'zh') ? '<span class="small mute">Sold in Taiwan only</span>' : '');
  const soon = (lang) => `<p class="soon">${T[lang].soon}${D.soon.map((k) => `<a href="${pre(lang)}/sensors/${k}/">${D.soonNames[k][lang]}</a>`).join('')}</p>`;

  // 購買頁價格表：中文台幣、英文美金（沒有美金價的 PS2 只在台灣賣，英文不列）。有限制的產品寫限制，其他寫賣點
  const prices = (lang) => `<table class="pt"><tbody>${D.order.filter((k) => msrp(k, lang)).map((k) => {
    const [n, s, h] = card(k, lang);
    return `<tr><td class="im"><img src="/images/home/p-${k}.webp" alt="" width="800" height="600" loading="lazy"></td><td><a href="${pre(lang)}/sensors/${k}/"><b>${n}</b><span class="small mute">${/只|需|沒有|先問| only|not included|No SPIKE|Ask us/i.test(h) ? h : s}</span></a></td><td>${price(k, lang)}</td></tr>`;
  }).join('')}</tbody></table>`;

  // ---------------------------------------------------------------- 影片頁（competitions.md）
  const vid = (id, alt, attrs = '') => `<span class="vid"${attrs}><img src="/images/yt/${id}.webp" alt="${alt}" width="640" height="360" loading="lazy"><span class="pl">${ico('play')}</span></span>`;
  const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
  // 「他們用的是 X」：只寫成績文字裡有的產品；只說循行者、沒說幾路的，兩款都連
  const used = (r, lang) => `<p class="used">${T[lang].used(r.used.map((k) => `<a class="link" href="${pre(lang)}/sensors/${k}/">${r.used.length > 1 ? T[lang].usedShort[k] : card(k, lang)[0]}</a>`))}</p>`;
  const resultsBig = (lang) => `<div class="two">${D.results.filter((r) => r.thumb).map((r) => `<div><a class="rc" id="${r.video}" href="${yt(r.video)}" target="_blank" rel="noopener">${vid(r.video, T[lang].video(r[lang].title))}<b class="rt">${r[lang].cap}</b></a>${used(r, lang)}</div>`).join('')}</div>`;
  const resultsList = (lang) => `<ul class="lst">${D.results.filter((r) => !r.thumb).map((r) => `<li id="${r.video}"><big>${r[lang].rank}</big><div><h3>${r[lang].title}</h3><p>${r[lang].text}</p>${used(r, lang)}</div><a class="ubtn ghost" href="${yt(r.video)}" target="_blank" rel="noopener">${ico('play')}${T[lang].play}</a></li>`).join('')}</ul>`;

  // ---------------------------------------------------------------- 教學頁：先點主機、再點產品（互動在 site.js），點完就到「產品 × 主機」頁
  const HN = (id, lang) => D.hosts[id][lang === 'en' ? 1 : 0];
  const pickName = (k, lang) => (D.pickNames[k] || {})[lang] || card(k, lang)[0];
  // 小標示：沒有上機紀錄的（先問、還沒驗證）都寫「請先問」
  const stateTag = (s, lang) => { const n = { ask: 0, unverified: 0, testing: 1, coming: 2 }[s]; return n === undefined ? '' : `<span class="hp-tag">${T[lang].tags[n]}</span>`; };
  const finder = (lang) => {
    const t = T[lang];
    const data = { t: { f1: t.f1, f1p: t.f1p, f2: t.f2, f2h: t.f2h, none: t.none, no: t.no, has: t.has }, tags: { ask: t.tags[0], unverified: t.tags[0], testing: t.tags[1], coming: t.tags[2] }, base: `${pre(lang)}/sensors/`, alias: ctx.learnAlias, hosts: Object.fromEntries(HOSTS.map((h) => [h, HN(h, lang)])),
      products: Object.fromEntries(D.order.map((k) => [k, { n: pickName(k, lang), h: Object.fromEntries(HOSTS.map((h) => [h, state(k, h)]).filter(([, s]) => s)) }])) };
    // 沒有 JS、搜尋引擎用的對照表；有 JS 就收起來。每格第一個連結是這個組合的頁面，下面是各軟體的細節頁
    const rows = ctx.navProducts(lang).map(([k, p]) => {
      const own = hostsOf(k, lang), n = D.cards[k] ? card(k, lang)[0] : L(p.short, lang);
      return `<tr><th scope="row"><a href="${pre(lang)}/sensors/${k}/">${n}</a></th>${HOSTS.map((h) => { const x = own.find((o) => o.id === h); return `<td>${x ? `<a href="${x.url}"><b>${HN(h, lang)} ${t.guideOf}</b></a>${x.sws.filter((s) => s.id !== 'guide').map((s) => `<a href="${s.url}">${s.name}</a>`).join('')}` : '—'}</td>`; }).join('')}</tr>`;
    }).join('');
    const step = (n, id, title, body) => `<section class="lp-st" id="${id}"${n === 2 ? ' hidden' : ''}><div class="lp-h2"><em>${n}</em><h2>${title}</h2><button type="button" class="link" hidden>${t.reset}</button></div>${body}</section>`;
    return `<div class="ats">${[...new Set([...HOSTS, ...D.order, ...Object.keys(ctx.learnAlias || {})])].map((id) => `<span id="${id}"></span>`).join('')}</div><div class="finder" id="finder-box"><div class="finder-pick">` +
      step(1, 'pick-h', t.f1, `<div class="lp-hs">${HOSTS.map((h) => `<button type="button" data-h="${h}" aria-pressed="false"><img src="/images/home/h-${h}.webp" alt="" width="480" height="480"><b>${HN(h, lang)}</b></button>`).join('')}</div>`) +
      step(2, 'pick-p', t.f2, `<div class="lp-ps">${D.order.map((k) => `<button type="button" data-key="${k}"><img src="/images/home/p-${k}.webp" alt="" width="800" height="600" loading="lazy"><b>${nb(lang, pickName(k, lang))}</b><span class="hp-tag" hidden></span></button>`).join('')}</div>`) +
      `<div class="lp-no" role="status" hidden><p><b></b><span></span></p><div class="bt"></div>${orderBtns(lang, '{p}', '主機是 {h}', 'ask')}</div></div>` +
      `<noscript><style>.finder-pick{display:none}</style></noscript>` +
      `<details class="finder-table" open><summary>${t.table}${ico('chev')}</summary><div class="tw"><table><thead><tr><th scope="col">${t.product}</th>${HOSTS.map((h) => `<th scope="col">${HN(h, lang)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></details><script>document.currentScript.previousElementSibling.removeAttribute('open')</script>` +
      `<script type="application/json" id="finder-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script></div>`;
  };
  // 支援、下載、讀值總表頁首的小入口：點主機、再點產品，直接到那一組的頁面（互動在 site.js）。沒有 JS 時主機連到教學頁
  const entry = (lang, sec = '') => {
    const en = lang === 'en', P = pre(lang), t = T[lang];
    const text = { ex: en ? ['Find downloads by host and product', 'Examples and libraries for one pair, with wiring'] : ['選主機和產品，找下載', '範例、函式庫和接線都在同一頁'], val: en ? ['Find values by host and product', 'Values, commands and code for one pair'] : ['選主機和產品，找讀值', '讀值、命令和寫法都在同一頁'] }[sec] || (en ? ['Find the guide for your sensor', 'Wiring, examples, values and commands on one page'] : ['找你的感應器怎麼用', '接線、範例、讀值和命令都在同一頁']);
    return `<section class="entry" data-base="${P}/sensors/"${sec ? ` data-sec="${sec}"` : ''} aria-label="${text[0]}"><p class="entry-t"><b>${text[0]}</b><span>${text[1]}</span></p>` +
      `<p class="entry-l">${en ? '1. Host' : '1. 主機'}</p><div class="entry-h">${HOSTS.map((h) => `<a href="${P}/learn/#${h}" data-h="${h}"><img src="/images/home/h-${h}.webp" alt="" width="480" height="480">${HN(h, lang)}</a>`).join('')}</div>` +
      `<div class="entry-p" hidden><p class="entry-l">${en ? '2. Product' : '2. 產品'}</p><div>${D.order.map((k) => `<a href="${P}/learn/#${k}" data-p="${k}" data-hosts="${HOSTS.filter((h) => state(k, h)).join(' ')}"><img src="/images/home/p-${k}.webp" alt="" width="800" height="600" loading="lazy"><span>${nb(lang, pickName(k, lang)).replace(/PS4\S*/, '<span class="nw">$&</span>')}</span></a>`).join('')}</div></div></section>`;
  };
  const learnList = (lang) => `<details class="plays" id="all"><summary>${T[lang].allPlay}${ico('chev')}</summary><div class="play-l">${ctx.learnItems(lang).map((x) => `<section><h3>${x.name}</h3>${x.hosts.map((h) => `<p><span>${h.name}</span>${h.items.map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}</p>`).join('')}</section>`).join('')}</div></details>`;

  // ---------------------------------------------------------------- 說明文件左側選單
  // _sidebar.md 的一組 = 一個小選單；產品那幾組另外給 build.mjs 讀產品名稱
  const plain = (s) => ctx.stripEmoji(s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '')).trim();
  const groups = Object.fromEntries(['zh', 'en'].map((lang) => {
    const file = lang === 'en' ? 'en/_sidebar.md' : '_sidebar.md', out = [];
    for (const line of ctx.readSidebar(lang).split(/\r?\n/)) {
      const g = line.match(/^- \*\*(.+?)\*\*/), a = line.match(/^\s+- \[(.+)\]\(([^)]+)\)\s*$/);
      if (g) out.push({ title: plain(g[1]), items: [] });
      else if (a && out.length) out[out.length - 1].items.push([plain(a[1]), ctx.mapHref(a[2], file) || a[2]]);
    }
    return [lang, out];
  }));
  const search = (lang) => `<div class="search"><div class="input-wrap"><input type="search" value="" aria-label="${T[lang].search}" placeholder="${T[lang].search}"></div><div class="results-panel"></div></div>`;
  function side(lang, url, { product }) {
    const t = T[lang], on = (u) => (u === url ? ' class="on" aria-current="page"' : '');
    const li = (u, label) => `<li><a href="${u}"${on(u)}>${label}</a></li>`;
    const wrap = (top, btn, body) => `<aside class="side">${top}<button class="side-btn" type="button" aria-expanded="false" aria-controls="side-in">${btn}${ico('chev')}</button><div class="side-in" id="side-in">${search(lang)}<nav aria-label="${btn}">${body}</nav></div></aside>`;
    const own = product ? hostsOf(product, lang) : [];
    if (!own.length) {
      const key = navKey(url), i = groups[lang].findIndex((g) => g.items.some(([, u]) => u === url));
      const g = groups[lang][i >= 0 ? i : ({ learn: 2, buy: 1 }[key] || 0)];
      return wrap('', g.title, `<p class="side-t">${g.title}</p><ul>${g.items.map(([n, u]) => li(u, n)).join('')}</ul>`);
    }
    const base = `${pre(lang)}/sensors/${product}/`, data = PRODUCTS[product] || {};
    const img = D.cards[product] ? `/images/home/p-${product}.webp` : data.image;
    const name = D.cards[product] ? D.cards[product][lang][0] : L((GI.products[product] || {}).short || data.name, lang);
    const multi = own.filter((h) => h.sws.length > 1), one = own.filter((h) => h.sws.length === 1);
    const hostA = (h, u) => `<a class="hn" style="--c:var(--h-${h.id})" href="${u}"${u === url ? ' aria-current="page"' : ''}>${L(GI.hosts.find((x) => x.id === h.id).name, lang)}</a>`;
    const more = [[t.intro, base], ...(ctx.hasPage(`${lang === 'en' ? 'en/' : ''}sensors/${product}/reference.md`) ? [[t.ref, base + 'reference.html']] : [])];
    return wrap(`<div class="me">${img ? `<img src="${img}" alt="" width="800" height="600">` : ''}<div><b>${name}</b><a class="link small" href="${pre(lang)}/#products">${t.other}</a></div></div>`, t.sideBtn,
      multi.map((h) => `${hostA(h, h.url)}<ul>${h.sws.map((s) => li(s.url, s.name)).join('')}</ul>`).join('') +
      (one.length ? `<div class="one">${one.map((h) => hostA(h, h.sws[0].url)).join('')}</div>` : '') +
      `<ul class="more">${more.map(([n, u]) => li(u, n)).join('')}</ul>`);
  }

  // 支援頁的擴充套件下載鈕：版本看 downloads 資料夾裡最新的 zip，換版不用改頁面
  const extDownload = (lang) => {
    const v = fs.readdirSync(path.join(BUILD, '..', 'downloads')).map((f) => (f.match(/^MBC_Pybricks_Blocks_v(\d+(?:\.\d+)*)\.zip$/) || [])[1]).filter(Boolean)
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).pop();
    return `<a class="ubtn" href="/downloads/MBC_Pybricks_Blocks_v${v}.zip">${ico('file')}${lang === 'en' ? 'Download' : '下載'} v${v}</a>`;
  };

  // 支援頁「讀不到值、壞掉了」：每款產品一格，連到產品頁的常見問題（掌控者沒有常見問題，連到接線那一段）；site.js 的 openTarget 會打開那個收合區
  const fixHref = (k, lang) => `${pre(lang)}/sensors/${k}/#${((D.fix[k] || D.fix._)[lang]).toLowerCase().replace(/ /g, '-')}`;
  const fix = (lang) => `<div class="o9 fix">${D.order.map((k) => {
    return `<a class="opt" href="${fixHref(k, lang)}"><img src="/images/home/p-${k}.webp" alt="" width="800" height="600" loading="lazy"><span>${pickName(k, lang).replace(/\d+-Way/, '<span class="nb">$&</span>')}</span></a>`;
  }).join('')}</div>`;

  // Email 按鈕下面：看得到、選得到的信箱地址，加「複製」和「用 Gmail 開啟」（電腦沒設郵件程式時用）。href＝那顆按鈕的 mailto
  const gmail = (href) => href.replace(/^mailto:([^?]+)\??/, 'https://mail.google.com/mail/?view=cm&fs=1&to=$1&').replace('&subject=', '&su=');
  // line＝同一段訊息的 LINE 連結（英文產品頁才有）
  const mailRow = (lang, href = QUOTE_MAIL, line = '') => `<p class="mailrow"><span>${MAIL}</span><button class="link" type="button">${T[lang].copy}</button><a class="link" href="${gmail(href).replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${T[lang].gmail}</a>${line && `<a class="link quote2" href="${line}" target="_blank" rel="noopener">${T[lang].cta2}</a>`}</p>`;

  // 說明文件裡的提醒：<!-- ui: ask-note tof8 -->＝這款哪些主機要先問，<!-- ui: ask-host spike -->＝這個主機哪些產品要先問；測試中的另外寫一句；都沒有就不印
  const askBox = (lang, text, title = T[lang].askTitle) => `<blockquote class="callout callout-note"><p class="callout-title">${title}</p><p>${text}</p></blockquote>`;
  const askNote = (lang, k) => {
    const hs = hostsIn(k, 'ask'), ts = hostsIn(k, 'testing'), all = !hostsIn(k, 'ok').length && !ts.length;
    const testing = !ts.length ? '' : lang === 'en' ? `The ${names(ts, lang, 'and')} edition${ts.length > 1 ? 's are' : ' is'} in testing.` : `${names(ts, lang)} 版測試中。`;
    if (!hs.length) return testing && askBox(lang, testing, T[lang].tag.testing);
    return askBox(lang, (lang === 'en'
      ? `${all ? '' : `If your hub or board is ${names(hs, lang, 'or')}, please `}${ask(lang, 'link', all ? 'Contact us' : 'contact us')} before you order. We confirm whether ${all ? 'the edition you need' : 'it'} is ready and when it ships.`
      : `${all ? '' : `主機是 ${names(hs, lang)} 的話，`}訂購前請先${ask(lang, 'link', '用 LINE 問我們')}，我們會確認${all ? '你要的版本' : ''}能不能出貨、什麼時候出貨。`) + (testing && (lang === 'en' ? ' ' : '') + testing));
  };
  // PS2 只在台灣賣，英文不列
  const askHost = (lang, h) => {
    const of = (s) => productsIn(h, s).filter((k) => msrp(k, lang)).map((k) => `<a href="${pre(lang)}/sensors/${k}/">${card(k, lang)[0]}</a>`).join(lang === 'en' ? ', ' : '、');
    const list = of('ask'), ts = of('testing');
    const testing = !ts ? '' : askBox(lang, lang === 'en' ? `These products for ${HN(h, lang)} are in testing: ${ts}.` : `接 ${HN(h, lang)} 的這幾款測試中：${ts}。`, T[lang].tag.testing);
    return testing + (!list ? '' : askBox(lang, lang === 'en'
      ? `Please ${ask(lang, 'link', 'contact us')} before you order these for ${HN(h, lang)}. We confirm whether they are ready and when they ship: ${list}.`
      : `接 ${HN(h, lang)} 的這幾款，訂購前請先${ask(lang, 'link', '用 LINE 問我們')}，我們會確認能不能出貨、什麼時候出貨：${list}。`));
  };

  // 學校報價單：訊息先寫好要填的欄位。LINE 的官方說明沒寫能不能換行，所以寫成一行
  const SCHOOL = {
    zh: ['學校報價單', '您好，我們想要一份報價單。', ['學校全名', '統編', '產品', '數量', '主機（例如 SPIKE Prime、EV3）', '希望日期', '聯絡人'], '：'],
    en: ['School, club or team quote request', 'Hello, we would like a written quote.', ['School or club name', 'Country', 'Tax ID (only if the quote needs it)', 'Products', 'Quantities', 'Hub or board (such as SPIKE Prime or EV3)', 'Date needed', 'Contact name'], ': '],
  };
  const school = (lang) => {
    const t = T[lang].school, [subject, hi, f, c] = SCHOOL[lang];
    const mail = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${hi}\r\n\r\n${f.map((x) => x + c).join('\r\n')}\r\n`)}`;
    const line = ctx.lineMessage(lang === 'en' ? `${hi} ${f.map((x) => x + c).join('; ')}` : hi + f.map((x) => x + c).join(' '));
    const a = [`<a class="ubtn ghost" href="${line.replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${t[2]}</a>`, `<a class="ubtn ghost" href="${mail.replace(/&/g, '&amp;')}">${t[3]}</a>`];
    return `<div class="school" id="school"><h3>${t[0]}</h3><p>${t[1]}</p><div class="bt">${(lang === 'en' ? a.reverse() : a).join('')}</div>${lang === 'en' ? mailRow(lang, mail) : ''}</div>`;
  };
  // 說明頁表格裡的價格：中文寫 <!-- ui: twd line8 -->，英文寫 <!-- ui: usd line8 -->
  const twd = (_, k) => msrp(k, 'zh'), usd = (_, k) => msrp(k, 'en');
  // 互動教學頁最下面：這頁教的產品和價格，看產品或訂購。h＝這頁的主機
  const learnBuy = (lang, ks, h, { legacy = false } = {}) => {
    const t = T[lang], dev = ks.every((k) => D.soon.includes(k)), list = [...ks].sort((a, b) => D.order.indexOf(a) - D.order.indexOf(b)).filter((k) => dev || msrp(k, lang));
    const one = (k) => {
      const [name, lead] = dev ? [D.soonNames[k][lang], ''] : card(k, lang), m = dev ? '' : msrp(k, lang), st = h && !dev && !legacy ? stateOf(k, h) : '';
      const about = [lang, name, st ? ctx.edition(lang, h) : '', dev ? 'dev' : orderState(k, st && h)];
      const q = lang === 'en' ? `href="${dev ? '/en/contact.html' : '/en/where-to-buy.html#quote'}"` : `href="${ctx.quote(...about)}" target="_blank" rel="noopener"`;
      const img = dev ? '' : `<img src="/images/home/s/p-${k}-320.webp" alt="" width="320" height="240" loading="lazy">`;
      return `<li>${img}<div><b>${name}</b>${lead ? `<span>${lead}</span>` : ''}${m ? `<strong>${m}</strong>` : ''}${st ? `<small>${ctx.orderLine(lang, k, h)}</small>` : ''}</div>` +
        `<p class="bt"><a class="pri" ${q}>${dev ? t.devAsk : t.cta}</a>${lang === 'en' || dev ? '' : `<a href="${amp(ctx.quote2(...about))}">${t.cta2}</a>`}<a href="${pre(lang)}/sensors/${k}/">${t.see}</a></p></li>`;
    };
    return `<aside class="learn-buy" aria-labelledby="learn-buy-t"><h2 id="learn-buy-t">${legacy ? t.ownOld : dev ? t.ownDev : ks.length > 1 ? t.ownMany : t.own}</h2><ul>${list.map(one).join('')}</ul>${t.only && !dev ? `<p>${t.only}</p>` : ''}</aside>`;
  };

  const where = createWhere({ BUILD, MAIL, pre, orderByMail: (lang) => amp(ctx.orderByMail(lang)), version: ctx.version });
  const home = createHome({ D, HOSTS, HN, pre, card, price, ico, kind: (k, lang) => (D.kinds[k] || {})[lang] || '', version: ctx.version });
  const blocks = { ...home, where: where.block, 'ext-download': extDownload, soon, prices, 'results-big': resultsBig, 'results-list': resultsList, school, twd, usd, finder, entry, 'learn-list': learnList, fix, 'order-mail': () => `<a class="ubtn ghost lg" href="${amp(ctx.orderByMail('zh'))}">${T.zh.cta2}</a>`, 'mail-row': (lang, about) => mailRow(lang, about && `mailto:${MAIL}?subject=${{ support: 'Technical%20support', question: 'MBC-Pro%20Sensors%20question' }[about]}`), 'ask-note': askNote, 'ask-host': askHost };
  // 把 <!-- ui: 名稱 --> 換成產生的 HTML；打錯名稱直接報錯，不要靜靜漏掉
  const expand = (html, lang, file) => html.replace(/<!-- ico: (\w+) -->/g, (_, n) => ico(n)).replace(/<!-- ui: ([\w-]+)(?: ([\w-]+))? -->/g, (_, n, arg) => {
    if (!blocks[n] || (/^(twd|usd)$/.test(n) && !((PRODUCTS[arg] || {}).msrp || {})[n]) || (/^ask-/.test(n) && !(n === 'ask-host' ? HOSTS : D.order).includes(arg))) throw new Error(`${file}: 沒有這個區塊 ${_}`);
    return blocks[n](lang, arg);
  });
  // 首頁給搜尋引擎的產品清單，跟產品卡同一份資料
  const itemList = (lang, site) => D.order.map((k, i) => {
    const [name, s, h] = card(k, lang);
    return { '@type': 'ListItem', position: i + 1, name, description: lang === 'en' ? `${s} (${h})` : `${s}（${h}）`, url: `${site}${pre(lang)}/sensors/${k}/`, image: `${site}/images/home/p-${k}.webp` };
  });
  // 「產品 × 主機」頁（host-page.mjs）用的：首頁產品卡上的產品才有狀態
  const stateOf = (k, h) => (D.order.includes(k) && HOSTS.includes(h) ? state(k, h) : '');
  return { learnBuy, orderBtns, mount: Object.fromEntries(Object.entries(D.mount).flatMap(([ks, v]) => ks.split(',').map((k) => [k, v]))), nameOf: pickName, fixHref, fixTitle: (k, lang) => (D.fix[k] || {})[lang], hostName: HN, stateOf, stateTag, ico, plain: Object.fromEntries(Object.entries(D.plain).filter(([k]) => k[0] !== '_').flatMap(([ks, v]) => ks.split(',').map((k) => [k, v]))), D, T, HOSTS, pre, card, hn, nb, ask, hostsOf, state, hostsIn, tag, itemList, msrp, orderState, price, vid, mailRow, version: ctx.version, header, footer, side, expand, blocks, navKey, whereAssets: where.assets };
}
