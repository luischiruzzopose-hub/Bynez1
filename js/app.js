import { STORE, CATEGORIES, BRANDS, sizesFor } from './config.js';
import { byId, categoryLabel, brandFromSlug, brandSlug } from './lib/catalog.js';
import { cart } from './lib/store.js';
import { $, $$, whatsappLink } from './lib/utils.js';
import { initPanels, openPanel, closeAll } from './components/panels.js';
import { initCart, openCart } from './components/cartDrawer.js';
import { initSearch, openSearch } from './components/search.js';
import { initCursor, initHeader, intro, reveal, toast } from './components/fx.js';
import { homeView, mountHome } from './views/home.js';
import { shopView, mountShop } from './views/shop.js';
import { productView, mountProduct } from './views/product.js';
import { helpView } from './views/help.js';

const main = $('#main');
const metaDesc = $('meta[name="description"]');
const DEFAULT_DESC = metaDesc.content;

function parse() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const [name = '', arg = ''] = path.split('/');
  return { route: { name: name || 'home', arg: decodeURIComponent(arg) }, params: new URLSearchParams(qs) };
}

function setMeta(title, desc = DEFAULT_DESC) {
  document.title = title ? `${title} — ${STORE.name}` : `${STORE.name} — ${STORE.tagline}`;
  metaDesc.content = desc;
}

function render() {
  // Cualquier dirección que no sea una ruta conocida vuelve a la portada.
  if (location.hash && !location.hash.startsWith('#/')) history.replaceState(null, '', '#/');
  const { route, params } = parse();
  closeAll();
  let html;
  let mount = () => reveal(main);
  document.body.className = document.body.className.replace(/\broute-\S+/g, '').trim();
  document.body.classList.add(`route-${route.name}`);

  switch (route.name) {
    case 'home':
      html = homeView();
      mount = () => (mountHome(main), reveal(main));
      setMeta('');
      break;
    case 'tienda':
    case 'categoria':
    case 'marca': {
      if (route.name === 'categoria' && !CATEGORIES.some((c) => c.id === route.arg)) return (location.hash = '#/tienda');
      if (route.name === 'marca' && !brandFromSlug(route.arg)) return (location.hash = '#/tienda');
      html = shopView(route, params);
      mount = () => mountShop(main, route, params);
      const t = route.name === 'categoria' ? categoryLabel(route.arg) : route.name === 'marca' ? brandFromSlug(route.arg) : 'Tienda';
      setMeta(t, `${t} en ${STORE.name}: ${BRANDS.join(', ')}. Elegí tu talle y pedí por WhatsApp.`);
      break;
    }
    case 'producto': {
      const p = byId(route.arg);
      html = p && productView(route.arg, params);
      if (!html) return (location.hash = '#/tienda');
      mount = () => mountProduct(main);
      setMeta(`${p.name} · ${p.brand}`, `${p.name} de ${p.brand}${p.price != null ? ` a $${p.price}` : ''}. ${categoryLabel(p.cat)} en ${STORE.name}.`);
      break;
    }
    case 'como-comprar':
      html = helpView();
      setMeta('Cómo comprar');
      break;
    default:
      location.hash = '#/';
      return;
  }

  main.classList.remove('is-in');
  main.innerHTML = html;
  scrollTo({ top: 0, behavior: 'instant' });
  $('.header').classList.toggle('is-solid', route.name !== 'home' || scrollY > 40);
  mount();
  requestAnimationFrame(() => main.classList.add('is-in'));
}

// Agregado rápido desde las tarjetas (talle sobre la foto).
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-quick]');
  if (q) {
    e.preventDefault();
    const p = byId(q.dataset.quick);
    cart.add({ id: p.id, color: p.variants[0].color, size: q.dataset.size, qty: 1 });
    toast(`${p.name} · Talle ${q.dataset.size} agregado`);
    return;
  }
  if (e.target.closest('[data-open-cart]')) openCart();
  if (e.target.closest('[data-open-search]')) openSearch();
  if (e.target.closest('[data-open-menu]')) openPanel($('#menu'));
  if (e.target.closest('#menu a')) closeAll();
});

function buildChrome() {
  // Menú móvil y footer se generan desde la configuración.
  $('#menu .menu__cats').innerHTML = [
    `<a href="#/tienda">Toda la tienda</a>`,
    ...CATEGORIES.map((c) => `<a href="#/categoria/${c.id}">${c.label}</a>`),
  ].join('');
  $('#menu .menu__brands').innerHTML = BRANDS.map((b) => `<a href="#/marca/${brandSlug(b)}">${b}</a>`).join('');
  $('[data-foot-cats]').innerHTML = CATEGORIES.map((c) => `<li><a href="#/categoria/${c.id}">${c.label}</a></li>`).join('');
  $('[data-foot-brands]').innerHTML = BRANDS.map((b) => `<li><a href="#/marca/${brandSlug(b)}">${b}</a></li>`).join('');
  const hello = whatsappLink(`Hola ${STORE.name}! Tengo una consulta.`);
  $$('[data-wa-general]').forEach((a) => (a.href = hello));
  if (STORE.whatsapp) $$('[data-wa-number]').forEach((el) => (el.textContent = `+${STORE.whatsapp}`));
  const ig = $('[data-instagram]');
  if (STORE.instagram) {
    ig.href = `https://www.instagram.com/${STORE.instagram}`;
    ig.textContent = `@${STORE.instagram}`;
  } else ig.closest('li').remove();
  $('[data-year]').textContent = new Date().getFullYear();
}

buildChrome();
initPanels();
initCart();
initSearch();
initHeader();
initCursor();
intro();
addEventListener('hashchange', render);
render();

export { sizesFor };
