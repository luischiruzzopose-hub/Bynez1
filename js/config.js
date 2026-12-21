// Configuración general de la tienda.
// Editá estos valores para adaptar la web sin tocar el resto del código.

export const STORE = {
  name: 'Bynez Concept',
  shortName: 'Bynez',
  tagline: 'Tienda multimarca de ropa urbana',
  country: 'Uruguay',
  // Número de WhatsApp con código de país y sin "+" ni espacios. Ej: 59899123456
  // Si queda vacío, WhatsApp abre el mensaje para elegir el contacto.
  // Se edita en /ajustes.js
  whatsapp: (window.BYNEZ_AJUSTES?.whatsapp || '').replace(/\D/g, ''),
  instagram: (window.BYNEZ_AJUSTES?.instagram || '').replace(/^@/, ''),
  locale: 'es-UY',
  currency: 'UYU',
};

export const CATEGORIES = [
  { id: 'remeras', label: 'Remeras' },
  { id: 'musculosas', label: 'Musculosas' },
  { id: 'camisas', label: 'Camisas y chalecos' },
  { id: 'buzos', label: 'Buzos y camperas' },
  { id: 'jeans', label: 'Jeans' },
  { id: 'pantalones', label: 'Pantalones' },
  { id: 'bermudas', label: 'Bermudas y shorts' },
  { id: 'bano', label: 'Trajes de baño' },
  { id: 'gorras', label: 'Gorras' },
];

export const GENDERS = [
  { id: 'hombre', label: 'Hombre' },
  { id: 'mujer', label: 'Mujer' },
  { id: 'ninos', label: 'Niños' },
];

export const BRANDS = ['Bynez', 'Quiksilver', 'Roxy', 'DC Shoes', 'N+', 'Kristobelga'];

export const PRICE_RANGES = [
  { id: 'r1', label: 'Hasta $1.000', min: 0, max: 999 },
  { id: 'r2', label: '$1.000 – $1.999', min: 1000, max: 1999 },
  { id: 'r3', label: '$2.000 – $2.499', min: 2000, max: 2499 },
  { id: 'r4', label: '$2.500 o más', min: 2500, max: Infinity },
];

// Talles que se ofrecen según el tipo de prenda. Ajustalos a tu stock real.
export function sizesFor(product) {
  if (product.cat === 'gorras') return ['Único'];
  if (product.gender === 'ninos') return ['8', '10', '12', '14', '16'];
  if (product.cat === 'jeans') return ['36', '38', '40', '42', '44', '46'];
  if (product.gender === 'mujer') return ['XS', 'S', 'M', 'L', 'XL'];
  return ['S', 'M', 'L', 'XL', 'XXL'];
}

// Productos y fotos que se destacan en la portada (id de producto).
export const HOME = {
  hero: [
    { id: 'buzo-con-capucha-chrome-world', variant: 1, image: 0 },
    { id: 'jean-carpintero-chareart', variant: 0, image: 0 },
    { id: 'buzo-tipo-polo-oxxo', variant: 0, image: 0 },
  ],
  featured: [
    'buzo-con-capucha-snow-star', 'jean-camouflage', 'remera-oversize-logo', 'remera-boxy-now',
    'malla-enteriza-sunchasers', 'buzo-con-capucha-y-cierre-paradise', 'camisa-manga-larga-faro', 'bermuda-cargo-manu',
  ],
  editorial: { id: 'pantalon-suelto-arenas', variant: 1 },
  colorway: 'remera-boxy-now',
  details: 'gorras',
};
