// ============================================================================
//  DATOS DEL NEGOCIO  ·  Florería Rosas & Arte
//  Reemplaza los valores marcados como PLACEHOLDER por los datos reales.
// ============================================================================

export const site = {
  name: 'Rosas & Arte',
  legalName: 'Florería Rosas & Arte',
  tagline: 'Florería',
  city: 'Lima, Perú',

  // --- Contacto (PLACEHOLDER) ---
  whatsapp: '51999888777', // formato internacional sin "+" ni espacios (para wa.me)
  whatsappDisplay: '+51 999 888 777',
  phone: '+51 999 888 777',
  email: 'hola@rosasyarte.pe',
  address: 'Av. Las Flores 456, Lima',
  addressDetail: 'Lima, Perú',

  // Enlace de Google Maps a embeber (PLACEHOLDER: apunta al centro de Lima).
  mapEmbed:
    'https://www.google.com/maps?q=Lima%2C%20Per%C3%BA&z=13&output=embed',

  hours: [
    { day: 'Lunes a viernes', time: '9:00 a. m. - 8:00 p. m.' },
    { day: 'Sábados', time: '9:00 a. m. - 8:00 p. m.' },
    { day: 'Domingos', time: '9:00 a. m. - 2:00 p. m.' },
  ],

  // --- Redes (PLACEHOLDER) ---
  social: {
    instagram: 'https://instagram.com/rosasyarte',
    instagramHandle: '@rosasyarte',
    facebook: 'https://facebook.com/rosasyarte',
    tiktok: 'https://tiktok.com/@rosasyarte',
  },
}

// Mensaje base para los enlaces de WhatsApp.
export const waGreeting =
  '¡Hola Rosas & Arte! Vi su página web y me gustaría hacer un pedido.'
