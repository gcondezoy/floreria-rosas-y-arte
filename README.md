# Florería Rosas & Arte

Sitio web de la **Florería Rosas & Arte** (Lima, Perú). Web multipágina en
React + Vite con diseño editorial elegante, catálogo de productos y pedidos por
WhatsApp. Paleta tomada del logo: rojo rosa + verde hoja sobre marfil.

## Páginas

- **Inicio** (`/`): hero, ocasiones, favoritos, banda editorial, proceso,
  testimonios y llamada a la acción.
- **Catálogo** (`/catalogo`): grilla de productos con filtro por categoría.
- **Nosotros** (`/nosotros`): historia, valores y compromiso.
- **Contacto** (`/contacto`): formulario que abre WhatsApp con el mensaje ya
  cargado, datos de contacto, horario y mapa.

## Tecnología

- React 19 + Vite
- React Router (multipágina)
- Tipografías self-hosted (Cormorant Garamond + Jost) vía `@fontsource`
- Íconos: `@phosphor-icons/react`
- CSS propio con tokens de diseño (sin frameworks)

## Comandos

```bash
npm install     # instalar dependencias
npm run dev     # servidor de desarrollo
npm run build   # build de producción (carpeta dist/)
npm run preview # previsualizar la build
```

## Qué reemplazar antes de publicar (placeholders)

Todo lo editable está centralizado para que sea fácil de cambiar:

- **`src/data/site.js`** — nombre, WhatsApp, teléfono, correo, dirección,
  horario, redes sociales y el enlace del mapa de Google.
- **`src/data/products.js`** — productos del catálogo (nombre, precio,
  descripción, categoría) y las ocasiones de la portada.
- **Fotos** — actualmente son placeholders de Unsplash. Sube las fotos reales a
  `public/` (por ejemplo `public/productos/amor-eterno.jpg`) y cambia la
  propiedad `img` de cada producto por esa ruta.
- **Logo** — la marca de la nav es tipográfica más un ícono SVG (`favicon.svg` /
  `src/components/Logo.jsx`). Si quieres usar el logo original en PNG, colócalo
  en `public/` y reemplaza el componente `Logo`.

## Notas

- El número de WhatsApp va en formato internacional sin `+` ni espacios
  (ej. `51999888777`) en `site.whatsapp`.
- Para el mapa real, entra a Google Maps, busca la dirección, elige
  "Compartir" → "Insertar un mapa" y pega la URL del iframe en `site.mapEmbed`.
