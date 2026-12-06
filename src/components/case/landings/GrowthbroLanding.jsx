import { Breadcrumbs } from '../../page/Breadcrumbs'
import { CaseCtas, Rise, GrowMedia } from '../LandingKit'
import { MITAD_DERECHA, MITAD_IZQUIERDA } from './growthbroIsotipo'

// Landing del caso GrowthBro, incubadora de negocios. La idea de la marca es un
// portal: entra una idea y sale un negocio. La paleta sale de los tomos: papel,
// negro y el morado de la marca.
const C = {
  negro: '#07060B',
  hondo: '#110D1F',
  morado: '#5A20FB',
  lila: '#B9A4FF',
  papel: '#EFEDE8',
  tinta: '#15121F',
  gris: '#5A5566',
  niebla: '#CFC8E6',
  blanco: '#FFFFFF',
}
const BASE = '/casos/growthbro/'
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'
const h2 = 'font-grotesk text-[clamp(1.65rem,2.8vw,2.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em]'

function Eyebrow({ children, color = C.lila }) {
  return (
    <p className={`${mono} flex items-center gap-2.5`} style={{ color }}>
      <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: C.morado }} />
      {children}
    </p>
  )
}

/** El isotipo se abre, deja pasar una pieza que sale cambiada, y se cierra. */
function Portal({ className = '' }) {
  return (
    <svg viewBox="-50 -42 272 214" role="img" aria-label="El símbolo de Growth Bro se abre en dos mitades, deja pasar una pieza y se vuelve a cerrar." className={className}>
      <g className="gb-pieza">
        <rect className="gb-idea" x="79" y="58" width="14" height="14" rx="1.5" fill="none" stroke={C.niebla} strokeWidth="1.6" strokeDasharray="3 2.4" />
        <circle className="gb-negocio" cx="86" cy="65" r="10" fill={C.blanco} />
      </g>
      <g className="gb-izquierda" fill={C.morado}>
        {MITAD_IZQUIERDA.map((d) => <path key={d.slice(0, 12)} d={d} />)}
      </g>
      <g className="gb-derecha" fill={C.morado}>
        {MITAD_DERECHA.map((d) => <path key={d.slice(0, 12)} d={d} />)}
      </g>
    </svg>
  )
}

const TOMOS = [
  {
    n: '1',
    etapa: 'La idea',
    t: 'Idea y validación',
    d: 'Para saber si la idea tiene potencial antes de invertir un peso.',
    trae: ['10 señales de que la idea funciona', 'Mapa de validación en 15 minutos', '10 ideas con bajo presupuesto', 'Test: ¿estás listo para emprender?'],
    cover: 'growthbro-tomo-1-idea-validacion',
    coverAlt: 'Portada del tomo 1, Idea y validación: letras moradas sobre papel y una tenista en una cancha azul.',
    pages: [
      ['growthbro-tomo-1-mapa-validacion', 'Página del tomo 1 con el mapa de validación: un rombo morado con cuatro preguntas.'],
      ['growthbro-tomo-1-senales-idea', 'Página del tomo 1 con las diez señales de que una idea de negocio funciona.'],
    ],
  },
  {
    n: '2',
    etapa: 'La oferta',
    t: 'Construcción y oferta',
    d: 'Para convertir la idea validada en algo que se pueda vender.',
    trae: ['El MVP en 7 pasos', 'Diseño de la oferta', 'Buyer persona táctico', 'Pricing inteligente'],
    cover: 'growthbro-tomo-2-construccion-oferta',
    coverAlt: 'Portada del tomo 2, Construcción y oferta: una persona camina con un maletín por un estudio con luces moradas.',
    pages: [
      ['growthbro-tomo-2-mvp-siete-pasos', 'Página del tomo 2 con los siete pasos para armar un MVP, unidos por flechas moradas.'],
      ['growthbro-tomo-2-buyer-persona', 'Página del tomo 2 con la ficha para definir a quién se le vende.'],
    ],
  },
  {
    n: '3',
    etapa: 'El lanzamiento',
    t: 'Lanzamiento y tracción',
    d: 'Para conseguir los primeros clientes con método, sin gastar de más.',
    trae: ['Lanzamiento rápido en 7 días', 'Canales de bajo costo', 'Máquina básica de ventas', 'Confianza sin casos de éxito'],
    cover: 'growthbro-tomo-3-lanzamiento-traccion',
    coverAlt: 'Portada del tomo 3, Lanzamiento y tracción: una persona de espaldas, con maletín, frente a un ventanal futurista.',
    pages: [
      ['growthbro-tomo-3-lanzamiento-siete-dias', 'Página del tomo 3 con el plan de lanzamiento en siete días.'],
      ['growthbro-tomo-3-maquina-ventas', 'Página del tomo 3 con los cuatro pasos de una conversación de venta.'],
    ],
  },
]

const REELS = [
  ['growthbro-reel-de-idea-a-negocio', 'Portada de reel de Growth Bro: «De idea a negocio».'],
  ['growthbro-reel-esto-es-estrategia', 'Portada de reel de Growth Bro: «Esto es estrategia».'],
  ['growthbro-reel-el-poder-del-desorden', 'Portada de reel de Growth Bro: «El poder del desorden».'],
  ['growthbro-reel-negocios-y-likes', 'Portada de reel de Growth Bro: «Negocios y likes».'],
]

const HICE = [
  ['Logo e identidad', 'El símbolo del portal, el morado y cómo se usan.'],
  ['Los tres tomos', 'Portadas, páginas internas y un mismo sistema para los tres.'],
  ['El sitio web', 'La estructura del inicio y su línea visual.'],
  ['Reels e Instagram', 'Contenido en video y portadas que se reconocen en el perfil.'],
]

export default function GrowthbroLanding({ page }) {
  return (
    <div className="overflow-x-clip" style={{ background: C.negro, color: C.blanco }}>
      {/* 1 · Portada: el portal se abre */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-4 md:px-12 lg:pb-10" style={{ background: `radial-gradient(70% 65% at 76% 50%, rgba(90,32,251,.38) 0%, rgba(7,6,11,0) 70%), ${C.negro}` }}>
        <div aria-hidden className="-mx-6 h-[5.5rem] bg-[#F7F6F2] md:-mx-12 dark:bg-transparent" />
        <div className="pt-6 [&_a]:!text-[#CFC8E6] [&_span]:!text-[#CFC8E6] [&_[aria-current]]:!text-white">
          <Breadcrumbs path={page.path} />
        </div>
        <div className="grid flex-1 content-start items-center gap-3 pt-7 lg:grid-cols-12 lg:content-center lg:gap-6 lg:py-6">
          <div className="relative z-10 lg:col-span-6">
            <Eyebrow>GrowthBro · {page.caseMeta.year}</Eyebrow>
            <h1 className="mt-5 max-w-[20ch] lg:mt-6 text-balance font-grotesk text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1] tracking-[-0.04em]">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed md:text-lg lg:mt-6" style={{ color: C.niebla }}>
              Identidad, tres guías para emprender, sitio web y redes para una incubadora de negocios.
            </p>
            <CaseCtas meta={page.caseMeta} label="Hablemos de tu marca" source="growthbro_hero" solid={{ background: C.blanco, color: C.morado }} line="rgba(255,255,255,.5)" className="mt-6 lg:mt-8" />
          </div>
          <div className="lg:col-span-6">
            <Portal className="mx-auto w-full max-w-[min(300px,30svh)] drop-shadow-[0_0_60px_rgba(90,32,251,.55)] lg:max-w-[min(620px,78svh)]" />
          </div>
        </div>
      </section>

      {/* 2 · La marca */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.hondo }}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Rise className="lg:col-span-7">
            <Eyebrow>La marca</Eyebrow>
            <h2 className={`${h2} mt-5 max-w-2xl`}>Un portal: el negocio lo cruza y sale mejor de como entró.</h2>
          </Rise>
          <Rise className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed lg:pt-9" style={{ color: C.niebla }}>
              De ahí sale el símbolo: dos bandas curvas que se encuentran en el centro. El morado es el color principal y
              aparece en todas las piezas.
            </p>
          </Rise>
        </div>
        <GrowMedia className="mt-14 rounded-3xl">
          <picture>
            <source srcSet={BASE + 'growthbro-portada-portal.avif'} type="image/avif" />
            <img src={BASE + 'growthbro-portada-portal.webp'} alt="El logo de Growth Bro Consulting encendido en el centro de un portal de dos bandas curvas moradas." loading="lazy" width="1920" height="1080" className="block w-full" />
          </picture>
        </GrowMedia>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[
            [C.morado, C.blanco, '', 'Sobre morado'],
            [C.negro, C.blanco, '', 'Sobre negro'],
            [C.papel, C.tinta, 'invert', 'Sobre papel'],
          ].map(([bg, fg, filtro, l]) => (
            <div key={l} className="flex aspect-[16/9] flex-col justify-between rounded-3xl p-6" style={{ background: bg, color: fg }}>
              <img src={BASE + 'growthbro-logo-blanco.svg'} alt={`Logo de Growth Bro Consulting ${l.toLowerCase()}.`} loading="lazy" width="801" height="130" className={`m-auto w-[72%] ${filtro}`} />
              <span className="flex justify-between font-mono text-[11px]"><span>{l}</span><span>{bg}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 · Los tres tomos, sobre papel */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.papel, color: C.tinta }}>
        <Rise>
          <Eyebrow color={C.morado}>Los tres tomos</Eyebrow>
          <h2 className={`${h2} mt-5 max-w-3xl`}>
            El recorrido de un negocio, <span style={{ color: C.morado }}>en tres guías.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed" style={{ color: C.gris }}>
            Afuera parecen una revista. Adentro son herramientas: mapas, pasos y preguntas para llenar.
          </p>
        </Rise>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-36">
          {TOMOS.map((x, i) => (
            <article key={x.n} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Rise className={`lg:col-span-4 ${i === 1 ? 'lg:order-2' : ''}`}>
                <p className={mono} style={{ color: C.morado }}>Tomo {x.n} · {x.etapa}</p>
                <h3 className="mt-4 font-grotesk text-3xl font-extrabold leading-none tracking-[-0.03em] md:text-4xl">{x.t}</h3>
                <p className="mt-4 max-w-sm text-lg leading-relaxed" style={{ color: C.gris }}>{x.d}</p>
                <ol className="mt-7 max-w-sm">
                  {x.trae.map((s, k) => (
                    <li key={s} className="flex gap-4 border-t py-3 text-[15px]" style={{ borderColor: 'rgba(21,18,31,.15)' }}>
                      <span className="font-grotesk font-extrabold" style={{ color: C.morado }}>{k + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </Rise>
              <div className={`grid grid-cols-5 items-center gap-3 md:gap-5 lg:col-span-8 ${i === 1 ? 'lg:order-1' : ''}`}>
                <Rise className="col-span-3" y={40}>
                  <img src={BASE + x.cover + '.webp'} alt={x.coverAlt} loading="lazy" width="1000" height="1414" className="block w-full rounded-md shadow-[0_40px_80px_-30px_rgba(21,18,31,.55)]" />
                </Rise>
                <Rise className="col-span-2 space-y-3 md:space-y-5" y={90}>
                  {x.pages.map(([src, alt]) => (
                    <img key={src} src={BASE + src + '.webp'} alt={alt} loading="lazy" width="900" height="1060" className="block w-full rounded-md shadow-[0_24px_50px_-24px_rgba(21,18,31,.5)]" />
                  ))}
                </Rise>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 grid gap-5 md:mt-36 md:grid-cols-9">
          <img src={BASE + 'growthbro-mockup-tomo-1.webp'} alt="Mockup del tomo 1, de pie sobre un sillón gris con luz dura." loading="lazy" width="1080" height="1080" className="block h-full w-full rounded-3xl object-cover md:col-span-4" />
          <img src={BASE + 'growthbro-mockup-tomo-3.webp'} alt="Mockup del tomo 3, abierto sobre el borde de una mesa, con el símbolo en la contraportada." loading="lazy" width="1280" height="1025" className="block h-full w-full rounded-3xl object-cover md:col-span-5" />
        </div>
      </section>

      {/* 4 · El sitio */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <Rise className="lg:col-span-7">
            <Eyebrow>El sitio web</Eyebrow>
            <h2 className={`${h2} mt-5 max-w-2xl`}>«No leas sobre Growth Bro, aplícalo».</h2>
          </Rise>
          <Rise className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed lg:pt-9" style={{ color: C.niebla }}>
              Esa línea guió el plan del inicio: primero un diagnóstico corto, después guías para usar y al final el
              siguiente paso. Las imágenes son escenarios de color con personas en silueta.
            </p>
          </Rise>
        </div>
        <GrowMedia className="mt-14 rounded-3xl">
          <img src={BASE + 'growthbro-sitio-escenario.webp'} alt="Imagen para el sitio de Growth Bro: siluetas que caminan por un escenario de paneles rosados y morados." loading="lazy" width="1800" height="1029" className="block w-full" />
        </GrowMedia>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <img src={BASE + 'growthbro-sitio-silueta.webp'} alt="Imagen para el sitio de Growth Bro: una persona en silueta frente a un panel naranja." loading="lazy" width="1080" height="608" className="block h-full w-full rounded-3xl object-cover" />
          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl" style={{ background: 'rgba(185,164,255,.25)' }}>
            {['Aprendo', 'Aplico', 'Mido', 'Comparto'].map((s, i) => (
              <li key={s} className="flex min-h-[8.5rem] flex-col justify-between p-5 md:p-7" style={{ background: C.hondo }}>
                <span className="font-mono text-[11px]" style={{ color: C.lila }}>{i + 1}</span>
                <span className="font-grotesk text-2xl font-extrabold tracking-[-0.03em] md:text-3xl">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Redes */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.hondo }}>
        <Rise>
          <Eyebrow>Reels e Instagram</Eyebrow>
          <h2 className={`${h2} mt-5 max-w-2xl`}>Una persona, un fondo oscuro y una frase que se lee de una.</h2>
        </Rise>
        <div className="mt-12 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {REELS.map(([src, alt], i) => (
            <Rise key={src} y={40 + i * 15}>
              <img src={BASE + src + '.webp'} alt={alt} loading="lazy" width="800" height="1000" className="block w-full rounded-2xl" />
            </Rise>
          ))}
        </div>
      </section>

      {/* 6 · Lo que hice */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.papel, color: C.tinta }}>
        <Rise>
          <Eyebrow color={C.morado}>Lo que hice</Eyebrow>
        </Rise>
        <ul className="mt-8">
          {HICE.map(([t, d]) => (
            <li key={t} className="grid gap-2 border-t py-6 md:grid-cols-2 md:items-baseline" style={{ borderColor: 'rgba(21,18,31,.2)' }}>
              <span className="font-grotesk text-2xl font-extrabold tracking-[-0.03em] md:text-4xl">{t}</span>
              <span className="text-base leading-relaxed md:text-lg" style={{ color: C.gris }}>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 7 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.morado }}>
        <p className={`${h2} mx-auto max-w-3xl text-balance`}>¿Tu negocio tiene una buena idea, pero todavía no se ve?</p>
        <CaseCtas meta={page.caseMeta} label="Hablemos de tu marca" source="growthbro_landing" solid={{ background: C.blanco, color: C.morado }} line="rgba(255,255,255,.5)" className="mt-10 justify-center" />
      </section>
    </div>
  )
}
