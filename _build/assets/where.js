// 「哪裡買得到」：選國家、點地圖，換成那一國的卡片。預設用瀏覽器的時區猜國家，不連外、不看 IP。
(function () {
  var box = document.querySelector('.where');
  if (!box) return;
  var TZ = '__TZ__'; // 建置時換成「國家碼 時區 時區|…」
  var sel = box.querySelector('select'), map = box.querySelector('.wm'), list = box.querySelector('.where-a');
  var cards = [].slice.call(list.children), rest = cards[cards.length - 1], mail = rest.querySelector('a[href^="mailto:"]'), subject = mail.href;
  var words = [].map.call(rest.querySelectorAll('[data-t]'), function (e) { return [e, e.textContent]; });

  function mark() {
    map.querySelectorAll('[data-c]').forEach(function (e) {
      var on = e.getAttribute('data-c') === sel.value;
      e.classList.toggle('sel', on);
      if (e.tagName === 'A') { if (on) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current'); }
    });
  }
  function show(c) {
    sel.value = c;
    var name = c && sel.options[sel.selectedIndex].text;
    var card = cards.filter(function (li) { return li.getAttribute('data-c') === c; })[0] || rest;
    cards.forEach(function (li) { li.classList.toggle('on', li === card); });
    if (card === rest) {
      words.forEach(function (w) { w[0].textContent = name ? w[0].getAttribute('data-t').replace('{n}', name) : w[1]; });
      mail.href = subject + (name ? encodeURIComponent((document.documentElement.lang === 'en' ? ': ' : '：') + name) : '');
    }
    mark();
  }
  var has = function (c) { return !!c && [].some.call(sel.options, function (o) { return o.value === c; }); };
  // 網址帶 #panama 這類錨點：直接選那一國
  function fromHash() {
    var id = '', li;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* 壞掉的網址當作沒有錨點 */ }
    li = id && document.getElementById(id);
    if (!li || li.parentNode !== list) return false;
    show(li.getAttribute('data-c'));
    return true;
  }
  function guess() {
    var tz = '', c = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* 舊瀏覽器猜不到，用預設 */ }
    if (tz) TZ.split('|').forEach(function (r) { r = r.split(' '); if (r.indexOf(tz) > 0) c = r[0]; });
    return has(c) ? c : sel.value;
  }

  sel.addEventListener('change', function () { show(sel.value); });
  map.addEventListener('click', function (e) {
    var t = e.target.closest('[data-c]'), c = t && t.getAttribute('data-c');
    if (!has(c)) return;
    e.preventDefault();
    show(c);
  });
  window.addEventListener('hashchange', fromHash);
  if (!fromHash()) show(guess());

  // 底圖快捲到了才換成可以點的版本；下載失敗就留著圖片，選單照樣能用
  var img = map.querySelector('img');
  function load() {
    fetch(img.src).then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); }).then(function (svg) { img.outerHTML = svg; mark(); }).catch(function () {});
  }
  if (!('IntersectionObserver' in window)) load();
  else new IntersectionObserver(function (es, io) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); load(); } }, { rootMargin: '600px' }).observe(map);
})();
