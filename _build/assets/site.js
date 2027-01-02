// MBC-Pro Sensors static site behaviour (replaces the former Docsify plugins)
(function () {
  var lang = document.documentElement.lang === 'en' ? 'en' : 'zh';

  // --- 手機：上方選單、說明文件左側選單的開關 ---
  function toggle(btn, box) {
    if (!btn || !box) return;
    function set(open) { box.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function () { set(!box.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) { set(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
    box.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  }
  toggle(document.querySelector('.hd-menu'), document.querySelector('.hd'));
  toggle(document.querySelector('.side-btn'), document.querySelector('.side'));

  // --- 站內搜尋（第一次聚焦時才載入索引）---
  var input = document.querySelector('.search input');
  var panel = document.querySelector('.search .results-panel');
  var index = null;
  var loading = null;

  function loadIndex() {
    if (!loading) {
      loading = fetch('/search-index-' + lang + '.json')
        .then(function (r) { return r.json(); })
        .then(function (data) { index = data; });
    }
    return loading;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function highlight(text, q) {
    var i = text.toLowerCase().indexOf(q);
    if (i < 0) return escapeHtml(text.slice(0, 80));
    var start = Math.max(0, i - 30);
    return (start ? '…' : '') + escapeHtml(text.slice(start, i)) + '<em>' + escapeHtml(text.slice(i, i + q.length)) + '</em>' + escapeHtml(text.slice(i + q.length, i + q.length + 50)) + '…';
  }

  function search() {
    var q = input.value.trim().toLowerCase();
    if (!q) { panel.classList.remove('show'); panel.innerHTML = ''; return; }
    var hits = index.filter(function (p) { return (p.t + ' ' + p.x).toLowerCase().indexOf(q) > -1; })
      .sort(function (a, b) { return (b.t.toLowerCase().indexOf(q) > -1) - (a.t.toLowerCase().indexOf(q) > -1); })
      .slice(0, 12);
    panel.innerHTML = hits.length
      ? hits.map(function (p) {
          return '<div class="matching-post"><a href="' + p.u + '"><h2>' + escapeHtml(p.t) + '</h2><p>' + highlight(p.x, q) + '</p></a></div>';
        }).join('')
      : '<p class="empty">' + (lang === 'en' ? 'No results' : '找不到結果') + '</p>';
    panel.classList.add('show');
  }

  if (input && panel) {
    input.addEventListener('focus', loadIndex);
    input.addEventListener('input', function () { loadIndex().then(search); });
  }

  // --- 產品頁：選主機 → 換版本說明、照片、詢價連結；點小圖 → 換大圖 ---
  var pd = document.querySelector('.pd, .pb');
  if (pd) {
    var big = pd.querySelector('.tile img, .pb-pic img'), thumbs = pd.querySelectorAll('.thumbs button');
    var hint = pd.querySelector('.hint p'), askP = pd.querySelector('.hint .ask'), quotes = document.querySelectorAll('a.quote'), mail = pd.querySelector('.cta .mail'), cap = pd.querySelector('.pb-cap'), gmail = pd.querySelector('.mailrow a'), num = document.querySelector('.stats .by-host'), opts = pd.querySelectorAll('.seg .opt');
    var show = function (src) {
      if (big && big.getAttribute('src') !== src) { big.removeAttribute('srcset'); big.src = src; }
      thumbs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.src === src ? 'true' : 'false'); });
    };
    thumbs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.src); }); });
    opts.forEach(function (b) {
      b.addEventListener('click', function () {
        opts.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        if (hint) hint.textContent = b.dataset.hint;
        if (askP) askP.hidden = !('ask' in b.dataset);
        quotes.forEach(function (a) { a.href = b.dataset.href; });
        if (mail && b.dataset.mail) mail.href = b.dataset.mail;
        if (cap) cap.textContent = b.dataset.cap || '';
        if (gmail) gmail.href = b.dataset.href.replace(/^mailto:([^?]+)\??/, 'https://mail.google.com/mail/?view=cm&fs=1&to=$1&').replace('&subject=', '&su=');
        if (b.dataset.img) show(b.dataset.img);
        if (num) { num.querySelector('big').textContent = b.dataset.n; num.querySelector('span').textContent = b.dataset.nText; }
      });
    });
  }

  // --- 產品頁大圖版：手機下方的價格和詢價固定列，畫面上已經有詢價按鈕時先收起來 ---
  var bar = document.querySelector('.pb-bar'), cta = document.querySelector('.pb .cta');
  if (bar && cta && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { bar.classList.toggle('off', e[e.length - 1].isIntersecting); }, { rootMargin: '-64px 0px 0px' }).observe(cta); // 64px＝固定在上面的頁內選單，被它蓋住就不算看得到
  // 電腦版：頁內選單右邊的價格和詢價，等最上面的選單和商品區的詢價按鈕都捲出畫面才出現（第一個畫面不要三顆一樣的按鈕）
  var buy = document.querySelector('.pb-buy'), top = document.querySelector('.hd'), seen = {};
  if (buy && cta && top && 'IntersectionObserver' in window) [top, cta].forEach(function (el, n) { new IntersectionObserver(function (e) { seen[n] = e[e.length - 1].isIntersecting; buy.classList.toggle('off', !!(seen[0] || seen[1])); }, { rootMargin: n ? '-64px 0px 0px' : '0px' }).observe(el); });

  // 手機版：有「看效果」示意圖的產品頁比較長，規格先收起來，點了再打開（下面帶 #錨點 進來的照樣會打開）
  if (document.querySelector('.pb-why') && matchMedia('(max-width: 860px)').matches) document.querySelectorAll('.pb-f details.acc[open]').forEach(function (d) { d.open = false; });

  // --- 產品頁可展開區塊：網址帶 #錨點 時自動展開該區塊 ---
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    var shut = false;
    // 目標在收起來的一列裡（或自己就是那一段）：從外到裡全部打開
    for (var box = el && (el.querySelector(':scope > details.row') || el.closest('details')); box; box = box.parentElement.closest('details')) if (!box.open) { box.open = shut = true; }
    if (shut) el.scrollIntoView();
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);
  // 網址已經是這個錨點時不會有 hashchange，再點一次也要打開
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash) openTarget();
  });

  // --- 詢價／下載點擊追蹤（有安裝 Google Analytics 時才送出）---
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a || typeof window.gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var name = /line\.me/.test(href) ? 'line_inquiry'
      : /^mailto:|mail\.google\.com/.test(href) ? 'email_inquiry'
      : /\.(zip|py|pdf|llsp3|lms|lmsp|ev3|bp|ino)(\?|$)/i.test(href) ? 'file_download'
      : null;
    if (name) window.gtag('event', name, { link_url: href, page_path: location.pathname, placement: a.className || 'link' });
  });

  // --- 信箱地址旁的「複製」：瀏覽器不讓複製時，改成把地址選起來 ---
  document.querySelectorAll('.mailrow button').forEach(function (b) {
    var label = b.textContent, addr = b.previousElementSibling;
    var pick = function () { window.getSelection().selectAllChildren(addr); };
    b.addEventListener('click', function () {
      if (!navigator.clipboard) { pick(); return; }
      navigator.clipboard.writeText(addr.textContent).then(function () {
        b.textContent = lang === 'en' ? 'Copied ✓' : '已複製 ✓';
        setTimeout(function () { b.textContent = label; }, 2000);
      }, pick);
    });
  });

  // --- 程式碼區塊右上角「複製」按鈕（新手照抄範例用）---
  if (navigator.clipboard) {
    // cpp／python 之外，MakeCode（typescript）、clev3r（basic、vb）也要能複製；text 是序列埠輸出範例，不加
    document.querySelectorAll(['cpp', 'python', 'typescript', 'basic', 'vb'].map(function (l) { return '.markdown-section pre[data-lang="' + l + '"], .dt pre[data-lang="' + l + '"]'; }).join(', ')).forEach(function (pre) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy';
      btn.textContent = lang === 'en' ? 'Copy' : '複製';
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(pre.querySelector('code').innerText).then(function () {
          btn.textContent = lang === 'en' ? 'Copied ✓' : '已複製 ✓';
          setTimeout(function () { btn.textContent = lang === 'en' ? 'Copy' : '複製'; }, 2000);
        });
      });
      // 程式碼框有標題列就放那裡，才不會蓋住程式
      var bar = pre.parentElement.querySelector(':scope > .code-h');
      if (!bar) pre.style.position = 'relative';
      (bar || pre).appendChild(btn);
    });
  }
  // --- 長程式：先露出前面幾行，按了才展開 ---
  document.querySelectorAll('.code-more').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var open = b.parentElement.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? (lang === 'en' ? 'Show less' : '收起來') : label;
      if (!open) b.parentElement.scrollIntoView({ block: 'nearest' });
    });
  });

  // --- Scratch 積木圖 ---
  if (typeof renderScratchBlocks === 'function' && document.querySelector('.blocks')) renderScratchBlocks();
})();

// ===== 指令參考 ?host=、教學頁選擇器、切換列、右側目錄 =====
(function () {
  document.documentElement.classList.add('js');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 指令參考：網址 ?host=spike 時只展開那個平台的 <details>（其他收起）；記住上次選的平台 ---
  var HOSTS = ['spike', 'ev3', 'arduino', 'mblock', 'matrix', 'microbit'];
  var host = (new URLSearchParams(location.search).get('host') || '').toLowerCase();
  if (HOSTS.indexOf(host) < 0) { try { host = localStorage.getItem('mbc-host') || ''; } catch (e) { host = ''; } }
  var plats = document.querySelectorAll('details.plat[data-host]');
  if (plats.length && HOSTS.indexOf(host) > -1 && document.querySelector('details.plat[data-host="' + host + '"]')) {
    plats.forEach(function (d) { d.open = d.dataset.host === host; });
  }
  plats.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) { try { localStorage.setItem('mbc-host', d.dataset.host); } catch (e) {} } });
  });

  // --- 教學頁：先點主機、再點產品，點完就到「產品 × 主機」頁（記住 mbc.product／mbc.host）---
  // 網址 #spike＝主機先選好，直接挑產品；#line8、#laser8（互動教學代號）＝產品先選好，直接挑主機
  var finder = document.getElementById('finder-box'), finderData = document.getElementById('finder-data');
  if (finder && finderData) {
    var F = JSON.parse(finderData.textContent), S = { p: '', h: '' };
    var hBtns = finder.querySelectorAll('.lp-hs button'), pBtns = finder.querySelectorAll('.lp-ps button'), no = finder.querySelector('.lp-no');
    var step1 = document.getElementById('pick-h'), step2 = document.getElementById('pick-p');
    var fill = function (s) { return s.replace('{h}', F.hosts[S.h] || '').replace('{p}', S.p ? F.products[S.p].n : ''); };
    var save = function () { try { localStorage.setItem('mbc.product', S.p); localStorage.setItem('mbc.host', S.h); } catch (e) {} };
    var open_ = function (p, h) { S.p = p; S.h = h; save(); location.href = F.base + p + '/' + h + '/'; };
    var draw = function () {
      var fixed = S.p && !S.h; // 產品先選好：只挑主機
      step1.querySelector('h2').textContent = fixed ? fill(F.t.f1p) : F.t.f1;
      step2.querySelector('h2').textContent = S.h ? fill(F.t.f2h) : F.t.f2;
      step1.querySelector('.link').hidden = !fixed;
      step2.hidden = !S.h;
      hBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.h === S.h ? 'true' : 'false');
        b.classList.toggle('off', !!fixed && !F.products[S.p].h[b.dataset.h]);
      });
      pBtns.forEach(function (b) {
        var s = S.h ? F.products[b.dataset.key].h[S.h] : 'ok', tag = b.querySelector('.hp-tag'), w = s ? F.tags[s] : fill(F.t.none);
        b.classList.toggle('off', !s);
        tag.hidden = !w; tag.textContent = w || '';
      });
      no.hidden = true;
    };
    // 沒有這個版本：說清楚，並列出這款有的版本可以直接點
    var none = function (p, h) {
      var bt = no.querySelector('.bt'), P = F.products[p];
      no.querySelector('b').textContent = F.t.no.replace('{h}', F.hosts[h]).replace('{p}', P.n);
      no.querySelector('span').textContent = F.t.has;
      bt.textContent = '';
      Object.keys(P.h).forEach(function (x) { var a = document.createElement('a'); a.className = 'ubtn ghost'; a.href = F.base + p + '/' + x + '/'; a.textContent = F.hosts[x]; bt.appendChild(a); });
      no.hidden = false;
      no.scrollIntoView({ block: 'nearest' });
    };
    var fromHash = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (F.hosts[id]) { S = { p: '', h: id }; return true; }
      if (F.products[id] || F.alias[id]) { S = { p: F.products[id] ? id : F.alias[id], h: '' }; return true; }
      return false;
    };
    fromHash();
    draw();
    window.addEventListener('hashchange', function () { if (fromHash()) { draw(); window.scrollTo(0, 0); } });
    hBtns.forEach(function (b) { b.addEventListener('click', function () {
      var h = b.dataset.h;
      if (S.p && !S.h) { if (F.products[S.p].h[h]) open_(S.p, h); else none(S.p, h); return; }
      S = { p: '', h: h }; draw();
      history.replaceState(null, '', '#' + h);
      step2.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }); });
    pBtns.forEach(function (b) { b.addEventListener('click', function () { var p = b.dataset.key; if (F.products[p].h[S.h]) open_(p, S.h); else none(p, S.h); }); });
    step1.querySelector('.link').addEventListener('click', function () { S = { p: '', h: '' }; history.replaceState(null, '', location.pathname); draw(); hBtns[0].focus(); });
  }

  // --- 支援、下載、讀值總表頁首的小入口：點主機，下面列出有這個版本的產品，點了直接到那一組 ---
  var entry = document.querySelector('.entry');
  if (entry) {
    var eh = [].slice.call(entry.querySelectorAll('.entry-h a')), ep = entry.querySelector('.entry-p'), sec = entry.dataset.sec ? '#' + entry.dataset.sec : '';
    eh.forEach(function (a) {
      a.setAttribute('role', 'button'); a.setAttribute('aria-pressed', 'false');
      var pick = function (e) {
        e.preventDefault();
        eh.forEach(function (x) { x.setAttribute('aria-pressed', x === a ? 'true' : 'false'); });
        ep.querySelectorAll('a').forEach(function (p) {
          p.hidden = (' ' + p.dataset.hosts + ' ').indexOf(' ' + a.dataset.h + ' ') < 0;
          p.href = entry.dataset.base + p.dataset.p + '/' + a.dataset.h + '/' + sec;
        });
        ep.hidden = false;
        try { localStorage.setItem('mbc.host', a.dataset.h); } catch (err) {}
      };
      a.addEventListener('click', pick);
      a.addEventListener('keydown', function (e) { if (e.key === ' ') pick(e); });
    });
  }

  // --- 產品 × 主機頁：換軟體（?sw=…，記住 mbc.sw）。每種軟體的內容都在頁面裡，只切換顯示哪一塊 ---
  var hp = document.getElementById('hp');
  if (hp) {
    var tabs = [].slice.call(hp.querySelectorAll('.hp-sw a')), panes = [].slice.call(hp.querySelectorAll('[data-pane]')), secs = [].slice.call(hp.querySelectorAll('.hp-s'));
    var has = function (id) { return tabs.some(function (a) { return a.dataset.sw === id; }); };
    var show = function (id) {
      tabs.forEach(function (a) { if (a.dataset.sw === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      panes.forEach(function (x) { x.classList.toggle('on', x.dataset.pane === id); });
    };
    try { localStorage.setItem('mbc.product', hp.dataset.p); localStorage.setItem('mbc.host', hp.dataset.h); } catch (e) {}
    if (tabs.length) {
      var want = new URLSearchParams(location.search).get('sw');
      // 網址的 #段落 只在某一種軟體裡：先換到那一種，不然段落是藏起來的
      var goal = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null, inside = goal && goal.closest('[data-pane]');
      if (!has(want) && inside) want = inside.dataset.pane;
      if (!has(want)) { try { want = localStorage.getItem('mbc.sw'); } catch (e) {} }
      if (has(want) && want !== hp.dataset.def) show(want);
      if (goal) goal.scrollIntoView();
      tabs.forEach(function (a) { a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; // 要開新分頁就讓它開細節頁
        e.preventDefault();
        // 換軟體時，正在看的那一段留在原來的位置
        var at = secs.filter(function (s) { return s.getBoundingClientRect().top < 260; }).pop(), y = at ? at.getBoundingClientRect().top : 0;
        show(a.dataset.sw);
        if (at) window.scrollBy(0, at.getBoundingClientRect().top - y);
        try { localStorage.setItem('mbc.sw', a.dataset.sw); } catch (err) {}
        history.replaceState(null, '', location.pathname + '?sw=' + a.dataset.sw + location.hash);
      }); });
    }
  }

  // --- 切換列（第 2、3 層頁面）：一次只開一個下拉；Esc 關閉；點外面關閉；記住目前的產品／主機／軟體 ---
  var gsw = document.querySelector('.gsw');
  if (gsw) {
    var segs = gsw.querySelectorAll('details.gsw-seg');
    segs.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        segs.forEach(function (o) { if (o !== d) o.open = false; });
        var cur = d.querySelector('a[aria-current="page"]') || d.querySelector('a');
        if (cur && d.matches(':focus-within')) cur.focus();
      });
      d.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); }
      });
    });
    document.addEventListener('click', function (e) { if (!gsw.contains(e.target)) segs.forEach(function (o) { o.open = false; }); });
    try {
      localStorage.setItem('mbc.product', gsw.dataset.p);
      localStorage.setItem('mbc.host', gsw.dataset.h);
      if (gsw.dataset.s) localStorage.setItem('mbc.sw', gsw.dataset.s);
    } catch (e) {}
  }

  // --- 產品頁「① 選你的主機」：上次選過的主機／軟體這款也有 → 顯示「繼續用 X › Y →」 ---
  document.querySelectorAll('.pick').forEach(function (box) {
    var el = box.querySelector('.pick-data');
    var cont = box.querySelector('.pick-continue');
    if (!el || !cont) return;
    var d = JSON.parse(el.textContent);
    var h = null, s = null;
    try { h = localStorage.getItem('mbc.host'); s = localStorage.getItem('mbc.sw'); } catch (e) {}
    var host = h && d.hosts[h];
    if (!host) return;
    var sw = s && host.sws[s];
    var a = document.createElement('a');
    a.href = sw ? sw.url : host.url;
    a.textContent = d.cont + ' ' + host.name + (sw ? ' › ' + sw.name : '');
    cont.appendChild(a);
    cont.hidden = false;
    var tile = box.querySelector('.pick-tile[data-host="' + h + '"]');
    if (tile) tile.classList.add('last');
  });

  // --- 右側目錄：小螢幕收起；捲動時標示目前段落（IntersectionObserver）；reduced-motion 不平滑捲 ---
  var toc = document.querySelector('.toc');
  if (toc) {
    var det = toc.querySelector('details');
    var wide = window.matchMedia('(min-width: 1200px)');
    function fit() { if (det) det.open = wide.matches; }
    fit();
    if (wide.addEventListener) wide.addEventListener('change', fit);
    var links = toc.querySelectorAll('a[href^="#"]');
    var map = {};
    links.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var el = document.getElementById(id);
      if (el) map[id] = a;
      a.addEventListener('click', function (e) {
        if (!el) return;
        e.preventDefault();
        var box = el.closest('details'); if (box && !box.open) box.open = true;
        el.scrollIntoView(reduced ? {} : { behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + encodeURIComponent(id));
        if (!wide.matches && det) det.open = false;
      });
    });
    if ('IntersectionObserver' in window) {
      var current = null;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; });
        if (current && map[current]) { links.forEach(function (a) { a.classList.remove('active'); }); map[current].classList.add('active'); }
      }, { rootMargin: '-70px 0px -70% 0px', threshold: 0 });
      Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
    }
  }
})();

// 目錄位置：手機（<1200px）放文章開頭、有切換列（產品 › 主機 › 軟體）就放它下方；桌機放右側欄（.doc-wrap 最後）。
// 2026-10-24：build.mjs 已直接把目錄寫在手機位置，桌機由目錄裡的小腳本在解析當下搬過去；這裡只處理之後視窗寬度改變
(function () {
  var toc = document.querySelector('nav.toc'), wrap = toc && toc.closest('.doc-wrap'), art = wrap && wrap.querySelector('article');
  if (!toc || !wrap || !art) return;
  var sw = art.querySelector('nav.gsw');
  var mq = window.matchMedia('(min-width: 1200px)');
  function place() {
    if (mq.matches) { if (toc.parentElement !== wrap) wrap.appendChild(toc); }
    else if (sw) { if (toc.previousElementSibling !== sw) sw.insertAdjacentElement('afterend', toc); }
    else if (art.firstElementChild !== toc) art.insertBefore(toc, art.firstChild);
  }
  place();
  if (mq.addEventListener) mq.addEventListener('change', place); else if (mq.addListener) mq.addListener(place);
})();

// YouTube：點縮圖才換成影片（youtube-nocookie、自動播放）；按 Ctrl／Shift／中鍵照常開新分頁
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a.yt-lite');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  e.preventDefault();
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0';
  f.title = a.getAttribute('data-title') || 'YouTube';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  f.className = 'yt-on';
  if (a.getAttribute('style')) f.setAttribute('style', a.getAttribute('style'));
  a.replaceWith(f);
  f.focus();
});

// Pybricks 積木頁（2026-11-29）：點積木圖／範例圖放大（<dialog>，可捲動、手機可再雙指放大）；
// 只在有 a.mbc-zoom 的頁面啟用。沒有 JS 或按住 Ctrl／中鍵時，連結照常開原圖。
(function () {
  if (!document.querySelector('a.mbc-zoom')) return;
  var dlg = document.createElement('dialog');
  if (!dlg.showModal) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  dlg.className = 'mbc-lb';
  dlg.setAttribute('aria-label', en ? 'Enlarged picture' : '放大的圖');
  dlg.innerHTML = '<button type="button" class="mbc-lb-x" aria-label="' + (en ? 'Close' : '關閉') + '">×</button><div class="mbc-lb-body"><img alt=""></div>';
  document.body.appendChild(dlg);
  var im = dlg.querySelector('img');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.mbc-zoom');
    if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var src = a.querySelector('img');
    if (!src) return;
    e.preventDefault();
    im.src = src.currentSrc || src.src;
    im.alt = src.alt;
    im.className = /\.svg($|\?)/.test(im.src) ? '' : 'mbc-lb-raster';
    im.style.setProperty('--w', src.style.getPropertyValue('--w') || (src.getAttribute('width') + 'px'));
    dlg.showModal();
    dlg.querySelector('.mbc-lb-body').scrollTo(0, 0);
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.mbc-lb-x')) dlg.close(); });
})();
