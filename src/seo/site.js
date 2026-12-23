// ─────────────────────────────────────────────────────────────────────────────
// Configuración global de SEO. Única fuente de verdad para canonicals, sitemap,
// robots, llms.txt y JSON-LD. Si cambia el dominio, se cambia SOLO aquí.
//
// Va con www porque es la dirección que responde: en Vercel, el dominio sin www
// redirige (308) hacia esta. Un canonical que apunta a una redirección le da a
// Google señales contradictorias.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = 'https://www.ivansantiagoduarte.com'
export const SITE_NAME = 'Iván Santiago Duarte'
export const LOCALE = 'es_CO'
export const LANG = 'es'

// Imagen social por defecto (1200×630). Nombre descriptivo — punto 20.
export const DEFAULT_OG = '/og/ivan-santiago-duarte-marketing-digital-bogota.png'

// Datos de negocio — alimentan el schema de LocalBusiness (punto 22).
export const BUSINESS = {
  name: 'Iván Santiago Duarte — Marketing Digital',
  legalName: 'Iván Santiago Duarte',
  description:
    'Especialista en marketing digital en Bogotá: anuncios con IA, Meta Ads, Google Ads, ' +
    'landing pages y automatizaciones, SEO/SEM, e-commerce, branding y producto digital.',
  email: 'ivansantiagoduarte@outlook.com',
  telephone: '+573165371483',
  whatsapp: 'https://wa.me/573165371483',
  streetAddress: null, // trabajo remoto — sin dirección física pública
  addressLocality: 'Bogotá',
  addressRegion: 'Bogotá D.C.',
  addressCountry: 'CO',
  priceRange: '$$',
  foundingDate: '2016',
  areaServed: ['Bogotá', 'Colombia', 'México', 'España', 'Estados Unidos', 'LATAM'],
  openingHours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }],
  sameAs: [
    'https://www.linkedin.com/in/santiagoduartec',
    'https://www.behance.net/santiagoduartec',
    'https://github.com/SDuarteCorredor',
  ],
}

/**
 * Construye una URL absoluta a partir de una ruta interna.
 * Normaliza a trailing slash para que canonical y sitemap no se desalineen.
 */
export function absUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path
  const clean = `/${String(path).replace(/^\/+|\/+$/g, '')}`
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}/`
}

/**
 * Detecta rutas paginadas (/page/2/, /blog/page/3/…) — punto 25.
 * Estas se sirven con noindex,follow y quedan fuera del sitemap.
 */
export function isPaginated(path = '/') {
  return /(^|\/)page\/\d+\/?$/.test(String(path))
}
