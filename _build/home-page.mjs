// 首頁的區塊（README.md、en/README.md 寫 <!-- ui: 名稱 -->）：比賽影片、可以拖的黑線、想做什麼、主機、比賽成績。
// 標題和說明文字在 README.md，產品卡和成績的文字在 site-ui.json；互動在 assets/home.js，樣式在 assets/pages.css 的「首頁」段。
// 沒有 JavaScript 時：影片是一張圖加連結，黑線停在 −34，產品分類全部展開。
import fs from 'node:fs';

const T = {
  zh: {
    d1: '挑產品', d2: '找教學', alt: 'WRO 比賽場地上，循線機器人正要放下積木', play: '看完整比賽', title: 'WRO 2026 國際決賽 RoboMission Senior，Team Aurum',
    board: '循行者 8 路 SPIKE 版，從上往下看', drag: '拖動黑線，看數字和燈怎麼變', pos: '黑線的位置', say: ['線在左邊', '正中間', '線在右邊'], see: '看產品',
  },
  en: {
    d1: 'Find a product', d2: 'Tutorials', alt: 'A line-following robot about to drop its bricks on the WRO game mat', play: 'Watch the full run', title: 'WRO 2026 International Final, RoboMission Senior, Team Aurum',
    board: 'Pathfinder 8-Way, SPIKE edition, seen from above', drag: 'Drag the line and watch the number and lights', pos: 'Line position', say: ['line on the left', 'centered', 'line on the right'], see: 'See product',
  },
};
// 首頁的比賽影片：只放一張圖（images/home/video/），點了才載入 YouTube，不自動下載任何影片
const REEL = { id: 'D29Fl1JDr8M', time: '1:44', file: '/images/home/video/wro-senior' };
// 循行者 8 路正上方圖和 8 顆燈的位置：跟 8 路產品頁共用 product-pages.json 的 pages.line8.big.stage，換圖只改那一份
const BOARD = JSON.parse(fs.readFileSync(new URL('./product-pages.json', import.meta.url), 'utf8')).pages.line8.big.stage;
const boardImg = (w) => `/images/product/${BOARD.img}-${w}.webp`;
const START = -34;
const signed = (p) => (p < 0 ? `−${-p}` : p > 0 ? `+${p}` : '0');
/* 可以拖的黑線，首頁和產品頁（product-big.mjs）共用。長度都是照片寬的 %：half＝黑線寬的一半，
   mid、span＝位置 0 在哪裡、到 ±100（最外側那顆燈）有多遠。沒寫就是首頁那張 8 路照片的值；home.js、pages.css 的預設值要一樣 */
export function lineStage({ src, srcset, sizes, w, h, leds, mid = 50, span = 36, half = 15 }, t) {
  const own = mid !== 50 || span !== 36 || half !== 15;
  const lit = (x) => Math.abs(x - (mid + START * span / 100)) < half;
  return `<div class="ld-s" id="ld-s" style="--p:${START}${own ? `;--lw:${half / 50};--lm:${+(mid / 100 - 0.5).toFixed(4)};--lk:${span / 1e4}" data-mid="${mid}" data-span="${span}" data-half="${half}` : ''}"><div class="ld-line"></div><div class="ld-b"><img src="${src}" srcset="${srcset}" sizes="${sizes}" alt="${t.board}" width="${w}" height="${h}" loading="lazy">` +
    `${leds.map(([x, y]) => `<i class="led${lit(x) ? ' on' : ''}" data-x="${x}" style="left:${x}%;top:${y}%"></i>`).join('')}</div>` +
    `<label class="ld-r"><span>${t.drag}</span><input id="ld-r" type="range" min="-100" max="100" value="${START}" autocomplete="off" aria-label="${t.pos}" data-say="${t.say.join('|')}"></label></div>`;
}
export const lineNumber = () => `<b id="ld-v" aria-hidden="true">${signed(START)}</b>`;
export const lineText = (lang) => T[lang];

export function createHome({ D, HOSTS, HN, pre, card, kind, price, ico, version }) {
  const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
  const ext = 'target="_blank" rel="noopener"';
  const doors = (lang) => `<p class="a-go"><a class="ubtn lg" href="#products">${T[lang].d1}</a><a class="ubtn ghost lg" href="${pre(lang)}/learn/">${T[lang].d2}</a></p>`;

  const reel = (lang) => {
    const t = T[lang], f = REEL.file, m = '(max-width: 600px)';
    return `<div class="a-vid" id="reel"><picture>` +
      `<source media="${m}" type="image/avif" srcset="${f}-m.avif" width="640" height="589"><source media="${m}" srcset="${f}-m.webp" width="640" height="589"><source type="image/avif" srcset="${f}.avif">` +
      `<img src="${f}.webp" alt="${t.alt}" width="1920" height="720" fetchpriority="high"></picture>` +
      `<a class="a-play" href="${yt(REEL.id)}" data-yt="${REEL.id}" data-title="${t.title}" aria-label="${t.play} ${REEL.time}" ${ext}><i></i><small>${REEL.time}</small></a></div>`;
  };

  const line = (lang) => lineStage({ ...BOARD, src: boardImg(Math.max(...BOARD.widths)), srcset: BOARD.widths.map((w) => `${boardImg(w)} ${w}w`).join(', '), sizes: '(max-width: 960px) 280px, 600px' }, T[lang]);

  // 照「想做什麼」分組，一次打開一組。每款只放照片、名稱、一句話、價格（英文不放），主機和限制在產品頁
  const left = D.order.filter((k) => D.tasks.flatMap((x) => x.items).filter((x) => x === k).length !== 1);
  if (left.length) throw new Error(`site-ui.json：tasks 裡每款產品要剛好出現一次：${left.join(', ')}`);
  const pick = (lang) => `<div class="pk" id="pk">${D.tasks.map((g, i) => `<div class="pk-i"${i ? '' : ' data-open'}><h3><button type="button" aria-expanded="${!i}" aria-controls="pk-${i}">${g[lang]}${ico('chev')}</button></h3><div class="pk-b n${g.items.length}" id="pk-${i}">${g.items.map((k) => {
    const [n, s] = card(k, lang);
    return `<a class="pk-c" href="${pre(lang)}/sensors/${k}/"><span class="pic${g.items.length > 1 ? '' : ' one'}"><img src="/images/home/p-${k}.webp" alt="" width="800" height="600" loading="lazy"></span><b class="n">${n.replace(/\b\d+-Way/, '<span class="nb">$&</span>')}${kind(k, lang) ? `<small>${kind(k, lang)}</small>` : ''}</b><span class="s">${s}</span><span class="pr">${price(k, lang)}<span class="go">${T[lang].see}${ico('right')}</span></span></a>`;
  }).join('')}</div></div>`).join('')}</div>`;

  // 連到教學入口，進去就選好這台主機
  const hosts = (lang) => `<div class="hosts">${HOSTS.map((h) => `<a class="host" href="${pre(lang)}/learn/#${h}"><img src="/images/home/h-${h}.webp" alt="" width="480" height="480" loading="lazy"><b>${HN(h, lang)}</b></a>`).join('')}</div>`;

  const results = (lang) => `<ul class="rs">${D.resultsHome.map((r) => {
    const src = D.results[r.ref], [title, text] = r[lang];
    return `<li><a href="${yt(src.video)}" ${ext}><big>${src[lang].rank}</big><span class="tx"><b>${title}</b><span>${lang === 'en' ? text : text.split(/(?<=，)/).map((x) => `<span class="nb">${x}</span>`).join('')}</span></span><span class="th"><img src="/images/yt/${src.video}.webp" alt="" width="640" height="360" loading="lazy"><i>${ico('play')}</i></span></a></li>`;
  }).join('')}</ul><script src="/assets/home.js?v=${version()}" defer></script>`;

  return { doors, reel, 'line-demo': line, 'line-number': lineNumber, pick, hosts, 'results-home': results };
}
