document.documentElement.classList.add("js");

// ---------- Menù su telefono ----------
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav__links a').forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

// ---------- Elementi che compaiono scorrendo ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Evidenzia nel menù la sezione in cui ti trovi ----------
const links = [...document.querySelectorAll('.nav__links a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href').endsWith('#' + e.target.id)));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// ---------- Icone dei premi: si inclinano seguendo il mouse ----------
document.querySelectorAll('.award').forEach(card => {
  const icon = card.querySelector('.award__icon');
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    icon.style.transform = `rotateY(${x * 40}deg) rotateX(${-y * 30}deg) scale(1.06)`;
  });
  card.addEventListener('pointerleave', () => { icon.style.transform = ''; });
});

// ---------- La coroncina che diventa un personaggino ----------
// Scorrendo, la corona accanto al nome "prende vita": spuntano occhi, braccia e gambe,
// scende in basso e cammina lungo lo schermo man mano che scorri la pagina.
(() => {
  const S = 'stroke="#000" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.setAttribute('aria-hidden', 'true');
  buddy.innerHTML = `
  <svg viewBox="40 20 1000 990" xmlns="http://www.w3.org/2000/svg">
    <g class="flip"><g class="body">
      <g class="limb" style="transform-origin:215px 470px"><g class="arm-l" style="transform-origin:215px 470px">
        <path d="M215 470 L95 625" ${S}/><circle cx="95" cy="625" r="34" fill="#000"/></g></g>
      <g class="limb" style="transform-origin:885px 440px"><g class="arm-r" style="transform-origin:885px 440px">
        <path d="M885 440 L1000 600" ${S}/><circle cx="1000" cy="600" r="34" fill="#000"/></g></g>
      <g class="limb" style="transform-origin:400px 690px"><g class="leg-l" style="transform-origin:400px 690px">
        <path d="M400 690 L385 950 L320 950" ${S}/></g></g>
      <g class="limb" style="transform-origin:705px 705px"><g class="leg-r" style="transform-origin:705px 705px">
        <path d="M705 705 L715 950 L780 950" ${S}/></g></g>
      <path d="M150 240 L372 500 L565 105 L638 430 L850 62 L900 720 Q880 735 820 728 L255 680 Z"
            fill="#000" stroke="#000" stroke-width="48" stroke-linejoin="round"/>
      <g class="eyes"><g class="lid">
        <ellipse cx="470" cy="545" rx="62" ry="80" fill="#fff"/>
        <ellipse cx="690" cy="530" rx="62" ry="80" fill="#fff"/>
        <circle cx="488" cy="562" r="32" fill="#000"/>
        <circle cx="708" cy="547" r="32" fill="#000"/>
        <circle cx="500" cy="548" r="9" fill="#fff"/>
        <circle cx="720" cy="533" r="9" fill="#fff"/>
      </g></g>
    </g></g>
  </svg>`;
  document.body.appendChild(buddy);

  const heroCrown = document.querySelector('.hero__crown');
  const clamp = v => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  // dove si trova la corona dentro il disegno del personaggino (in proporzione)
  const CROWN_W = .83, CROWN_X = .07, RATIO = .99;

  let lastY = scrollY, timer, ticking = false;

  function layout() {
    ticking = false;
    const baseW = buddy.offsetWidth || 80;
    const y = scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const endX = 16 + (y / max) * (innerWidth - baseW - 32);
    const endY = innerHeight - baseW * RATIO - 14;
    let x = endX, top = endY, w = baseW, p = 1, on = y > 40;

    if (heroCrown) {
      const t = clamp(y / 380);
      const e = ease(t);
      const r = heroCrown.getBoundingClientRect();
      const sW = r.width / CROWN_W;
      x = lerp(r.left - CROWN_X * sW, endX, e);
      top = lerp(r.top, endY, e);
      w = lerp(sW, baseW, e);
      p = clamp((t - .2) / .8);
      on = t > 0.002;
      heroCrown.style.visibility = on ? 'hidden' : '';
    }
    buddy.classList.toggle('on', on);
    buddy.style.setProperty('--p', p);
    buddy.style.transform = `translate(${x}px, ${top}px) scale(${w / baseW})`;
  }

  function onScroll() {
    const y = scrollY;
    if (Math.abs(y - lastY) > 1) {
      buddy.classList.toggle('left', y < lastY);
      if (buddy.style.getPropertyValue('--p') == 1) buddy.classList.add('walking');
      clearTimeout(timer);
      timer = setTimeout(() => buddy.classList.remove('walking'), 180);
    }
    lastY = y;
    if (!ticking) { ticking = true; requestAnimationFrame(layout); }
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', layout);
  addEventListener('load', layout);
  layout();
})();

// ---------- Linea sotto il menù quando si scorre ----------
addEventListener('scroll', () => nav && nav.classList.toggle('scrolled', scrollY > 10), { passive: true });
