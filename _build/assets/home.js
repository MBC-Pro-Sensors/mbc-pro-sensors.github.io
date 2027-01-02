// 首頁的互動：比賽短片、可以拖的黑線、「想讓機器人做什麼」的分類。區塊的 HTML 在 _build/home-page.mjs
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 比賽短片：整頁載入完才下載，沒有聲音、可以暫停，捲走就停。減少動態、省流量、網路很慢時只留那張圖 ---
  var reel = $('reel');
  if (reel) {
    var net = navigator.connection || {}, btn = reel.querySelector('.a-pause'), play = reel.querySelector('.a-play'), clip = null, held = false, seen = false;
    var save = net.saveData || /2g|3g/.test(net.effectiveType || '') || matchMedia('(prefers-reduced-data: reduce)').matches;
    var sync = function () {
      if (!clip) return;
      if (seen && !held) { var p = clip.play(); if (p) p.catch(function () {}); } else clip.pause();
      btn.classList.toggle('off', held);
      btn.setAttribute('aria-label', held ? btn.dataset.go : btn.dataset.pause);
    };
    var start = function () {
      if (reel.classList.contains('full')) return;
      clip = document.createElement('video');
      clip.muted = clip.loop = clip.playsInline = true;
      clip.setAttribute('muted', ''); clip.setAttribute('playsinline', ''); clip.setAttribute('aria-hidden', 'true');
      clip.tabIndex = -1;
      clip.src = matchMedia('(max-width: 600px)').matches ? reel.dataset.m : reel.dataset.pc;
      clip.addEventListener('playing', function () { reel.classList.add('run'); btn.hidden = false; }, { once: true });
      reel.insertBefore(clip, play);
      new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }).observe(reel);
    };
    if (!calm && !save && 'IntersectionObserver' in window) {
      var later = function () { setTimeout(start, 800); };
      if (document.readyState === 'complete') later(); else addEventListener('load', later);
    }
    btn.addEventListener('click', function () { held = !held; sync(); });
    // 完整比賽：點了才載入 YouTube；按 Ctrl、中鍵照常開新分頁
    play.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      if (clip) { clip.remove(); clip = null; }
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + play.dataset.yt + '?autoplay=1&rel=0';
      f.title = play.dataset.title;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      btn.hidden = true;
      play.hidden = true;
      reel.classList.add('full');
      reel.appendChild(f);
      f.focus();
    });
  }

  // --- 可以拖的黑線：拖線或拖下面的滑桿都可以，鍵盤用左右鍵 ---
  var box = $('ld-s');
  if (box) {
    var range = $('ld-r'), out = $('ld-v'), leds = [].slice.call(box.querySelectorAll('.led')), board = box.querySelector('.ld-b'), say = range.dataset.say.split('|');
    var pos = +range.value, touched = false, from = null;
    var set = function (p) {
      pos = Math.round(Math.max(-100, Math.min(100, p)));
      var text = pos < 0 ? '−' + -pos : pos > 0 ? '+' + pos : '0', at = 50 + pos * 0.36;
      box.style.setProperty('--p', pos);
      range.value = pos;
      range.setAttribute('aria-valuetext', text + (document.documentElement.lang === 'en' ? ', ' : '，') + say[pos < 0 ? 0 : pos ? 2 : 1]);
      out.textContent = text;
      leds.forEach(function (l) { l.classList.toggle('on', Math.abs(l.dataset.x - at) < 15); });
    };
    set(pos);
    range.addEventListener('input', function () { touched = true; set(+range.value); });
    box.addEventListener('pointerdown', function (e) {
      if (e.button || e.target.closest('.ld-r')) return;
      touched = true;
      from = { x: e.clientX, p: pos };
      box.setPointerCapture(e.pointerId);
      box.classList.add('drag');
    });
    box.addEventListener('pointermove', function (e) { if (from) set(from.p + (e.clientX - from.x) / (board.offsetWidth * 0.0036)); });
    ['pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function () { from = null; box.classList.remove('drag'); }); });
    // 第一次捲到時自己走一趟（約 5 秒），讓人看到會動；一碰就停
    if (!calm && 'IntersectionObserver' in window) {
      var way = [[0, pos], [1.6, 62], [3.8, -84], [5, pos]], io = new IntersectionObserver(function (e) {
        if (!e[e.length - 1].isIntersecting) return;
        io.disconnect();
        var t0 = performance.now();
        requestAnimationFrame(function step(now) {
          if (touched) return;
          var t = Math.max(0, (now - t0) / 1000), i = 1;
          while (i < way.length - 1 && t > way[i][0]) i++;
          var a = way[i - 1], b = way[i], k = Math.min(1, (t - a[0]) / (b[0] - a[0]));
          set(a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * k)) / 2);
          if (t < way[way.length - 1][0]) requestAnimationFrame(step);
        });
      }, { threshold: 0.6 });
      io.observe(board);
    }
  }

  // --- 想讓機器人做什麼：電腦點左邊換右邊，手機一次展開一組（再點一次收起來） ---
  var pk = $('pk');
  if (pk) {
    var items = [].slice.call(pk.querySelectorAll('.pk-i')), stack = matchMedia('(max-width: 960px)');
    items.forEach(function (it) {
      var b = it.querySelector('button');
      b.addEventListener('click', function () {
        var open = !(stack.matches && it.hasAttribute('data-open')), y = b.getBoundingClientRect().top;
        items.forEach(function (x) { x.toggleAttribute('data-open', open && x === it); x.querySelector('button').setAttribute('aria-expanded', open && x === it); });
        scrollBy(0, b.getBoundingClientRect().top - y); // 上面那組收起來時，按到的這一行留在原地
      });
    });
  }
})();
