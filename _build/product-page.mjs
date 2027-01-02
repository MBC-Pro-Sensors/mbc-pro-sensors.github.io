// 產品頁版型（2026-12 改版）：照片與選主機 → 解決什麼困擾 → 影片與數字 → 選主機看教學 → 可展開的說明。
// 產品在 product-pages.json 有 big 的，改用 product-big.mjs 的大圖版（2027-01，先上循行者 16 路）。
// 上半部的文字在 product-pages.json，示意圖在 product-art.mjs；下半部＝sensors/<產品>/index.md 的每個 ## 段落，照原稿順序各收成一個可展開區塊。
import fs from 'node:fs';
import path from 'node:path';
import { ico } from './site-ui.mjs';
import { ART, MODES } from './product-art.mjs';
import { createBigPage } from './product-big.mjs';

const T = {
  zh: {
    all: '產品', crumb: '目前位置', msrp: '台灣建議售價', only: '只含產品，不含到校安裝、教學和保養', pick: '選你的主機', none: (h) => `沒有 ${h} 版`, line: 'LINE 詢價', mail: 'Email 詢價',
    dev: '開發中', devAsk: '用 LINE 問上市時間', noPhoto: '開發中，照片之後補上',
    owned: (n) => [`已經有${/^[A-Za-z]/.test(n) ? ' ' : ''}${n}，`, '選主機看教學'], demo: (n) => [`${n}，`, '選主機看範例'], play: '先在網頁上玩，不用接線', more: '接線、設定和常見問題', cont: '繼續用',
    askFirst: '訂購這個版本前請先問我們，我們會確認能不能出貨、什麼時候出貨',
  },
  en: {
    all: 'Products', crumb: 'You are here', msrp: '', only: '', pick: 'Pick your hub or board', none: (h) => `no ${h} edition`, line: 'Get a quote', mail: 'Where to buy',
    dev: 'In development', devAsk: 'Ask about the release', noPhoto: 'In development, photo to follow',
    owned: (n) => [`Already have the ${n}?`, 'Pick your host'], demo: (n) => [`${n}:`, 'pick your host for examples'], play: 'Try it in the browser, no wiring', more: 'Wiring, setup and questions', cont: 'Continue with',
    askFirst: 'Check with us before you order this edition. We confirm whether it is ready and when it ships',
  },
};
const SPEC = {
  zh: { power: '供電', size: '尺寸', weight: '重量', box: '包裝內容', warranty: ['保固', '6 個月'] },
  en: { power: 'Power', size: 'Size', weight: 'Weight', box: 'In the box', warranty: ['Warranty', '6 months'] },
};

export function createProductPage({ BUILD, GI, PRODUCTS, ui, enter, quote, escAttr }) {
  const D = JSON.parse(fs.readFileSync(path.join(BUILD, 'product-pages.json'), 'utf8'));
  const img = (id) => `/images/home/p-${id}.webp`;
  const L = (o, lang) => (o && (o[lang] || o.zh)) || '';

  // 神攝手：這台主機一次最多給幾色，數字讀逐格對照表（說明區「各主機給幾色」也是同一份），回傳 [大數字, 說明]
  const CAM = JSON.parse(fs.readFileSync(path.join(BUILD, 'protocol/unicam/cam_universal_layout.json'), 'utf8')).entries.filter((e) => e.mode === 1 && e.sub === 1);
  function colors(C, h, lang) {
    const { n } = CAM.find((e) => e.host === ({ spike: 'pyb', ev3: 'ev3', matrix: 'mx' }[h] || 'i2c'));
    return [C.n, C[h] || C.any].map((s) => s.replace('{n}', n).replace('{host}', ui.D.hosts[h][lang === 'en' ? 1 : 0]));
  }
  const firstHost = (key, lang) => { const own = ui.hostsOf(key, lang).map((h) => h.id); return ui.HOSTS.find((h) => own.includes(h)); };

  // <!-- specs -->：products.json 的供電、尺寸、保固等，後面緊接著表格就併成同一張
  function specs(key, lang, more = '') {
    const s = (PRODUCTS[key].specs || {})[lang] || {}, t = SPEC[lang];
    const rows = [...(s.power ? [[t.power, s.power]] : []), ...(s.extra || []), ...['size', 'weight', 'box'].filter((k) => s[k]).map((k) => [t[k], s[k]]), ...(ui.D.soon.includes(key) ? [] : [t.warranty])];
    return `<table class="spec"><tbody>${more}${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;
  }
  const mergeSpecs = (html, key, lang) => html.replace(/<!-- specs -->\s*((?:<div[^>]*>\s*)?<table>[\s\S]*?<\/table>(?:\s*<\/div>)?)?/, (_, t) =>
    specs(key, lang, t ? [...t.matchAll(/<tr>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<\/tr>/g)].map((m) => `<tr><th scope="row">${m[1]}</th><td>${m[2]}</td></tr>`).join('') : ''));

  // 每個 ## 段落收成一個可展開區塊；段落順序＝原稿順序
  function accordions(html, file, { open, sub = {} } = {}) {
    const [lead, ...parts] = html.split(/(?=<h2 id=)/);
    const stray = lead.replace(/<!--[\s\S]*?-->/g, '').trim();
    if (stray) throw new Error(`${file}: 第一個 ## 標題前面不能有內容，請放進某個 ## 段落：${stray.slice(0, 80)}`);
    const unused = Object.keys(sub).filter((k) => !parts.some((s) => s.includes(`>${k}<`)));
    if (unused.length) throw new Error(`${file}: faqSub 找不到這個標題：${unused.join(', ')}`);
    return parts.map((s, i) => {
      const m = s.match(/^<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>([\s\S]*)$/);
      for (const tag of ['div', 'details', 'table', 'ul', 'ol']) {
        const n = (re) => (m[3].match(re) || []).length;
        if (n(new RegExp(`<${tag}[\\s>]`, 'g')) !== n(new RegExp(`</${tag}>`, 'g'))) throw new Error(`${file}: 「${m[1]}」這一段的 <${tag}> 沒有成對`);
      }
      const body = m[3].trim().replace(/<table[\s>][\s\S]*?<\/table>/g, '<div class="tw">$&</div>');
      const title = m[2].replace(/<\/?(?:a|span)\b[^>]*>/g, '');
      return `<details class="acc"${open && !i ? ' open' : ''}><summary><h2 id="${m[1]}">${title}</h2>${sub[title] ? `<small>${sub[title]}</small>` : ''}${ico('chev')}</summary><div class="dt">${body}</div></details>`;
    }).join('');
  }

  function hosts(key, lang) {
    const P = D.pages[key], x = P[lang], own = ui.hostsOf(key, lang).map((h) => h.id);
    return { own, first: firstHost(key, lang), list: ui.HOSTS.filter((h) => own.includes(h) || (P.none || x.none || []).includes(h)), hint: (h) => (x.hints || {})[h] || D.hints[lang][h] };
  }
  const num = (key, h, lang) => { const C = D.pages[key][lang].colors; if (!C) return ''; const [n, s] = colors(C, h, lang); return ` data-n="${escAttr(n)}" data-n-text="${escAttr(s)}"`; }; // 神攝手：換主機時「幾色」跟著換
  const askLine = (key, lang, h) => (ui.hostsIn(key, 'ask').length ? `<p class="ask"${ui.state(key, h) === 'ask' ? '' : ' hidden'}>${T[lang].askFirst}</p>` : '');

  function buy(key, lang, soon) {
    const t = T[lang], P = D.pages[key], x = P[lang], [name, lead] = soon ? [x.name, x.lead] : ui.card(key, lang);
    const q = (h) => quote(lang, name, h ? D.editions[lang][h] : '');
    const ext = lang === 'en' ? '' : ' target="_blank" rel="noopener"';
    // 只有一種主機就不用選，直接寫清楚插哪裡
    const { own, list, first, hint } = hosts(key, lang);
    const pick = own.length > 1
      ? `<fieldset><legend>${t.pick}</legend><div class="seg">${list.map((h) => (own.includes(h)
        ? `<button type="button" class="opt${ui.state(key, h) === 'ok' ? '' : ' tagged'}" aria-pressed="${h === first}"${ui.state(key, h) === 'ask' ? ' data-ask' : ''} data-hint="${escAttr(hint(h))}" data-href="${escAttr(q(h))}"${P.photos ? ` data-img="${img((P.photoOf || {})[h] || P.photos[0])}"` : ''}${num(key, h, lang)}>${ui.hn(h, lang)}${ui.tag(ui.state(key, h), lang)}</button>`
        : `<button type="button" class="opt" disabled aria-label="${escAttr(t.none(ui.D.hosts[h][lang === 'en' ? 1 : 0]))}">${ui.hn(h, lang)}</button>`)).join('')}</div></fieldset>`
      : '';
    const facts = (x.facts || ['power', 'fit', 'ship']).map((f) => D.facts[lang][f] || f);
    const msrp = PRODUCTS[key].msrp;
    return `<div class="buy"><h1>${name}</h1><p class="lead">${lead}</p>` + (COMPARE.includes(key) ? `<p class="which"><a class="link" href="#compare">${D.cmp[lang].title}${ico('chev')}</a></p>` : '') +
      (soon ? `<p class="pr dev">${t.dev}</p>` : lang === 'zh' && msrp ? `<p class="pr">NT$${ui.money(msrp.twd)}<small>${t.msrp}</small></p><p class="small mute">${t.only}</p>` : '') +
      pick + (own.length ? `<div class="hint" aria-live="polite"><p>${hint(first)}</p>${askLine(key, lang, first)}</div>` : '') +
      `<div class="cta"><a class="ubtn lg quote" href="${escAttr(q(own.length > 1 ? first : ''))}"${ext}>${soon ? t.devAsk : t.line}</a>` +
      (soon ? '' : `<a class="ubtn ghost lg" href="${lang === 'en' ? '/en/where-to-buy.html' : `mailto:contactmbcrobot@gmail.com?subject=${encodeURIComponent('詢價：' + name)}`}">${t.mail}</a>`) + '</div>' +
      (lang === 'en' ? ui.mailRow(lang, q(own.length > 1 ? first : '')) : '') +
      (soon ? '' : `<p class="small"><a class="link" href="${ui.pre(lang)}/where-to-buy.html#school">${ui.T[lang].school[0]}</a></p>`) +
      `<ul class="facts">${facts.map((f) => `<li>${f}</li>`).join('')}</ul></div>`;
  }

  function why(key, lang) {
    const x = D.pages[key][lang], art = ART[key];
    if (!x.why) return '';
    const half = (i, [h, p]) => `<div><div class="field">${art[i]}</div><h3>${h}</h3><p>${p}</p></div>`;
    return `<section class="wrap block"><h2>${ui.nb(lang, ...x.why.split('|'))}</h2><div class="two">${half(0, x.a)}${half(1, x.b)}</div></section>`;
  }
  // 循行者：先比 8 路和 16 路的差別（另一款的欄名連過去），兩款相同的再跟原廠比
  const COMPARE = ['line8', 'line16'];
  const table = (head, rows, on) => {
      const cls = (i) => (i === on ? ' class="me"' : '');
      return `<div class="cmp"><table data-tidy="no"><thead><tr><td></td>${head.map((h, i) => `<th scope="col"${cls(i)}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([k, ...v]) => `<tr><th scope="row">${k}</th>${v.map((c, i) => `<td${cls(i)}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  function compare(key, lang) {
    const me = COMPARE.indexOf(key), C = D.cmp[lang];
    if (me < 0) return '';
    const head = C.head.map((h, i) => (i === me ? h : `<a class="link" href="${ui.pre(lang)}/sensors/${COMPARE[i]}/">${h}</a>`));
    const price = C.price ? [[C.price, ...COMPARE.map((k) => `NT$${ui.money(PRODUCTS[k].msrp.twd)}`)]] : [];
    return `<section class="wrap block"><h2 id="compare">${C.title}</h2>${table(head, [...C.diff, ...price], me)}<p class="small mute">${C.note}</p>` +
      `<h3>${C.both}</h3>${table(C.sameHead, C.same, 1)}</section>`;
  }

  function numbers(key, lang) {
    const P = D.pages[key], x = P[lang];
    if (!x.stats) return '';
    if (x.modes) {
      const M = x.modes, C = x.colors, [n, s] = colors(C, firstHost(key, lang), lang), go = ([text, to]) => `<a class="link" href="${to}">${text}</a>`;
      return `<section class="wrap block"><div class="bh"><h2>${ui.nb(lang, ...M.title.split('|'))}</h2>${go(M.more)}</div>` +
        `<ul class="modes">${M.list.map(([h, p], i) => `<li>${MODES[i]}<div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ul>` +
        `<ul class="stats row"><li class="by-host"><big>${n}</big><span>${s}</span>${go(C.more)}</li>${x.stats.slice(2).map(([b, t]) => `<li><big>${b}</big><span>${t}</span></li>`).join('')}</ul></section>`;
    }
    const stats = `<ul class="stats">${x.stats.map(([n, s]) => `<li><big>${n}</big><span>${s}</span></li>`).join('')}</ul>`;
    return P.video
      ? `<section class="wrap block vs"><a class="yt-lite" href="https://www.youtube.com/watch?v=${P.video}" target="_blank" rel="noopener" data-yt="${P.video}" data-title="${escAttr(x.videoAlt)}">${ui.vid(P.video, x.videoAlt)}</a>${stats}</section>`
      : `<div class="wrap block">${stats.replace('class="stats"', 'class="stats row"')}</div>`;
  }

  // 選主機 → 說明頁；「繼續用 X › Y」由 site.js 讀上次的選擇
  function pickHost(key, lang, tile) {
    const t = T[lang], own = ui.hostsOf(key, lang), data = {}, tiles = own.map((h) => {
      const g = GI.hosts.find((x) => x.id === h.id), url = enter(lang, key, h.id) || h.url;
      data[h.id] = { name: L(g.name, lang), url, sws: Object.fromEntries(h.sws.map((s) => [s.id, { name: s.name, url: s.url }])) };
      return tile(h.id, url);
    });
    return [`<p class="pick-continue" hidden></p>`, tiles.join(''), `<script type="application/json" class="pick-data">${JSON.stringify({ cont: t.cont, hosts: data }).replace(/</g, '\\u003c')}</script>`];
  }
  function tutorials(key, lang, soon) {
    const t = T[lang], name = soon ? D.pages[key][lang].name : ui.card(key, lang)[0];
    if (!ui.hostsOf(key, lang).length) return '';
    const [cont, tiles, data] = pickHost(key, lang, (h, url) => `<a class="pick-tile" href="${url}" data-host="${h}">${ui.hn(h, lang)}</a>`);
    return `<section class="wrap block pick" id="pick-host"><div class="bh"><h2>${ui.nb(lang, ...(soon ? t.demo : t.owned)(name))}</h2>${soon ? '' : `<a class="link" href="${ui.pre(lang)}/learn/#${key}">${t.play}</a>`}</div>` +
      `${cont}<div class="pick-grid pick-hosts">${tiles}</div>${data}</section>`;
  }

  // 大圖版要用的零件，跟舊版型同一份
  const big = createBigPage({ D, ui, PRODUCTS, quote, escAttr, ico, parts: {
    hosts, why, numbers, num, ask: askLine, none: (h, lang) => T[lang].none(ui.D.hosts[h][lang === 'en' ? 1 : 0]), crumb: (lang) => [T[lang].crumb, T[lang].all],
    same: (lang) => { const C = D.cmp[lang]; return `<details class="pb-same"><summary><h3>${C.both}</h3>${ico('chev')}</summary>${table(C.sameHead, C.same, 1)}<p class="small mute">${C.note}</p></details>`; },
    tiles: (key, lang) => { const [cont, tiles, data] = pickHost(key, lang, (h, url) => `<a class="pick-tile host" href="${url}" data-host="${h}"><img src="/images/home/h-${h}.webp" alt="" width="480" height="480" loading="lazy"><b>${ui.D.hosts[h][lang === 'en' ? 1 : 0]}</b></a>`); return `${cont}<div class="hosts">${tiles}</div>${data}`; },
    accordions: ([body, key, lang, file], opt) => accordions(mergeSpecs(body, key, lang), file, opt),
  } });

  function render(key, lang, file, body) {
    if (D.pages[key].big) return big.render(key, lang, [body, key, lang, file]);
    const t = T[lang], P = D.pages[key], x = P[lang], soon = ui.D.soon.includes(key), name = soon ? x.name : ui.card(key, lang)[0];
    const photos = soon ? [] : P.photos || [key];
    const tile = photos.length ? `<div class="tile"><img src="${img(photos[0])}" alt="${escAttr(name)}" width="800" height="600" fetchpriority="high"></div>` : `<div class="tile none"><span>${t.noPhoto}</span></div>`;
    const thumbs = photos.length > 1 ? `<div class="thumbs">${photos.map((p, i) => `<button type="button" data-src="${img(p)}" aria-pressed="${!i}" aria-label="${escAttr(x.photoAlt[i])}"><img src="${img(p)}" alt="" width="800" height="600" loading="lazy"></button>`).join('')}</div>` : '';
    return `<nav class="wrap crumb" aria-label="${t.crumb}"><a href="${ui.pre(lang)}/#products">${t.all}</a><span>${name}</span></nav>` +
      `<section class="wrap pd"><div>${tile}${thumbs}</div>${buy(key, lang, soon)}</section>` +
      why(key, lang) + compare(key, lang) + numbers(key, lang) + tutorials(key, lang, soon) +
      `<section class="wrap block"><h2>${x.more || t.more}</h2>${accordions(mergeSpecs(body, key, lang), file)}</section>`;
  }
  return { render, has: (k) => !!D.pages[k] };
}
