/* Согласие на cookie + Microsoft Clarity (zuibg5zzk1). Clarity грузится только после «Принять». */
(function () {
  var KEY = 'aw-consent', ID = 'zuibg5zzk1';
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var T = {
    ru: { t: 'Cookie', p: 'С вашего согласия включаю Microsoft Clarity: cookie и запись действий на страницах помогают понять, что на сайте удобно, а что нет.', a: 'Принять', d: 'Только необходимые', l: 'Настройки cookie' },
    uk: { t: 'Cookie', p: 'З вашої згоди вмикаю Microsoft Clarity: cookie та запис дій на сторінках допомагають зрозуміти, що на сайті зручно, а що ні.', a: 'Прийняти', d: 'Лише необхідні', l: 'Налаштування cookie' },
    it: { t: 'Cookie', p: 'Con il tuo consenso attivo Microsoft Clarity: i cookie e la registrazione delle azioni sulle pagine mi aiutano a capire cosa funziona sul sito e cosa no.', a: 'Accetta', d: 'Solo necessari', l: 'Impostazioni cookie' }
  }[lang] || null;
  if (!T) T = { t: 'Cookie', p: '', a: 'Принять', d: 'Только необходимые', l: 'Настройки cookie' };

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadClarity() {
    if (loaded) { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); return; }
    loaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }

  var box;
  /* Баннер не закрывает кнопки первого экрана: если пересекается, поднимается над ними */
  function lift() {
    if (!box || box.hidden) return;
    box.style.setProperty('--ck-lift', '0px');
    var r = box.getBoundingClientRect(), top = Infinity;
    document.querySelectorAll('.hero .btn').forEach(function (b) {
      var q = b.getBoundingClientRect();
      if (q.height && q.bottom > 0 && q.top < innerHeight && q.right > r.left && q.left < r.right && q.bottom > r.top && getComputedStyle(b).visibility !== 'hidden') top = Math.min(top, q.top);
    });
    if (top < Infinity && top < r.bottom) box.style.setProperty('--ck-lift', Math.round(r.bottom - top + 10) + 'px');
  }
  var raf = 0;
  function onMove() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; lift(); }); }
  function close() { if (box) box.hidden = true; document.body.classList.remove('ck-open'); removeEventListener('scroll', onMove); removeEventListener('resize', onMove); }
  function choose(v) {
    set(v); close();
    if (v === 'granted') loadClarity();
    else if (loaded) { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); }
  }
  function open(focus) {
    if (!box) {
      box = document.createElement('section');
      box.className = 'ck'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', T.l);
      box.innerHTML = '<p class="ck__t">' + T.t + '</p><p class="ck__p">' + T.p + '</p>' +
        '<div class="ck__btns"><button type="button" class="ck__b" data-v="granted">' + T.a + '</button>' +
        '<button type="button" class="ck__b" data-v="denied">' + T.d + '</button></div>';
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) choose(b.getAttribute('data-v')); });
      document.body.appendChild(box);
    }
    box.hidden = false; document.body.classList.add('ck-open');
    lift(); [300, 900, 1800, 3000].forEach(function (t) { setTimeout(lift, t); });
    addEventListener('scroll', onMove, { passive: true }); addEventListener('resize', onMove); addEventListener('load', onMove);
    if (focus) box.querySelector('.ck__b').focus();
  }

  function init() {
    document.querySelectorAll('[data-ck-open]').forEach(function (a) {
      if (!a.textContent.trim()) a.textContent = T.l;
      a.addEventListener('click', function (e) { e.preventDefault(); open(true); });
    });
    var v = get();
    if (v === 'granted') loadClarity();
    else if (v !== 'denied') open(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
