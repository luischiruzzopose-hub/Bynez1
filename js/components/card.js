import { sizesFor } from '../config.js';
import { colorInfo } from '../data/colors.js';
import { hasColors } from '../lib/catalog.js';
import { esc, picture, priceLabel } from '../lib/utils.js';

// Tarjeta de producto reutilizable (grillas, carruseles y relacionados).
export function productCard(p, { eager = false, sizes } = {}) {
  const v = p.variants[0];
  const second = v.images[1] || p.variants[1]?.images[0];
  const showColors = hasColors(p) && p.variants.length > 1;
  const url = `#/producto/${p.id}`;
  const quickSizes = sizesFor(p);

  return `
  <article class="card" data-id="${p.id}">
    <div class="card__media" data-cursor="Ver">
      ${picture(v.images[0], `${p.name} — ${v.color}`, { eager, sizes, cls: 'card__img' })}
      ${second ? picture(second, `${p.name} — vista alternativa`, { sizes, cls: 'card__img card__img--alt' }) : ''}
      <a class="card__link" href="${url}" aria-label="${esc(p.name)}"></a>
      <span class="card__brand">${esc(p.brand)}</span>
      <div class="quick" aria-label="Agregar rápido">
        <div class="quick__head"><span>Agregar</span><span>${quickSizes.length > 1 ? 'Elegí talle' : 'Talle único'}</span></div>
        <div class="quick__sizes">
          ${quickSizes
            .map((s) => `<button type="button" class="quick__size" data-quick="${p.id}" data-size="${esc(s)}">${esc(s)}</button>`)
            .join('')}
        </div>
      </div>
    </div>
    <div class="card__info">
      <a class="card__name" href="${url}">${esc(p.name)}</a>
      <span class="card__price ${p.price == null ? 'is-ask' : ''}">${priceLabel(p)}</span>
      ${
        showColors
          ? `<div class="card__colors">
              <div class="dots">${p.variants
                .slice(0, 6)
                .map((x) => `<span class="dot" style="--c:${colorInfo(x.color)?.hex || '#777'}" title="${esc(x.color)}"></span>`)
                .join('')}</div>
              <span>${p.variants.length} colores</span>
            </div>`
          : ''
      }
    </div>
  </article>`;
}
