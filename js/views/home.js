import { HOME, CATEGORIES, BRANDS } from '../config.js';
import { PRODUCTS, byId, countBy, brandSlug } from '../lib/catalog.js';
import { productCard } from '../components/card.js';
import { esc, picture, priceLabel, pad2, $ } from '../lib/utils.js';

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
  const hero = HOME.hero.map((h) => ({ p: byId(h.id), v: byId(h.id).variants[h.variant] }));
  const featured = HOME.featured.map(byId).filter(Boolean);
  const ed = byId(HOME.editorial.id);
  const edV = ed.variants[HOME.editorial.variant];
  const cw = byId(HOME.colorway);
  const details = PRODUCTS.filter((p) => p.cat === HOME.details && p.price != null);
  const brandsCount = BRANDS.length;

  return `
  <section class="hero" aria-label="Portada">
    <div class="hero__grid">
      ${hero
        .map(
          ({ p, v }, i) => `<figure class="hero__panel" style="--i:${i}">
            ${picture(v.images[0], `${p.name} — ${v.color}`, { eager: true, sizes: '(max-width: 760px) 100vw, 34vw' })}
          </figure>`,
        )
        .join('')}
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

export function mountHome(root) {
  const rail = $('[data-rail]', root);
  root.querySelectorAll('[data-scroll]').forEach((b) =>
    b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.scroll) * rail.clientWidth * 0.8, behavior: 'smooth' })),
  );
  $('.hero__scroll', root)?.addEventListener('click', (e) => {
    e.preventDefault();
    $('#destacados').scrollIntoView({ behavior: 'smooth' });
  });
}
