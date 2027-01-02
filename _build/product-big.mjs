// 產品頁「大圖版」（2027-01）：大圖和選主機 → 看效果 → 怎麼用 → 影片和數字 → 該選哪一款 → 主機教學 → 規格和常見問題。
// product-pages.json 的產品有 big 就用這個版型，沒有的照舊用 product-page.mjs 的版型。換一款產品只要填資料，不用改程式：
//   big.photos   { _: 預設照片, 主機: 這台主機的照片 }，檔案在 images/product/，用 tools/big_img.py 產生；big.ratio 是預設照片的寬、高
//   big.of       { 主機: 照片上是哪個主機的版本 }，照片跟選的主機不同版本時，照片下面會說明
//   big.stage    可以拖的黑線（只有循線感應器有）。沒有就改放 why 那一段（跟原廠比的兩張圖）
//   big.which    product-pages.json 最外層 which 的哪一組比較。沒有就不出現
//   zh／en.big   see、how、caseTo、faqSub 的文字；how 沒寫就不出現「怎麼用」那一段
// 其他文字都用原本的資料：品名和賣點 site-ui.json、價格和盒內附件 products.json、主機說明 hints、數字 stats、下半部 sensors/<產品>/index.md。
import { lineStage, lineNumber, lineText } from './home-page.mjs';

const T = {
  zh: {
    nav: '這一頁有什麼', see: '看效果', use: '接線範例', faq: '規格問題', host: '你的主機', swap: '每種主機的接頭不同，不能互換',
    other: (e, want) => `照片是 ${e}，${want}的插座不一樣`, box: '盒子裡有', noCase: '外殼不附，檔案免費下載，自己列印',
    price: '台灣建議售價', only: '台灣建議售價，只含產品，不含到校安裝、教學和保養', line: 'LINE 詢價', mail: 'Email 詢價',
    useT: '買回來怎麼用', useP: '點你的主機，接線圖、範例和讀值都在同一頁', play: ['先在網頁上玩', '不用接線，放積木就會動'], case: ['3D 列印外殼', '檔案免費下載，能跟樂高結合'],
    faqT: ['規格和', '常見問題'], seeOther: (n) => `看${n}`, point: '數字是同時看幾個點',
  },
  en: {
    nav: 'On this page', see: 'How it works', use: 'Tutorials', faq: 'Specs', host: 'Your hub or board', swap: 'The connectors differ',
    other: (e, want) => `The photo shows the ${e}. The ${want} has a different socket`, box: 'In the box: ', noCase: 'Case not included, free files to print your own',
    price: '', only: '', line: 'Get a quote', mail: 'US$ price list and where to buy',
    useT: 'Start using it', useP: 'Pick your hub or board: wiring, examples and readings are on one page', play: ['Try it in the browser', 'No wiring, just drop the blocks'], case: ['3D-printable case', 'Free files, fits LEGO bricks'],
    faqT: ['Specs and', 'questions'], seeOther: (n) => `See the ${n}`, point: 'The number is the points watched at once',
  },
};
const MAIL = 'contactmbcrobot@gmail.com';

export function createBigPage({ D, ui, PRODUCTS, quote, escAttr, ico, parts }) {
  const src = (n, w) => `/images/product/${n}-${w}.webp`;
  const set = (n, ws) => ws.map((w) => `${src(n, w)} ${w}w`).join(', ');
  const kindOf = (key, lang) => (ui.D.kinds[key] || {})[lang] || '';
  const sec = (id, cls, html) => `<section class="pb-s${cls ? ' ' + cls : ''}" id="${id}"><div class="wrap">${html}</div></section>`;
  const nt = (k) => `NT$${ui.money(PRODUCTS[k].msrp.twd)}`;

  function render(key, lang, body, file) {
    const t = T[lang], P = D.pages[key], B = P.big, x = P[lang], X = x.big, [name, lead] = ui.card(key, lang), kind = kindOf(key, lang);
    const { list, own, first, hint } = parts.hosts(key, lang), ed = (h) => D.editions[lang][h];
    const ext = lang === 'en' ? '' : ' target="_blank" rel="noopener"', price = lang === 'zh' && PRODUCTS[key].msrp ? nt(key) : '';
    const W = B.which && D.which[B.which];

    // ---- 最上面：品名、大圖、選主機、價格和詢價
    const photo = (h) => B.photos[h] || B.photos._, q = (h) => quote(lang, name, h ? ed(h) : '');
    // 照片跟選的主機是不是同一個版本：big.of 寫照片上是哪個主機的版本
    const caption = (h) => { const on = (B.of || {})[h] || h, plain = (v) => ed(v).split(/，| for /)[0]; return plain(on) === plain(h) ? '' : t.other(plain(on), plain(h)); };
    const mailTo = (h) => `mailto:${MAIL}?subject=${encodeURIComponent(`詢價：${name}${h ? `（${ed(h)}）` : ''}`)}&body=${encodeURIComponent(`您好，我想詢價：${name}${h ? `（${ed(h)}）` : ''}\n數量：\n`)}`;
    const cta = (h, big) => `<a class="ubtn${big ? ' lg' : ''} quote" href="${escAttr(q(h))}"${ext}>${t.line}</a>`;
    const many = own.length > 1, sel = many ? first : '', wide = Math.max(...B.widths);
    const opts = list.map((h) => (own.includes(h)
      ? `<button type="button" class="opt" aria-pressed="${h === first}"${ui.state(key, h) === 'ask' ? ' data-ask' : ''} data-hint="${escAttr(hint(h))}" data-href="${escAttr(q(h))}" data-img="${h === first ? src(photo(h), wide) : src(photo(h), photo(h) === photo(first) ? wide : B.alt)}" data-cap="${escAttr(caption(h))}"${lang === 'zh' ? ` data-mail="${escAttr(mailTo(h))}"` : ''}>${ui.hn(h, lang)}${ui.tag(ui.state(key, h), lang)}</button>`
      : `<button type="button" class="opt" disabled aria-label="${escAttr(parts.none(h, lang))}">${ui.hn(h, lang)}</button>`)).join('');
    const box = ((PRODUCTS[key].specs || {})[lang] || {}).box;
    const top = `<section class="pb"><div class="wrap"><div class="pb-t"><h1>${name}</h1>${kind ? `<p class="pb-kind">${kind}</p>` : ''}<p class="lead">${lead}</p></div>` +
      `<div class="pb-pic"><img src="${src(photo(first), wide)}" srcset="${set(photo(first), B.widths)}" sizes="(max-width: 644px) calc(100vw - 16px), (max-width: 860px) 620px, min(62vw, 900px)" alt="${escAttr(name)}" width="${B.ratio[0]}" height="${B.ratio[1]}" fetchpriority="high"></div>` +
      `<div class="pb-b"><div class="pb-h">${many ? `<fieldset><legend>${t.host}<small>${t.swap}</small></legend><div class="seg">${opts}</div></fieldset>` : ''}` +
      `<div class="hint" aria-live="polite"><p>${hint(first)}</p>${parts.ask(key, lang, first)}</div><p class="pb-cap small mute" aria-live="polite">${caption(first)}</p></div>` +
      `<div class="pb-c">${price ? `<p class="pb-p"><b>${price}</b><small>${t.only}</small></p>` : ''}${box ? `<p class="pb-box"><b>${t.box}${box}</b><small>${X.caseTo ? `<a class="link" href="#${X.caseTo}">${t.noCase}</a>` : ''}</small></p>` : ''}` +
      `<div class="cta">${cta(sel, 1)}<a class="ubtn ghost lg mail" href="${lang === 'en' ? '/en/where-to-buy.html' : escAttr(mailTo(sel))}">${t.mail}</a></div>${lang === 'en' ? ui.mailRow(lang, q(sel)) : ''}` +
      `<p class="pb-school"><a class="link" href="${ui.pre(lang)}/where-to-buy.html#school">${ui.T[lang].school[0]}</a></p></div></div></div></section>`;

    // ---- 看效果：可以拖的黑線
    const S = B.stage, line = lineText(lang);
    const see = S ? `<section class="ld pb-ld" id="see"><div class="wrap"><div class="ld-t"><h2>${ui.nb(lang, ...X.see.title.split('|'))}</h2><p class="a-lead">${X.see.lead}</p></div><p class="ld-n">${lineNumber()}<span>${X.see.unit.join('<br>')}</span></p>` +
      `${lineStage({ ...S, src: src(S.img, Math.max(...S.widths)), srcset: set(S.img, S.widths), sizes: '(max-width: 860px) min(94vw, 620px), 1040px' }, { ...line, board: X.see.board })}</div></section>` : `<div id="see">${parts.why(key, lang)}</div>`;

    // ---- 怎麼用：三個步驟和影片，點了才載入
    const how = X.how ? sec('how', 'pb-how', `<div><h2>${ui.nb(lang, ...X.how.title.split('|'))}</h2><ol>${X.how.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>` +
      (B.how ? `<a class="yt-lite" href="https://www.youtube.com/watch?v=${B.how}" target="_blank" rel="noopener" data-yt="${B.how}" data-title="${escAttr(X.how.video)}" aria-label="${escAttr(X.how.play)}"><img src="/images/yt/${B.how}-tall.webp" alt="" width="402" height="431" loading="lazy"><span class="yt-play" aria-hidden="true"></span></a>` : '')) : '';

    // ---- 該選哪一款
    const which = W ? sec('compare', 'pb-w', `<h2>${W[lang].title}</h2><div class="pb-cards">${W.cards.map((c) => {
      const [h, p] = c[lang], me = c.key === key;
      return `<div${me ? ' class="me"' : ''}><b class="nu" aria-hidden="true">${c.n}</b><h3>${h}</h3><p>${p}</p>${c.key ? `<p class="pc">${lang === 'zh' ? `<b>${nt(c.key)}</b>` : ''}${me ? '' : `<a class="link" href="${ui.pre(lang)}/sensors/${c.key}/">${t.seeOther(h)}</a>`}</p>` : ''}</div>`;
    }).join('')}</div><p class="small mute">${t.point}${lang === 'zh' ? `。${t.only}` : ''}</p>${parts.same(lang)}`) : '';

    // ---- 買回來怎麼用：主機照片連到「產品 × 主機」頁
    const go = (to, [h, p]) => `<li><a href="${to}"><b>${h}</b><span>${p}</span>${ico('right')}</a></li>`;
    const use = own.length ? sec('pick-host', 'pick', `<h2>${t.useT}</h2><p class="a-lead">${t.useP}</p>${parts.tiles(key, lang)}<ul class="pb-go">${go(`${ui.pre(lang)}/learn/#${key}`, t.play)}${X.caseTo ? go(`#${X.caseTo}`, t.case) : ''}</ul>`) : '';

    const faq = sec('faq', 'pb-f', `<h2>${ui.nb(lang, ...t.faqT)}</h2><div>${parts.accordions(body, { open: true, sub: X.faqSub || {} })}</div>`);
    const nav = [['see', t.see], ...(W ? [['compare', W[lang].nav]] : []), ...(use ? [['pick-host', t.use]] : []), ['faq', t.faq]];
    return `<nav class="wrap crumb" aria-label="${parts.crumb(lang)[0]}"><a href="${ui.pre(lang)}/#products">${parts.crumb(lang)[1]}</a><span>${name}</span></nav>` +
      `<div class="pb-nav"><div class="wrap"><b>${name}</b><nav aria-label="${t.nav}">${nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</nav><span class="pb-buy">${price ? `<span>${price}</span>` : ''}${cta(sel)}</span></div></div>` +
      top + see + how + parts.numbers(key, lang) + which + use + faq +
      `<div class="pb-bar"><span><b>${price || name}</b><small>${price ? t.price : kind}</small></span>${cta(sel)}</div>` +
      (S ? `<script src="/assets/home.js?v=${ui.version()}" defer></script>` : '');
  }
  return { render };
}
