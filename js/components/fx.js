import { $, $$ } from '../lib/utils.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Aparición suave de bloques al hacer scroll.
let io;
export function reveal(root = document) {
  const els = $$('[data-reveal]:not(.is-in)', root);
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach((e) => e.classList.add('is-in'));
    return;
  }
  io ||= new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((e, i) => {
    e.style.setProperty('--d', `${(i % 4) * 70}ms`);
    io.observe(e);
  });
}

// Cursor "Ver" sobre fotos de producto (solo con mouse).
export function initCursor() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const c = $('#cursor');
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    c.style.transform = `translate(${cx}px, ${cy}px)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    const target = e.target.closest('[data-cursor]');
    const overQuick = e.target.closest('.quick');
    c.classList.toggle('is-on', !!target && !overQuick);
    if (target) c.firstElementChild.textContent = target.dataset.cursor;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
}

// Intro con las letras de la marca (una vez por sesión).
export function intro() {
  const el = $('#intro');
  if (!el) return;
  let seen = false;
  try {
    seen = sessionStorage.getItem('bynez-intro') === '1';
    sessionStorage.setItem('bynez-intro', '1');
  } catch { /* sin almacenamiento */ }
  if (seen || reduced) {
    el.remove();
    document.body.classList.add('is-ready');
    return;
  }
  setTimeout(() => el.classList.add('is-done'), 1350);
  setTimeout(() => {
    el.remove();
    document.body.classList.add('is-ready');
  }, 2100);
}

// Toast "Agregado al carrito".
let toastTimer;
export function toast(msg) {
  const t = $('#toast');
  $('span', t).textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2200);
}

// Header que se oculta al bajar y aparece al subir.
export function initHeader() {
  const h = $('.header');
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    h.classList.toggle('is-solid', y > 40 || !document.body.classList.contains('route-home'));
    h.classList.toggle('is-hidden', y > 400 && y > last + 4);
    if (y < last - 4) h.classList.remove('is-hidden');
    last = y;
  }, { passive: true });
}
