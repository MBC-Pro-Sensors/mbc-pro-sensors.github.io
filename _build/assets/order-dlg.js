// 電腦上按 LINE、Email 的小視窗，一般頁面和互動教學頁共用（建置時接在 site.js、learn.js 前面）。同一個 <dialog>，兩種內容：
//   按 LINE  → 正中間的 QR 碼，用手機掃。Windows 直接開 oaMessage 連結只會到 LINE 首頁，到不了我們的帳號
//   按 Email → 右下角「沒有跳出寫信視窗？」。電腦沒設定郵件程式時，按 mailto 不會有反應
// 手機直接開 App，都不出現。事件掛在 document，之後新增的按鈕不用另外處理
var mbcOrder = (function () {
  var en = document.documentElement.lang === 'en', UA = navigator.userAgent, ID = '@692vcvuk';
  var phone = /iPhone|iPad|iPod|Android/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  var W = en ? {
    close: 'Close', copied: 'Copied ✓', gmail: 'Open in Gmail', mailT: "Email app didn't open?", addr: 'Copy address',
    order: ['Scan with your phone to order on LINE', 'This opens our official LINE account with your order already typed. Add the quantity and your country, then send it.', 'Copy order text', 'Order by email'],
    other: ['Scan with your phone to open LINE', 'This opens our official LINE account with your message already typed. Fill it in and send it.', 'Copy text', 'Email us'],
    add: ['Scan with your phone to add us on LINE', 'Add our official LINE account, then send us a message.', '', 'Email us'],
    id: 'Or search for our official account ID in LINE: ', qr: 'QR code for LINE', fail: 'The QR code did not load. Please search for the ID in LINE.'
  } : {
    close: '關閉', copied: '已複製 ✓', gmail: '用 Gmail 開啟', mailT: '沒有跳出寫信視窗？', addr: '複製信箱',
    order: ['用手機掃描，開啟 LINE 訂購', '掃描後會開啟 MBC 官方 LINE，訂購內容已經寫好，補上數量就能傳送。', '複製訂購內容', '改用 Email 訂購'],
    other: ['用手機掃描，開啟 LINE', '掃描後會開啟 MBC 官方 LINE，內容已經寫好，補上資料就能傳送。', '複製內容', '改用 Email'],
    add: ['用手機掃描，加 LINE 好友', '加入 MBC 官方 LINE，就能傳訊息給我們。', '', '改用 Email'],
    id: '也可以在 LINE 搜尋官方帳號 ID：', qr: 'LINE 的 QR 碼', fail: 'QR 碼沒有載入，請在 LINE 搜尋下面的官方帳號 ID'
  };
  var gmail = function (href) { return href.replace(/^mailto:([^?]+)\??/, 'https://mail.google.com/mail/?view=cm&fs=1&to=$1&').replace('&subject=', '&su='); };
  // 複製 src 的文字；瀏覽器不讓複製時，改成把文字選起來
  var copy = function (b, src) {
    var label = b.textContent, pick = function () { window.getSelection().selectAllChildren(src); };
    b.addEventListener('click', function () {
      if (!navigator.clipboard) { pick(); return; }
      navigator.clipboard.writeText(src.textContent).then(function () {
        b.textContent = W.copied;
        setTimeout(function () { b.textContent = label; }, 2000);
      }, pick);
    });
  };
  document.querySelectorAll('.mailrow button').forEach(function (b) { copy(b, b.previousElementSibling); });

  var box = null, from = null;
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var q = function (s) { return box.querySelector(s); };
  var close = function () { box.close(); if (from) from.focus({ preventScroll: true }); };
  // modal＝正中間、後面變暗、點外面會關；不是 modal 就放右下角，後面的頁面照樣能用
  var show = function (a, cls, html, modal) {
    if (!box) {
      box = document.createElement('dialog');
      box.setAttribute('aria-labelledby', 'dlg-t');
      document.body.appendChild(box);
      box.addEventListener('click', function (e) { if (e.target === box) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.open) { e.preventDefault(); close(); } });
    }
    if (!box.contains(a)) from = a;
    if (box.open) box.close();
    box.className = 'dlg ' + cls;
    box.innerHTML = '<div>' + html + '<button class="x" type="button" aria-label="' + W.close + '"><span aria-hidden="true">×</span></button></div>';
    q('.x').addEventListener('click', close);
    if (modal) box.showModal(); else box.show();
  };

  var mail = function (a) {
    show(a, 'mail', '<p class="t" id="dlg-t">' + W.mailT + '</p><p class="mailrow"><span>' + esc(decodeURIComponent(a.href.replace(/^mailto:|\?.*$/g, ''))) + '</span><button class="link" type="button">' + W.addr + '</button><a class="link" href="' + esc(gmail(a.href)) + '" target="_blank" rel="noopener">' + W.gmail + '</a></p>');
    copy(q('.mailrow button'), q('.mailrow span'));
    // 會蓋到剛按的按鈕就改放左邊
    var r = from.getBoundingClientRect(), t = box.getBoundingClientRect();
    if (r.right > t.left && r.bottom > t.top) box.classList.add('l');
  };

  // 同一處的 Email：從按鈕往外找，到整頁為止；找不到就用同一段文字寫一封
  var mailOf = function (a, text) {
    for (var e = a.parentElement; e && !e.matches('main, body, .wrap'); e = e.parentElement) { var m = e.querySelector('a[href^="mailto:"]'); if (m) return m.href; }
    return 'mailto:contactmbcrobot@gmail.com' + (text ? '?subject=' + encodeURIComponent(text.replace(/^您好，我想|^Hello, /, '')) + '&body=' + encodeURIComponent(text) : '');
  };
  // QR 程式按了才載入，只載一次
  var lib = null;
  var load = function () {
    return lib = lib || new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = '/assets/qrcode-1.4.4.js';
      s.onload = ok;
      s.onerror = function () { lib = null; s.remove(); no(); };
      document.head.appendChild(s);
    });
  };
  // 黑白、留白 4 格；每一格都是整數像素才清楚，所以大小跟著內容變：至少 280，網址長的（報價單）至少 300，而且用容錯 L，格子才不會太小
  var draw = function (href) {
    var long = href.length > 300, c = window.qrcode(0, long ? 'L' : 'M');
    c.addData(href);
    c.make();
    var n = c.getModuleCount(), all = n + 8, px = all * Math.ceil((long ? 300 : 280) / all), d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (c.isDark(y, x)) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
    return '<svg role="img" aria-label="' + W.qr + '" width="' + px + '" height="' + px + '" viewBox="0 0 ' + all + ' ' + all + '" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + all + 'v' + all + 'H0z"/><path fill="#000" d="' + d + '"/></svg>';
  };
  var line = function (a) {
    var href = a.href, text = /\/oaMessage\//.test(href) ? decodeURIComponent(href.split('/?')[1] || '') : '', T = W[!text ? 'add' : /我想訂購|I'd like to order/.test(text) ? 'order' : 'other'];
    show(a, 'line', '<div class="qr"></div><div><p class="t" id="dlg-t">' + T[0] + '</p><p>' + T[1] + '</p>' + (text ? '<p class="say">' + esc(text) + '</p>' : '') +
      '<p class="bt">' + (text ? '<button class="pri" type="button">' + T[2] + '</button>' : '') + '<a href="' + esc(mailOf(a, text)) + '">' + T[3] + '</a></p><p class="id">' + W.id + '<b>' + ID + '</b></p></div>', true);
    if (text) copy(q('.pri'), q('.say'));
    var spot = q('.qr');
    load().then(function () { spot.innerHTML = draw(href); }, function () { spot.textContent = W.fail; });
  };

  if (!phone && window.HTMLDialogElement) document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (/^mailto:/.test(a.href)) setTimeout(function () { mail(a); }); // 先讓瀏覽器開郵件程式
    else if (/^https:\/\/line\.me\/R\/(oaMessage|ti\/p)\/(@|%40)692vcvuk/.test(a.href)) { e.preventDefault(); line(a); }
  });
  return { gmail: gmail };
})();
