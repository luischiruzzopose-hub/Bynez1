import { HOME, CATEGORIES, BRANDS } from '../config.js';
import { PRODUCTS, byId, countBy, brandSlug } from '../lib/catalog.js';
import { productCard } from '../components/card.js';
import { esc, picture, priceLabel, pad2, img, $, $$ } from '../lib/utils.js';

const letters = (word) => [...word].map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join('');

// Primera foto de la categoría para las tarjetas de "Comprá por categoría".
const CAT_COVER = {
  remeras: ['remera-oversize-logo', 0],
  buzos: ['buzo-con-capucha-snow-star', 0],
  jeans: ['jean-camouflage', 0],
  bermudas: ['bermuda-cargo-manu', 0],
  bano: ['malla-enteriza-sunchasers', 0],
  gorras: ['gorra-lero', 0],
};

export function homeView() {
  // Reparte las fotos de la portada en 3 columnas que se van turnando.
  const slides = HOME.hero
    .map((h) => {
      const p = byId(h.id);
      const v = p?.variants[h.variant] || p?.variants[0];
      return p && v ? { p, v } : null;
    })
    .filter(Boolean);
  const cols = [0, 1, 2].map((c) => slides.filter((_, i) => i % 3 === c));
  // En celular alcanza con la foto mediana.
  const small = 'm';
  const featured = HOME.featured.map(byId).filter(Boolean);
  const ed = byId(HOME.editorial.id);
  const edV = ed.variants[HOME.editorial.variant];
  const cw = byId(HOME.colorway);
  const details = PRODUCTS.filter((p) => p.cat === HOME.details && p.price != null);
  const brandsCount = BRANDS.length;

  return `
  <section class="hero" aria-label="Portada">
    <div class="hero__grid" data-hero>
      ${cols
        .map(
          (col, c) => `<div class="hero__panel" style="--i:${c}" data-col="${c}">
            ${col
              .map(
                ({ p, v }, k) => `<a class="hero__slide ${k === 0 ? 'is-on' : ''}" href="#/producto/${p.id}?color=${p.variants.indexOf(v)}" tabindex="${k === 0 ? 0 : -1}" aria-hidden="${k !== 0}">
                  <img ${k === 0 ? `src="${img(v.images[0], small)}" fetchpriority="high"` : `data-src="${img(v.images[0], small)}"`} alt="${esc(p.name)} — ${esc(v.color)}" width="900" height="1200" decoding="async">
                  <span class="hero__tag"><span>${esc(p.brand)}</span><strong>${esc(p.name)}</strong><em>${priceLabel(p)}</em></span>
                </a>`,
              )
              .join('')}
          </div>`,
        )
        .join('')}
    </div>
    <div class="hero__progress" aria-hidden="true"><span data-hero-bar></span></div>
    <div class="hero-m" data-hero-m aria-roledescription="carrusel" aria-label="Productos destacados">
      <div class="hero-m__track">
        ${slides
          .map(
            ({ p, v }, k) => `<figure class="hero-m__slide ${k === 0 ? 'is-on' : ''}" data-m-slide="${k}">
              <img ${k === 0 ? `src="${img(v.images[0])}" fetchpriority="high"` : `data-src="${img(v.images[0])}"`} alt="${esc(p.name)} — ${esc(v.color)}" width="900" height="1200" decoding="async">
            </figure>`,
          )
          .join('')}
      </div>
      <button type="button" class="hero-m__zone hero-m__zone--prev" data-m-step="-1" aria-label="Producto anterior"></button>
      <button type="button" class="hero-m__zone hero-m__zone--next" data-m-step="1" aria-label="Producto siguiente"></button>
      <div class="hero-m__top">
        <div class="hero-m__bar"><span data-m-bar></span></div>
        <span class="hero-m__count"><b data-m-n>01</b> / ${String(slides.length).padStart(2, '0')}</span>
      </div>
      <div class="hero-m__bottom">
        <h1 class="hero-m__title" aria-label="Bynez Concept">BYNEZ <em>Concept</em></h1>
        <a class="hero-m__card" data-m-card href="#/producto/${slides[0].p.id}">
          <span class="hero-m__info">
            <small data-m-brand>${esc(slides[0].p.brand)}</small>
            <strong data-m-name>${esc(slides[0].p.name)}</strong>
            <em data-m-price>${priceLabel(slides[0].p)}</em>
          </span>
          <span class="hero-m__go">Ver <span>→</span></span>
        </a>
        <a href="#/tienda" class="btn btn--light btn--block">Ver toda la tienda <span class="arr">→</span></a>
      </div>
    </div>
    <div class="hero__shade"></div>
    <div class="hero__content wrap">
      <p class="eyebrow"><span class="spark">✦</span> Tienda multimarca — ${esc('Uruguay')}</p>
      <h1 class="hero__title" aria-label="Bynez Concept">${letters('BYNEZ')}</h1>
      <div class="hero__row">
        <div>
          <p class="hero__lead"><em>Concept</em> — ropa urbana para todos los días.</p>
          <p class="hero__brands">${BRANDS.map(esc).join(' · ')}</p>
        </div>
        <a href="#/tienda" class="btn btn--light">Ver tienda <span class="arr">→</span></a>
      </div>
    </div>
    <a href="#destacados" class="hero__scroll" aria-label="Bajar a destacados">Bajar</a>
  </section>

  <section class="section wrap" id="destacados">
    <header class="section__head" data-reveal>
      <h2 class="display">Lo más<br>buscado</h2>
      <div class="section__aside">
        <span class="mono">${featured.length} piezas · ${PRODUCTS.length} en tienda</span>
        <a href="#/tienda" class="link-arrow">Ver todo</a>
      </div>
    </header>
    <div class="grid">${featured.map((p, i) => `<div data-reveal>${productCard(p, { eager: i < 4 })}</div>`).join('')}</div>
  </section>

  <section class="editorial">
    <div class="editorial__media" data-reveal>
      ${picture(edV.images[0], `${ed.name} — ${edV.color}`, { sizes: '(max-width: 760px) 100vw, 40vw', cls: 'editorial__a' })}
      ${picture(ed.variants[0].images[0], `${ed.name} — ${ed.variants[0].color}`, { sizes: '(max-width: 760px) 50vw, 20vw', cls: 'editorial__b' })}
    </div>
    <div class="editorial__text" data-reveal>
      <span class="mono">${pad2(brandsCount)} marcas · una tienda</span>
      <h2 class="display display--md">Elegí, armá tu pedido y cerralo por WhatsApp.</h2>
      <p>Bynez, Quiksilver, Roxy, DC Shoes, N+ y Kristobelga en un mismo lugar. Agregás al carrito con tu talle y color, y nos mandás el pedido armado para confirmar stock, pago y envío.</p>
      <a href="#/como-comprar" class="link-arrow">Cómo comprar</a>
    </div>
  </section>

  <section class="section wrap">
    <header class="section__head" data-reveal>
      <h2 class="display">Comprá por<br>categoría</h2>
    </header>
    <div class="cats">
      ${CATEGORIES.filter((c) => CAT_COVER[c.id])
        .map((c) => {
          const [id, vi] = CAT_COVER[c.id];
          const p = byId(id);
          return `<a class="cat" href="#/categoria/${c.id}" data-reveal data-cursor="Ver">
            ${picture(p.variants[vi].images[0], c.label, { sizes: '(max-width: 760px) 50vw, 33vw' })}
            <span class="cat__label"><span><small class="mono">${pad2(countBy((x) => x.cat === c.id))} modelos</small>${c.label}</span><span class="arr">→</span></span>
          </a>`;
        })
        .join('')}
    </div>
  </section>

  <section class="brands wrap" aria-label="Marcas">
    <span class="mono">Marcas</span>
    <ul>${BRANDS.map(
      (b) => `<li data-reveal><a href="#/marca/${brandSlug(b)}"><span>${esc(b)}</span><small class="mono">${pad2(countBy((p) => p.brand === b))}</small></a></li>`,
    ).join('')}</ul>
  </section>

  <section class="section wrap colorway">
    <header class="section__head" data-reveal>
      <h2 class="display">Una remera.<br>${cw.variants.length} colores.</h2>
      <div class="section__aside">
        <span class="mono">${esc(cw.brand)} ${esc(cw.name)} — ${priceLabel(cw)}</span>
        <a href="#/producto/${cw.id}" class="link-arrow">Ver la remera</a>
      </div>
    </header>
    <div class="colorway__row">
      ${cw.variants
        .map(
          (v, i) => `<a class="swatch-card" href="#/producto/${cw.id}?color=${i}" data-reveal data-cursor="Ver">
            ${picture(v.images[0], `${cw.name} en ${v.color}`, { sizes: '(max-width: 760px) 45vw, 16vw' })}
            <span>${esc(v.color)}</span></a>`,
        )
        .join('')}
    </div>
  </section>

  <section class="section wrap">
    <header class="section__head" data-reveal>
      <h2 class="display">Los<br>detalles</h2>
      <div class="section__aside">
        <div class="arrows">
          <button type="button" class="icon-btn" data-scroll="-1" aria-label="Anterior">←</button>
          <button type="button" class="icon-btn" data-scroll="1" aria-label="Siguiente">→</button>
        </div>
        <a href="#/categoria/gorras" class="link-arrow">Todas las gorras</a>
      </div>
    </header>
    <div class="rail" data-rail>${details.map((p) => `<div class="rail__item">${productCard(p, { sizes: '(max-width: 760px) 60vw, 22vw' })}</div>`).join('')}</div>
  </section>

  <section class="outro">
    <p class="outro__big" aria-hidden="true">BYNEZ</p>
    <p class="outro__line"><em>Concept</em> — ${PRODUCTS.length} productos, ${brandsCount} marcas.</p>
    <a href="#/tienda" class="btn btn--light">Entrar a la tienda <span class="arr">→</span></a>
  </section>`;
}

// Portada: cada columna cambia de foto por turno (izquierda, centro, derecha).
function startHero(root) {
  const grid = $('[data-hero]', root);
  if (!grid) return () => {};
  const panels = $$('[data-col]', grid).map((el) => ({ el, slides: $$('.hero__slide', el), i: 0 }));
  const bar = $('[data-hero-bar]', root);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const every = Math.max(1.2, Number(HOME.heroInterval) || 2.6) * 1000;
  const load = (s) => {
    const im = $('img', s);
    if (im.dataset.src) {
      im.src = im.dataset.src;
      im.removeAttribute('data-src');
    }
    return im.decode ? im.decode().catch(() => {}) : Promise.resolve();
  };
  // Precarga la siguiente foto de cada columna.
  panels.forEach((pn) => pn.slides[1] && load(pn.slides[1]));
  let turn = 0;
  let timer = 0;
  let stopped = false;
  const visible = () => panels.filter((pn) => pn.el.offsetParent !== null && pn.slides.length > 1);
  const step = async () => {
    const list = visible();
    if (!list.length || stopped) return;
    const pn = list[turn % list.length];
    turn += 1;
    const next = (pn.i + 1) % pn.slides.length;
    await load(pn.slides[next]);
    if (stopped) return;
    const cur = pn.slides[pn.i];
    cur.classList.remove('is-on');
    cur.tabIndex = -1;
    cur.setAttribute('aria-hidden', 'true');
    const nx = pn.slides[next];
    nx.classList.add('is-on');
    nx.tabIndex = 0;
    nx.setAttribute('aria-hidden', 'false');
    pn.i = next;
    const after = pn.slides[(next + 1) % pn.slides.length];
    if (after) load(after);
  };
  const run = () => {
    clearInterval(timer);
    if (reduced || stopped) return;
    if (bar) {
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = `heroBar ${every}ms linear infinite`;
    }
    timer = setInterval(() => !document.hidden && step(), every);
  };
  run();
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}

// Portada en celular: una foto a pantalla completa por vez, estilo historias.
function startHeroMobile(root) {
  const box = $('[data-hero-m]', root);
  if (!box || box.offsetParent === null) return () => {};
  const slides = $$('[data-m-slide]', box);
  const data = HOME.hero
    .map((h) => {
      const p = byId(h.id);
      const v = p?.variants[h.variant] || p?.variants[0];
      return p && v ? { p, vi: p.variants.indexOf(v) } : null;
    })
    .filter(Boolean);
  const bar = $('[data-m-bar]', box);
  const card = $('[data-m-card]', box);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const every = Math.max(2, (Number(HOME.heroInterval) || 2.6) + 1.2) * 1000;
  let i = 0;
  let timer = 0;
  let paused = false;
  let stopped = false;
  const load = (k) => {
    const im = $('img', slides[(k + slides.length) % slides.length]);
    if (im?.dataset.src) {
      im.src = im.dataset.src;
      im.removeAttribute('data-src');
    }
  };
  const restartBar = () => {
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = reduced ? 'none' : `heroBar ${every}ms linear forwards`;
    bar.style.animationPlayState = paused ? 'paused' : 'running';
  };
  const show = (k) => {
    k = (k + slides.length) % slides.length;
    load(k);
    load(k + 1);
    slides[i].classList.remove('is-on');
    slides[k].classList.add('is-on');
    i = k;
    const { p, vi } = data[k];
    card.href = `#/producto/${p.id}?color=${vi}`;
    card.classList.remove('is-swap');
    void card.offsetWidth;
    card.classList.add('is-swap');
    $('[data-m-brand]', box).textContent = p.brand;
    $('[data-m-name]', box).textContent = p.name;
    $('[data-m-price]', box).textContent = priceLabel(p);
    $('[data-m-n]', box).textContent = String(k + 1).padStart(2, '0');
    restartBar();
    schedule();
  };
  const schedule = () => {
    clearTimeout(timer);
    if (reduced || paused || stopped) return;
    timer = setTimeout(() => !document.hidden && show(i + 1), every);
  };
  box.addEventListener('click', (e) => {
    const z = e.target.closest('[data-m-step]');
    if (z) show(i + Number(z.dataset.mStep));
  });
  // Deslizar y mantener apretado para pausar.
  let x0 = null;
  let t0 = 0;
  box.addEventListener('touchstart', (e) => {
    if (e.target.closest('a')) return;
    x0 = e.touches[0].clientX;
    t0 = Date.now();
    paused = true;
    clearTimeout(timer);
    bar.style.animationPlayState = 'paused';
  }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const held = Date.now() - t0 > 350;
    x0 = null;
    paused = false;
    if (Math.abs(dx) > 40) {
      e.preventDefault();
      show(i + (dx < 0 ? 1 : -1));
    } else if (held) {
      e.preventDefault();
      bar.style.animationPlayState = 'running';
      schedule();
    } else {
      bar.style.animationPlayState = 'running';
      schedule();
    }
  });
  load(1);
  restartBar();
  schedule();
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

export function mountHome(root) {
  const stopHero = startHero(root);
  const stopHeroM = startHeroMobile(root);
  const rail = $('[data-rail]', root);
  root.querySelectorAll('[data-scroll]').forEach((b) =>
    b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.scroll) * rail.clientWidth * 0.8, behavior: 'smooth' })),
  );
  $('.hero__scroll', root)?.addEventListener('click', (e) => {
    e.preventDefault();
    $('#destacados').scrollIntoView({ behavior: 'smooth' });
  });
  return () => {
    stopHero();
    stopHeroM();
  };
}
