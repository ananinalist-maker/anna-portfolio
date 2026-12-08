// Золотой провод: идёт по краю страницы от раздела к разделу и в каждом заходит в узел над заголовком.
(() => {
  const SEL = ['.day', '.protos', '.about', '.services', '.prices', '.faq', '.guide', '.contact'];
  const NS = 'http://www.w3.org/2000/svg';
  const secs = SEL.map(s => document.querySelector('main ' + s) || document.querySelector(s)).filter(Boolean);
  if (!secs.length) return;
  const svgs = secs.map(sec => {
    sec.classList.add('wired');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'wire'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path class="w-base"/><path class="w-pulse"/><circle r="5"/>';
    sec.prepend(svg);
    return svg;
  });
  const R = 26;
  function draw() {
    const mob = innerWidth <= 820;
    secs.forEach((sec, i) => {
      const svg = svgs[i], W = sec.clientWidth, H = sec.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const pad = parseFloat(getComputedStyle(sec).paddingLeft) || 20;
      const g = mob ? 9 : Math.max(14, pad * .45);
      const L = g, Rx = W - g, inX = i % 2 ? Rx : L, outX = i % 2 ? L : Rx;
      const eb = sec.querySelector('.eyebrow');
      const sr = sec.getBoundingClientRect(), er = eb ? eb.getBoundingClientRect() : null;
      const ny = er ? Math.max(30, er.top - sr.top - (mob ? 22 : 34)) : 60;
      const nx = er ? er.left - sr.left + er.width / 2 : W / 2;
      const last = i === secs.length - 1;
      const sx = Math.sign(nx - inX), ox = Math.sign(outX - nx);
      let d = `M ${inX} 0 L ${inX} ${ny - R} Q ${inX} ${ny} ${inX + sx * R} ${ny} L ${nx} ${ny}`;
      if (!last) d += ` L ${outX - ox * R} ${ny} Q ${outX} ${ny} ${outX} ${ny + R} L ${outX} ${H}`;
      svg.querySelector('.w-base').setAttribute('d', d);
      svg.querySelector('.w-pulse').setAttribute('d', d);
      const c = svg.querySelector('circle'); c.setAttribute('cx', nx); c.setAttribute('cy', ny);
    });
  }
  let t; const later = () => { clearTimeout(t); t = setTimeout(draw, 120); };
  addEventListener('resize', later); addEventListener('load', draw);
  if (document.fonts) document.fonts.ready.then(draw);
  new ResizeObserver(later).observe(document.body);
  draw();
})();

// Статуя в подвале чуть поворачивается, пока раздел проходит через экран
(() => {
  const st = document.querySelector('.statue img'); if (!st) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sec = st.closest('section'); let raf = 0;
  const upd = () => { raf = 0; const r = sec.getBoundingClientRect(), h = innerHeight;
    const k = Math.min(1, Math.max(0, (h - r.top) / (h + r.height * .5)));
    st.style.setProperty('--sr', (-16 + k * 26).toFixed(2) + 'deg');
    st.style.setProperty('--sy', ((1 - k) * 40).toFixed(1) + 'px'); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  upd();
})();
