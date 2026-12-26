/* AI Video Studio — портфолио. Данные: data/portfolio.json (путь в <body data-portfolio>).
   Весь текст из данных выводится через textContent (без innerHTML). */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');
  var TYPE = { demo: ['Демо', 'tag--demo'], own: ['Авторский', 'tag--own'], client: ['Коммерческий заказ', 'tag--client'], test: ['Тестовое задание', 'tag--test'] };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function safeUrl(u) { // только относительные пути и https
    if (typeof u !== 'string' || !u) return '';
    if (/^https:\/\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.indexOf('//') === 0) return '';
    return u;
  }

  /* меню */
  /* открытие по ссылке с якорем: до конца загрузки прокрутка мгновенная, иначе анимация сбивается, пока страница растёт */
  if (location.hash.length > 1) {
    document.documentElement.style.scrollBehavior = 'auto';
    window.addEventListener('load', function () { setTimeout(function () { document.documentElement.style.scrollBehavior = ''; }, 300); }, { once: true });
  }

  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
    });
  }

  /* появление */
  function observe(nodes) {
    if (reduced || !('IntersectionObserver' in window)) { nodes.forEach(function (n) { n.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }
  observe([].slice.call(document.querySelectorAll('.reveal')));

  /* плеер */
  var dlg = document.getElementById('player'), stage = document.getElementById('player-stage'),
      ptitle = document.getElementById('player-title'), pmeta = document.getElementById('player-meta'), lastFocus = null;

  function fallback(item, msg) {
    stage.textContent = '';
    var box = el('div', 'player__err');
    box.appendChild(el('p', null, msg));
    var ext = safeUrl(item.external_url);
    if (ext) {
      var a = el('a', 'btn', 'Смотреть по внешней ссылке');
      a.href = ext; a.target = '_blank'; a.rel = 'noopener noreferrer';
      box.appendChild(a);
    }
    stage.appendChild(box);
  }
  function openPlayer(item) {
    lastFocus = document.activeElement;
    ptitle.textContent = item.title;
    pmeta.textContent = [item.duration, item.format].filter(Boolean).join(' · ');
    stage.textContent = '';
    var src = safeUrl(item.video);
    if (!src) { fallback(item, 'Видео для этой работы пока не загружено.'); }
    else {
      var v = el('video', item.aspect === '16:9' ? 'v169' : 'v916');
      v.controls = true; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('playsinline', ''); v.setAttribute('controlsList', 'nodownload');
      var poster = safeUrl(item.cover); if (poster) v.poster = poster;
      v.addEventListener('error', function () { fallback(item, 'Не удалось загрузить видео.'); }, true);
      var s = el('source'); s.src = src; s.type = 'video/mp4';
      s.addEventListener('error', function () { fallback(item, 'Не удалось загрузить видео.'); });
      v.appendChild(s);
      stage.appendChild(v);
      var hd = safeUrl(item.video_hd);
      if (hd) { // переключатель качества: в плеере всегда только один источник
        var q = el('button', 'btn btn--ghost btn--sm player__q', 'Смотреть в 1080p HD'), isHd = false; q.type = 'button';
        q.addEventListener('click', function () {
          var at = v.currentTime, playing = !v.paused;
          isHd = !isHd;
          q.textContent = isHd ? 'Вернуться к 720p (быстрее)' : 'Смотреть в 1080p HD';
          s.src = isHd ? hd : src; v.load();
          v.addEventListener('loadedmetadata', function () {
            v.currentTime = at;
            if (playing) { var r = v.play(); if (r && r.catch) r.catch(function () {}); }
          }, { once: true });
        });
        pmeta.appendChild(document.createTextNode(' '));
        pmeta.appendChild(q);
      }
      var p = v.play(); // по клику пользователя, со звуком — это его явное действие
      if (p && p.catch) p.catch(function () {});
    }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.querySelector('.player__close').focus();
  }
  function closePlayer() {
    var v = stage.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); while (v.firstChild) v.removeChild(v.firstChild); v.load(); }
    stage.textContent = '';
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
    if (lastFocus) lastFocus.focus();
  }
  if (dlg) {
    dlg.querySelector('.player__close').addEventListener('click', closePlayer);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closePlayer(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closePlayer(); });
  }

  /* карточки */
  function card(item, cats) {
    var c = el('article', 'card reveal' + (item.aspect === '16:9' ? ' card--wide' : ''));
    c.dataset.cat = item.category;
    var b = el('button', 'card__media'); b.type = 'button';
    b.setAttribute('aria-label', 'Смотреть: ' + item.title);
    var img = el('img'); img.loading = 'lazy'; img.decoding = 'async'; img.alt = '';
    img.src = safeUrl(item.cover) || 'assets/img/cover-fallback.svg';
    img.addEventListener('error', function () { img.src = 'assets/img/cover-fallback.svg'; }, { once: true });
    img.width = 540; img.height = item.aspect === '16:9' ? 304 : 960;
    b.appendChild(img); b.appendChild(el('span', 'play'));
    if (item.duration) b.appendChild(el('span', 'card__dur', item.duration));
    b.addEventListener('click', function () { openPlayer(item); });
    c.appendChild(b);
    var body = el('div', 'card__body');
    var tags = el('div', 'card__tags');
    var t = TYPE[item.type] || TYPE.demo;
    if (item.new) tags.appendChild(el('span', 'tag tag--new', 'Новое'));
    tags.appendChild(el('span', 'tag ' + t[1], t[0]));
    tags.appendChild(el('span', 'tag', cats[item.category] || item.category));
    if (item.format) tags.appendChild(el('span', 'tag', item.format));
    body.appendChild(tags);
    body.appendChild(el('h3', null, item.title));
    if (item.subtitle) body.appendChild(el('p', 'card__sub', item.subtitle));
    body.appendChild(el('p', 'card__desc', item.description));
    if (item.operations && item.operations.length) body.appendChild(el('p', 'card__ops', item.operations.join(' · ')));
    if (item.case) {
      var more = el('a', 'card__case', 'Подробный кейс →'); more.href = '#case-' + item.id;
      body.appendChild(more);
    }
    c.appendChild(body);
    return c;
  }
  function caseBlock(item) {
    var cs = item.case, wide = !!(cs.cover && item.cover);
    var d = el('article', 'case reveal' + (wide ? ' case--wide' : ''));
    d.id = 'case-' + item.id;
    if (wide && item.aspect === '16:9') d.classList.add('case--landscape');
    var txt = d;
    if (wide) { // расширенный кейс: обложка-кнопка + текст
      var m = el('button', 'case__cover' + (item.aspect === '16:9' ? ' case__cover--wide' : '')); m.type = 'button'; m.setAttribute('aria-label', 'Смотреть: ' + item.title);
      var im = el('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.width = 540; im.height = item.aspect === '16:9' ? 304 : 960;
      im.src = safeUrl(item.cover); m.appendChild(im); m.appendChild(el('span', 'play'));
      m.addEventListener('click', function () { openPlayer(item); });
      d.appendChild(m); txt = el('div', 'case__body'); d.appendChild(txt);
    }
    txt.appendChild(el('p', 'eyebrow', (TYPE[item.type] || TYPE.demo)[0] + ' · ' + item.duration));
    txt.appendChild(el('h3', null, cs.title || item.title));
    if (item.subtitle) txt.appendChild(el('p', 'card__sub', item.subtitle));
    var dl = el('dl');
    [['Тип проекта', cs.kind], ['Задача', cs.task], ['Концепция', cs.concept], ['Решение', cs.solution], ['Результат', cs.result],
     ['Технологии', cs.tech], ['Технические характеристики', cs.specs]].forEach(function (r) {
      if (!r[1]) return; dl.appendChild(el('dt', null, r[0])); dl.appendChild(el('dd', null, r[1]));
    });
    txt.appendChild(dl);
    if (cs.note) txt.appendChild(el('p', 'small muted', cs.note));
    if (cs.credits) {
      var cr = el('div', 'case__credits small muted');
      if (cs.credits_title) cr.appendChild(el('p', null, cs.credits_title));
      cs.credits.forEach(function (x) {
        var a = el('a', null, x.text); a.href = safeUrl(x.url); a.target = '_blank'; a.rel = 'noopener noreferrer';
        cr.appendChild(a);
      });
      txt.appendChild(cr);
    }
    var btn = el('button', 'btn btn--ghost btn--sm', 'Смотреть ролик'); btn.type = 'button';
    btn.addEventListener('click', function () { openPlayer(item); });
    txt.appendChild(btn);
    return d;
  }

  var filters = [].slice.call(document.querySelectorAll('.filter'));
  var url = document.body.getAttribute('data-portfolio') || 'data/portfolio.json';
  var box = document.getElementById('cards');
  fetch(url, { credentials: 'same-origin' }).then(function (r) {
    if (!r.ok) throw new Error(r.status); return r.json();
  }).then(function (data) {
    var cats = data.categories || {}, items = (data.items || []).filter(function (i) { return i && i.published !== false; });
    var nodes = [], confBox = document.getElementById('conf-cards');
    // работы и кейсы «Конференций» — в своём разделе внизу страницы, остальные — в портфолио
    var conf = confBox ? items.filter(function (i) { return i.category === 'conference'; }) : [];
    var general = items.filter(function (i) { return conf.indexOf(i) < 0; });
    general.forEach(function (i) { var n = card(i, cats); box.appendChild(n); nodes.push(n); });
    conf.forEach(function (i) { var n = card(i, cats); confBox.appendChild(n); nodes.push(n); });
    if (conf.length) confBox.hidden = false;
    var cl = document.getElementById('cases-list'), ccl = document.getElementById('conf-cases-list') || cl;
    items.filter(function (i) { return i.case; }).forEach(function (i) { var n = caseBlock(i); (conf.indexOf(i) < 0 ? cl : ccl).appendChild(n); nodes.push(n); });
    if (!cl.children.length) document.getElementById('cases').hidden = true;
    var reel = document.getElementById('heroReel');
    var heroes = items.filter(function (i) { return i.hero && i.cover; }).slice(0, 3);
    var main = heroes.filter(function (i) { return i.hero_main; })[0]; // главная работа — в центре
    if (main && heroes.length === 3) { heroes.splice(heroes.indexOf(main), 1); heroes.splice(1, 0, main); }
    heroes.forEach(function (i) {
      var ph = el('div', 'ph'), im = el('img'); im.src = safeUrl(i.cover); im.alt = ''; im.decoding = 'async';
      ph.appendChild(im); reel.appendChild(ph);
    });
    filters.forEach(function (f) { // счётчики работ в фильтрах
      var k = f.dataset.filter, n = k === 'all' ? general.length : general.filter(function (i) { return i.category === k; }).length;
      var c = f.querySelector('.filter__n') || f.appendChild(el('span', 'filter__n'));
      c.textContent = String(n); c.setAttribute('aria-label', n + ' работ');
    });
    observe(nodes);
    // прямая ссылка с якорем (#case-id, #portfolio, #process…): высота страницы меняется после загрузки данных, прокручиваем к нему сами
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) {
      target.classList.add('is-in');
      var moved = false; // посетитель уже листает сам — не возвращаем его к якорю
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, function () { moved = true; }, { once: true, passive: true }); });
      var go = function () { if (!moved) target.scrollIntoView({ behavior: 'instant', block: 'start' }); };
      go(); if (document.readyState !== 'complete') window.addEventListener('load', go, { once: true });
    }
  }).catch(function () {
    box.appendChild(el('p', 'muted', 'Не удалось загрузить портфолио. Обновите страницу или напишите в Telegram.'));
  });

  /* фильтр */
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var k = f.dataset.filter;
      filters.forEach(function (x) { var on = x === f; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      [].forEach.call(box.querySelectorAll('.card'), function (c) { c.hidden = !(k === 'all' || c.dataset.cat === k); });
    });
  });
})();
