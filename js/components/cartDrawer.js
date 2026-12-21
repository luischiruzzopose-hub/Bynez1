import { STORE } from '../config.js';
import { byId } from '../lib/catalog.js';
import { cart } from '../lib/store.js';
import { $, esc, formatPrice, img, whatsappLink } from '../lib/utils.js';
import { openPanel, closePanel } from './panels.js';

const drawer = () => $('#cart');

export function orderMessage(items) {
  const lines = items.map((i) => {
    const p = byId(i.id);
    const price = p.price == null ? 'precio a confirmar' : formatPrice(p.price * i.qty);
    const color = i.color === 'Único' ? '' : `${i.color} / `;
    return `• ${i.qty} × ${p.name} (${p.brand}) — ${color}Talle ${i.size} — ${price}`;
  });
  const { subtotal, pending } = cart.totals();
  let total = `Subtotal: ${formatPrice(subtotal)}`;
  if (pending) total += ` + ${pending} artículo${pending > 1 ? 's' : ''} con precio a confirmar`;
  return `Hola ${STORE.name}! Quiero hacer este pedido:\n\n${lines.join('\n')}\n\n${total}`;
}

function render() {
  const el = drawer();
  const items = cart.items;
  $('[data-cart-count]', el).textContent = cart.count();
  const body = $('.cart__body', el);
  const foot = $('.cart__foot', el);

  if (!items.length) {
    body.innerHTML = `
      <div class="cart__empty">
        <p class="cart__empty-title">Tu carrito está vacío</p>
        <p>Elegí un talle, agregalo acá y terminá tu pedido por WhatsApp.</p>
        <a href="#/tienda" class="btn btn--light" data-close>Ir a la tienda</a>
      </div>`;
    foot.hidden = true;
    return;
  }

  body.innerHTML = `<ul class="cart__list">${items
    .map((i) => {
      const p = byId(i.id);
      const v = p.variants.find((x) => x.color === i.color) || p.variants[0];
      const k = cart.keyOf(i);
      return `
      <li class="line">
        <a href="#/producto/${p.id}" class="line__img" data-close><img src="${img(v.images[0], 's')}" alt="${esc(p.name)}" width="480" height="640" loading="lazy"></a>
        <div class="line__info">
          <div class="line__top">
            <a href="#/producto/${p.id}" class="line__name" data-close>${esc(p.name)}</a>
            <button type="button" class="line__remove" data-remove="${esc(k)}" aria-label="Quitar ${esc(p.name)} del carrito">Quitar</button>
          </div>
          <p class="line__meta">${esc(p.brand)}${i.color !== 'Único' ? ` · ${esc(i.color)}` : ''} · Talle ${esc(i.size)}</p>
          <div class="line__bottom">
            <div class="qty qty--sm">
              <button type="button" data-qty="${esc(k)}" data-step="-1" aria-label="Restar una unidad">−</button>
              <span aria-live="polite">${i.qty}</span>
              <button type="button" data-qty="${esc(k)}" data-step="1" aria-label="Sumar una unidad">+</button>
            </div>
            <span class="line__price">${p.price == null ? 'A confirmar' : formatPrice(p.price * i.qty)}</span>
          </div>
        </div>
      </li>`;
    })
    .join('')}</ul>`;

  const { subtotal, pending } = cart.totals();
  foot.hidden = false;
  $('[data-subtotal]', foot).textContent = formatPrice(subtotal);
  const note = $('[data-pending]', foot);
  note.hidden = !pending;
  note.textContent = pending
    ? `${pending} artículo${pending > 1 ? 's' : ''} con precio a confirmar por WhatsApp.`
    : '';
}

export function initCart() {
  const el = drawer();
  render();
  cart.subscribe(() => {
    render();
    document.querySelectorAll('[data-cart-badge]').forEach((b) => {
      const n = cart.count();
      b.textContent = n;
      b.hidden = !n;
    });
  });
  document.querySelectorAll('[data-cart-badge]').forEach((b) => {
    b.textContent = cart.count();
    b.hidden = !cart.count();
  });

  el.addEventListener('click', (e) => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.remove) cart.remove(t.dataset.remove);
    if (t.dataset.qty) {
      const it = cart.items.find((i) => cart.keyOf(i) === t.dataset.qty);
      if (it) cart.setQty(t.dataset.qty, it.qty + Number(t.dataset.step));
    }
    if (t.hasAttribute('data-checkout')) {
      e.preventDefault();
      window.open(whatsappLink(orderMessage(cart.items)), '_blank', 'noopener');
    }
    if (t.hasAttribute('data-clear')) cart.clear();
    if (t.hasAttribute('data-close')) closePanel(el);
  });
}

export const openCart = () => openPanel(drawer());
