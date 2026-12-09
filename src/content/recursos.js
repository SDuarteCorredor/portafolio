// ─────────────────────────────────────────────────────────────────────────────
// RECURSOS — el hub /recursos/ y una página por repositorio público.
//
// Nada de lo que hay acá se edita para sumar un recurso. La lista sale de
// repos.json, que la GitHub Action `sync-repos` refresca desde GitHub; cada repo
// público nuevo aparece en /recursos/, en la home y en /perfil/ con su propia
// página en /recursos/<slug>/, sin tocar código.
//
// La página de cada repo se arma en dos capas:
//   1. automática — descripción, temas, licencia, fechas y README del repo.
//      Cumple sola el contrato de SCHEMA.md (TL;DR, FAQ, tabla, intención),
//      así que un repo recién publicado no puede romper la auditoría SEO.
//   2. curada — lo que esté en recursos-curado.js pisa a lo automático campo por
//      campo. Sirve para escribir el texto en español, poner portada o gancho.
//
// Lo que depende de datos que cambian (licencia, fecha, estrellas) siempre sale
// de la capa automática, para que un texto escrito a mano no quede desfasado.
// ─────────────────────────────────────────────────────────────────────────────

import catalog from './repos.json'
import { curated, hidden } from './recursos-curado.js'
import { descargas } from './recursos-descargas.js'

const HUB = '/recursos/'

// Mismos conectores que rechaza scripts/audit-seo.mjs (punto 24).
const CONNECTORS = new Set([
  'de', 'del', 'y', 'e', 'o', 'u', 'con', 'sin', 'para', 'por', 'en',
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'al', 'a',
])

/**
 * Nombre de repo → segmento de URL válido para la auditoría: minúsculas, sin
 * tildes, sin dígitos y sin conectores. "mi-kit-de-video-2" → "mi-kit-video".
 */
export function slugify(name = '') {
  const words = String(name)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .filter((w) => !/\d/.test(w) && !CONNECTORS.has(w))
  return words.join('-') || 'recurso'
}

/** "vertical-video-kit" → "Vertical video kit". */
function prettify(name) {
  const text = String(name).replace(/[-_.]+/g, ' ').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Fecha ISO → "23 de septiembre de 2026". */
export function fecha(iso) {
  if (!iso) return null
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-CO', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}

/** Corta en el último espacio antes de `max` y cierra con puntos suspensivos. */
function clipWords(text, max) {
  const t = String(text).trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s—–-]+$/, '')}…`
}

const endWithPeriod = (s) => (/[.!?…]$/.test(s) ? s : `${s}.`)

/** Metadescripción de 120–158 caracteres a partir de la descripción del repo. */
function fitDescription(desc, title) {
  const tail = ' Gratis y de código abierto en GitHub.'
  const base = endWithPeriod(desc || `${title}, recurso publicado por Iván Santiago Duarte`)
  let out = `${base}${tail}`
  if (out.length > 158) out = `${clipWords(base.replace(/\.$/, ''), 158 - tail.length)}${tail}`
  if (out.length < 120) out = `${out} Con guía para instalarlo y empezar a usarlo.`
  return out.length > 158 ? clipWords(out, 158) : out
}

const LICENSE_NOTE = {
  MIT: 'puedes usarlo, modificarlo y usarlo en proyectos comerciales, siempre que conserves el aviso de autoría',
  'Apache-2.0': 'puedes usarlo, modificarlo y usarlo en proyectos comerciales, conservando los avisos de autoría y de cambios',
  'GPL-3.0': 'puedes usarlo y modificarlo, pero lo que distribuyas a partir de él tiene que publicarse con la misma licencia',
  'CC-BY-4.0': 'puedes usarlo y adaptarlo, también con fines comerciales, citando la autoría',
}

function licenseText(license) {
  if (!license) {
    return 'El código es público en GitHub, pero todavía no declara una licencia de uso. Puedes leerlo y probarlo; si lo quieres reutilizar en un proyecto propio, escríbeme primero.'
  }
  const note = LICENSE_NOTE[license]
  return note
    ? `Sí. Está publicado con licencia ${license}: ${note}.`
    : `Está publicado con licencia ${license}. Las condiciones exactas están en el archivo de licencia del repositorio.`
}

// ── Normalización ───────────────────────────────────────────────────────────

const hiddenSet = new Set(hidden.map((h) => h.toLowerCase()))

function normalize(repo) {
  const cur = curated[repo.name] || {}
  const title = cur.title || prettify(repo.name)
  const description =
    cur.description || repo.description || repo.readme?.summary ||
    `${title}, recurso de código abierto publicado en GitHub.`
  const tags = cur.tags || [...(repo.language ? [repo.language] : []), ...repo.topics].slice(0, 5)

  return {
    ...repo,
    cur,
    slug: cur.slug || slugify(repo.name),
    title,
    kind: cur.kind || (repo.language ? `Código abierto · ${repo.language}` : 'Código abierto'),
    hook: cur.hook || clipWords(description, 120),
    description,
    tags,
    accent: cur.accent || '#1B3CFF',
    cover: cur.cover || null,
    coverAlt: cur.coverAlt || null,
    // Imagen del README como portada de respaldo: un repo nuevo con capturas en
    // su README trae portada sin tocar nada.
    remoteCover: cur.cover ? null : repo.readme?.image || null,
    featured: Boolean(cur.featured),
    clone: `git clone ${repo.url}.git`,
    type: 'repo',
    group: 'codigo',
  }
}

/** Un descargable (skill, plantilla, guía, script) con la misma forma que un repo. */
function normalizeDescarga(d) {
  return {
    ...d,
    type: 'descarga',
    name: d.slug,
    language: d.language || null,
    topics: [],
    stars: 0,
    cover: null,
    coverAlt: null,
    remoteCover: null,
    featured: false,
    updatedAt: d.updatedAt || DESCARGAS_FECHA,
    createdAt: d.createdAt || DESCARGAS_FECHA,
  }
}

const DESCARGAS_FECHA = '2026-12-09'

/** Grupos del filtro del hub, en el orden en que se muestran. */
export const GROUPS = [
  { id: 'skills', label: 'Skills de Claude' },
  { id: 'plantillas', label: 'Plantillas' },
  { id: 'guias', label: 'Guías' },
  { id: 'codigo', label: 'Código abierto' },
]

/**
 * Recursos visibles, en el orden en que se muestran: los destacados primero y
 * después del más nuevo al más viejo, para que lo último publicado quede arriba.
 */
export const resources = (() => {
  const repos = (catalog.repos || [])
    .filter((r) => !hiddenSet.has(r.name.toLowerCase()))
    .map(normalize)
    .sort((a, b) =>
      Number(b.featured) - Number(a.featured) ||
      String(b.createdAt).localeCompare(String(a.createdAt)) ||
      a.name.localeCompare(b.name),
    )
  // Los repos destacados abren la grilla; después los descargables, en el
  // orden de recursos-descargas.js, y al final el resto de repos.
  const list = [
    ...repos.filter((r) => r.featured),
    ...descargas.map(normalizeDescarga),
    ...repos.filter((r) => !r.featured),
  ]

  // Dos nombres pueden dar el mismo slug ("kit-2024" y "kit-2025" → "kit").
  const seen = new Set()
  for (const r of list) {
    let slug = r.slug
    for (const extra of ['bis', 'otro', 'nuevo']) {
      if (!seen.has(slug)) break
      slug = `${r.slug}-${extra}`
    }
    seen.add(slug)
    r.slug = slug
    r.path = `${HUB}${slug}/`
  }
  return list
})()

export const resourcesByPath = new Map(resources.map((r) => [r.path, r]))

// ── Página de cada repo ─────────────────────────────────────────────────────

function techTable(r) {
  const rows = [
    ['Repositorio', `${catalog.owner}/${r.name}`],
    ['Lenguaje', r.language || 'Sin lenguaje principal'],
    ['Licencia', r.license || 'Sin licencia declarada'],
    r.topics.length ? ['Temas', r.topics.join(' · ')] : null,
    ['Publicado', fecha(r.createdAt)],
    ['Última actualización', fecha(r.updatedAt)],
    ['Estrellas en GitHub', String(r.stars)],
  ].filter(Boolean)

  return {
    h2: 'Ficha técnica',
    body: [
      'Estos datos se leen de GitHub en cada sincronización, así que están tan al día como el propio repositorio.',
    ],
    table: {
      caption: `Datos del repositorio ${r.name} en GitHub`,
      head: ['Campo', 'Detalle'],
      rows,
    },
  }
}

function autoSections(r) {
  const intro = {
    h2: 'Qué es y para qué sirve',
    body: [endWithPeriod(r.readme?.summary || r.description)],
  }
  if (r.readme?.headings?.length >= 2) {
    intro.list = {
      variant: 'ul',
      title: 'Lo que cubre la documentación',
      items: r.readme.headings,
    }
  }

  const start = {
    h2: 'Cómo empezar a usarlo',
    list: {
      variant: 'ol',
      items: [
        `Clona el repositorio: ${r.clone}`,
        'Abre el README: ahí están los requisitos y los pasos de instalación.',
        'Si algo no funciona o quieres proponer una mejora, abre un issue en GitHub o escríbeme.',
      ],
    },
  }

  return [intro, start]
}

function autoFaq(r) {
  return [
    { q: `¿${r.title} es gratis? ¿Lo puedo usar en mis proyectos?`, a: licenseText(r.license) },
    {
      q: `¿Cómo instalo ${r.title}?`,
      a: `Clónalo desde GitHub con ${r.clone} y sigue el README, que tiene los requisitos y los comandos de instalación. Si prefieres no usar la terminal, en la página del repositorio el botón Code → Download ZIP descarga lo mismo.`,
    },
    {
      q: '¿Puedes adaptarlo a mi marca o a mi equipo?',
      a: 'Sí. Lo que publico como código abierto sale de trabajo real, y adaptarlo a una marca, a un equipo o a un flujo concreto es parte de lo que hago en producto con IA. Cuéntame qué necesitas desde /contacto/ y te digo si tiene sentido y cuánto tomaría.',
    },
  ]
}

function pageFor(r, others) {
  const c = r.cur
  const auto = {
    metaTitle: `${r.title}: recurso gratis de código abierto`.length <= 60
      ? `${r.title}: recurso gratis de código abierto`
      : `${clipWords(r.title, 44)} · código abierto`,
    metaDescription: fitDescription(r.description, r.title),
    h1: `${r.title}, explicado: qué hace y cómo empezar a usarlo`,
    lead: `${endWithPeriod(r.description)} Lo publiqué como código abierto en GitHub${
      r.license ? ` con licencia ${r.license}` : ''
    }: acá está qué hace, con qué está hecho y cómo ponerlo a andar.`,
    intent: {
      type: 'informacional',
      query: `${r.name.replace(/[-_]+/g, ' ')} github`,
      audience: 'Quien busca una herramienta abierta para resolver este problema sin empezar desde cero.',
      problem: 'Las herramientas de IA para contenido suelen ser cerradas, de pago o demos que no llegan a producción.',
      outcome: 'Saber qué hace el recurso, qué necesita y cómo clonarlo y ponerlo a funcionar.',
    },
    keywords: [r.name, `${r.name} github`, ...r.topics].slice(0, 5),
  }

  const tldrAuto = [
    endWithPeriod(r.description),
    r.language
      ? `Hecho en ${r.language}${r.topics.length ? `, con foco en ${r.topics.slice(0, 3).join(', ')}` : ''}.`
      : null,
    r.license ? `Licencia ${r.license}: ${LICENSE_NOTE[r.license] || 'condiciones en el repositorio'}.` : 'Código público en GitHub, todavía sin licencia de uso declarada.',
    `Última actualización: ${fecha(r.updatedAt)}.`,
  ].filter(Boolean)

  const related = [
    { path: HUB, label: 'Todos los recursos', note: 'El catálogo completo de lo que publico en abierto, con qué hace cada herramienta.' },
    ...others.slice(0, 1).map((o) => ({ path: o.path, label: o.title, note: o.hook })),
    { path: '/servicios/producto-ia/', label: 'Producto con IA', note: 'Cuando la herramienta abierta no alcanza y hace falta algo construido a la medida.' },
    { path: '/contacto/', label: 'Contacto', note: 'Si quieres adaptarlo a tu marca o a tu equipo, el camino corto está acá.' },
  ]

  return {
    path: r.path,
    cluster: 'recursos',
    parent: HUB,
    navLabel: r.title,

    metaTitle: c.metaTitle || auto.metaTitle,
    metaDescription: c.metaDescription || auto.metaDescription,
    h1: c.h1 || auto.h1,
    keywords: c.keywords || auto.keywords,
    intent: c.intent || auto.intent,
    tldr: c.tldr || tldrAuto,
    lead: c.lead || auto.lead,
    ctaInline: { label: 'Cuéntame cómo lo usarías', href: 'whatsapp' },

    sections: [...(c.sections || autoSections(r)), techTable(r)],
    faq: [...(c.faq || []), ...autoFaq(r)],
    related,

    // Lo consume ContentPage: la ficha con el comando de clonado y el botón a
    // GitHub, igual que los casos de estudio llevan su enlace al proyecto.
    repoMeta: {
      name: r.name,
      title: r.title,
      kind: r.kind,
      url: r.url,
      homepage: r.homepage,
      language: r.language,
      license: r.license,
      stars: r.stars,
      updatedAt: r.updatedAt,
      tags: r.tags,
      clone: r.clone,
      accent: r.accent,
      cover: r.cover,
      coverAlt: r.coverAlt,
      remoteCover: r.remoteCover,
      externalUrl: r.url,
      externalLabel: 'Ver el código en GitHub',
      outroTitle: 'El código completo, el README y las actualizaciones viven en GitHub.',
    },

    image: {
      src: `/og/${r.slug}-codigo-abierto-ivan-santiago-duarte.png`,
      alt: `Tarjeta de ${r.title}, recurso de código abierto publicado por Iván Santiago Duarte en GitHub`,
      width: 1200,
      height: 630,
    },

    schemaType: 'SoftwareSourceCode',
    updated: r.updatedAt || r.createdAt,
    priority: r.featured ? 0.7 : 0.6,
  }
}

// ── Página de cada descargable ──────────────────────────────────────────────

function pageForDescarga(d, others) {
  const contents = {
    h2: 'Qué trae la descarga',
    body: [`Un archivo .zip de ${d.size || 'pocos KB'} con ${d.files?.length || 1} ${d.files?.length === 1 ? 'archivo' : 'archivos'}. Licencia ${d.license}.`],
    list: { variant: 'ul', title: 'Archivos incluidos', items: d.files?.length ? d.files : ['Ver dentro del .zip'] },
  }

  const sameGroup = others.filter((o) => o.group === d.group)
  const related = [
    { path: HUB, label: 'Todos los recursos', note: 'Skills, plantillas, guías y código abierto para hacer marketing con IA.' },
    ...[...sameGroup, ...others.filter((o) => o.group !== d.group)].slice(0, 2).map((o) => ({ path: o.path, label: o.title, note: o.hook })),
    { path: '/contacto/', label: 'Contacto', note: 'Si quieres adaptarlo a tu marca o a tu equipo, el camino corto está acá.' },
  ]

  return {
    path: d.path,
    cluster: 'recursos',
    parent: HUB,
    navLabel: d.title,

    metaTitle: d.metaTitle,
    metaDescription: d.metaDescription,
    h1: d.h1,
    keywords: d.keywords,
    intent: { type: 'informacional', ...d.intent },
    tldr: d.tldr,
    lead: `${endWithPeriod(d.description)} Es gratis: dejas tu correo y la descarga empieza enseguida.`,
    ctaInline: { label: 'Cuéntame cómo lo usarías', href: 'whatsapp' },

    sections: [...(d.sections || []), contents],
    faq: [
      ...(d.faq || []),
      {
        q: '¿Por qué piden mi correo para descargarlo?',
        a: 'Para avisarte cuando publique recursos nuevos o actualice este. Solo lo uso para eso, no lo vendo ni lo comparto, y puedes pedir que lo borre cuando quieras escribiéndome.',
      },
    ],
    related,

    // Lo consume ContentPage: la ficha con los datos del archivo y el botón
    // que abre el formulario de descarga.
    downloadMeta: {
      slug: d.slug,
      title: d.title,
      kind: d.kind,
      file: d.file,
      size: d.size,
      files: d.files || [],
      license: d.license,
      language: d.language,
      updatedAt: d.updatedAt,
      tags: d.tags,
      accent: d.accent,
    },

    image: {
      src: `/og/${d.slug}-recurso-gratis-ivan-santiago-duarte.png`,
      alt: `Tarjeta de ${d.title}, recurso gratis de Iván Santiago Duarte para descargar`,
      width: 1200,
      height: 630,
    },

    schemaType: d.schemaType || 'CreativeWork',
    updated: d.updatedAt,
    priority: 0.6,
  }
}

// ── Hub ─────────────────────────────────────────────────────────────────────

function hubPage() {
  const n = resources.length
  const count = (g) => resources.filter((r) => r.group === g).length
  const lastUpdate = resources.map((r) => r.updatedAt).filter(Boolean).sort().pop() || '2026-09-23'

  return {
    path: HUB,
    cluster: 'recursos',
    parent: '/',
    navLabel: 'Recursos',
    subtitle: 'Skills de Claude, plantillas, guías y código que uso en mi trabajo con marcas. Gratis, para descargar y adaptar.',

    metaTitle: 'Recursos gratis de marketing con IA: skills y plantillas',
    metaDescription:
      'Skills de Claude, plantillas de contenido, guías de prompts y código abierto para hacer marketing con IA. Gratis, listos para descargar y adaptar a tu marca.',
    h1: 'Recursos gratis para hacer marketing y contenido con IA',
    keywords: [
      'recursos gratis marketing digital',
      'skills de claude para marketing',
      'plantillas de contenido gratis',
      'herramientas ia para contenido gratis',
    ],

    intent: {
      type: 'informacional',
      query: 'recursos gratis de ia para marketing y contenido',
      audience:
        'Creadores, community managers, equipos de marketing y marcas pequeñas que prefieren partir de algo probado antes que empezar de cero.',
      problem:
        'Las plantillas y herramientas de IA para contenido suelen ser genéricas, de pago o demos que nunca se usaron con una marca real.',
      outcome:
        'Un catálogo de skills, plantillas, guías y código, con qué resuelve cada uno y cómo empezar a usarlo.',
    },

    tldr: [
      `${n} recursos hasta hoy: ${count('skills')} skills de Claude, ${count('plantillas')} plantillas, ${count('guias')} guía y ${count('codigo')} proyectos de código.`,
      'Todos son gratis. Las skills, plantillas y guías se descargan dejando el correo; el código está abierto en GitHub.',
      'Salen de mi propio trabajo con marcas: primero los uso en producción, después los publico.',
      'Cada recurso tiene su ficha con qué hace, qué trae, la licencia y cómo empezar.',
    ].map(endWithPeriod),

    lead:
      'Acá publico lo que construyo para mi propio trabajo y le puede servir al de otros: skills para que Claude escriba, planee y analice como lo haría un equipo de marketing, plantillas para organizar el contenido, guías de prompts y herramientas de código abierto. Todo se puede descargar gratis y adaptar a tu marca.',

    sections: [
      {
        h2: 'El catálogo completo',
        body: [
          'Cada recurso tiene su ficha con qué hace, qué trae, la licencia y cómo empezar. La tabla es el índice: la última columna lleva a la ficha.',
        ],
        table: {
          caption: 'Recursos publicados, qué resuelve cada uno, su tipo y su ficha',
          head: ['Recurso', 'Qué resuelve', 'Tipo', 'Ficha'],
          rows: resources.map((r) => [r.title, r.hook, r.kind, r.path]),
        },
      },
      {
        h2: 'Por qué publico esto gratis',
        body: [
          'Porque es la forma más honesta de mostrar cómo trabajo. Un caso de estudio cuenta lo que hice; una skill o una plantilla deja ver cómo lo hice, y cualquiera puede comprobarlo, usarlo o mejorarlo.',
          'Casi todo nace igual: una tarea que repito con varias marcas y que termino convirtiendo en un flujo que se puede correr una y otra vez. Cuando ese flujo ya aguantó trabajo real, lo limpio, lo documento y lo publico.',
        ],
      },
      {
        h2: 'Qué tipo de recursos hay',
        list: {
          variant: 'ul',
          items: [
            'Skills de Claude: carpetas de instrucciones que Claude lee para escribir copies, armar calendarios, revisar la voz de marca, analizar Meta Ads o editar en Premiere.',
            'Plantillas: estructuras listas para llenar, como el plan de contenido, los carruseles o las carpetas de un proyecto de video.',
            'Guías: el método que uso, escrito paso a paso, como la guía de prompts para Higgsfield.',
            'Código abierto: proyectos en GitHub que se clonan y se adaptan. Esta parte se actualiza sola cada vez que publico un repositorio nuevo.',
          ],
        },
      },
    ],

    faq: [
      {
        q: '¿Los recursos son gratis?',
        a: 'Sí. Las skills, plantillas y guías se descargan dejando tu correo, y el código está abierto en GitHub. La ficha de cada recurso dice su licencia: casi todos permiten uso comercial citando la autoría.',
      },
      {
        q: '¿Necesito saber programar para usarlos?',
        a: 'Para la mayoría, no. Las skills se instalan subiendo una carpeta a Claude y las plantillas se abren en Google Sheets o en cualquier editor. Los scripts y el código piden algo más de manejo técnico; cada ficha dice qué requisitos tiene.',
      },
      {
        q: '¿Para qué piden mi correo?',
        a: 'Para avisarte cuando publique un recurso nuevo o actualice uno que descargaste, y enviarte contenido de marketing de vez en cuando. No lo vendo ni lo comparto, y puedes pedir que lo borre cuando quieras.',
      },
      {
        q: '¿Puedes construir una herramienta así para mi equipo?',
        a: 'Sí, es parte del servicio de producto con IA: /servicios/producto-ia/. Si lo que necesitas se parece a alguno de estos recursos, suele ser más rápido partir de él y adaptarlo que empezar de cero.',
      },
    ],

    related: [
      { path: '/servicios/producto-ia/', label: 'Producto con IA', note: 'Cuando hace falta una herramienta construida a la medida del equipo, no una genérica.' },
      { path: '/trabajo/lumi/', label: 'Lumi', note: 'Mi app de bienestar emocional con IA, en línea y lista para usar.' },
      { path: '/perfil/', label: 'Sobre mí', note: 'De diseñador gráfico a producto con IA: de dónde salen estas herramientas.' },
      { path: '/contacto/', label: 'Contacto', note: 'Si quieres adaptar alguno de estos recursos a tu marca, empecemos por acá.' },
    ],

    image: {
      src: '/og/recursos-codigo-abierto-ivan-santiago-duarte.png',
      alt: 'Tarjeta de los recursos gratis de Iván Santiago Duarte: skills de Claude, plantillas y código para marketing con IA',
      width: 1200,
      height: 630,
    },

    schemaType: 'CollectionPage',
    updated: lastUpdate,
    priority: 0.8,
  }
}

export const recursos = [
  hubPage(),
  ...resources.map((r) => (r.type === 'descarga' ? pageForDescarga : pageFor)(r, resources.filter((o) => o !== r))),
]
