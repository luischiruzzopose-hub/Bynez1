# Bynez Concept — tienda online

Sitio estático (HTML, CSS y JavaScript). No necesita base de datos ni que se instale nada.

## Abrir la tienda

Hacé doble clic en `index.html`. Funciona directo en el navegador, sin instalar nada.

## Publicarla

- **Netlify**: arrastrá esta carpeta a app.netlify.com/drop.
- **Vercel**: subí la carpeta y elegí "Other" como framework. No tiene comando de build.
- También funciona en cualquier hosting de archivos estáticos.

## Lo que vas a editar (archivos en la carpeta principal)

**`ajustes.js`**: tu número de WhatsApp (con código de país, ej. `"59899123456"`) y tu Instagram.

**`productos.js`**: el catálogo completo. Para poner o cambiar un precio, editá `"price"`: `null` muestra "Consultar precio". Guardá el archivo y recargá la página.

```js
{
  "id": "remera-boxy-now",
  "brand": "N+",
  "name": "Remera Boxy Now",
  "cat": "remeras",          // remeras, musculosas, camisas, buzos, jeans, pantalones, bermudas, bano, gorras
  "gender": "hombre",        // hombre | mujer | ninos | unisex
  "price": 990,
  "codes": ["27110620"],
  "variants": [ { "color": "Negro", "images": ["fotos-02/remera-boxy-now-1", "..."] } ]
}
```

Las fotos están repartidas en las carpetas `assets/fotos-01` a `assets/fotos-16` (menos de 100 archivos cada una), cada foto en dos tamaños: `nombre.webp` y `nombre-s.webp`.

## Cambios de diseño o de talles (avanzado)

El código fuente está en `assets/js` (talles en `config.js`, colores en `data/colors.js`). La página usa `assets/js/tienda.min.js`, que se genera a partir de esos archivos. Si los cambiás, regeneralo con:

```bash
npx esbuild assets/js/app.js --bundle --format=iife --minify --outfile=assets/js/tienda.min.js
```

## Estructura

```
ajustes.js                  WhatsApp e Instagram
productos.js                catálogo y precios
index.html                  estructura base, SEO y paneles (carrito, filtros, menú, búsqueda)
assets/css/styles.css       todo el diseño
assets/fonts/               tipografías (Archivo, Instrument Serif, JetBrains Mono)
assets/js/tienda.min.js     código que usa la página (generado)
assets/js/app.js            rutas y arranque
assets/js/config.js         configuración editable
assets/js/data/             productos y colores
assets/js/lib/              catálogo (búsqueda y filtros), carrito, utilidades
assets/js/components/       tarjeta de producto, carrito, búsqueda, paneles, animaciones
assets/js/views/            portada, tienda, ficha de producto, cómo comprar
```

## Cómo funciona la compra

El carrito se guarda en el navegador del cliente. Al tocar "Finalizar por WhatsApp" se abre el chat con el pedido ya escrito: producto, marca, color, talle, cantidad y subtotal. El pago y el envío se coordinan ahí.
