// ─────────────────────────────────────────────────────────────────────────────
// Servicios con los que Santiago sale a buscar clientes y que no tenían página:
// anuncios con IA, landing pages con automatizaciones, y la zona que atiende en
// persona. Mismo contrato que servicios.js (ver SCHEMA.md).
//
// La página de zona es UNA sola a propósito. Google trata como spam las páginas
// casi iguales por barrio, así que no se duplica para otras localidades.
// ─────────────────────────────────────────────────────────────────────────────

export const serviciosFreelance = [
  // ── Anuncios con IA ───────────────────────────────────────────────────────
  {
    path: '/servicios/anuncios-ia/',
    cluster: 'servicios',
    parent: '/servicios/',
    navLabel: 'Anuncios con IA',

    metaTitle: 'Anuncios con IA para Meta Ads | Piezas, hooks y copy',
    metaDescription:
      'Creo anuncios con inteligencia artificial para Facebook e Instagram: conceptos, hooks, imágenes, video y copy, revisados por un diseñador. Mira cómo trabajo.',
    h1: 'Más ideas de anuncio para probar, sin organizar una sesión de fotos cada vez',
    keywords: ['anuncios con ia', 'creativos para meta ads', 'anuncios con inteligencia artificial colombia', 'diseño de anuncios instagram bogotá', 'hooks para anuncios'],

    intent: {
      type: 'comercial',
      query: 'quién hace anuncios con inteligencia artificial para meta ads en colombia',
      audience: 'Negocios que ya pautan o están por empezar en Facebook e Instagram y siempre terminan usando las mismas dos piezas.',
      problem: 'Producir fotos y video para cada idea cuesta tiempo, así que se prueba poco y los anuncios se desgastan.',
      outcome: 'Un grupo de anuncios con ideas distintas, listos para subir, y claridad sobre qué se está probando con cada uno.',
    },

    tldr: [
      'Entrego anuncios completos para Meta: el concepto, el hook, la imagen o el video, y el copy.',
      'La IA sirve para producir más versiones. La idea, el diseño y la revisión final los hago yo, con más de 6 años de oficio en diseño y marketing.',
      'Tu producto tiene que verse como es: parto de fotos reales y descarto lo que lo cambie.',
      'Cada pieza prueba una idea distinta. Cinco fondos para la misma frase no son cinco anuncios.',
      'Puedes contratar solo las piezas o sumarles el montaje y la gestión de las campañas.',
    ],

    lead:
      'Hago anuncios con inteligencia artificial para Facebook e Instagram: pienso el concepto, escribo el hook y el copy, y produzco la imagen o el video. Sirve cuando necesitas probar varias ideas y no puedes montar una sesión de fotos para cada una. La herramienta acelera la producción, pero no decide qué decirle a tu cliente. Esa parte sigue siendo trabajo de marketing.',
    ctaInline: { label: 'Muéstrame tu producto y hablamos', href: 'whatsapp' },

    sections: [
      {
        h2: 'Qué recibes',
        body: ['El alcance se define según lo que vendes y las campañas que tengas activas. Estas son las piezas con las que se arma un paquete.'],
        table: {
          caption: 'Entregables de un paquete de anuncios con IA',
          head: ['Entregable', 'Qué es', 'Para qué sirve'],
          rows: [
            ['Conceptos', 'Las ideas de fondo: un problema, un uso, una objeción, un antojo', 'Probar razones de compra distintas'],
            ['Hooks', 'La primera frase o el primer segundo de cada anuncio', 'Que la persona se detenga'],
            ['Imágenes', 'Piezas para feed e historias con tu producto y tu marca', 'Mostrar la oferta sin que haya que explicarla'],
            ['Video corto', 'Escenas generadas o animadas a partir de una imagen', 'Tener movimiento sin un rodaje completo'],
            ['Copy', 'Texto principal, título y descripción', 'Decir el precio, la condición y el siguiente paso'],
          ],
        },
      },
      {
        h2: 'Cómo hago un anuncio con IA',
        list: {
          variant: 'ol',
          title: 'El proceso, paso a paso',
          items: [
            'Reviso tu producto, tus anuncios actuales y lo que preguntan tus clientes antes de comprar.',
            'Escribo los conceptos y los hooks. Los apruebas antes de generar una sola imagen.',
            'Genero las piezas a partir de fotos reales del producto y de tu guía de marca, si la tienes.',
            'Corrijo a mano: producto, textos, manos, logos y luz. Lo que no pasa la revisión no se entrega.',
            'Entrego los archivos en los formatos de Meta, con el copy y la idea que prueba cada uno.',
          ],
        },
        subsections: [
          {
            h3: 'Qué necesito de tu lado',
            list: {
              variant: 'check',
              items: [
                'Fotos claras del producto, aunque sean de celular.',
                'Precio, condiciones y zona de entrega o atención.',
                'Logo, colores y tipografías, si ya existen.',
                'Las preguntas y dudas que más te repiten por WhatsApp.',
              ],
            },
          },
        ],
      },
      {
        h2: 'Dónde uso IA y dónde prefiero una foto real',
        body: ['No todo anuncio mejora con IA. Si el cliente va a recibir algo distinto a lo que vio, el anuncio salió caro aunque la imagen sea bonita.'],
        table: {
          caption: 'Cuándo conviene generar una imagen con IA y cuándo usar una foto real',
          head: ['Situación', 'Qué recomiendo'],
          rows: [
            ['Cambiar el fondo o la escena de un producto', 'IA, partiendo de la foto real'],
            ['Probar varias ideas antes de invertir en producción', 'IA'],
            ['Un plato de tu restaurante', 'Foto real: el cliente espera recibir eso'],
            ['Tu equipo, tu local o un cliente', 'Foto real y con permiso'],
            ['Testimonios y resultados', 'Solo reales. No genero personas que opinen de tu producto'],
          ],
        },
        subsections: [
          {
            h3: 'La etiqueta de IA en Meta',
            body: ['Meta puede mostrar un aviso de «Información de IA» en anuncios creados o editados de forma importante con inteligencia artificial, también cuando se hicieron con herramientas de terceros. Es normal y lo tengo en cuenta al decidir qué pieza va con IA y cuál no.'],
          },
        ],
      },
      {
        h2: 'Solo las piezas o también las campañas',
        body: [
          'Si ya tienes quien maneje la cuenta, entrego los anuncios listos para subir. Si no, me encargo también de la pauta: el método está en /servicios/meta-ads/. Y si el anuncio lleva a una página que no convence, conviene revisar /servicios/landing-pages/ antes de aumentar la inversión.',
          'Para ver cómo pienso las imágenes antes de generarlas, publiqué gratis mi guía en /recursos/guia-prompts-higgsfield/.',
        ],
      },
    ],

    faq: [
      { q: '¿Los anuncios hechos con IA funcionan en Meta Ads?', a: 'Pueden funcionar igual que cualquier otro anuncio: depende de la idea, la oferta y de que el producto se entienda. La ventaja de la IA es que permite probar más ideas en menos tiempo. No garantiza ventas, y por eso cada pieza se mide.' },
      { q: '¿Meta permite anuncios creados con inteligencia artificial?', a: 'Sí. Tienen que cumplir las mismas políticas de publicidad que los demás, y Meta puede añadirles un aviso de «Información de IA». Lo que no se debe hacer es mostrar un producto, un resultado o un testimonio que no existe.' },
      { q: '¿Se va a notar que la imagen es de IA?', a: 'Reviso y corrijo cada pieza para que el producto, los textos y las manos se vean bien. Si una idea no queda creíble con IA, te lo digo y propongo hacerla con una foto real.' },
      { q: '¿Cuánto cuesta un paquete de anuncios con IA?', a: 'Depende de cuántos conceptos y formatos necesites y de si hay video. No publico una tarifa única: miramos tu caso y te paso una propuesta con las piezas exactas por escrito.' },
      { q: '¿Puedo usar las piezas en otros canales?', a: 'Sí. Las diseño para Meta, y si también las quieres para tu página, WhatsApp u otra red, lo definimos al inicio para entregarlas en esos tamaños.' },
    ],

    related: [
      { path: '/servicios/meta-ads/', label: 'Meta Ads', note: 'La gestión de la cuenta: presupuesto, públicos, medición y rotación de piezas.' },
      { path: '/servicios/landing-pages/', label: 'Landing pages', note: 'La página a la que llega quien hace clic en el anuncio.' },
      { path: '/trabajo/limonada-pink/', label: 'Caso Limonada Pink', note: 'Brand book, tienda en línea y campañas en Meta y Google Ads.' },
      { path: '/recursos/guia-prompts-higgsfield/', label: 'Guía de prompts', note: 'Cómo escribo los prompts de foto y video. Es gratis.' },
    ],

    image: {
      src: '/og/anuncios-ia-meta-ads-bogota.png',
      alt: 'Tarjeta del servicio de anuncios con inteligencia artificial para Meta Ads de Iván Santiago Duarte',
      width: 1200, height: 630,
    },
    schemaType: 'Service',
    updated: '2026-12-23',
    priority: 0.8,
  },

  // ── Landing pages y automatizaciones ──────────────────────────────────────
  {
    path: '/servicios/landing-pages/',
    cluster: 'servicios',
    parent: '/servicios/',
    navLabel: 'Landing pages y automatización',

    metaTitle: 'Landing pages en Bogotá con WhatsApp y automatización',
    metaDescription:
      'Diseño landing pages para campañas y las conecto con WhatsApp, formularios y tu CRM usando n8n, para que ningún contacto se quede sin respuesta. Escríbeme.',
    h1: 'Una página que explica tu oferta y un sistema que no deja perder el contacto',
    keywords: ['landing pages bogotá', 'diseño de landing page colombia', 'automatización whatsapp negocios', 'automatizaciones n8n bogotá', 'formulario a crm'],

    intent: {
      type: 'comercial',
      query: 'diseño de landing page con whatsapp y automatización en bogotá',
      audience: 'Negocios de servicios, restaurantes y marcas que reciben contactos por anuncios, Instagram o Google.',
      problem: 'La gente llega a un perfil o a una página que no responde sus dudas, y los que escriben se pierden entre chats.',
      outcome: 'Una página con un solo objetivo, y cada contacto guardado y avisado a la persona que lo atiende.',
    },

    tldr: [
      'Una landing page es una página con un solo objetivo: que la persona escriba, reserve, compre o deje sus datos.',
      'La entrego con textos, diseño, versión para celular y medición de los contactos.',
      'La automatización hace lo repetido: guardar el contacto, avisarle a tu equipo y enviar la primera respuesta.',
      'Trabajo con n8n, WhatsApp, formularios, hojas de cálculo y el CRM que ya uses.',
      'Si tu proceso cabe en un botón de WhatsApp, te lo digo. No todo negocio necesita automatizar.',
    ],

    lead:
      'Diseño landing pages y las conecto con lo que pasa después del clic. La página responde lo que tu cliente quiere saber antes de escribir: qué es, cuánto toma, dónde queda y qué sigue. La automatización se encarga de que ese contacto llegue a la persona correcta y quede guardado. Se pueden contratar juntas o por separado.',
    ctaInline: { label: 'Envíame tu página o tu Instagram', href: 'whatsapp' },

    sections: [
      {
        h2: 'Cuándo sirve una landing page',
        body: ['Una landing no reemplaza a tu sitio web. Sirve cuando quieres que la persona haga una sola cosa y no se distraiga con diez opciones.'],
        table: {
          caption: 'Situaciones comunes y qué conviene en cada una',
          head: ['Tu situación', 'Qué conviene'],
          rows: [
            ['Pagas anuncios y los mandas al perfil de Instagram', 'Una landing con la oferta del anuncio'],
            ['Vendes un servicio que hay que explicar', 'Una landing con preguntas frecuentes y botón de WhatsApp'],
            ['Quieres recibir reservas o cotizaciones', 'Una landing con formulario corto y aviso inmediato'],
            ['Vendes muchos productos con pago en línea', 'Una tienda, con el servicio de /servicios/ecommerce/'],
            ['Necesitas usuarios, cuentas y datos propios', 'Una aplicación, con el servicio de /servicios/producto-ia/'],
          ],
        },
      },
      {
        h2: 'Qué incluye la página',
        list: {
          variant: 'check',
          items: [
            'Textos escritos a partir de lo que preguntan tus clientes.',
            'Diseño con tu marca, pensado primero para celular.',
            'Un botón principal visible: WhatsApp, formulario, reserva o pago.',
            'Preguntas frecuentes, ubicación y condiciones, para que nadie escriba solo a preguntar lo básico.',
            'Medición de clics y contactos, para saber qué anuncio los trajo.',
            'Título, descripción y estructura para que Google entienda de qué trata.',
          ],
        },
      },
      {
        h2: 'Qué se puede automatizar',
        body: ['Automatizar es que una tarea repetida pase sola, con un registro y un aviso si algo falla. Lo hago con n8n, una herramienta que conecta aplicaciones entre sí.'],
        table: {
          caption: 'Automatizaciones frecuentes para un negocio pequeño',
          head: ['Cuando pasa esto', 'El sistema hace esto'],
          rows: [
            ['Alguien llena el formulario', 'Guarda los datos en tu CRM o en una hoja y le avisa a quien atiende'],
            ['Entra una solicitud fuera de horario', 'Envía una primera respuesta y deja la conversación pendiente'],
            ['Un contacto lleva días sin respuesta', 'Le recuerda a tu equipo que debe escribirle'],
            ['Empieza la semana', 'Envía un resumen de los contactos que llegaron y de dónde vinieron'],
          ],
        },
        subsections: [
          {
            h3: 'Lo que no automatizo',
            body: ['No hago envíos masivos a personas que no pidieron información. Además de ser molesto, puede hacer que WhatsApp limite o bloquee tu número. La automatización responde a quien ya te buscó.'],
          },
        ],
      },
      {
        h2: 'Cómo es el proceso',
        list: {
          variant: 'ol',
          items: [
            'Definimos una sola acción para la página y quién atiende a los contactos.',
            'Escribo los textos y los apruebas antes de diseñar.',
            'Diseño y construyo la página. La revisas en tu celular.',
            'Conecto WhatsApp, formulario y CRM, y hacemos pruebas con contactos de ejemplo.',
            'Publicamos, y te entrego los accesos y una explicación sencilla de cómo funciona.',
          ],
        },
        body: ['Para ver páginas y productos que he diseñado y publicado, mira /trabajo/lumi/ y /trabajo/bimo-academy/. También puedes descargar gratis la herramienta con la que diseño flujos en /recursos/skill-automatizaciones-redes/.'],
      },
    ],

    faq: [
      { q: '¿Qué diferencia hay entre una landing page y una página web?', a: 'Una página web presenta todo el negocio y tiene varias secciones. Una landing page tiene un solo objetivo, como recibir un mensaje o una reserva, y quita lo que distrae. Un negocio puede tener las dos.' },
      { q: '¿Cuánto cuesta una landing page?', a: 'Depende de los textos, las imágenes y las conexiones que necesite. Una página con botón de WhatsApp es más sencilla que una con formulario, CRM y avisos. Te paso una propuesta con el alcance por escrito después de entender tu caso.' },
      { q: '¿Puedo conectar la landing page con WhatsApp?', a: 'Sí. Lo más simple es un botón que abre el chat con un mensaje ya escrito. Si necesitas guardar contactos o responder de forma automática, se puede usar la API de WhatsApp Business, que tiene costos propios de Meta.' },
      { q: '¿Necesito un CRM para automatizar?', a: 'No. Para empezar basta con una hoja de cálculo ordenada. Un CRM vale la pena cuando varias personas atienden contactos o cuando ya no recuerdas en qué quedó cada uno.' },
      { q: '¿La página y las cuentas quedan a mi nombre?', a: 'Sí. El dominio, la página y las cuentas de las herramientas quedan a tu nombre. Yo trabajo con un acceso que puedes retirar cuando quieras.' },
    ],

    related: [
      { path: '/servicios/anuncios-ia/', label: 'Anuncios con IA', note: 'Las piezas que llevan a la gente hasta la página.' },
      { path: '/servicios/google-ads/', label: 'Google Ads', note: 'Para llegarle a quien ya está buscando lo que vendes.' },
      { path: '/recursos/skill-automatizaciones-redes/', label: 'Skill de n8n', note: 'Diseña un flujo por tu cuenta. Es gratis.' },
      { path: '/servicios/producto-ia/', label: 'Producto con IA', note: 'Cuando una página ya no alcanza y necesitas una aplicación.' },
    ],

    image: {
      src: '/og/landing-pages-automatizacion-bogota.png',
      alt: 'Tarjeta del servicio de landing pages y automatizaciones con WhatsApp de Iván Santiago Duarte en Bogotá',
      width: 1200, height: 630,
    },
    schemaType: 'Service',
    updated: '2026-12-23',
    priority: 0.8,
  },

  // ── Zona de visita ────────────────────────────────────────────────────────
  {
    path: '/servicios/chapinero-teusaquillo/',
    cluster: 'servicios',
    parent: '/servicios/',
    navLabel: 'Chapinero y Teusaquillo',
    serviceType: 'Marketing digital para negocios locales',
    areaServed: ['Chapinero, Bogotá', 'Teusaquillo, Bogotá'],

    metaTitle: 'Marketing digital en Chapinero y Teusaquillo, Bogotá',
    metaDescription:
      'Marketing digital para restaurantes, cafés y negocios de Chapinero y Teusaquillo. Visito tu local, reviso cómo te encuentran en Google e Instagram y hablamos.',
    h1: 'Voy a tu negocio, miro cómo te encuentran y te digo qué mejoraría primero',
    keywords: ['marketing digital chapinero', 'marketing digital teusaquillo', 'marketing para restaurantes bogotá', 'publicidad para negocios locales bogotá'],

    intent: {
      type: 'comercial',
      query: 'marketing digital para negocios en chapinero y teusaquillo',
      audience: 'Restaurantes, cafés, tiendas y negocios de servicios con local en Chapinero o Teusaquillo.',
      problem: 'El local funciona, pero en Google y en Instagram falta información, está vieja o no lleva a ninguna parte.',
      outcome: 'Saber qué revisar en tu negocio hoy mismo, y con quién hablar si prefieres que alguien lo resuelva.',
    },

    tldr: [
      'Atiendo en persona negocios de Chapinero y Teusaquillo. El resto del trabajo se hace en remoto.',
      'Antes de hablar de anuncios reviso lo básico: ficha de Google, Instagram, carta o catálogo, y cómo se reserva o se pide.',
      'En Nona, un restaurante, hice la apertura y el contenido; las ventas crecieron 120 %.',
      'Hablas conmigo de principio a fin: soy independiente, no una agencia.',
      'Más abajo está la lista para que lo revises por tu cuenta en unos minutos.',
    ],

    lead:
      'Trabajo con negocios de Chapinero y Teusaquillo que quieren que más gente los encuentre y llegue. Prefiero conocer el local antes de proponer algo: ver qué se vende, cómo atienden y qué pregunta la gente en la puerta. Con eso es más fácil decidir si lo que falta es una buena ficha en Google, mejores piezas, una página o pauta.',
    ctaInline: { label: 'Cuéntame dónde queda tu negocio', href: 'whatsapp' },

    sections: [
      {
        h2: 'Qué reviso antes de proponer algo',
        body: ['Puedes hacer esta revisión tú mismo, desde el celular y como si fueras un cliente que no te conoce.'],
        list: {
          variant: 'check',
          title: 'Lista para revisar tu negocio',
          items: [
            'Busca en Google Maps lo que vendes más el nombre de tu barrio, sin escribir tu nombre. ¿Apareces?',
            'Abre tu ficha: horario, teléfono, dirección y fotos deben ser los de hoy.',
            'Lee las últimas reseñas. ¿Alguien del negocio las responde?',
            'Entra a tu Instagram. En la primera pantalla debe quedar claro qué vendes, dónde estás y cómo pedir.',
            'Toca el enlace de tu perfil. ¿Abre rápido, se lee bien y lleva a la carta, la reserva o el chat?',
            'Escríbete por WhatsApp desde otro número y mira cuánto demora la respuesta.',
          ],
        },
      },
      {
        h2: 'Por dónde empezar según lo que encuentres',
        table: {
          caption: 'Problema del negocio local y primer arreglo recomendado',
          head: ['Lo que pasa', 'Lo primero que haría', 'Servicio'],
          rows: [
            ['No sales en Google Maps o la ficha está incompleta', 'Completar la ficha y pedir reseñas a clientes reales', '/servicios/seo-sem/'],
            ['Tus publicaciones no muestran bien el producto', 'Fotos reales y piezas con una idea clara', '/servicios/branding/'],
            ['La gente pregunta siempre lo mismo', 'Una página con carta, precios, ubicación y botón de reserva', '/servicios/landing-pages/'],
            ['Todo está en orden, pero te conocen pocos', 'Anuncios para personas que están cerca', '/servicios/meta-ads/'],
            ['Te buscan por un plato o un servicio puntual', 'Campañas en Google para esas búsquedas', '/servicios/google-ads/'],
          ],
        },
      },
      {
        h2: 'Restaurantes y cafés: lo que aprendí en Nona',
        body: [
          'En Nona trabajé la apertura y el contenido, con ventas que crecieron 120 %. En un restaurante el marketing no actúa solo: también cuentan la cocina, el servicio y la ubicación. Lo que sí depende de este trabajo es que la gente entienda qué ofreces y encuentre fácil cómo llegar. El proceso completo está en /trabajo/nona-gastro-bar/.',
        ],
      },
      {
        h2: 'Cómo es la visita',
        list: {
          variant: 'ol',
          items: [
            'Me escribes con el nombre del negocio y la dirección.',
            'Reviso lo que se ve en internet antes de ir.',
            'Acordamos la visita y conversamos en el local con quien toma las decisiones.',
            'Te digo qué mejoraría primero y por qué.',
            'Si quieres avanzar, te envío una propuesta con el alcance por escrito.',
          ],
        },
      },
    ],

    faq: [
      { q: '¿Atiendes solo en Chapinero y Teusaquillo?', a: 'En persona, esas son las zonas donde me concentro. En remoto trabajo con negocios del resto de Bogotá, de Colombia y de otros países.' },
      { q: '¿Cómo hago para que mi negocio aparezca en Google Maps?', a: 'Crea o reclama tu Perfil de Empresa en Google, verifícalo y completa categoría, horario, teléfono, dirección y fotos. Después mantenlo al día y responde las reseñas. Google ordena los resultados según relevancia, distancia y prominencia, así que nadie puede garantizarte el primer lugar.' },
      { q: '¿Un restaurante pequeño debería pagar anuncios?', a: 'Primero conviene tener claros la oferta, la ubicación y la forma de reservar o pedir. Si eso falla, el anuncio lleva gente a un lugar que no responde. Cuando está en orden, se puede pautar para personas que viven, trabajan o pasan cerca.' },
      { q: '¿Qué necesitas para la primera conversación?', a: 'El nombre del negocio, la dirección, tu Instagram o tu página, y qué te gustaría que pasara: más reservas, más pedidos o más visitas entre semana. Con eso llego preparado.' },
    ],

    related: [
      { path: '/trabajo/nona-gastro-bar/', label: 'Caso Nona', note: 'La apertura y el contenido de un restaurante, contados por dentro.' },
      { path: '/servicios/meta-ads/', label: 'Meta Ads', note: 'Anuncios en Facebook e Instagram para gente de la zona.' },
      { path: '/servicios/landing-pages/', label: 'Landing pages', note: 'Carta, ubicación y reservas en una sola página.' },
      { path: '/contacto/', label: 'Contacto', note: 'Canales y qué traer a la primera conversación.' },
    ],

    image: {
      src: '/og/marketing-digital-chapinero-teusaquillo.png',
      alt: 'Tarjeta de marketing digital para negocios de Chapinero y Teusaquillo, en Bogotá, de Iván Santiago Duarte',
      width: 1200, height: 630,
    },
    schemaType: 'Service',
    updated: '2026-12-23',
    priority: 0.8,
  },
]
