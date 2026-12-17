(() => {
  'use strict';

  // ---------- Язык: /it/ — итальянская версия, ассеты лежат уровнем выше ----------
  const IT = document.documentElement.lang === 'it';
  const UA = document.documentElement.lang === 'uk';   // /ua/ — украинская версия
  const R = IT || UA ? '../' : '';
  const LOCALE = IT ? 'it-IT' : UA ? 'uk-UA' : 'ru-RU';
  const CASES_UA = {
    ruteniya: ['Рутенія', 'Міні-готель із басейном', 'Сайт у стилі «Forest»: темна зелень, живе відео з басейном, бронювання просто з першого екрана.', ['Дизайн', 'Живе відео', 'Бронювання']],
    horianka: ['Горянка', 'Садиба в Карпатах · живий сайт', 'Сайт для сімейної садиби: відео на першому екрані, номери, форма бронювання без посередників. Гості пишуть напряму.', ['Сайт під ключ', 'SEO', 'Бронювання']],
    forel: ['Карпатська Форель', 'Готель і форелеве господарство · живий сайт', 'Великий сайт із номерами, басейном, рестораном і риболовлею. Онлайн-заявка й окрема сторінка під кожну послугу.', ['Сайт під ключ', 'SEO', 'Заявки']],
    geolog: ['Геолог', 'Готель біля вокзалу · Стрий · живий сайт', 'Сайт для готелю біля вокзалу: номери, кухня, відгуки гостей дослівно й заявка напряму, без Booking.', ['Сайт під ключ', 'SEO', 'Заявки']],
    grand: ['Grand Hotel', 'Міський готель · Могилів-Подільський · живий сайт', 'Сайт для міського готелю: номери з цінами, як дістатися від вокзалу, бронювання напряму без комісії Booking.', ['Сайт під ключ', 'SEO', 'Бронювання']],
    tpark: ['Салон Tesla', 'Продаж авто · Київ', '3D-машина на першому екрані, авто в наявності з цінами і квіз, який підбирає модель і збирає заявку.', ['3D', 'Квіз', 'Заявки']],
    abiturient: ['Абітурієнт', 'Репетиторський центр · Винники', 'Живий мультяшний перший екран, табло НМТ від 100 до 200, напрями, поїздки учнів Європою і відгуки.', ['Освіта', 'Відео на першому екрані', 'Анімація']],
    kotly: ['maxiterm T5', 'Лендинг твердопаливних котлів', 'Лендинг на пару моделей: картки котлів, доставка й оплата, заявки одразу в Telegram.', ['Лендинг', 'Товари', 'Telegram']],
    kios: ['KIOS Sutri', 'Інтернет-магазин одягу · Італія', 'Перший екран-подіум: образи магазину самі виходять із глибини, поруч речі з образу з цінами й кнопкою «у кошик». Розміри від 38 до 52.', ['Інтернет-магазин', 'Подіум образів', 'Кошик']],
    tuttofare: ['Tuttofare', 'Ремонт під ключ у Римі · живий сайт', 'Сайт італійською для ремонтної компанії: послуги, роботи, блог. SEO під Google і AI-пошук.', ['Сайт', 'SEO', 'Блог']]
  };
  const CASES_IT = {
    ruteniya: ['Ruteniya', 'Mini-hotel con piscina · Ucraina', 'Sito in stile «Forest»: verde scuro, video vivo della piscina, prenotazione già dalla prima schermata.', ['Design', 'Video hero', 'Prenotazioni']],
    horianka: ['Horianka', 'Agriturismo nei Carpazi · sito online', 'Sito per una struttura di famiglia: video in apertura, camere, modulo di prenotazione senza intermediari. Gli ospiti scrivono direttamente.', ['Sito chiavi in mano', 'SEO', 'Prenotazioni']],
    forel: ['Karpatska Forel', 'Hotel e allevamento di trote · sito online', 'Un sito grande con camere, piscina, ristorante e pesca. Richiesta online e una pagina dedicata per ogni servizio.', ['Sito chiavi in mano', 'SEO', 'Richieste']],
    geolog: ['Heolog', 'Hotel vicino alla stazione · Stryj · sito online', 'Sito per un hotel vicino alla stazione: camere, cucina, recensioni degli ospiti parola per parola e richiesta diretta, senza Booking.', ['Sito chiavi in mano', 'SEO', 'Richieste']],
    grand: ['Grand Hotel', 'Hotel in città · Mohyliv-Podilskyi · sito online', 'Sito per un hotel di città: camere con prezzi, come arrivare dalla stazione, prenotazione diretta senza commissioni Booking.', ['Sito chiavi in mano', 'SEO', 'Prenotazioni']],
    tpark: ['Salone Tesla', 'Vendita auto · Kyiv', 'Auto 3D in apertura, auto disponibili con prezzi e un quiz che consiglia il modello e raccoglie la richiesta.', ['3D', 'Quiz', 'Richieste']],
    abiturient: ['Abiturient', 'Centro di ripetizioni · Vynnyky', 'Prima schermata animata come un cartone, tabellone dei punteggi, corsi, viaggi degli studenti in Europa e recensioni.', ['Formazione', 'Video hero', 'Animazione']],
    kotly: ['maxiterm T5', 'Landing page di caldaie a legna', 'Landing per due modelli: schede prodotto, consegna e pagamento, richieste subito su Telegram.', ['Landing', 'Prodotti', 'Telegram']],
    kios: ['KIOS Sutri', 'Negozio online di abbigliamento · Italia', 'Prima schermata a passerella: i look del negozio avanzano dal fondo, accanto i capi con prezzi e il pulsante «aggiungi al carrello». Taglie dalla 38 alla 52.', ['E-commerce', 'Passerella look', 'Carrello']],
    tuttofare: ['Tuttofare', 'Ristrutturazioni chiavi in mano a Roma · sito online', 'Sito in italiano per un\'impresa di ristrutturazioni: servizi, lavori, blog. SEO per Google e per la ricerca con AI.', ['Sito', 'SEO', 'Blog']]
  };

  // ---------- Кейсы ----------
  const CASES = [
    { title: 'Рутенія', type: 'Мини-отель с бассейном',
      desc: 'Сайт в стиле «Forest»: тёмная зелень, живое видео с бассейном, бронь прямо с первого экрана.',
      tags: ['Дизайн', 'Живое видео', 'Бронирование'], v: 'ruteniya' },
    { title: 'Горянка', type: 'Садиба в Карпатах · живой сайт',
      desc: 'Сайт для семейной садибы: видео-hero, номера, форма брони без посредников. Гости приходят напрямую.',
      tags: ['Сайт под ключ', 'SEO', 'Бронирование'], v: 'horianka' },
    { title: 'Карпатська Форель', type: 'Отель и форелевое хозяйство · живой сайт',
      desc: 'Большой сайт с номерами, бассейном, рестораном и рыбалкой. Онлайн-заявка и своя страница под каждую услугу.',
      tags: ['Сайт под ключ', 'SEO', 'Заявки'], v: 'forel' },
    { title: 'Геолог', type: 'Гостиница у вокзала · Стрый · живой сайт',
      desc: 'Сайт для отеля у вокзала: номера, кухня, отзывы гостей дословно и заявка напрямую, без Booking.',
      tags: ['Сайт под ключ', 'SEO', 'Заявки'], v: 'geolog' },
    { title: 'Grand Hotel', type: 'Отель у вокзала · Могилів-Подільський · живой сайт',
      desc: 'Сайт для городского отеля: номера с ценами, как добраться от вокзала, бронь напрямую без комиссии Booking.',
      tags: ['Сайт под ключ', 'SEO', 'Бронирование'], v: 'grand' },
    { title: 'Салон Tesla', type: 'Продажа авто · Киев',
      desc: '3D-машина на первом экране, авто в наличии с ценами и квиз, который подбирает модель и собирает заявку.',
      tags: ['3D', 'Квиз', 'Заявки'], v: 'tpark' },
    { title: 'Абітурієнт', type: 'Репетиторский центр · Винники',
      desc: 'Живой мультяшный первый экран, табло НМТ от 100 до 200, направления, поездки учеников по Европе и отзывы.',
      tags: ['Образование', 'Hero-видео', 'Анимация'], v: 'abiturient' },
    { title: 'maxiterm T5', type: 'Лендинг твердотопливных котлов',
      desc: 'Лендинг на пару моделей: карточки котлов, доставка и оплата, заявки сразу в Telegram.',
      tags: ['Лендинг', 'Товары', 'Telegram'], v: 'kotly' },
    { title: 'KIOS Sutri', type: 'Интернет-магазин одежды · Италия',
      desc: 'Первый экран-подиум: образы магазина сами выходят из глубины, рядом вещи из образа с ценами и кнопкой «в корзину». Размеры от 38 до 52.',
      tags: ['Интернет-магазин', 'Подиум образов', 'Корзина'], v: 'kios' },
    { title: 'Tuttofare', type: 'Ремонт под ключ в Риме · живой сайт',
      desc: 'Сайт на итальянском для ремонтной компании: услуги, работы, блог. SEO под Google и AI-поиск.',
      tags: ['Сайт', 'SEO', 'Блог'], v: 'tuttofare' }
  ].map(c => {
    const t = (IT && CASES_IT[c.v]) || (UA && CASES_UA[c.v]);
    const it = t ? { title: t[0], type: t[1], desc: t[2], tags: t[3] } : {};
    return { ...c, ...it, video: `${R}assets/video/case-${c.v}.mp4`, poster: `${R}assets/video/case-${c.v}.jpg` };
  });

  // ---------- Две сцены: горизонтальная (компьютер) и вертикальная (телефон) ----------
  // Переход идёт по скроллу (метод Apple, скилл stopscroll-hero): кадры webp рисуются на canvas.
  const MOBILE = matchMedia('(max-width:820px)').matches;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CONF = MOBILE ? {
    w: 720, h: 1280, dir: R + 'assets/frames-m', first: 11, total: 85, end: R + 'assets/img/end-m.jpg',   // первые 11 кадров пропущены: там прищур, с 12-го глаза открыты
    quad: [[-2, 395], [722, 397], [722, 867], [-2, 863]], sw: 1120, sh: 720,   // экран в последнем кадре
    focusStart: [0.6, 0.5], focusEnd: [0.5, 0.5]
  } : {
    w: 1280, h: 720, dir: R + 'assets/frames', first: 0, total: 120, end: R + 'assets/img/end-frame.jpg',
    quad: [[177, 125], [1107, 127], [1109, 671], [173, 669]], sw: 1280, sh: 744,
    focusStart: [0.62, 0.42], focusEnd: [0.5, 0.5]
  };

  const $ = id => document.getElementById(id);
  const body = document.body;
  const scene = $('scene'), seq = $('seq'), screen = $('screen'), caseVideo = $('caseVideo');
  const card = $('caseCard'), track = $('track'), scrub = $('scrub');
  scene.style.width = CONF.w + 'px'; scene.style.height = CONF.h + 'px';
  seq.width = CONF.w; seq.height = CONF.h;
  screen.style.width = CONF.sw + 'px'; screen.style.height = CONF.sh + 'px';
  $('endImg').src = CONF.end;
  $('cutImg').src = R + (MOBILE ? 'assets/img/cut-m.webp' : 'assets/img/cut-d.webp');
  const ctx = seq.getContext('2d');

  let state = '', caseIdx = 0, focus = CONF.focusStart.slice(), busy = false, prog = 0, fitK = 0;

  // ---------- Обрезка сцены как cover с точкой фокуса ----------
  function fitScene() {
    const vw = innerWidth, vh = innerHeight;
    let s = Math.max(vw / CONF.w, vh / CONF.h);
    // телефон: к концу наезда сцена ужимается до ширины экрана, чтобы сайт на ноутбуке был виден целиком, без обрезки по бокам
    if (MOBILE) { const fitW = vw / CONF.w; s = s + (fitW - s) * fitK; }
    const w = CONF.w * s, h = CONF.h * s;
    const x = w < vw ? (vw - w) / 2 : Math.min(0, Math.max(vw - w, vw / 2 - focus[0] * w));
    const y = Math.min(0, Math.max(vh - h, vh / 2 - focus[1] * h));
    scene.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  }

  // ---------- Перспектива: прямоугольник видео → четырёхугольник экрана ----------
  function homography(src, dst) {
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    for (let c = 0; c < 8; c++) {
      let p = c;
      for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
      for (let r = 0; r < 8; r++) if (r !== c) {
        const f = A[r][c] / A[c][c];
        for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k];
        b[r] -= f * b[c];
      }
    }
    const h = b.map((v, i) => v / A[i][i]);
    return [h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, 1];
  }
  // углы экрана в каждом кадре наезда (_src/v3_quads_track.py): сайт стоит на экране уже в движении
  let QUADS = [];
  fetch(R + (MOBILE ? 'assets/quads-m.json' : 'assets/quads.json')).then(r => r.json()).then(q => { QUADS = q; drawn = -1; }).catch(() => {});
  const RECT = [[0, 0], [CONF.sw, 0], [CONF.sw, CONF.sh], [0, CONF.sh]];
  let screenOn = false, past = false;
  function placeScreen(k) {
    const q = QUADS[k + CONF.first];
    if (q) screen.style.transform = 'matrix3d(' + homography(RECT, q).join(',') + ')';
    if (!!q !== screenOn) { screenOn = !!q; body.classList.toggle('screen-on', screenOn); }
    syncVideo();
  }
  function syncVideo() {
    if (screenOn && !past) { if (caseVideo.paused && !busy) caseVideo.play().catch(() => {}); }
    else caseVideo.pause();
  }

  // ---------- Кадры перехода: грузим батчами, рисуем только при смене ----------
  const frames = new Array(CONF.total);
  let want = 0, drawn = -1, loaded = 0;
  const url = i => `${CONF.dir}/f_${String(i + 1 + CONF.first).padStart(4, '0')}.webp`;
  function nearest(i) {                       // нужного кадра ещё нет — берём ближайший готовый
    for (let d = 0; d < CONF.total; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  }
  function draw() {
    const k = nearest(want);
    if (k < 0 || k === drawn) return;
    ctx.drawImage(frames[k], 0, 0, CONF.w, CONF.h);
    drawn = k;
    placeScreen(k);
  }
  (function loop() { if (want !== drawn) draw(); requestAnimationFrame(loop); })();
  function loadFrame(i) {
    return new Promise(res => {
      const img = new Image(); img.decoding = 'async';
      img.onload = () => { frames[i] = img; loaded++; res(); };
      img.onerror = () => { loaded++; res(); };
      img.src = url(i);
    });
  }
  const bar = $('loadbar');
  (async () => {
    await loadFrame(0); draw();
    const order = [CONF.total - 1];            // сначала последний кадр, потом по порядку
    for (let i = 1; i < CONF.total - 1; i++) order.push(i);
    for (let i = 0; i < order.length; i += 24) {
      await Promise.all(order.slice(i, i + 24).map(loadFrame));
      bar.style.setProperty('--p', (loaded / CONF.total).toFixed(3));
    }
    bar.classList.add('done');
    prefetchNext();
  })();

  // ---------- Кейсы ----------
  const dots = $('caseDots');
  dots.innerHTML = CASES.map(() => '<i></i>').join('');
  function renderCase(i) {
    const c = CASES[i];
    $('caseNum').textContent = String(i + 1).padStart(2, '0');
    $('caseTotal').textContent = String(CASES.length).padStart(2, '0');
    $('caseTitle').textContent = c.title;
    $('caseType').textContent = c.type;
    $('caseDesc').textContent = c.desc;
    $('caseTags').innerHTML = c.tags.map(t => `<li>${t}</li>`).join('');
    [...dots.children].forEach((d, k) => { d.className = k === i ? 'on' : k < i ? 'done' : ''; });
  }
  function loadCaseVideo(i, play) {
    const c = CASES[i];
    caseVideo.pause();
    caseVideo.poster = c.poster;
    caseVideo.src = c.video;
    caseVideo.currentTime = 0;
    if (play) caseVideo.play().catch(() => {});
  }
  function showCase(i) {
    i = (i + CASES.length) % CASES.length;
    if (busy || i === caseIdx) return;
    busy = true;
    caseIdx = i;
    caseVideo.pause();                        // прежнее видео стоп
    card.classList.add('is-out');
    caseVideo.classList.add('is-out');
    setTimeout(() => {
      renderCase(caseIdx);
      loadCaseVideo(caseIdx, screenOn && !past);   // новое с начала
      prefetchNext();
      card.classList.remove('is-out');
      caseVideo.classList.remove('is-out');
      setTimeout(() => { busy = false; }, 120);
    }, 300);
  }
  const next = () => showCase(caseIdx + 1), prev = () => showCase(caseIdx - 1);
  $('prevBtn').addEventListener('click', prev);
  $('nextBtn').addEventListener('click', next);
  caseVideo.loop = true;                      // по промту кейсы сами не переключаются
  const fetched = new Set([CASES[0].video]);
  function prefetchNext() {             // только следующий ролик, а не все восемь сразу
    const c = CASES[(caseIdx + 1) % CASES.length];
    if (fetched.has(c.video)) return; fetched.add(c.video);
    const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'video'; l.href = c.video; document.head.appendChild(l);
  }

  // ---------- Скролл → прогресс → кадр, фокус, состояние ----------
  function setState(s) {
    if (s === state) return;
    state = s;
    body.classList.toggle('is-hero', s === 'hero');
    body.classList.toggle('is-playing', s === 'playing');
    body.classList.toggle('is-cases', s === 'cases');
  }
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  function onScroll() {
    const span = scrub.offsetHeight;
    prog = Math.max(0, Math.min(1, scrollY / span));
    want = Math.min(CONF.total - 1, Math.round(prog * (CONF.total - 1)));
    const e = ease(prog);
    focus = [0, 1].map(k => CONF.focusStart[k] + (CONF.focusEnd[k] - CONF.focusStart[k]) * e);
    fitK = Math.max(0, Math.min(1, (prog - 0.55) / 0.4));
    if (MOBILE) scene.style.setProperty('--fit', fitK.toFixed(3));
    fitScene();
    // кейсы закреплены, пока идёт блок удержания; дальше видео на паузе
    past = scrollY > track.offsetHeight - innerHeight * 0.2;
    // после блока кейсов is-cases снимаем, иначе на телефоне пропадает WhatsApp
    setState(prog < 0.015 ? 'hero' : prog < 0.94 ? 'playing' : past ? 'after' : 'cases');
    body.classList.toggle('scrolled', past);
    syncVideo();
  }
  addEventListener('scroll', onScroll, { passive: true });

  const scrubEnd = () => scrub.offsetHeight + 2;
  function goCases() { window.scrollTo({ top: scrubEnd(), behavior: REDUCED ? 'auto' : 'smooth' }); }
  function goHero() { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); }

  // ---------- Ввод ----------
  // горизонтальный свайп на кейсах — следующий/предыдущий сайт
  let tx = null, ty = null, used = false;
  addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; used = false; }, { passive: true });
  addEventListener('touchmove', e => {
    if (tx == null || used || state !== 'cases') return;
    const dx = tx - e.touches[0].clientX, dy = ty - e.touches[0].clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { used = true; dx > 0 ? next() : prev(); }
  }, { passive: true });
  addEventListener('keydown', e => {
    if (state !== 'cases' || (e.target.closest && e.target.closest('input,textarea'))) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  $('scrollHint').addEventListener('click', goCases);
  document.querySelectorAll('[data-goto="cases"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goCases(); }));
  document.querySelectorAll('[data-home]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goHero(); }));
  document.querySelectorAll('.nav__links a[href^="#"]:not([data-goto])').forEach(a => a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth' });
  }));

  // QA: ?tkp=0.55 — зафиксировать прогресс без ручного скролла
  const forced = new URLSearchParams(location.search).get('tkp');

  // ---------- Живые часы: Рим и время посетителя ----------
  const romeFmt = new Intl.DateTimeFormat(LOCALE, { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const localFmt = new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit' });
  const dayItems = [...document.querySelectorAll('#dayList li')];
  function tick() {
    const d = new Date();
    document.querySelectorAll('.js-rome-time').forEach(n => { n.textContent = romeFmt.format(d); });
    document.querySelectorAll('.js-local-time').forEach(n => { n.textContent = localFmt.format(d); });
    // «сейчас» в ленте дня — последний момент, который уже наступил
    const h = d.getHours() + d.getMinutes() / 60;
    let cur = dayItems[dayItems.length - 1];
    dayItems.forEach(li => { if (+li.dataset.h <= h) cur = li; });
    dayItems.forEach(li => li.classList.toggle('is-now', li === cur));
  }
  tick(); setInterval(tick, 1000);

  // ---------- Появление блоков при прокрутке ----------
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));

  // ---------- Прототипы: видео играет при наведении (ПК) или в кадре (телефон) ----------
  const lb = $('lightbox'), lbVideo = $('lbVideo'), lbTitle = $('lbTitle'), lbTag = $('lbTag');
  let lbReturn = null;
  function openProto(card) {
    const v = card.querySelector('video');
    lbReturn = card;
    lbVideo.poster = v.poster; lbVideo.src = v.dataset.src; lbVideo.currentTime = 0;
    lbTitle.textContent = card.querySelector('h3').textContent;
    lbTag.textContent = card.querySelector('.proto__tag').textContent;
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open'));
    document.documentElement.style.overflow = 'hidden';
    lbVideo.play().catch(() => {});
    $('lbClose').focus();
  }
  function closeProto() {
    if (lb.hidden) return;
    lb.classList.remove('is-open'); lbVideo.pause();
    document.documentElement.style.overflow = '';
    setTimeout(() => { lb.hidden = true; lbVideo.removeAttribute('src'); lbVideo.load(); }, 300);
    if (lbReturn) lbReturn.focus();
  }
  $('lbClose').addEventListener('click', closeProto);
  lb.addEventListener('click', e => { if (e.target === lb) closeProto(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeProto(); });
  document.querySelectorAll('.proto[data-cursor]').forEach(card => {
    card.addEventListener('click', () => openProto(card));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProto(card); } });
  });

  document.querySelectorAll('.proto video').forEach(v => {
    const card = v.closest('.proto');
    const load = () => { if (!v.src) v.src = v.dataset.src; };
    if (MOBILE) {
      new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { load(); v.play().catch(() => {}); } else v.pause();
      }), { threshold: 0.6 }).observe(v);
    } else {
      card.addEventListener('mouseenter', () => { load(); v.play().catch(() => {}); });
      card.addEventListener('mouseleave', () => v.pause());
      card.addEventListener('focus', () => { load(); v.play().catch(() => {}); });
      card.addEventListener('blur', () => v.pause());
    }
  });

  // ---------- Курсор и «магнитные» кнопки (только мышь) ----------
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const cur = $('cursor'), lab = cur.querySelector('span');
    let mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function loop() { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const t = e.target.closest('[data-cursor],a,button');
      cur.classList.toggle('is-link', !!t && !t.dataset.cursor);
      cur.classList.toggle('is-label', !!(t && t.dataset.cursor));
      lab.textContent = t && t.dataset.cursor ? t.dataset.cursor : '';
    });
    body.classList.add('has-cursor');
    document.querySelectorAll('.btn').forEach(bt => {
      bt.addEventListener('mousemove', e => {
        const r = bt.getBoundingClientRect();
        bt.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      bt.addEventListener('mouseleave', () => { bt.style.transform = ''; });
    });
  }

  addEventListener('resize', onScroll);
  renderCase(0);
  loadCaseVideo(0, false); caseVideo.preload = 'auto';
  if (forced != null) requestAnimationFrame(() => window.scrollTo(0, scrub.offsetHeight * parseFloat(forced)));
  onScroll();
})();

// ---------- Мобильное меню и плавающая кнопка WhatsApp ----------
(() => {
  const btn = document.querySelector('.nav__burger');
  const links = document.querySelector('.nav__links');
  if (btn && links) {
    const openLbl = btn.getAttribute('aria-label'), closeLbl = btn.dataset.closeLabel || openLbl;
    const set = on => {
      document.body.classList.toggle('menu-open', on);
      btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? closeLbl : openLbl);
    };
    btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
    links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.querySelector('.nav__logo')?.addEventListener('click', () => set(false));
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width:821px)').addEventListener('change', e => { if (e.matches) set(false); });
  }
  // на телефоне кнопка WhatsApp появляется после первого экрана, чтобы не закрывать кнопки hero
  const wa = () => document.body.classList.toggle('wa-show', scrollY > innerHeight * 0.8);
  addEventListener('scroll', wa, { passive: true }); wa();
})();
