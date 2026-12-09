// ─────────────────────────────────────────────────────────────────────────────
// RECURSOS DESCARGABLES — skills, plantillas, guías y scripts que no viven en
// un repositorio propio. Cada uno se descarga como .zip desde /descargas/,
// después de dejar el correo en el formulario (EmailGate).
//
// Para sumar uno:
//   1. Crea su carpeta en recursos-descargables/<carpeta>/ con los archivos.
//   2. Agrégalo a scripts/empacar-descargas.mjs (carpeta → slug).
//   3. Agrega su entrada acá y corre `node scripts/empacar-descargas.mjs`.
// El peso y la lista de archivos salen de descargas.json, que escribe ese
// script, así que nunca quedan desfasados del zip real.
// ─────────────────────────────────────────────────────────────────────────────

import manifest from './descargas.json'

const SKILL = {
  group: 'skills',
  kind: 'Skill de Claude',
  license: 'CC BY 4.0',
  accent: '#1B3CFF',
  schemaType: 'SoftwareSourceCode',
}

const PLANTILLA = { group: 'plantillas', kind: 'Plantilla', license: 'CC BY 4.0', accent: '#2E8B7A', schemaType: 'CreativeWork' }
const GUIA = { group: 'guias', kind: 'Guía', license: 'CC BY 4.0', accent: '#C8553D', schemaType: 'CreativeWork' }

const instalarSkill = {
  h2: 'Cómo instalarla',
  list: {
    variant: 'ol',
    items: [
      'Descarga el .zip y descomprímelo.',
      'En Claude Code, copia la carpeta de la skill (la que tiene el SKILL.md) en ~/.claude/skills/ y abre una sesión nueva.',
      'En la app de Claude, ve a Configuración → Capacidades → Skills y sube la carpeta de la skill comprimida.',
      'Llena la plantilla voz-de-marca.md con los datos de tu marca: es lo que hace que el resultado no suene genérico.',
    ],
  },
}

const faqSkill = (title) => [
  {
    q: `¿Qué necesito para usar ${title}?`,
    a: 'Una cuenta de Claude con skills activadas (la app web o de escritorio) o Claude Code. No hace falta programar: la skill es una carpeta con instrucciones en texto que Claude lee cuando la tarea lo pide.',
  },
  {
    q: '¿La puedo modificar o usar con mis clientes?',
    a: 'Sí. Está publicada con licencia CC BY 4.0: puedes adaptarla y usarla en trabajo comercial, citando la autoría. Lo que no tiene sentido es venderla tal cual.',
  },
]

export const descargas = [
  // ── Skills de redes y ads ────────────────────────────────────────────────
  {
    ...SKILL,
    slug: 'skill-copy-redes-sociales',
    carpeta: 'copy-redes',
    title: 'Skill de copy para redes',
    hook: 'Claude escribe el caption de cada red con su largo, su gancho y un solo CTA, en la voz de tu marca.',
    description:
      'Una skill para Claude que escribe copies de Instagram, TikTok, LinkedIn, Facebook y X adaptados a cada plataforma, con estructura AIDA, PAS o BAB, variación B y CTA.',
    tags: ['Claude', 'Copywriting', 'Instagram', 'LinkedIn'],
    metaTitle: 'Skill de Claude para escribir copies de redes sociales',
    metaDescription:
      'Descarga gratis una skill de Claude que escribe captions para Instagram, TikTok, LinkedIn, Facebook y X con la voz de tu marca, variación B y un solo CTA.',
    h1: 'Una skill de Claude que escribe el copy de cada red social como se escribe en esa red',
    keywords: ['skill claude copywriting', 'prompt copy redes sociales', 'claude captions instagram', 'skill copy linkedin'],
    intent: {
      query: 'skill de claude para escribir copies de redes sociales',
      audience: 'Community managers, emprendedores y equipos pequeños que escriben captions todos los días.',
      problem: 'Los copies hechos con IA suenan genéricos, iguales en todas las redes y sin una acción clara.',
      outcome: 'Instalar una skill que adapta el copy a cada plataforma, respeta la voz de la marca y entrega una variación para probar.',
    },
    tldr: [
      'Es una skill para Claude: una carpeta con instrucciones que se instala en minutos.',
      'Adapta largo, gancho y hashtags a Instagram, TikTok, LinkedIn, Facebook y X.',
      'Lee tu voz de marca antes de escribir y nunca inventa cifras ni testimonios.',
      'Entrega el copy, una variación B con otro gancho y el CTA elegido.',
    ],
    sections: [
      {
        h2: 'Qué hace',
        body: [
          'Le pides un copy y te pregunta solo lo que falta: plataforma, objetivo y qué muestra la pieza. Elige una estructura (AIDA, PAS, antes y después, lista o historia), dice por qué, y escribe con las reglas de esa red: el gancho antes del "más" en Instagram, párrafos cortos y sin emojis decorativos en LinkedIn, palabras que se buscan en TikTok.',
        ],
        table: {
          caption: 'Reglas por plataforma que aplica la skill',
          head: ['Plataforma', 'Largo', 'Hashtags'],
          rows: [
            ['Instagram feed o carrusel', '80 a 220 palabras', '3 a 8'],
            ['Reel y TikTok', '1 a 3 líneas', '3 a 5'],
            ['LinkedIn', '120 a 250 palabras', '0 a 3'],
            ['X', 'Hasta 280 caracteres', '0 a 1'],
          ],
        },
      },
      instalarSkill,
    ],
    faq: faqSkill('la skill de copy'),
  },
  {
    ...SKILL,
    slug: 'skill-calendario-contenido',
    carpeta: 'calendario-contenido',
    title: 'Skill de calendario de contenido',
    hook: 'De un objetivo del mes a una parrilla con fechas, formatos, ideas y estados, lista para abrir en Sheets.',
    description:
      'Una skill para Claude que arma calendarios de contenido mensuales o semanales por fases y pilares, con copy de borrador, y los entrega en un CSV para Google Sheets o Excel.',
    tags: ['Claude', 'Planeación', 'Google Sheets', 'Redes sociales'],
    metaTitle: 'Skill de Claude para armar tu calendario de contenido',
    metaDescription:
      'Descarga gratis una skill de Claude que convierte el objetivo del mes en un calendario de contenido por fases y pilares, en un CSV listo para Google Sheets.',
    h1: 'Una skill de Claude que arma el calendario de contenido del mes a partir de un objetivo',
    keywords: ['calendario de contenido claude', 'parrilla de contenido ia', 'plan de publicaciones plantilla', 'skill claude redes sociales'],
    intent: {
      query: 'cómo hacer un calendario de contenido con ia',
      audience: 'Marcas y community managers que planean el mes de publicaciones.',
      problem: 'Los calendarios se llenan por turno de formato y no por objetivo, y el equipo termina publicando relleno.',
      outcome: 'Un calendario por fases y pilares, ajustado a lo que el equipo puede producir, en un archivo que se abre en Sheets.',
    },
    tldr: [
      'Convierte un objetivo (lanzamiento, ventas, comunidad) en publicaciones con fecha.',
      'Reparte el mes en fases y en 3 a 5 pilares que se repiten.',
      'Asigna el formato que mejor cuenta cada idea y marca qué piezas se reciclan.',
      'Entrega un CSV con 14 columnas, desde la fecha hasta el estado y el enlace.',
    ],
    sections: [
      {
        h2: 'Cómo arma el plan',
        list: {
          variant: 'ol',
          items: [
            'Pregunta el objetivo del periodo, las plataformas, las fechas fijas y cuántas piezas puede producir el equipo de verdad.',
            'Divide el mes en fases: curiosidad, valor y confianza, venta.',
            'Elige pilares y formatos, y reparte las piezas pesadas para que no caigan el mismo día.',
            'Escribe un borrador de copy por fila y deja "Por confirmar" en lo que no le dieron, como precios o fechas de promoción.',
          ],
        },
      },
      {
        h2: 'Las columnas del archivo',
        table: {
          caption: 'Columnas del calendario que entrega la skill',
          head: ['Columna', 'Qué va'],
          rows: [
            ['Fecha, día y fase', 'Cuándo sale y en qué momento de la campaña'],
            ['Plataforma, formato y pilar', 'Dónde, cómo y de qué tema'],
            ['Objetivo e idea', 'Qué tiene que lograr y lo necesario para producirla'],
            ['Copy, hashtags y CTA', 'El texto final, separado de la idea'],
            ['Responsable, estado y enlace', 'Quién la hace, en qué va y dónde quedó publicada'],
          ],
        },
      },
      instalarSkill,
    ],
    faq: faqSkill('la skill de calendario'),
  },
  {
    ...SKILL,
    slug: 'skill-voz-marca',
    carpeta: 'voz-marca',
    title: 'Skill de voz de marca',
    hook: 'Revisa un texto contra la voz de tu marca, lo califica y te devuelve la versión corregida.',
    description:
      'Una skill para Claude que revisa copies, captions y guiones contra la voz de marca, los califica de 0 a 10 con hallazgos citados y entrega una versión corregida. Trae la plantilla de voz de marca.',
    tags: ['Claude', 'Branding', 'Copywriting', 'Plantilla'],
    metaTitle: 'Skill de Claude para revisar la voz de marca de un texto',
    metaDescription:
      'Descarga gratis una skill de Claude que califica un copy contra la voz de tu marca, cita cada problema y te devuelve la versión corregida. Incluye plantilla.',
    h1: 'Una skill de Claude que revisa si un texto suena a tu marca antes de publicarlo',
    keywords: ['voz de marca plantilla', 'revisar tono de marca ia', 'brand voice claude', 'guía de voz de marca'],
    intent: {
      query: 'cómo revisar que un texto respete la voz de marca',
      audience: 'Marcas que reciben textos de agencias, freelancers o colaboradores, y equipos que escriben con IA.',
      problem: 'Cada persona escribe distinto y la marca termina sonando a cinco marcas diferentes.',
      outcome: 'Una revisión con puntaje, hallazgos citados y versión corregida, hecha contra una voz de marca escrita.',
    },
    tldr: [
      'Califica el texto de 0 a 10 en tono, trato, palabras, promesa y claridad.',
      'Cita la frase exacta de cada problema y la regla que rompe.',
      'Corrige solo lo necesario, sin reescribir un texto que ya funciona.',
      'Trae la plantilla voz-de-marca.md para escribir la voz si todavía no existe.',
    ],
    sections: [
      {
        h2: 'Los cinco puntos que revisa',
        table: {
          caption: 'Criterios de la revisión de voz de marca',
          head: ['Punto', 'Qué mira'],
          rows: [
            ['Tono', 'Si se parece a cómo suena la marca'],
            ['Trato y variante', 'Tú, usted o ustedes, sin mezclar'],
            ['Palabras', 'Vocabulario propio y palabras prohibidas'],
            ['Promesa', 'Que no prometa lo que la marca no promete ni invente datos'],
            ['Claridad y CTA', 'Una idea y una acción clara'],
          ],
        },
      },
      instalarSkill,
    ],
    faq: faqSkill('la skill de voz de marca'),
  },
  {
    ...SKILL,
    slug: 'skill-reporte-meta-ads',
    carpeta: 'reporte-meta-ads',
    title: 'Skill de reporte de Meta Ads',
    hook: 'Subes el export de Ads Manager y te devuelve qué funciona, qué no y qué cambiar primero.',
    description:
      'Una skill para Claude que analiza el export de Ads Manager por campaña, conjunto y anuncio, calcula CPM, CTR, CPC, CPA, ROAS y frecuencia, y entrega hipótesis y recomendaciones priorizadas.',
    tags: ['Claude', 'Meta Ads', 'Analítica', 'Pauta'],
    metaTitle: 'Skill de Claude para analizar campañas de Meta Ads',
    metaDescription:
      'Descarga gratis una skill de Claude que lee el export de Ads Manager y entrega un reporte de Meta Ads con métricas, hipótesis y qué pausar, escalar o probar.',
    h1: 'Una skill de Claude que convierte el export de Ads Manager en un reporte que se entiende',
    keywords: ['reporte meta ads plantilla', 'analizar campañas facebook ads ia', 'claude meta ads', 'cpa roas ctr reporte'],
    intent: {
      query: 'cómo hacer un reporte de meta ads',
      audience: 'Quien maneja pauta en Facebook e Instagram para su marca o para clientes.',
      problem: 'Ads Manager da muchos números y pocas respuestas: cuesta saber qué pausar y qué escalar.',
      outcome: 'Un reporte con resumen ejecutivo, métricas, hallazgos e hipótesis, y una sola prueba siguiente.',
    },
    tldr: [
      'Lee el CSV o XLSX de Ads Manager con desglose por campaña, conjunto y anuncio.',
      'Calcula las métricas desde las columnas crudas y avisa si no cuadran con el export.',
      'No declara ganadores con poco volumen ni compara contra benchmarks inventados.',
      'Termina con qué pausar, qué escalar y una prueba de una sola variable.',
    ],
    sections: [
      {
        h2: 'Cómo lee el embudo',
        table: {
          caption: 'Qué significa cada señal en el reporte',
          head: ['Señal', 'Lo que suele indicar'],
          rows: [
            ['CPM alto', 'Público muy estrecho o mucha competencia'],
            ['CTR bajo', 'La creatividad no detiene el scroll'],
            ['CTR bueno y pocas conversiones', 'La página, la oferta o el seguimiento'],
            ['Frecuencia sobre 3 con CTR cayendo', 'Desgaste creativo'],
          ],
        },
      },
      instalarSkill,
    ],
    faq: [
      ...faqSkill('la skill de Meta Ads'),
      {
        q: '¿Se conecta a mi cuenta publicitaria?',
        a: 'No. Trabaja con el archivo que exportas de Ads Manager, así que no necesita permisos sobre la cuenta. Los datos se quedan en tu conversación con Claude.',
      },
    ],
  },
  {
    ...SKILL,
    slug: 'skill-automatizaciones-redes',
    carpeta: 'flujos-n8n-redes',
    title: 'Skill de automatizaciones con n8n',
    hook: 'Describes la tarea repetida y Claude te entrega el workflow de n8n listo para importar.',
    description:
      'Una skill para Claude que diseña workflows de n8n para redes sociales y marketing (publicar desde un calendario, avisos, reportes semanales, leads a CRM), con manejo de errores y explicación de cada nodo.',
    tags: ['Claude', 'n8n', 'Automatización', 'Redes sociales'],
    metaTitle: 'Skill de Claude para crear automatizaciones con n8n',
    metaDescription:
      'Descarga gratis una skill de Claude que diseña workflows de n8n para redes y marketing, con validación, manejo de errores y cada nodo explicado sin jerga.',
    h1: 'Una skill de Claude que convierte una tarea repetida en un workflow de n8n',
    keywords: ['n8n redes sociales', 'automatizar instagram n8n', 'workflow n8n plantilla', 'claude n8n'],
    intent: {
      query: 'cómo automatizar redes sociales con n8n',
      audience: 'Equipos de marketing que repiten tareas a mano y quieren automatizarlas sin depender de un desarrollador.',
      problem: 'Los workflows que se encuentran en internet se rompen sin avisar y nadie del equipo entiende qué hace cada nodo.',
      outcome: 'Un workflow importable con validación, aviso de errores, registro de cada ejecución y una explicación en lenguaje simple.',
    },
    tldr: [
      'Parte de una frase: cuando pase algo, haz esto y avísame acá.',
      'Revisa los límites de cada API antes de prometer lo que no se puede.',
      'Todo flujo lleva validación, aviso de errores y un registro en Sheets.',
      'Entrega el JSON importable, un LEEME y una explicación nodo por nodo.',
    ],
    sections: [
      {
        h2: 'Flujos que arma',
        table: {
          caption: 'Automatizaciones típicas de redes y marketing con n8n',
          head: ['Flujo', 'Qué hace'],
          rows: [
            ['Publicar desde un calendario', 'Lee las piezas aprobadas, publica y marca la fila como publicada'],
            ['Aviso de comentarios', 'Filtra por palabras clave y avisa al equipo'],
            ['Reporte semanal', 'Lee métricas cada lunes y envía el resumen por correo'],
            ['Leads a CRM', 'Valida el correo del formulario y crea el contacto'],
          ],
        },
      },
      instalarSkill,
    ],
    faq: faqSkill('la skill de n8n'),
  },

  // ── Premiere ─────────────────────────────────────────────────────────────
  {
    ...SKILL,
    accent: '#7A8B3C',
    slug: 'skill-edicion-premiere',
    carpeta: 'edicion-premiere',
    title: 'Skill de edición en Premiere',
    hook: 'De la toma cruda a una secuencia editable en Premiere: cortes, zooms, voz limpia, color y subtítulos.',
    description:
      'Una skill para Claude con scripts de Python que transcribe, corta y monta un video hablado en Premiere Pro como secuencia editable, limpia la voz, mide el color y genera los subtítulos.',
    tags: ['Claude', 'Premiere Pro', 'Python', 'Edición de video'],
    metaTitle: 'Skill de Claude para editar reels en Premiere Pro',
    metaDescription:
      'Descarga gratis una skill de Claude con scripts que montan tus reels en Premiere como secuencia editable: cortes, zooms, voz limpia, color y subtítulos.',
    h1: 'Una skill de Claude que monta tus videos hablados en Premiere y los deja editables',
    keywords: ['editar reels con ia premiere', 'claude premiere pro', 'automatizar edicion de video', 'xml premiere python'],
    intent: {
      query: 'cómo editar reels más rápido en premiere con ia',
      audience: 'Creadores y editores que graban videos a cámara y editan en Premiere Pro.',
      problem: 'Las herramientas de edición automática entregan un MP4 cerrado que no se puede ajustar.',
      outcome: 'Una secuencia de Premiere con cortes, encuadres, voz y subtítulos, que se termina a mano.',
    },
    tldr: [
      'Transcribe la toma con tiempos por palabra y propone los cortes.',
      'Monta la secuencia como XML de Premiere: cortes, zooms con curva, imágenes de apoyo y marcadores.',
      'Limpia la voz a -14 LUFS y genera el SRT de subtítulos.',
      'Trae un método de color para Lumetri, un estilo de subtítulos y una guía de edición que se ajusta con cada video aprobado.',
    ],
    sections: [
      {
        h2: 'Qué trae',
        table: {
          caption: 'Archivos de la skill de edición en Premiere',
          head: ['Archivo', 'Para qué'],
          rows: [
            ['SKILL.md', 'El flujo de 8 pasos, de las tomas a la exportación'],
            ['scripts/montar.py', 'Crea la secuencia XML, el SRT y la voz limpia desde un plan.json'],
            ['scripts/transcribir.py y analizar.py', 'Transcripción con tiempos y análisis de videos de referencia'],
            ['scripts/medir_color.py e igualar_foto.py', 'Medir zonas del cuadro e igualar fotos de apoyo al video'],
            ['references/', 'Guía de edición, método de color en Lumetri y trabajo dentro de Premiere'],
            ['assets/', 'Estilo de subtítulos "Helvetica ancho" para Premiere'],
          ],
        },
      },
      {
        h2: 'Requisitos',
        list: {
          variant: 'ul',
          items: [
            'Premiere Pro y Claude Code (la skill corre scripts en tu computador).',
            'ffmpeg y Python 3 con faster-whisper, numpy y librosa; demucs si quieres separar la voz.',
            'El lector de texto en pantalla (ocr.swift) solo funciona en macOS; el resto corre en Mac, Windows y Linux.',
          ],
        },
      },
    ],
    faq: [
      ...faqSkill('la skill de edición'),
      {
        q: '¿Exporta el video terminado?',
        a: 'Exporta solo cuando apruebas la edición. Lo importante es la secuencia dentro de Premiere: cortes, color y texto quedan editables para que termines a mano lo que la automatización no resuelve.',
      },
    ],
  },
  {
    ...PLANTILLA,
    accent: '#7A8B3C',
    slug: 'plantilla-proyecto-premiere',
    carpeta: 'proyecto-premiere',
    title: 'Plantilla de proyecto para Premiere',
    hook: 'La estructura de carpetas que uso para cada video, con biblioteca compartida y dos LUTs propios.',
    description:
      'Una plantilla de carpetas para proyectos de Premiere Pro: A-roll, B-roll, audio, gráficos, LUTs y exportaciones, más una biblioteca compartida con catálogo de licencias y dos LUTs cálidos hechos por mí.',
    tags: ['Premiere Pro', 'LUT', 'Organización', 'Video'],
    metaTitle: 'Plantilla de carpetas para Premiere Pro con 2 LUTs gratis',
    metaDescription:
      'Descarga gratis la estructura de carpetas que uso en Premiere Pro para cada video, con biblioteca compartida, catálogo de licencias y dos LUTs cálidos propios.',
    h1: 'La estructura de carpetas para Premiere que evita archivos perdidos y medios sin enlace',
    keywords: ['plantilla carpetas premiere pro', 'organizar proyecto premiere', 'lut calido gratis', 'estructura proyecto video'],
    intent: {
      query: 'cómo organizar un proyecto de premiere pro',
      audience: 'Creadores y editores que trabajan varios videos a la vez en Premiere.',
      problem: 'Archivos regados, medios sin enlace y el mismo LUT copiado en diez proyectos.',
      outcome: 'Una carpeta que se duplica por video y una biblioteca única para los recursos que se repiten.',
    },
    tldr: [
      'Nueve carpetas numeradas por video, de 01_PROYECTO a 09_PROXIES.',
      'Una biblioteca compartida para LUTs, efectos, música, tipografías y presets.',
      'Un catálogo para anotar la fuente y la licencia de cada recurso.',
      'Dos LUTs cálidos oliva hechos por mí, para video Rec.709.',
    ],
    sections: [
      {
        h2: 'Las carpetas',
        table: {
          caption: 'Estructura de la carpeta de cada video',
          head: ['Carpeta', 'Qué va'],
          rows: [
            ['01_PROYECTO', 'El archivo .prproj'],
            ['02_A-ROLL', 'Tomas principales, por cámara'],
            ['03_B-ROLL', 'Detalles, manos, lugar'],
            ['04_AUDIO', 'Pista final, pistas separadas, voz y efectos'],
            ['05 a 07', 'Fotos y gráficos, LUTs del video, guion y referencias'],
            ['08_EXPORTS', 'Borradores y finales'],
            ['09_PROXIES', 'Copias livianas para editar'],
          ],
        },
      },
      {
        h2: 'Los dos LUTs',
        body: [
          'oliva-calido-suave y oliva-calido son el mismo look cálido, uno más marcado que el otro. Están hechos para video normal (Rec.709), no para log. Funcionan mejor al 30 o 50 % de intensidad, sobre una imagen que ya tiene blancos y exposición corregidos. Puedes usarlos en trabajo personal y comercial; no los revendas ni los redistribuyas como pack propio.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Sirve para DaVinci Resolve o Final Cut?',
        a: 'La estructura de carpetas sí, porque es independiente del programa, y los LUTs .cube se cargan en DaVinci y en Final Cut. Las instrucciones del LEEME están escritas para Premiere.',
      },
      {
        q: '¿Por qué no trae música ni efectos de sonido?',
        a: 'Porque la mayoría de licencias gratuitas permiten usarlos pero no redistribuirlos. El catálogo te dice dónde anotarlos cuando los descargues de su fuente.',
      },
    ],
  },

  // ── Guías y plantillas ───────────────────────────────────────────────────
  {
    ...GUIA,
    slug: 'guia-prompts-higgsfield',
    carpeta: 'guia-higgsfield',
    title: 'Guía de prompts para Higgsfield',
    hook: 'Cómo escribir prompts de foto y video con IA que mantienen la cara de una persona real y no se ven de plástico.',
    description:
      'La guía que uso antes de generar fotos y video con IA en Higgsfield: qué modelo para qué, fotos de referencia, bloque de identidad, hoja de personaje, recetas de luz, looks de estudio y video.',
    tags: ['Higgsfield', 'Nano Banana', 'Prompts', 'Kling'],
    metaTitle: 'Guía de prompts para Higgsfield y Nano Banana Pro',
    metaDescription:
      'Descarga gratis la guía que uso para generar fotos y video con IA en Higgsfield: modelos, identidad, hoja de personaje, recetas de luz y prompts de video.',
    h1: 'Cómo escribir prompts de foto y video con IA que respetan la identidad de una persona',
    keywords: ['prompts higgsfield', 'nano banana pro prompts', 'hoja de personaje ia', 'prompts fotos realistas ia'],
    intent: {
      query: 'cómo hacer prompts para fotos realistas con ia de una persona',
      audience: 'Creadores, diseñadores y marcas que generan fotos o video con su propia cara o la de un cliente.',
      problem: 'La cara cambia de una imagen a otra, la piel se ve de plástico y los créditos se van en regenerar.',
      outcome: 'Un método de prompts por partes, con plantillas en inglés listas para copiar y un flujo que ahorra créditos.',
    },
    tldr: [
      'Qué modelo usar para fotos con identidad, edición, estilo editorial y video.',
      'Cómo elegir las fotos de referencia y por qué el fondo gris.',
      'Plantillas de bloque de identidad, hoja de personaje y transferencia de luz.',
      'Recetas de luz, tres looks de estudio y reglas para animar una imagen.',
    ],
    sections: [
      {
        h2: 'El orden de un prompt de foto',
        list: {
          variant: 'ol',
          items: [
            'Referencias y el rol de cada una.',
            'Bloqueo de identidad.',
            'Sujeto y acción, con un verbo concreto.',
            'Encuadre, ángulo y lente.',
            'Luz: fuente, dirección, dureza y temperatura.',
            'Color, textura, formato y exclusiones.',
          ],
        },
        body: ['Los últimos tres se mantienen iguales en todo un proyecto. Es lo que hace que varias imágenes parezcan de la misma sesión.'],
      },
      {
        h2: 'Qué modelo para qué',
        table: {
          caption: 'Modelos de imagen y video según el uso',
          head: ['Uso', 'Modelo'],
          rows: [
            ['Fotos de una persona real con identidad fiel', 'Nano Banana Pro'],
            ['Look editorial o de moda', 'Soul 2.0 con Soul ID'],
            ['Editar fondo u objetos por instrucción', 'Seedream 5.0 o FLUX.2'],
            ['Video con una cara', 'Kling 3.0 o Seedance 2.x'],
            ['Cambiar el ángulo de un video grabado', 'Genjutsu'],
          ],
        },
      },
    ],
    faq: [
      {
        q: '¿Sirve si no uso Higgsfield?',
        a: 'Sí. Los modelos que nombra (Nano Banana Pro, Seedream, Kling, Seedance) también están en otras plataformas, y el método de escribir el prompt por partes funciona en cualquier generador.',
      },
      {
        q: '¿Los nombres de los modelos siguen vigentes?',
        a: 'Están revisados a noviembre de 2026. Cambian cada pocas semanas, así que confirma en la plataforma qué está disponible antes de gastar créditos.',
      },
    ],
  },
  {
    ...PLANTILLA,
    slug: 'plantilla-plan-contenido',
    carpeta: 'plan-contenido',
    title: 'Plantilla de plan de contenido',
    hook: 'Una hoja con 14 columnas para planear el mes por fases, de la idea al enlace publicado.',
    description:
      'Una plantilla de plan de contenido para Google Sheets o Excel, con fases de campaña (curiosidad, valor y venta), pilares, formatos, copy, CTA, responsable y estado.',
    tags: ['Google Sheets', 'Excel', 'Planeación', 'Redes sociales'],
    metaTitle: 'Plantilla de plan de contenido para Google Sheets gratis',
    metaDescription:
      'Descarga gratis una plantilla de plan de contenido para Google Sheets o Excel con fases de campaña, pilares, formatos, copy, CTA, responsable y estado.',
    h1: 'Una plantilla de plan de contenido para organizar el mes por fases y no por relleno',
    keywords: ['plantilla plan de contenido', 'calendario de contenido google sheets', 'parrilla de contenido excel', 'plan de redes sociales plantilla'],
    intent: {
      query: 'plantilla de plan de contenido para redes sociales',
      audience: 'Emprendedores, community managers y equipos pequeños.',
      problem: 'El contenido se decide el mismo día y nadie sabe en qué estado está cada pieza.',
      outcome: 'Una hoja ordenada por fecha y fase, con estados que todo el equipo usa igual.',
    },
    tldr: [
      'Se importa en Google Sheets o Excel en un minuto.',
      'Trae filas de ejemplo para un mes de lanzamiento en tres fases.',
      'Separa la idea del copy final, y el copy del CTA.',
      'Incluye una guía corta para usarla.',
    ],
    sections: [
      {
        h2: 'Las tres fases de un mes de campaña',
        table: {
          caption: 'Fases de la plantilla de plan de contenido',
          head: ['Fase', 'Cuándo', 'Qué busca'],
          rows: [
            ['Curiosidad', 'Semana 1', 'Presentar sin vender todavía'],
            ['Valor y confianza', 'Semanas 2 y 3', 'Mostrar por qué sirve, con pruebas reales'],
            ['Venta', 'Semana 4', 'Oferta clara y urgencia solo si es real'],
          ],
        },
      },
    ],
    faq: [
      {
        q: '¿Cómo la abro en Google Sheets?',
        a: 'Archivo → Importar → Subir, eliges el archivo CSV y marcas "Reemplazar hoja de cálculo". En Excel, Datos → Desde texto/CSV con codificación UTF-8.',
      },
      {
        q: '¿Hay una versión que haga el plan por mí?',
        a: 'Sí: la skill de calendario de contenido para Claude llena estas mismas columnas a partir de tu objetivo del mes.',
      },
    ],
  },
  {
    ...PLANTILLA,
    slug: 'plantilla-estructuras-carrusel',
    carpeta: 'estructuras-carrusel',
    title: 'Estructuras de carrusel',
    hook: 'Cinco estructuras de carrusel, slide por slide, para escribir uno que se guarde en diez minutos.',
    description:
      'Cinco estructuras de carrusel para Instagram y LinkedIn (lista de errores, principios, etapas, antes y después, manifiesto) con qué va en cada slide y una lista de revisión.',
    tags: ['Instagram', 'LinkedIn', 'Carruseles', 'Copywriting'],
    metaTitle: 'Plantillas de carrusel para Instagram y LinkedIn gratis',
    metaDescription:
      'Descarga gratis cinco estructuras de carrusel para Instagram y LinkedIn, slide por slide: lista de errores, principios, etapas, antes y después y manifiesto.',
    h1: 'Cinco estructuras de carrusel, slide por slide, para escribir uno que se guarde',
    keywords: ['estructura de carrusel instagram', 'plantilla carrusel linkedin', 'cómo hacer un carrusel', 'ideas de carrusel'],
    intent: {
      query: 'cómo estructurar un carrusel de instagram',
      audience: 'Marcas y creadores que publican carruseles educativos o de marca personal.',
      problem: 'Los carruseles se escriben como un texto largo partido en pedazos y nadie llega a la última slide.',
      outcome: 'Una estructura por objetivo, con qué va en cada slide, para escribir sin empezar de cero.',
    },
    tldr: [
      'Cinco estructuras, cada una con su objetivo: guardar, posicionarse, comentar, mostrar un resultado o marcar una postura.',
      'Qué va en cada slide, con corchetes para llenar.',
      'Reglas que sirven para todas: una idea por carrusel y un solo CTA.',
      'Lista de revisión antes de publicar.',
    ],
    sections: [
      {
        h2: 'Las cinco estructuras',
        table: {
          caption: 'Estructuras de carrusel y para qué sirve cada una',
          head: ['Estructura', 'Para qué'],
          rows: [
            ['Lista de errores o razones', 'Educar y que lo guarden'],
            ['Principios', 'Posicionarse como alguien que sabe'],
            ['El camino real', 'Que el lector se reconozca y comente'],
            ['Antes, después y el puente', 'Mostrar un resultado sin sonar a anuncio'],
            ['Manifiesto corto', 'Marca personal con una postura clara'],
          ],
        },
      },
    ],
    faq: [
      {
        q: '¿Cuántas slides debe tener un carrusel?',
        a: 'Entre 6 y 8 funciona bien para casi todo. Más de 10 solo si cada slide se sostiene sola.',
      },
      {
        q: '¿Puedo diseñarlos automáticamente?',
        a: 'Sí: el repositorio de generación de carruseles de esta misma página toma un texto y lo convierte en las imágenes listas para publicar.',
      },
    ],
  },
  {
    ...GUIA,
    kind: 'Script de Python',
    group: 'codigo',
    license: 'MIT',
    accent: '#5B4BC4',
    schemaType: 'SoftwareSourceCode',
    language: 'Python',
    slug: 'script-investigacion-reels',
    carpeta: 'investigacion-reels',
    title: 'Script de investigación de reels',
    hook: 'Le das una carpeta de videos y te devuelve hojas de cuadros, transcripciones y un inventario en CSV.',
    description:
      'Un script de Python que revisa una carpeta de reels o tomas propias y deja, por cada video, una hoja de cuadros, la transcripción con tiempos hecha en local con Whisper y una fila en un inventario.',
    tags: ['Python', 'Whisper', 'ffmpeg', 'Investigación'],
    metaTitle: 'Script gratis para transcribir y analizar reels en lote',
    metaDescription:
      'Descarga gratis un script de Python que transcribe y analiza una carpeta de reels en tu computador: hojas de cuadros, transcripciones e inventario en CSV.',
    h1: 'Un script que revisa una carpeta de reels y te dice qué hay en cada uno',
    keywords: ['transcribir reels en lote', 'whisper transcripción local', 'analizar reels de referentes', 'script python videos'],
    intent: {
      query: 'cómo transcribir y analizar muchos reels a la vez',
      audience: 'Creadores y estrategas que estudian referentes o tienen mucho material propio sin revisar.',
      problem: 'Revisar videos uno por uno para saber de qué hablan, cuánto duran y cómo abren toma horas.',
      outcome: 'Un inventario con duración, orientación, cuánto es voz y la transcripción de cada video, en una sola corrida.',
    },
    tldr: [
      'Corre en tu computador: los videos no se suben a ningún servicio.',
      'Por cada video: hoja de 8 cuadros, transcripción con tiempos y fila en el inventario.',
      'Mide cuánto del video es voz, para separar reels a cámara de reels con música.',
      'Es reanudable: si se corta, sigue donde iba.',
    ],
    sections: [
      {
        h2: 'Qué sale',
        table: {
          caption: 'Archivos que genera el script de investigación de reels',
          head: ['Archivo', 'Qué tiene'],
          rows: [
            ['hojas/', 'Una imagen con 8 cuadros de cada video'],
            ['transcripciones/', 'Un .txt por video, con tiempos de inicio y fin'],
            ['inventario.csv', 'Duración, orientación, resolución, fps, segundos de voz y texto'],
            ['resultados.jsonl', 'Los mismos datos, una línea por video'],
          ],
        },
      },
      {
        h2: 'Requisitos',
        list: {
          variant: 'ul',
          items: ['Python 3.10 o superior.', 'ffmpeg y ffprobe instalados.', 'faster-whisper (pip install faster-whisper).'],
        },
      },
    ],
    faq: [
      {
        q: '¿Puedo usarlo con videos de otras cuentas?',
        a: 'Para estudiarlos, sí. Para volver a publicarlos, no: el script sirve para entender cómo están hechos, no para reutilizar contenido ajeno.',
      },
      {
        q: '¿Qué tan rápido es?',
        a: 'Depende del computador y del modelo de Whisper. Con el modelo small, un reel de 30 segundos tarda unos segundos en un portátil reciente; el modelo medium es más preciso con nombres y tildes, pero más lento.',
      },
    ],
  },
].map((d) => ({ ...d, ...(manifest[d.slug] || {}) }))
