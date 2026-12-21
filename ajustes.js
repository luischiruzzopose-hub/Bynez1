// AJUSTES DE BYNEZ CONCEPT — editá, guardá y recargá la página.
window.BYNEZ_AJUSTES = {
  // Número de WhatsApp que recibe los pedidos (con 598 adelante, sin el 0 inicial).
  whatsapp: "59899366787",

  // Usuario de Instagram sin "@". Si queda vacío, no se muestra.
  instagram: "",

  // Desde este monto (en pesos) el envío es gratis. Poné 0 para desactivarlo.
  envioGratisDesde: 3000,

  // Formas de entrega que aparecen en el carrito.
  // costo: lo que se cobra de envío. pideDireccion: pide dirección al cliente.
  entrega: [
    {
      id: "retiro",
      nombre: "Retiro en tienda",
      detalle: "Sin costo. Coordinamos día y hora por WhatsApp.",
      costo: 0,
      pideDireccion: false,
    },
    {
      id: "montevideo",
      nombre: "Envío en Montevideo",
      detalle: "Llega en 3 días.",
      costo: 200,
      pideDireccion: true,
    },
    {
      id: "interior",
      nombre: "Envío al interior por DAC",
      detalle: "Llega en 8 días.",
      costo: 400,
      pideDireccion: true,
      pideDepartamento: true,
    },
  ],
};
