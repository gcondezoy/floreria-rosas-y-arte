// ============================================================================
//  CATÁLOGO  ·  Florería Rosas & Arte
//  Datos de ejemplo. Reemplaza nombres, precios y fotos por los reales.
//  Las fotos son placeholders de Unsplash; sube las tuyas a /public y cambia
//  la propiedad "img" por, por ejemplo, "/productos/amor-eterno.jpg".
// ============================================================================

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'ramos', label: 'Ramos' },
  { id: 'rosas', label: 'Cajas de rosas' },
  { id: 'arreglos', label: 'Arreglos' },
  { id: 'plantas', label: 'Plantas' },
]

export const products = [
  {
    id: 'amor-eterno',
    name: 'Amor Eterno',
    category: 'ramos',
    price: 149,
    blurb: 'Ramo de 24 rosas rojas frescas, envueltas a mano en papel de seda.',
    tags: ['Amor', 'Aniversario'],
    img: img('1457089328109-e5d9bd499191'),
    badge: 'Más vendido',
  },
  {
    id: 'primavera',
    name: 'Primavera',
    category: 'ramos',
    price: 119,
    blurb: 'Mezcla de flores de estación en tonos vivos, distinta cada semana.',
    tags: ['Cumpleaños', 'Solo porque sí'],
    img: img('1490750967868-88aa4486c946'),
  },
  {
    id: 'rojo-pasion',
    name: 'Rojo Pasión',
    category: 'rosas',
    price: 179,
    blurb: 'Caja premium con rosas rojas seleccionadas una por una.',
    tags: ['Amor', 'Aniversario'],
    img: img('1533616688419-b7a585564566'),
    badge: 'Premium',
  },
  {
    id: 'brisa-pastel',
    name: 'Brisa Pastel',
    category: 'ramos',
    price: 99,
    blurb: 'Ramo en tonos suaves y románticos, delicado como una mañana de primavera.',
    tags: ['Cumpleaños', 'Solo porque sí'],
    img: img('1520763185298-1b434c919102'),
  },
  {
    id: 'elegancia-blanca',
    name: 'Elegancia Blanca',
    category: 'arreglos',
    price: 169,
    blurb: 'Arreglo sobrio de rosas y flores blancas con follaje fresco.',
    tags: ['Bodas', 'Elegante'],
    img: img('1487070183336-b863922373d4'),
  },
  {
    id: 'ternura',
    name: 'Ternura',
    category: 'ramos',
    price: 109,
    blurb: 'Ramo delicado y romántico en tonos rosados, ideal para sorprender.',
    tags: ['Amor', 'Nacimiento'],
    img: img('1596438459194-f275f413d6ff'),
  },
  {
    id: 'corazon-de-rosas',
    name: 'Corazón de Rosas',
    category: 'rosas',
    price: 199,
    blurb: 'Caja repleta de rosas, para decir "te amo" sin necesidad de palabras.',
    tags: ['Amor', 'San Valentín'],
    img: img('1563241527-3004b7be0ffd'),
    badge: 'Nuevo',
  },
  {
    id: 'jardin-de-peonias',
    name: 'Jardín de Peonías',
    category: 'arreglos',
    price: 189,
    blurb: 'Peonías de temporada en un arreglo abundante y lleno de textura.',
    tags: ['Elegante', 'Solo porque sí'],
    img: img('1526047932273-341f2a7631f9'),
  },
  {
    id: 'aniversario',
    name: 'Aniversario',
    category: 'ramos',
    price: 139,
    blurb: 'Lirios y flores rosadas premium con follaje fino, para celebrar el amor.',
    tags: ['Aniversario', 'Amor'],
    img: img('1502977249166-824b3a8a4d6d'),
  },
  {
    id: 'orquidea-phalaenopsis',
    name: 'Orquídea Phalaenopsis',
    category: 'plantas',
    price: 159,
    blurb: 'Planta viva en maceta decorativa, un regalo que dura muchos meses.',
    tags: ['Regalo', 'Hogar'],
    img: img('1518895949257-7621c3c786d7'),
  },
  {
    id: 'homenaje',
    name: 'Homenaje',
    category: 'arreglos',
    price: 219,
    blurb: 'Arreglo blanco y sobrio para acompañar en momentos de despedida.',
    tags: ['Condolencias'],
    img: img('1606041008023-472dfb5e530f'),
  },
  {
    id: 'cumpleanos-feliz',
    name: 'Cumpleaños Feliz',
    category: 'ramos',
    price: 129,
    blurb: 'Ramo multicolor y festivo, perfecto para acompañar la torta.',
    tags: ['Cumpleaños'],
    img: img('1508610048659-a06b669e3321'),
  },
]

// Ocasiones destacadas para la portada.
export const occasions = [
  {
    id: 'amor',
    title: 'Amor y romance',
    text: 'Rosas y ramos para decir lo que sientes.',
    img: img('1500534623283-312aade485b7', 800),
  },
  {
    id: 'cumpleanos',
    title: 'Cumpleaños',
    text: 'Colores alegres para celebrar su día.',
    img: img('1519378058457-4c29a0a2efac', 800),
  },
  {
    id: 'aniversarios',
    title: 'Aniversarios',
    text: 'Detalles elegantes para fechas que importan.',
    img: img('1561181286-d3fee7d55364', 800),
  },
  {
    id: 'condolencias',
    title: 'Condolencias',
    text: 'Arreglos sobrios para acompañar con respeto.',
    img: img('1563241527-3004b7be0ffd', 800),
  },
]
