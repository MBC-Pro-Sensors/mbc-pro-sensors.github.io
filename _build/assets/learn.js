/* 互動教學頁：步驟一次開一個、功能卡和完整範例收成一列一列、導覽下拉。沒有這支程式時內容全部照舊攤開。 */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var opened = {};

  // 一塊內容收成一列：head 是標題那一排，按鈕蓋在標題排上面（標題本身還是標題，報讀器照樣讀得到）
  function fold(box, head) {
    if (!head || box.classList.contains('fold')) return;
    var key = head.textContent.trim().slice(0, 60);
    box.classList.add('fold'); head.classList.add('fh');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'fold-b'; b.style.width = '100%';
    b.setAttribute('aria-label', (head.querySelector('h2,h3,h4') || head).textContent.trim().slice(0, 80));
    function set(on) { box.classList.toggle('open', on); b.setAttribute('aria-expanded', String(on)); opened[key] = on; }
    b.addEventListener('click', function () { set(!box.classList.contains('open')); });
    head.appendChild(b); set(!!opened[key]);
  }
  // 功能超過 10 個：先列 8 個，其餘按「全部 N 個功能」才出現
  var en = /^en/i.test(root.lang);
  function more(list, n) {
    var b = list.nextElementSibling;
    if (!b || !b.classList.contains('more')) {
      if (n <= 10) return;
      b = document.createElement('button'); b.type = 'button'; b.className = 'more';
      b.addEventListener('click', function () { list.classList.add('all'); b.hidden = true; var f = list.querySelector('.later .fold-b'); if (f) f.focus({ preventScroll: true }); });
      list.after(b);
    }
    b.hidden = n <= 10 || list.classList.contains('all');
    b.textContent = en ? 'Show all ' + n + ' functions' : '顯示全部 ' + n + ' 個功能';
  }
  function rows() {
    document.querySelectorAll('.cards').forEach(function (list) {
      var c = [].filter.call(list.children, function (x) { return x.classList.contains('card'); });
      if (c.length < 3) return;
      list.classList.add('rows');
      c.forEach(function (x, i) { fold(x, x.querySelector(':scope > .card-head')); x.classList.toggle('later', c.length > 10 && i > 7); });
      more(list, c.length);
    });
    document.querySelectorAll('.full').forEach(function (list) {
      var c = [].filter.call(list.children, function (x) { return x.classList.contains('panel') && x.querySelector(':scope > .panel-head'); });
      if (!c.length || c.length !== list.children.length) return;
      list.classList.add('rows');
      c.forEach(function (x) { fold(x, x.querySelector(':scope > .panel-head')); });
    });
    document.querySelectorAll('.wrap > .tips').forEach(function (x) { fold(x, x.querySelector(':scope > h2')); });
  }
  // 同一頁的第二組步驟（插在擴充器上的寫法）：先開第 1 步，其餘點標題或按「下一步」打開
  document.querySelectorAll('.steps').forEach(function (g) {
    var s = [].filter.call(g.children, function (x) { return x.classList.contains('step'); });
    if (s.length < 2 || !s.every(function (x) { return x.classList.contains('current'); })) return;
    s.forEach(function (x, i) {
      fold(x, x.querySelector(':scope > .step-head'));
      if (!i) x.querySelector('.fold-b').click();
      var n = x.querySelector('.next');
      if (n && s[i + 1]) n.addEventListener('click', function () { if (!s[i + 1].classList.contains('open')) s[i + 1].querySelector('.fold-b').click(); });
    });
  });
  rows();
  // 換軟體或換函式庫時，頁面會重畫功能卡
  document.querySelectorAll('.cards').forEach(function (list) { new MutationObserver(rows).observe(list, { childList: true }); });

  // 頁面自己畫的對照表：手機上一列變一塊，每行前面補欄名（跟說明頁的表格一樣）
  function convs(box) {
    box.querySelectorAll('table.conv:not(.tb)').forEach(function (t) {
      var r = [].slice.call(t.rows); if (r.length < 2) return;
      var names = [].map.call(r[0].cells, function (c) { return c.textContent.trim(); });
      if (names.length < 3) return;
      if (!t.tHead) t.createTHead().appendChild(r[0]);
      r.slice(1).forEach(function (tr) { [].forEach.call(tr.cells, function (c, i) { if (i) c.setAttribute('data-l', names[i] || ''); c.setAttribute('role', 'cell'); }); tr.setAttribute('role', 'row'); });
      t.classList.add('tb', 'tb-card'); t.setAttribute('role', 'table');
    });
  }
  var drawn = [];
  document.querySelectorAll('table.conv:not(.tb)').forEach(function (t) { var b = t.parentElement.closest('[id]'); if (b && drawn.indexOf(b) < 0) drawn.push(b); });
  drawn.forEach(function (b) { convs(b); new MutationObserver(function () { convs(b); }).observe(b, { childList: true, subtree: true }); });

  // 換步驟：手機上「你的程式」那一格會留在上一步裡，搬到現在這一步；標題不在畫面上就捲過去
  var steps = [].slice.call(document.querySelectorAll('.step:not(.fold)'));
  function now() { return document.querySelector('.step.current:not(.fold)'); }
  var cur = now();
  function settle() {
    var c = now(); if (!c || c === cur || steps.filter(function (s) { return s.classList.contains('current'); }).length !== 1) return;
    cur = c;
    document.querySelectorAll('.side.follow, .panel.follow').forEach(function (p) {
      var s = p.closest('.step'); if (!s || s === c) return;
      var body = c.querySelector('.step-body'), first = body && body.querySelector('button:not(.next), input, select'), a = first;
      while (a && a.parentElement !== body) a = a.parentElement;
      if (body) body.insertBefore(p, a ? a.nextSibling : body.firstChild);
    });
    var r = c.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.6) c.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  if (steps.length) {
    var mo = new MutationObserver(settle);
    steps.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ['class'] }); });
  }

  // 導覽下拉：一次開一個，點外面或按 Esc 關掉
  var lps = [].slice.call(document.querySelectorAll('details.lp'));
  lps.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) lps.forEach(function (o) { if (o !== d) o.open = false; }); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('details.lp')) lps.forEach(function (o) { o.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lps.forEach(function (o) { if (o.open) { o.open = false; o.querySelector('summary').focus(); } }); });
})();
