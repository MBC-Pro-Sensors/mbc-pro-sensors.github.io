// 「哪裡買得到」：選國家＋世界地圖（首頁最下面、購買頁，寫 <!-- ui: where -->）。
// 夥伴在 partners.json，加一筆就會出現在選單、地圖、圖例和卡片；輪廓、國名、時區在 worldmap.json（tools/gen-worldmap.mjs 產生）。
// 地圖底圖另存成 /assets/worldmap.svg，捲到附近才下載；互動在 assets/where.js。沒有 JavaScript 時，所有卡片都列出來。
import fs from 'node:fs';
import path from 'node:path';

const T = {
  zh: {
    title: '哪裡買得到', pick: '你在哪個國家或地區？', near: '有當地夥伴', others: '其他國家和地區', tag: (c, t) => `${c}的${t}`, mail: 'Email 訂購',
    wait: '想談代理？可以<a class="link" href="{href}">來信登記候補</a>', waitSubject: '代理候補：',
    rest: '其他國家', restTag: '{n}還沒有當地夥伴', restName: '直接向我們買', restText: '寄信告訴我們國家、產品和數量，我們回覆含運費的總金額。循行者也能在 <a class="link" href="https://www.axione.shop/" target="_blank" rel="noopener">AXIONE</a> 直接下單，全球出貨',
    restSubject: '海外訂購', sell: '想在{n}賣我們的產品？', you: '你的國家', sellBtn: '看經銷條件', legend: '直接向我們買', map: '世界地圖，點國家看找誰買',
  },
  en: {
    title: 'Buy in your country', pick: 'Where are you?', choose: 'Choose your country', near: 'With a local partner', others: 'Other countries and regions', tag: (c, t) => `${t}, ${c}`, mail: 'Email us',
    wait: 'Want to be a distributor? <a class="link" href="{href}">Email us to join the waiting list</a>', waitSubject: 'Distributor waiting list: ',
    rest: 'Other countries', restTag: '{n}: no local partner yet', restName: 'Order directly from us', restText: 'Email us your country, the products and the quantities. We reply with the total, shipping included. The Pathfinder is also sold at <a class="link" href="https://www.axione.shop/" target="_blank" rel="noopener">AXIONE</a>, with worldwide shipping',
    restSubject: 'MBC-Pro Sensors order', sell: 'Want to sell our products in your country?', you: '', sellBtn: 'Become a distributor', legend: 'Order from us', map: 'World map. Pick a country to see who to ask',
  },
};
const ORDER = ['excl', 'dist', 'promo'];

export function createWhere({ BUILD, MAIL, pre, orderByMail, version }) {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(BUILD, f), 'utf8'));
  const M = read('worldmap.json'), { types, partners } = read('partners.json');
  for (const p of partners) {
    if (!M.zh[p.country] || !M.at[p.country]) throw new Error(`partners.json：worldmap.json 沒有這個國家 ${p.country}`);
    if (!types[p.type]) throw new Error(`partners.json：沒有這種身分 ${p.type}`);
  }
  // 同一個國家可以有好幾個夥伴，併在同一張卡片；地圖上的顏色用排在前面的那種身分
  const by = [...new Set(partners.map((p) => p.country))].map((c) => {
    const list = partners.filter((p) => p.country === c).sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
    const on = (k) => list.every((p) => p[k] ?? types[p.type][k]);
    return { c, list, type: list[0].type, mail: on('mail'), waitlist: on('waitlist'), left: list[0].label === 'left', id: (lang) => (list[0].id || {})[lang] || c.toLowerCase() };
  });
  const used = ORDER.filter((t) => by.some((x) => x.type === t));
  const mailto = (subject) => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}`;
  const sw = (type) => `<i class="wm-sw${type && ' ' + type}"></i>`;
  const btn = ([label, href, hreflang], i) => `<a class="ubtn${i ? ' ghost' : ''}" href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}${hreflang ? ` hreflang="${hreflang}"` : ''}>${label}</a>`;

  const card = (x, lang, on) => {
    const t = T[lang], name = M[lang][x.c];
    const one = (p) => `<p class="k">${sw(p.type)}${p[lang].tag || t.tag(name, types[p.type][lang])}</p><h3>${p[lang].name}</h3><p>${p[lang].text}</p>${p[lang].links.map(([n, href, ...a], i) => btn([n, href === 'mailto:' ? orderByMail(lang) : href, ...a], i)).join('')}`;
    return `<li data-c="${x.c}" id="${x.id(lang)}"${on ? ' class="on"' : ''}>${x.list.map(one).join('<hr>')}` +
      (x.mail ? btn([t.mail, mailto(`Order from ${M.en[x.c]}`)], 1) : '') +
      (x.waitlist ? `<p class="w">${t.wait.replace('{href}', mailto(t.waitSubject + name))}</p>` : '') + '</li>';
  };
  // 沒有當地夥伴的國家共用這一張；{n} 由 where.js 換成選到的國名
  const rest = (lang, on) => {
    const t = T[lang];
    return `<li data-c=""${on ? ' class="on"' : ''}><p class="k">${sw('')}<span data-t="${t.restTag}">${t.rest}</span></p><h3>${t.restName}</h3><p>${t.restText}</p>` +
      btn([t.mail, mailto(t.restSubject)], 0) + `<hr><p><b data-t="${t.sell}">${t.sell.replace('{n}', t.you)}</b></p><a class="ubtn ghost" href="${pre(lang)}/distributors.html">${t.sellBtn}</a></li>`;
  };
  // 名字離圓點多遠（占地圖寬的百分比）：國家比較大時，名字放到國界外面，不蓋住顏色
  const gap = (x) => {
    let far = 0;
    for (const ring of (M.paths[x.c] || '').split('z')) {
      let px = 0;
      (ring.match(/-?\d+/g) || []).forEach((n, i) => { if (i % 2) return; px += +n; far = Math.max(far, (px - M.at[x.c][0]) * (x.left ? -1 : 1)); });
    }
    return (far / M.w * 100).toFixed(1);
  };
  const block = (lang) => {
    const t = T[lang], first = lang === 'zh' ? 'TW' : '', opt = (c) => `<option value="${c}"${c === first ? ' selected' : ''}>${M[lang][c]}</option>`;
    const pin = (x) => { const [px, py] = M.at[x.c], l = (px / M.w * 100).toFixed(2); return `<a class="wm-pin ${x.type}${x.left ? ' l' : ''}" data-c="${x.c}" href="#${x.id(lang)}" style="${x.left ? `right:${(100 - l).toFixed(2)}` : `left:${l}`}%;top:${(py / M.h * 100).toFixed(2)}%;--g:${gap(x)}"><i></i><b>${M[lang][x.c]}</b></a>`; };
    return `<div class="where"><div><h2>${t.title}</h2><div class="where-pick"><label for="where-c">${t.pick}</label><select id="where-c" autocomplete="off">${t.choose ? `<option value="" selected>${t.choose}</option>` : ''}` +
      `<optgroup label="${t.near}">${by.map((x) => opt(x.c)).join('')}</optgroup><optgroup label="${t.others}">${Object.keys(M[lang]).filter((c) => !by.some((x) => x.c === c)).map(opt).join('')}</optgroup></select></div>` +
      `<ul class="where-a" aria-live="polite">${by.map((x) => card(x, lang, x.c === first)).join('')}${rest(lang, !first)}</ul></div>` +
      `<div><div class="wm" role="group" aria-label="${t.map}"><img src="/assets/worldmap.svg?v=${version()}" alt="" width="${M.w}" height="${M.h}" loading="lazy" decoding="async">` +
      `<svg class="wm-on" viewBox="0 0 ${M.w} ${M.h}" aria-hidden="true" focusable="false">${used.includes('promo') ? '<defs><pattern id="wm-hat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="a" d="M0 0h8v8H0z"/><path class="b" d="M0 0h3.5v8H0z"/></pattern></defs>' : ''}${by.filter((x) => M.paths[x.c]).map((x) => `<path class="${x.type}" data-c="${x.c}" d="${M.paths[x.c]}"/>`).join('')}</svg>` +
      `${by.map(pin).join('')}</div><ul class="wm-lg">${used.map((k) => `<li>${sw(k)}${types[k][lang]}</li>`).join('')}<li>${sw('')}${t.legend}</li></ul></div></div><script src="/assets/where.js?v=${version()}" defer></script>`;
  };

  // 底圖和時區表：建置時寫進 _site/assets
  const assets = (dir) => {
    const shapes = Object.entries(M.paths).map(([c, d]) => `<path data-c="${c}" d="${d}"/>`).join('');
    const dots = M.dots.split(' ').map((c) => `<circle data-c="${c}" cx="${M.at[c][0]}" cy="${M.at[c][1]}" r="1"/>`).join('');
    fs.writeFileSync(path.join(dir, 'worldmap.svg'), `<svg xmlns="http://www.w3.org/2000/svg" class="wm-land" viewBox="0 0 ${M.w} ${M.h}" width="${M.w}" height="${M.h}" fill="#dfe5e5" stroke="#fff" stroke-width=".8" stroke-linejoin="round">${shapes}<g fill="none" stroke="none">${dots}</g></svg>`);
    const f = path.join(dir, 'where.js'), js = fs.readFileSync(f, 'utf8');
    if (!js.includes('__TZ__')) throw new Error('where.js 找不到 __TZ__，沒辦法用時區猜國家');
    fs.writeFileSync(f, js.replace('__TZ__', Object.entries(M.tz).map(([c, z]) => `${c} ${z}`).join('|')));
  };
  return { block, assets };
}
