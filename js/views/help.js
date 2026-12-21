import { STORE } from '../config.js';
import { esc, whatsappLink } from '../lib/utils.js';

const STEPS = [
  ['Elegí', 'Entrá a la tienda, filtrá por categoría, marca, talle o precio y abrí la ficha del producto.'],
  ['Armá el pedido', 'Seleccioná color, talle y cantidad, y agregalo al carrito. Podés sumar productos de distintas marcas.'],
  ['Enviá por WhatsApp', 'Desde el carrito tocá “Finalizar por WhatsApp”: se abre el chat con el detalle del pedido ya escrito.'],
  ['Confirmamos', `${STORE.name} te responde con el stock de cada talle, el total, la forma de pago y el envío.`],
];

export function helpView() {
  return `
  <section class="help wrap">
    <header class="shop__head">
      <span class="mono">Ayuda</span>
      <h1 class="display display--xl">Cómo comprar</h1>
    </header>
    <ol class="steps">
      ${STEPS.map(
        ([t, d], i) => `<li data-reveal><span class="steps__n mono">0${i + 1}</span><h2>${esc(t)}</h2><p>${esc(d)}</p></li>`,
      ).join('')}
    </ol>
    <div class="help__cta" data-reveal>
      <p class="display display--md">¿Tenés una consulta antes de comprar?</p>
      <a class="btn btn--light" href="${whatsappLink(`Hola ${STORE.name}! Tengo una consulta.`)}" target="_blank" rel="noopener">Escribinos por WhatsApp</a>
    </div>
  </section>`;
}
