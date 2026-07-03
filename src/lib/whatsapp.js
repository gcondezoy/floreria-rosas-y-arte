import { site, waGreeting } from '../data/site.js'

// Construye un enlace wa.me con un mensaje pre-cargado.
export function waLink(message = waGreeting) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${site.whatsapp}?text=${text}`
}

// Enlace de pedido para un producto concreto del catálogo.
export function waProductLink(product) {
  const message =
    `¡Hola Rosas & Arte! Me interesa este arreglo: ` +
    `"${product.name}"` +
    (product.price ? ` (S/ ${product.price}).` : '.') +
    ` ¿Está disponible?`
  return waLink(message)
}
