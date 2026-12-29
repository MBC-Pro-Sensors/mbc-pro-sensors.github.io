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
  var pd = document.querySelector('.pd');
  if (pd) {
    var big = pd.querySelector('.tile img'), thumbs = pd.querySelectorAll('.thumbs button');
    var hint = pd.querySelector('.hint p'), askP = pd.querySelector('.hint .ask'), quote = pd.querySelector('.cta .quote'), gmail = pd.querySelector('.mailrow a'), num = document.querySelector('.stats .by-host'), opts = pd.querySelectorAll('.seg .opt');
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
        if (quote) quote.href = b.dataset.href;
        if (gmail) gmail.href = b.dataset.href.replace(/^mailto:([^?]+)\??/, 'https://mail.google.com/mail/?view=cm&fs=1&to=$1&').replace('&subject=', '&su=');
        if (b.dataset.img) show(b.dataset.img);
        if (num) { num.querySelector('big').textContent = b.dataset.n; num.querySelector('span').textContent = b.dataset.nText; }
      });
    });
  }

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

  // --- 教學頁三步選擇器：產品 → 主機 → 軟體，結果直接連到說明頁和互動教學（記住 mbc.product／mbc.host／mbc.sw）---
  // 網址 #spike＝只列出這個主機能用的產品；#line8、#laser8（互動教學代號）＝先選好那一款
  var finder = document.getElementById('finder-box'), finderData = document.getElementById('finder-data');
  if (finder && finderData) {
    var F = JSON.parse(finderData.textContent), S = { p: '', h: '', s: '' }, only = false, drawn = '';
    var pBtns = finder.querySelectorAll('.finder-prods .opt'), hBtns = finder.querySelectorAll('.finder-hosts .opt');
    var swBox = finder.querySelector('.finder-sws'), cnt = finder.querySelector('.cnt'), result = finder.querySelector('.finder-result');
    var goDoc = result.querySelector('.go-doc'), goPlay = result.querySelector('.go-play');
    var has = function (m, k, h) { return (m[k] || []).indexOf(h) > -1; };
    var asks = function (k, h) { return has(F.ak, k, h); }; // 訂購前要先問：照樣列出來，加「先詢問」
    var tests = function (k, h) { return has(F.ts, k, h); }; // 測試中：照樣列出來，加「測試中」
    var tested = function (k, h) { return !!F.products[k].h[h] && !has(F.un, k, h) && !has(F.cm, k, h) && !asks(k, h) && !tests(k, h); };
    var press = function (btns, attr, v) { btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[attr] === v ? 'true' : 'false'); }); };
    var save = function () { try { localStorage.setItem('mbc.product', S.p); localStorage.setItem('mbc.host', S.h); localStorage.setItem('mbc.sw', S.s); } catch (e) {} };
    var draw = function () {
      // 選到的產品沒有這個主機、這個主機沒有這個軟體 → 換成第一個有的
      var keys = Object.keys(F.products);
      if (!F.products[S.p] || (only && !tested(S.p, S.h) && !asks(S.p, S.h) && !tests(S.p, S.h))) S.p = keys.filter(function (k) { return !only || tested(k, S.h); })[0] || keys.filter(function (k) { return asks(k, S.h) || tests(k, S.h); })[0];
      var p = F.products[S.p];
      if (!p.h[S.h]) S.h = Object.keys(p.h)[0];
      var sws = p.h[S.h], cur = sws.filter(function (x) { return x[0] === S.s; })[0] || sws[0], n = 0, m = 0, q = 0;
      S.s = cur[0];
      pBtns.forEach(function (b) {
        var a = only && asks(b.dataset.key, S.h), t = only && tests(b.dataset.key, S.h), tag = b.querySelector('.tag');
        b.hidden = only && !a && !t && !tested(b.dataset.key, S.h);
        if (tag) { tag.hidden = !a && !t; tag.textContent = F.tg[t ? 1 : 0]; }
        if (a) m++; else if (t) q++; else if (!b.hidden) n++;
      });
      cnt.hidden = !only;
      cnt.firstElementChild.textContent = F.can.replace('{h}', F.hosts[S.h]).replace('{n}', n) + (m ? F.canAsk.replace('{m}', m) : '') + (q ? F.canTest.replace('{m}', q) : '');
      hBtns.forEach(function (b) { b.disabled = !p.h[b.dataset.host]; b.title = b.disabled ? F.no : ''; });
      if (drawn !== S.p + S.h) { // 軟體清單有變才重畫，按鍵盤操作時焦點才不會不見
        drawn = S.p + S.h;
        swBox.textContent = '';
        sws.forEach(function (x) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'opt'; b.dataset.sw = x[0]; b.textContent = x[1];
          b.addEventListener('click', function () { S.s = x[0]; draw(); save(); });
          swBox.appendChild(b);
        });
      }
      press(pBtns, 'key', S.p); press(hBtns, 'host', S.h); press(swBox.querySelectorAll('.opt'), 'sw', S.s);
      result.querySelector('b').textContent = [p.n, F.hosts[S.h], cur[1]].join(' × ');
      result.querySelector('.mute').textContent = has(F.cm, S.p, S.h) ? F.soon : has(F.un, S.p, S.h) ? F.warn : asks(S.p, S.h) ? F.ask : tests(S.p, S.h) ? F.test : F.hint;
      goDoc.href = cur[2];
      goPlay.hidden = !cur[3];
      if (cur[3]) goPlay.href = cur[3];
    };
    var fromHash = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (F.hosts[id]) { only = true; S.h = id; return true; }
      if (F.products[id] || F.alias[id]) { only = false; S.p = F.products[id] ? id : F.alias[id]; return true; }
      return false;
    };
    try { S.p = localStorage.getItem('mbc.product') || ''; S.h = localStorage.getItem('mbc.host') || ''; S.s = localStorage.getItem('mbc.sw') || ''; } catch (e) {}
    if (!F.products[S.p]) { S.p = 'line8'; if (!S.h) { S.h = 'spike'; S.s = 'pybricks'; } }
    fromHash();
    draw();
    window.addEventListener('hashchange', function () { if (fromHash()) draw(); });
    pBtns.forEach(function (b) { b.addEventListener('click', function () { S.p = b.dataset.key; draw(); save(); }); });
    hBtns.forEach(function (b) { b.addEventListener('click', function () { S.h = b.dataset.host; draw(); save(); }); });
    cnt.querySelector('button').addEventListener('click', function () { only = false; history.replaceState(null, '', location.pathname); draw(); pBtns[0].focus(); });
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
