// 舊說明頁（頁首標「已整合」的 <!-- moved: … -->）→ 新頁。舊網址留著，打開就自動轉到新頁的對應段落；不進 sitemap 和站內搜尋。
// 原稿 .md 不能刪：範例、值表還是從那裡抽（build.mjs 的 <!-- examples: … -->、gen-reference.mjs）。
//
//   dest(file)          轉去哪裡。9 款產品 → 產品 × 主機頁；舊版神攝手、舵機擴充器 → 主機說明頁或軟體頁；指令參考 → 讀值總表的那一款
//   extra(file, part)   舊頁有、新頁沒有的段落，收成一列放進軟體說明頁（CARRY 決定搬哪幾段、放哪一頁）
//   refValues(lang)     讀值總表頁：每款產品「哪個值在哪個主機讀得到」，每個勾連到那個主機的寫法
//   page(file)          轉址頁的 HTML；帶錨點的舊連結（#範例、#v01…）各自轉到新位置，找不到就到頁首
//   relink(html, url)   站內連到舊頁的連結改成直接連新頁
import { plainText } from './tidy.mjs';

// 這幾頁的內容新頁沒有，照原樣留著
const KEEP = /^(?:en\/)?sensors\/exp6\/arduino-examples\.md$/;
const TARGET = { 'sensors/exp6/arduino-i2c.md': '/sensors/exp6/arduino/index.md' };

const EXAMPLE = /^(?:範例|Example)\s*\d/i;
const intro = { part: 'examples', all: true, top: true, skip: EXAMPLE, title: ['開始之前、會用到的數值', 'Before you start, and the values used'] };
const old = (zh, en) => ({ part: 'examples', lead: true, title: [zh, en] });
const modes = old('三種模式的完整說明、自訂積木和示範程式', 'The three modes in full, custom blocks and demo programs');
// 舊頁檔名 → 搬哪幾段（skip＝新頁已經有的）、放軟體說明頁的哪一頁
const CARRY = {
  'spike-examples': { ...intro, table: ['用哪一種軟體、怎麼打開範例檔', 'Which software to use and how to open the files'] },
  'ev3-examples': intro,
  'arduino-i2c': { part: 'values', skip: /^(?:值表|寫入命令|Value table|Write commands)$/i, title: ['I2C 基本資料、狀態旗標和小幫手函式（進階）', 'I2C basics, status flags and helper functions (advanced)'] },
  mblock: { part: 'values', skip: /^(?:接線|讀值積木|命令積木|Wiring|Reporter blocks|Command blocks)$/i, title: ['狀態積木和封包格式（進階）', 'Status blocks and packet format (advanced)'] },
  microbit: { part: 'values', skip: /^(?:接線|讀值積木|命令積木|Wiring|Reporter blocks|Command blocks)$/i, sub: /^(?:其他積木|(?:Other|More) blocks)/i, title: ['其他積木、狀態和 JavaScript 寫法（進階）', 'Other blocks, status and JavaScript (advanced)'] },
  matrix: { part: 'values', skip: /^(?:接線|Wiring)$/i, title: ['積木讀到的數怎麼換算', 'How to convert what the blocks read'] },
  'spike-education': old('官方積木對照表和示範程式', 'Stock block table and demo program'),
  'spike-ri': old('家用版（Robot Inventor）對照表和示範程式', 'Robot Inventor: block table and demo program'),
  'spike-official': old('完整指令說明和檔案下載', 'Full command guide and downloads'),
  'spike-pybricks': old('函式庫的完整寫法和範例下載', 'Full library guide and example downloads'),
  'ev3-official': modes, 'ev3-classroom': modes, 'ev3-clev3r': modes,
  'ev3-pybricks': old('內建指令和函式庫的寫法、範例下載', 'Built-in commands, the library, and example downloads'),
};
const HOST_COL = { SPIKE: 'spike', EV3: 'ev3', 'Arduino I2C': 'arduino', mBlock: 'mblock', MATRIX: 'matrix', 'micro:bit': 'microbit' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const clean = (s) => plainText(s).replace(/^[^\p{L}\p{N}]+/u, '').trim();

// c：{ SITE, GI, files, read, fenceMap, demote, render, raw, anchorUrl, urlFor, hostUrl, swUrl, partUrl, label, combo, order, nameOf }
export function createMoved(c) {
  const info = (file) => {
    const m = file.match(/^(en\/)?sensors\/([^/]+)\/([^/]+?)(-wro)?\.md$/);
    return m && { lang: m[1] ? 'en' : 'zh', k: m[2], base: m[3], wro: !!m[4], zh: file.replace(/^en\//, '') };
  };
  const files = c.files.filter((f) => c.GI.moved[f] && !KEEP.test(f) && info(f));
  const is = (file) => files.includes(file);
  const targetMd = (file) => { const i = info(file), t = TARGET[i.zh]; return t ? (i.lang === 'en' ? '/en' : '') + t : c.GI.moved[file]; };
  const place = (file) => { const m = targetMd(file).match(/^\/(?:en\/)?sensors\/[^/]+\/(?:([^/]+)\/)?([^/]+)\.md$/); return { host: m[1] || '', sw: m[2] === 'index' ? '' : m[2] }; };
  const swsOf = (k, h) => ((c.GI.products[k] || { hosts: [] }).hosts.find((x) => x.id === h) || { sws: [] }).sws;
  const swFile = (lang, k, h, s) => `${lang === 'en' ? 'en/' : ''}sensors/${k}/${h}/${s}.md`;
  const isRef = (file) => info(file).base === 'reference';

  // ---------------------------------------------------------------- 轉去哪裡
  function dest(file) {
    const { lang, k, base } = info(file), { host, sw } = place(file), ex = /examples$/.test(base), name = c.label(targetMd(file));
    if (isRef(file)) {
      if (!c.order.includes(k)) return { url: c.urlFor(targetMd(file).slice(1)), sec: refId(file), name };
      return { url: `${lang === 'en' ? '/en' : ''}/reference.html`, sec: k, name };
    }
    // 家用版（Robot Inventor）的對照表跟教育版不同：直接到那一段
    if (base === 'spike-ri') return { url: c.partUrl(c.urlFor(targetMd(file).slice(1)), 'examples'), sec: 'more-spike-ri', name };
    if (c.combo(k, host)) {
      const s = sw && swsOf(k, host).length > 1 ? sw : base === 'matrix' ? swsOf(k, host)[0] : '';
      return { url: c.hostUrl(lang, k, host), q: s ? `?sw=${s}` : '', sec: ex ? 'ex' : base === 'matrix' ? 'val' : '', name };
    }
    const url = c.urlFor(targetMd(file).slice(1)), parts = (c.raw.get(targetMd(file).slice(1)) || {}).parts;
    return { url: ex && sw && parts && parts.examples ? c.partUrl(url, 'examples') : url, sec: '', name };
  }
  const full = (d) => d.url + (d.q || '') + (d.sec ? '#' + d.sec : '');

  // ---------------------------------------------------------------- 搬段落
  function sections(md) {
    const lines = md.split(/\r?\n/), fence = c.fenceMap(lines), out = [{ t: '', lines: [] }];
    lines.forEach((l, i) => { if (!fence[i] && /^## /.test(l)) out.push({ t: clean(l.slice(3)), lines: [] }); out[out.length - 1].lines.push(l); });
    for (const s of out) while (s.lines.length && /^\s*(?:-{3,}|<br>)?\s*$/.test(s.lines[s.lines.length - 1])) s.lines.pop();
    return out;
  }
  const sub = (s, re) => { // 「## 讀值積木」裡的某個 ### 小節
    const f = c.fenceMap(s.lines), a = s.lines.findIndex((l, i) => !f[i] && /^### /.test(l) && re.test(clean(l.slice(4))));
    if (a < 0) return [];
    const b = s.lines.findIndex((l, i) => i > a && !f[i] && /^#{2,3} /.test(l));
    return s.lines.slice(a, b < 0 ? undefined : b);
  };
  // 前言：拿掉標題、回上一頁、照片和「您目前觀看的是…」這種舊頁才用得到的導覽
  const lead = (lines) => lines.join('\n').replace(/^<div\b[\s\S]*?^<\/div>\s*$/gm, '').split(/\n\s*\n/).map((b) => b.trim())
    .filter((b) => b && !/^(?:#|\[🔙|-{3,}$|<!--|<\/?div|<style)/u.test(b) && !/目前觀看的是|currently viewing/i.test(b)).flatMap((b) => [b, '']);
  const row = (id, title, html) => `<details class="row"><summary><h2 id="${id}">${title}</h2></summary><div class="row-b">${html}</div></details>`;
  // 換掉跟新頁重複的 id（同頁連結一起換）；回傳新的 html，舊 id → 新 id 記在 map
  function renameIds(html, rename) {
    const map = new Map();
    for (const m of html.matchAll(/\sid="([^"]+)"/g)) map.set(m[1], rename(m[1]));
    const now = (x) => map.get(x) || map.get(decodeURIComponent(x)) || x;
    return { html: html.replace(/(\sid=")([^"]+)"/g, (a, p, x) => `${p}${now(x)}"`).replace(/(href="#)([^"]+)"/g, (a, p, x) => `${p}${now(x)}"`), map };
  }
  const extras = new Map(); // 「新頁原稿|分頁」→ { top, bottom }
  const carried = new Map(); // 舊頁 → [{ sw, url, map }]
  const version = (file) => { const { k, wro, lang } = info(file); return k !== 'esp32cam' ? '' : wro ? (lang === 'en' ? ' – WRO edition' : '：WRO 版') : (lang === 'en' ? ' – school edition' : '：學校版'); };
  function prepare() {
    for (const file of files) {
      const i = info(file), r = CARRY[i.base], { host, sw } = place(file);
      if (!r || !host || !swsOf(i.k, host).length) continue;
      const secs = sections(c.read(file)), md = [], en = i.lang === 'en' ? 1 : 0;
      if (r.table) { const a = secs[0].lines.findIndex((l) => /^\|/.test(l)); if (a > -1) md.push(`## ${r.table[en]}`, '', ...lead(secs[0].lines.slice(0, a)).filter((b) => /^(?:>|$)/.test(b)), ...secs[0].lines.slice(a), ''); }
      if (r.lead) md.push(...lead(secs[0].lines), '');
      for (const s of secs.slice(1)) {
        if (r.skip && r.skip.test(s.t)) { if (r.sub) md.push(...sub(s, r.sub), ''); continue; }
        md.push(...s.lines, '');
      }
      // 「範例列表」是舊頁自己的目錄，新頁本來就一列一個範例
      const keep = md.filter((l) => !/^\s*(?:[-*]|\d+\.)\s*\[[^\]]*\]\(#(?:範例|%E7%AF%84%E4%BE%8B|example)/i.test(l) && !/^\**(?:範例列表|(?:List of )?examples?(?: list)?)\s*[：:]?\**\s*[：:]?\s*$/i.test(l));
      if (!keep.some((l) => l.trim())) continue;
      const body = c.render(c.demote(keep, c.fenceMap(keep), 3).join('\n'), file, i.lang).replace(/<(\/?)h1\b/g, '<$1h3');   // 手寫頁的小節有用 <h1> 的，一頁只能有一個
      for (const s of r.all ? swsOf(i.k, host) : [sw || swsOf(i.k, host)[0]]) {
        const to = swFile(i.lang, i.k, host, s), page = c.raw.get(to);
        if (!page) throw new Error(`${file}：找不到要放的頁面 ${to}`);
        const parts = page.parts || { '': page.html }, part = parts[r.part] !== undefined ? r.part : parts.examples !== undefined ? 'examples' : '';
        const key = `${to}|${part}`, box = extras.get(key) || { top: '', bottom: '' };
        const used = new Set([...Object.values(parts).join('').concat(box.top, box.bottom).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
        const { html, map } = renameIds(body, (x) => { let y = x; while (used.has(y)) y += '-old'; return y; });
        const id = `more-${i.base}${i.wro ? '-wro' : ''}`, url = c.partUrl(c.urlFor(to), part);
        box[r.top ? 'top' : 'bottom'] += row(id, r.title[en] + version(file), html);
        extras.set(key, box);
        for (const y of [id, ...map.values()]) c.anchorUrl.set(`${c.urlFor(to)}#${y}`, url);
        if (!carried.has(file)) carried.set(file, []);
        carried.get(file).push({ sw: s, url, map });
      }
    }
  }
  const extra = (file, part = '') => extras.get(`${file}|${part}`) || { top: '', bottom: '' };

  // ---------------------------------------------------------------- 舊錨點 → 新位置
  // 在某個主機的軟體說明頁裡找同一個 id；prefer 的軟體先找
  function findId(lang, k, h, id, prefer) {
    const sws = swsOf(k, h), list = [...sws].sort((a, b) => (b === prefer) - (a === prefer));
    for (const s of list) { const u = c.anchorUrl.get(`${c.swUrl(lang, k, h, s)}#${id}`); if (u) return `${u}#${id}`; }
    return '';
  }
  const PART_OF = [[/^(?:讀值積木|值表|每個值怎麼讀|這頁會用到|Reporter blocks|Value table|Reading each value)/i, 'values'], [/^(?:寫入命令|命令積木|Write commands|Command blocks)/i, 'commands']];
  const anchorCache = new Map();
  function anchors(file) {
    if (anchorCache.has(file)) return anchorCache.get(file);
    const { lang, k } = info(file), { host, sw } = place(file), html = c.raw.get(file).html, out = {};
    const hosts = isRef(file) ? ((c.GI.products[k] || {}).hosts || []).map((x) => x.id) : host ? [host] : [];
    const at = (id) => { // 一個主機一個位置
      const r = {};
      for (const h of hosts) { const u = findId(lang, k, h, id, sw || (h === 'spike' ? 'pybricks' : '')); if (u) r[h] = u; }
      return r;
    };
    const d = dest(file);
    const marks = html.matchAll(/<(\/?section|h[1-6]|span|div|details)\b([^>]*)>/g);
    let box = '';
    for (const m of marks) {
      if (m[1] === '/section') { box = ''; continue; }
      const id = (m[2].match(/\sid="([^"]+)"/) || [])[1];
      if (m[1] === 'section') box = id || '';
      if (!id || id === 'main' || out[id]) continue;
      const mine = (carried.get(file) || []).filter((x) => x.map.has(id)).sort((a, b) => (b.sw === 'pybricks') - (a.sw === 'pybricks'))[0];
      if (mine) { out[id] = `${mine.url}#${mine.map.get(id)}`; continue; }
      if (isRef(file) && (id === 'flags' || box === 'flags')) { out[id] = `${d.url}#${refId(file)}-flags`; continue; }
      let r = at(id);
      if (!Object.keys(r).length && isRef(file) && info(file).wro) r = at(id.replace(/^v/, 'w'));   // 舊版神攝手兩個版本同一頁，WRO 版的編號用 w 開頭
      if (!Object.keys(r).length && box) r = at(box);
      const t = /^h/.test(m[1]) ? clean(html.slice(m.index, html.indexOf('</h', m.index))) : '', part = (PART_OF.find(([re]) => re.test(t)) || [])[1];
      if (!Object.keys(r).length && part) for (const h of hosts) {
        const s = sw || swsOf(k, h)[0], p = s && c.raw.get(swFile(lang, k, h, s));
        if (p && p.parts && p.parts[part] !== undefined) r[h] = c.partUrl(c.swUrl(lang, k, h, s), part);
      }
      if (!Object.keys(r).length && /^(?:共用暫存器|Shared registers)/i.test(t)) r = at(lang === 'en' ? 'shared-registers' : '共用暫存器');
      if (!Object.keys(r).length && /^(?:接線|Wiring)/i.test(t) && host && c.combo(k, host)) r[host] = `${c.hostUrl(lang, k, host)}#wire`;
      if (!Object.keys(r).length && isRef(file) && /^(?:值一覽|Values at a glance)/i.test(t)) { out[id] = `${d.url}#${refId(file)}`; continue; }
      const v = Object.values(r);
      if (v.length) out[id] = v.length === 1 ? v[0] : r;
    }
    anchorCache.set(file, out);
    return out;
  }

  // ---------------------------------------------------------------- 讀值總表：哪個值在哪個主機讀得到
  const refId = (file) => { const { k, wro } = info(file); return c.order.includes(k) ? k : `values-${wro ? 'wro' : 'school'}`; };
  function refRow(file) {
    const { lang, k } = info(file), en = lang === 'en' ? 1 : 0, id = refId(file), secs = sections(c.read(file));
    const find = (re) => secs.find((s) => re.test(s.t)) || { lines: [] };
    const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
    const rows = find(/^(?:值一覽|Values at a glance)/i).lines.filter((l) => /^\|/.test(l)).map(cells), head = rows[0];
    // 每個值最後那行「相關範例」
    const rel = {};
    let now = '';
    for (const l of find(/^(?:每個值怎麼讀|Reading each value)/i).lines) {
      const s = l.match(/<section id="([^"]+)"/); if (s) now = s[1];
      const m = l.match(/^\*\*(?:相關範例|Related examples?)\*\*\s*[：:]\s*(.+)$/i); if (m) rel[now] = m[1];
    }
    const has = Object.keys(rel).length > 0;
    const body = rows.slice(2).map((r) => {
      const v = (r[0].match(/\(#([^)]+)\)/) || [])[1], name = r[1].replace(/^\[(.*)\]\(.*\)$/, '$1');
      const tick = (x, n) => {
        const h = HOST_COL[head[n]];
        if (x !== '✓' || !h) return x;
        const u = findId(lang, k, h, v, h === 'spike' ? 'pybricks' : '') || (swsOf(k, h).length ? c.hostUrl(lang, k, h) : '');
        return u ? `<a href="${u}" aria-label="${esc(`${name} × ${head[n]}`)}">✓</a>` : x;
      };
      return `| ${[r[0].replace(/^\[(.*)\]\(.*\)$/, '$1'), name, r[2], ...r.slice(3).map((x, n) => tick(x, n + 3)), ...(has ? [rel[v] || ''] : [])].join(' | ')} |`;
    });
    const plat = (rows.length ? [`| ${[...head, ...(has ? [en ? 'Examples' : '範例'] : [])].join(' | ')} |`, `| ${[...rows[1], ...(has ? [':---'] : [])].join(' | ')} |`, ...body] : []);
    const flags = find(/^(?:狀態旗標|Status flags)/i).lines;
    const md = [...plat, '', ...flags];
    // 章節的 <section id="flags"> 開頭在標題上一行，屬於前一段；結尾的 </section> 先拿掉再自己包
    const html = c.render(c.demote(md, c.fenceMap(md), 4).join('\n').replace(/<\/?section\b[^>]*>/g, ''), file, lang);
    const r = renameIds(html, (x) => `${id}-${x}`).html;
    const i = r.search(/<h4\b/);
    return { id, html: i < 0 ? r : `${r.slice(0, i)}<section id="${id}-flags">${r.slice(i)}</section>` };
  }
  function refValues(lang) {
    const en = lang === 'en';
    const list = c.order.map((k) => `${en ? 'en/' : ''}sensors/${k}/reference.md`).filter(is);
    const rows = list.map((f) => { const r = refRow(f); return row(r.id, c.nameOf(info(f).k, lang), r.html).replace(/<h2 /, '<h3 ').replace('</h2></summary>', '</h3></summary>'); }).join('');
    return `<h2 id="values">${en ? 'Which value can be read on which host' : '哪個值在哪個主機讀得到'}</h2><p>${en ? 'Pick a product. Each tick opens how to read that value on that host.' : '點開產品，每個勾都連到那個主機的寫法。'}</p><div class="ref-values">${rows}</div>`;
  }
  // 舊版神攝手的總覽頁（本來就是一段一段收起來）：最後加兩個版本的讀值一覽
  const legacyValues = (k, lang) => ['', '-wro'].map((v) => `${lang === 'en' ? 'en/' : ''}sensors/${k}/reference${v}.md`).filter(is)
    .map((f) => { const r = refRow(f); return `<h2 id="${r.id}">${lang === 'en' ? 'Values at a glance' : '讀值一覽'}${version(f)}</h2><div class="ref-values">${r.html}</div>`; }).join('');

  // ---------------------------------------------------------------- 轉址頁、站內連結
  function page(file) {
    const { lang, k } = info(file), d = dest(file), a = { ...anchors(file) }, to = full(d), head = d.url + (d.q || '');
    // 指令參考：?host=spike 這種舊連結到那個主機的讀值
    const hosts = isRef(file) && c.order.includes(k) ? Object.fromEntries(c.GI.products[k].hosts.filter((h) => c.combo(k, h.id)).map((h) => [h.id, `${c.hostUrl(lang, k, h.id)}#val`])) : null;
    const js = `(function(m,f,q){var h=location.hash.slice(1),p=(location.search.match(/[?&]host=([a-z]+)/)||[])[1],u;try{h=decodeURIComponent(h)}catch(e){}if(h){u=m[h]||f;if(u.charAt===undefined){var s=p;try{s=s||localStorage.getItem('mbc.host')}catch(e){}u=u[s]||u.arduino||u[Object.keys(u)[0]]}}else if(q&&q[p])u=q[p];if(u){location.replace(u);document.write('<!--')}})(${JSON.stringify(a)},${JSON.stringify(head)},${JSON.stringify(hosts)})`.replace(/</g, '\\u003c');
    return `<!DOCTYPE html>
<html lang="${lang === 'en' ? 'en' : 'zh-TW'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(d.name)} | MBC-Pro Sensors</title><link rel="canonical" href="${c.SITE + d.url}"><script>${js}</script><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">${esc(d.name)}</a></p></body></html>
`;
  }
  const byUrl = new Map(files.map((f) => [c.urlFor(f), f]));
  function link(path, id, from) {
    const file = byUrl.get(path);
    if (!file) return '';
    if (!id) return full(dest(file));
    const u = anchors(file)[id], d = dest(file);
    if (!u) return d.url + (d.q || '');
    return typeof u === 'string' ? u : u[(from.match(/\/sensors\/[^/]+\/([^/]+)\//) || [])[1]] || u.arduino || Object.values(u)[0];
  }
  const relink = (html, from) => html.replace(/(\shref=")(https:\/\/mbc-pro-sensors\.github\.io)?(\/[^"#?]+\.html)(?:\?[^"#]*)?(?:#([^"]*))?"/g, (all, a, site, p, id) => {
    if (!byUrl.has(p)) return all;
    let x = id || ''; try { x = decodeURIComponent(x); } catch { /* 原樣 */ }
    const u = link(p, x, from);
    return `${a}${site || ''}${!site && u.split('#')[0] === from && u.includes('#') ? u.slice(u.indexOf('#')) : u}"`;
  });
  return { files, is, dest: (f) => full(dest(f)), canonical: (f) => dest(f).url, anchors, prepare, extra, refValues, legacyValues, page, relink };
}
