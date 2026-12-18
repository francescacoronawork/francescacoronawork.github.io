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

// ---------- Finestre a comparsa degli eventi (pagina OffSisters) ----------
document.querySelectorAll('[data-open]').forEach(btn => {
  const pop = document.getElementById(btn.dataset.open);
  if (!pop) return;
  btn.addEventListener('click', () => { pop.showModal(); pop.scrollTop = 0; });
});
document.querySelectorAll('.pop').forEach(pop => {
  pop.querySelector('.pop__close').addEventListener('click', () => pop.close());
  // clic fuori dalla finestra = chiudi
  pop.addEventListener('click', e => {
    const r = pop.getBoundingClientRect();
    const fuori = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === pop && fuori) pop.close();
  });
});

// ---------- Linea sotto il menù quando si scorre ----------
addEventListener('scroll', () => nav && nav.classList.toggle('scrolled', scrollY > 10), { passive: true });
