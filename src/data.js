// Contenido del portafolio — todo viene del perfil de Iván Santiago Duarte.
// Editá libremente aquí: el sitio se actualiza solo.

export const profile = {
  name: 'Iván Santiago Duarte',
  short: 'Santiago Duarte',
  role: 'Especialista en Marketing Digital',
  location: 'Bogotá, Colombia',
  email: 'ivansantiagoduarte@outlook.com',
  whatsapp: '+57 316 537 1483',
  whatsappLink: 'https://wa.me/573165371483',
  linkedin: 'https://www.linkedin.com/in/santiagoduartec',
  behance: 'https://www.behance.net/santiagoduartec',
  github: 'https://github.com/SDuarteCorredor',
}

export const stats = [
  { value: '+278%', metric: 'en ventas', client: 'Bio Laboratorios', note: 'Rediseño de marca · e-commerce · SEO/SEM', slug: 'bio-laboratorios' },
  { value: '+120%', metric: 'en ventas', client: 'Nona Gastrobar', note: 'Apertura · +30 piezas · contenido', slug: 'nona-gastro-bar' },
  { value: '24+', metric: 'marcas posicionadas', client: null, note: 'Nacionales e internacionales' },
  { value: '+6', metric: 'años en el oficio', client: null, note: 'De diseñador a producto con IA' },
]

// Palabras para el marquee
export const ticker = [
  'Google Ads', 'Meta Ads', 'SEO / SEM', 'E-commerce', 'Branding',
  'GA4', 'Looker Studio', 'WooCommerce', 'Shopify', 'Diseño',
  'Producto con IA', 'Automatización', 'Funnels',
]

export const services = [
  {
    n: '01',
    title: 'Estrategia de marketing digital',
    slug: null,
    desc: 'Planeo el camino completo: posicionamiento, embudos de conversión y un plan que conecta cada peso invertido con un resultado de negocio.',
    tags: ['Estrategia', 'Funnels', 'Branding'],
  },
  {
    n: '02',
    title: 'Publicidad que rinde — Google & Meta Ads',
    slug: 'google-ads',
    desc: 'Campañas PPC optimizadas a métricas reales (CTR, CPA, ROI). Menos gasto desperdiciado, más ventas medibles.',
    tags: ['Google Ads', 'Meta Ads', 'Remarketing'],
  },
  {
    n: '03',
    title: 'Anuncios con IA para Meta',
    slug: 'anuncios-ia',
    desc: 'Conceptos, hooks, imágenes, video y copy para probar más ideas sin organizar una producción por cada una.',
    tags: ['Piezas', 'Hooks', 'Copy'],
  },
  {
    n: '04',
    title: 'Landing pages y automatización',
    slug: 'landing-pages',
    desc: 'Una página con un solo objetivo, conectada a WhatsApp, formularios y CRM para que ningún contacto se pierda.',
    tags: ['Landing', 'WhatsApp', 'n8n'],
  },
  {
    n: '05',
    title: 'SEO / SEM',
    slug: 'seo-sem',
    desc: 'Que te encuentren cuando importa. Posicionamiento orgánico y de pago para ganar visibilidad sostenible.',
    tags: ['SEO', 'SEM', 'Contenido'],
  },
  {
    n: '06',
    title: 'E-commerce',
    slug: 'ecommerce',
    desc: 'Tiendas online que venden, en WooCommerce y Shopify. Desde el lanzamiento hasta la optimización continua.',
    tags: ['WooCommerce', 'Shopify', 'CRO'],
  },
  {
    n: '07',
    title: 'Branding & Diseño',
    slug: 'branding',
    desc: 'Identidad visual con criterio: +6 años como diseñador gráfico aplicados a marcas que se recuerdan.',
    tags: ['Identidad', 'Piezas', 'Adobe Suite'],
  },
  {
    n: '08',
    title: 'Producto digital con IA',
    slug: 'producto-ia',
    desc: 'Construyo productos reales con inteligencia artificial — del concepto al deploy. No solo lo imagino: lo llevo a producción.',
    tags: ['IA', 'React', 'Producto'],
  },
]

// Cada caso puede llevar arte propio. Sin estos campos, CaseCover dibuja una
// escena generativa derivada del slug — nunca queda un hueco vacío.
//
//   hook:     'una línea'              gancho corto para la tarjeta. `desc` sigue
//                                      existiendo y se usa donde hay espacio;
//                                      la tarjeta prefiere `hook` porque ahí
//                                      manda la imagen, no el párrafo.
//   accent:   '#FF6B35'                color propio del caso. Tiñe la escena
//                                      generativa, el borde en hover y las
//                                      etiquetas de la tarjeta. Es lo que hace
//                                      que la grilla se lea como proyectos
//                                      distintos y no como ocho iguales.
//   cover:    '/img/casos/lumi.webp'   imagen de portada (16/10 en las tarjetas
//                                      normales, 4/3 en la destacada)
//   coverAlt: 'texto alternativo'      opcional; si falta se arma con título y tipo
//   coverRatio: 'aspect-[3/4]'         proporción del slot, si el arte no es 16/10
//   coverFit: 'contain'                no recortar; el arte se centra sobre el
//                                      fondo oscuro de la tarjeta. Úsalo cuando
//                                      la pieza no coincide con la proporción.
//   video:    '/video/lumi.mp4'        bucle mudo; tiene prioridad sobre cover
//   poster:   '/img/casos/lumi.webp'   primer fotograma mientras carga el video
//
// Los archivos van en public/ y se referencian con ruta absoluta. Conviene
// pasar las imágenes por `npm run images` para generar webp/avif.
export const work = [
  {
    title: 'Lumi',
    slug: 'lumi',
    hook: 'Conversa, registra cómo te sientes y cuídate con misiones cortas.',
    kind: 'Producto propio · IA',
    year: '2026',
    desc: 'App de bienestar emocional con IA, hecha en Colombia: conversas con una criatura que te escucha, registras cómo te sientes y avanzas con misiones cortas.',
    metric: 'En línea',
    featured: true,
    accent: '#FF6B35',
    cover: '/casos/lumi/lumi-mockup-chat.webp',
    coverAlt: 'Dos manos sostienen un iPhone con el chat de Lumi en modo claro: Lumi propone un ejercicio corto de respiración, sobre fondo oscuro con un brillo naranja y rosa.',
    link: 'https://www.lumimentalapp.com/',
    cta: 'Ver Lumi en vivo',
  },
  {
    title: 'OASIS',
    slug: 'oasis',
    hook: 'Identidad de marca de un colectivo: logotipo modular, isologo y manual.',
    accent: '#B4BEC8',
    cover: '/casos/oasis/oasis-render-computador-retro.webp',
    coverAlt: 'Computador retro en 3D con la firma de OASIS en pantalla, sobre fondo gris.',
    kind: 'Branding · Motion · 3D',
    year: '2026',
    desc: 'Identidad del colectivo OASIS: logotipo sobre retícula, isologo con hojas en espiral áurea, manual de marca, animaciones y mockups 3D.',
    metric: 'Sistema de marca completo',
    link: 'https://www.behance.net/gallery/259216679/oasis-Brand-Identity',
    cta: 'Ver en Behance',
  },
  {
    title: 'BIMO Academy',
    slug: 'bimo-academy',
    hook: 'Mi academia en línea: 17 cursos de código, IA, marketing y diseño con práctica que se corrige sola.',
    accent: '#1B3CFF',
    cover: '/bimo/bimo-mockup-portatil.webp',
    coverAlt: 'Manos escribiendo en un portátil con el inicio de BIMO Academy en pantalla y Nova, su asistente, sonriendo. Al lado, un cuaderno, libros y una taza sobre un escritorio oscuro con luz azul.',
    kind: 'Producto propio · EdTech',
    year: '2026',
    desc: 'Academia en línea con SQL y terminal de práctica en el navegador, Python en tu computador, repaso con cards, certificados verificables y Nova, una asistente que responde sin IA ni conexión.',
    metric: '17 cursos publicados',
    link: 'https://bimo.ivansantiagoduarte.com/?utm_source=portafolio&utm_medium=web&utm_campaign=tarjeta-caso',
    cta: 'Entrar a BIMO Academy',
  },
  {
    title: 'Asignar',
    slug: 'asignar',
    hook: 'Estrategia de campañas y funnels. Caso abierto.',
    accent: '#00D4FF',
    cover: '/img/casos/asignar.png',
    coverFit: 'contain',
    coverAlt: 'Embudo de tres anillos de vidrio suspendidos, con una línea de luz cian atravesándolos y cayendo sin resolver, representando el funnel de performance de Asignar.',
    kind: 'Campañas · Funnels',
    year: '2026',
    desc: 'Estrategia de campañas y funnels de performance — optimización interna mientras renovamos el diseño.',
    metric: 'Campañas + funnels',
    link: 'https://asignar-taupe.vercel.app/',
    cta: 'Ver sitio',
  },
  {
    title: 'BLU Smartphones',
    slug: 'blu-smartphones',
    hook: 'La llegada de una marca de celulares a Colombia, desde cero en digital.',
    accent: '#00C2FF',
    cover: '/casos/blu/blu-portada-escenario.webp',
    coverAlt: 'El BOLD K50 de BLU, de frente y de espaldas, sobre un amplificador de guitarra en un escenario con humo y luz azul.',
    kind: 'Web · SEO · Contenido',
    year: '2025',
    desc: 'Página web, SEO, redes y WhatsApp para BLU en Colombia, conectados con su tienda en Mercado Libre.',
    metric: 'Lanzamiento digital',
    link: 'https://www.behance.net/gallery/235221393/Blu-Smartphones-End-to-End-Project',
    cta: 'Ver en Behance',
  },
  {
    title: 'AIISO Consulting',
    slug: 'aiiso-consulting',
    hook: 'Perfil de negocio, redes y sitio para la consultora.',
    accent: '#6B4CFF',
    cover: '/casos/aiiso/aiiso-portada-archivador.webp',
    coverAlt: 'El sitio web de AIISO Consulting en una placa de vidrio que sale de un cajón abierto, en una pared de archivadores oscuros.',
    kind: 'Estrategia · Web · Redes',
    year: '2025',
    desc: 'Junto a GrowthBro: perfil de negocio, redes y sitio web — estrategia digital end-to-end para la consultora.',
    metric: 'Estrategia end-to-end',
    link: 'https://www.behance.net/gallery/244325825/AIISO-Consulting',
    cta: 'Ver en Behance',
  },
  {
    title: 'GrowthBro',
    slug: 'growthbro',
    hook: 'Entra una idea, sale un negocio: la marca de una incubadora.',
    accent: '#5A20FB',
    cover: '/casos/growthbro/growthbro-portada-portal.webp',
    coverAlt: 'El logo de Growth Bro Consulting encendido en el centro de un portal de dos bandas curvas moradas, con piso de concreto adelante y pulido atrás.',
    kind: 'Identidad · Editorial · Web',
    year: '2024–2025',
    desc: 'Logo e identidad, tres guías para emprender, sitio web y redes de una incubadora de negocios.',
    metric: 'Marca completa',
  },
  {
    title: 'Nona Gastro Bar',
    slug: 'nona-gastro-bar',
    hook: 'Identidad y apertura, con +30 piezas y un equipo de 5.',
    accent: '#FF2D55',
    cover: '/img/casos/nona-gastro-bar.png',
    coverFit: 'contain',
    coverAlt: 'Plato de vidrio esmerilado con un anillo de luz rojo vino trazado en el borde, representando la identidad y apertura de Nona Gastro Bar.',
    kind: 'Branding · Marketing',
    year: '2024–2025',
    desc: 'Identidad de marca y apertura del restaurante: +30 piezas gráficas, contenido digital y operación liderando un equipo de 5.',
    metric: '+120% en ventas',
    link: 'https://www.behance.net/gallery/206774939/Nona-Gastro-Bar-Brand-Identity',
    cta: 'Ver en Behance',
  },
  {
    title: 'Limonada Pink',
    slug: 'limonada-pink',
    hook: 'Brand book completo, tienda online y campañas en Meta y Google.',
    accent: '#FF3D8B',
    cover: '/casos/limonada/limonada-portada.webp',
    coverAlt: 'Logotipo de Limonada Pink en magenta sobre rosa claro, la marca de la tienda online de accesorios y regalos.',
    kind: 'Branding · E-commerce · Ads',
    year: '2025',
    desc: 'Brand book completo y tienda online, con campañas en Meta y Google Ads de punta a punta.',
    metric: 'Brand book + tienda',
    link: 'https://www.behance.net/gallery/223342905/Limonada-Pink-Brand-Book',
    cta: 'Ver en Behance',
  },
  {
    title: 'Bio Laboratorios',
    slug: 'bio-laboratorios',
    hook: 'Marca, tienda y medición en orden: primero la base, después la pauta.',
    accent: '#00E08A',
    cover: '/img/casos/bio-laboratorios.png',
    coverFit: 'contain',
    coverAlt: 'Frasco gotero de vidrio esmerilado con la curva de crecimiento en ventas trazada en verde esmeralda por dentro, representando el +278% de Bio Laboratorios.',
    kind: 'Branding · E-commerce · SEO/SEM',
    desc: 'Rediseño de marca, montaje del e-commerce y estrategia de SEO/SEM — en ese orden, que fue lo que hizo la diferencia.',
    metric: '+278% en ventas',
    link: null,
    cta: 'Ver el caso',
  },
]

export const about = {
  lead: 'Soy un híbrido raro: marketero que diseña y ahora construye productos con IA.',
  body: [
    'Empecé como diseñador gráfico en 2016 y crecí hasta liderar estrategias de marketing que mueven números reales. En el camino aprendí algo poco común: a unir la creatividad con el análisis, el diseño con las métricas.',
    'Hoy combino estrategia, diseño y código. Manejo Google & Meta Ads, SEO/SEM, e-commerce y analítica (GA4, Looker Studio) — y construyo productos digitales con inteligencia artificial, como Lumi.',
    'Mi propósito es simple: aportar valor y generar resultados comerciales tangibles para las marcas con las que trabajo.',
  ],
  facts: [
    { k: 'Idiomas', v: 'Español nativo · Inglés C1 · Italiano básico' },
    { k: 'Stack', v: 'Google Ads · Meta · GA4 · Looker · WooCommerce · React · IA' },
    { k: 'Base', v: 'Bogotá, Colombia · Remote-ready' },
  ],
}

export const education = [
  { title: 'Diplomatura en Marketing Digital', school: 'Coderhouse', period: '2024 — 2026' },
  { title: 'Maestría en Marketing', school: 'Universidad Santo Tomás', period: '2019 — 2024' },
  { title: 'Tec. en Diseño Gráfico', school: 'Universidad Central', period: '2017 — 2019' },
]

export const certifications = [
  { name: 'SEO y Content Marketing', issuer: 'Santander', year: '2026' },
  { name: 'Display de Google Ads', issuer: 'Google Skillshop', year: '2026' },
  { name: 'Búsqueda de Google Ads', issuer: 'Google Skillshop', year: '2026' },
  { name: 'Search Ads 360', issuer: 'Google Skillshop', year: '2025' },
  { name: 'Google Analytics (GA4)', issuer: 'Google Skillshop', year: '2025' },
  { name: 'Google Ads — Medición', issuer: 'Google Skillshop', year: '2025' },
  { name: 'Git & GitHub', issuer: 'Daxus Latam', year: '2026' },
  { name: 'Community Manager y Publicidad', issuer: 'Coderhouse', year: '2021' },
  { name: 'E-commerce', issuer: 'Coderhouse', year: '2021' },
  { name: 'Fundamentos de Power BI', issuer: 'Daxus Latam', year: '2025' },
  { name: 'Primeros pasos en IA', issuer: 'Daxus Latam', year: '2026' },
  { name: 'Aplicaciones con IA', issuer: 'Daxus Latam', year: '2026' },
]

// Lo que muestro del lado de desarrollador. Los repositorios NO van acá: salen
// solos de GitHub (scripts/sync-repos.mjs → src/content/repos.json) y se ven en
// /recursos/, en la home y en /perfil/. Para textos a mano de un repo concreto,
// src/content/recursos-curado.js.
export const developer = {
  stackNow: ['React', 'Supabase', 'Git & GitHub', 'n8n', 'Automatización de flujos', 'Desarrollo web'],
  stackLearning: ['Python', 'JavaScript'],
}

// Los casos que van arriba, en /trabajo/ y en la home, en este orden. El
// resto de casos con página propia pasa a "Otros proyectos".
export const featuredSlugs = ['lumi', 'oasis', 'bimo-academy', 'growthbro', 'blu-smartphones']

// "Otros proyectos": el carrusel de texto de /trabajo/. Primero los casos con
// página propia, que salen solos de `work`; después los que viven en Behance,
// de los que solo se dice lo que se ve en sus imágenes.
export const otherWork = [
  ...work
    .filter((w) => !featuredSlugs.includes(w.slug))
    .map((w) => ({
      title: w.title,
      kind: w.kind,
      // Si el resultado es una cifra, va al final de la descripción.
      desc: w.metric.startsWith('+') ? `${w.desc} ${w.metric}.` : w.desc,
      accent: w.accent,
      to: `/trabajo/${w.slug}/`,
    })),
  { title: 'Miski', kind: 'Piezas impresas', desc: 'Menú, pendones y volantes para una marca de comida peruana.', accent: '#C8102E', link: 'https://www.behance.net/gallery/235644761/Miski' },
  { title: 'Roast & Radiance', kind: 'Empaque', desc: 'Empaque, vaso y sticker para una marca de café y panadería.', accent: '#E0621B', link: 'https://www.behance.net/gallery/190991323/Roast-and-Radiance' },
  { title: 'TradeWorks', kind: 'Sitio web', desc: 'Sitio web para un mayorista de productos de consumo.', accent: '#7B2CBF', link: 'https://www.behance.net/gallery/231444421/TradeWorks' },
  { title: 'Sué Tattoo Supply', kind: 'Redes', desc: 'Contenido para Instagram, con consejos para cuidar los tatuajes.', accent: '#1E9BFF', link: 'https://www.behance.net/gallery/190997831/Sue-Tattoo-Supply' },
  { title: 'Morfosis', kind: 'Póster', desc: 'Un rostro desenfocado en magenta y violeta, con letras cromadas sobre negro.', accent: '#FF2BD6', link: 'https://www.behance.net/gallery/190992453/Morfosis' },
  { title: 'Origo', kind: 'Marca personal · Web', desc: 'Marca personal y sitio web en blanco y negro.', accent: '#8A8A8A', link: 'https://www.behance.net/gallery/175198159/Origo' },
  { title: 'Sketchbook', kind: 'Dibujo', desc: 'Dibujos a lápiz de mi cuaderno.', accent: '#B8895A', link: 'https://www.behance.net/gallery/216069231/Sketchbook' },
]
