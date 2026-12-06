import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { LoopVideo, HorizontalReel, Rise, GrowMedia } from '../LandingKit'

// Landing del caso oasis. Usa la paleta y la tipografía de la marca (Inter), no las
// del sitio: el caso se ve como oasis aunque el visitante tenga el modo oscuro.
// Regla de la marca: gris de base y verde lima SOLO como acento (puntos,
// flechas, un dato, un subrayado). Nunca un fondo ni un bloque grande en lima.
const C = {
  niebla: '#ECEDEE',
  humo: '#F4F5F5',
  plata: '#D7D9DB',
  acero: '#A6AAAE',
  grafito: '#5C6064',
  carbon: '#222426',
  lima: '#C8F03C',
}
const BASE = '/casos/oasis/'
const body = { fontFamily: "'Inter', 'Geist', system-ui, sans-serif" }
const H2 = 'text-[clamp(1.7rem,2.9vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.03em]'
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

/** Punto lima: el acento mínimo de la marca. */
function Dot({ className = '' }) {
  return <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${className}`} style={{ background: C.lima }} />
}

/** Etiqueta mono con su punto lima delante. */
function Label({ children, color = C.grafito }) {
  return (
    <p className={`${mono} flex items-center gap-3`} style={{ color }}>
      <Dot />
      {children}
    </p>
  )
}

const grays = [
  { name: 'Carbón', hex: C.carbon, dark: true },
  { name: 'Grafito', hex: C.grafito, dark: true },
  { name: 'Acero', hex: C.acero },
  { name: 'Plata', hex: C.plata },
  { name: 'Niebla', hex: C.niebla },
  { name: 'Humo', hex: C.humo },
]

const renders = [
  { src: 'oasis-render-computador-retro.webp', alt: 'Computador retro con la firma de oasis en pantalla, render 3D.' },
  { video: 'oasis-semaforo.mp4', poster: 'oasis-render-semaforo.webp', alt: 'Semáforo con el isologo de oasis, animación 3D.' },
  { src: 'oasis-render-teclas.webp', alt: 'Teclado de tres teclas con íconos en los colores de oasis, render 3D.' },
  { src: 'oasis-render-agente-ia.webp', alt: 'Pantalla de un agente de IA con la marca oasis, render 3D.' },
  { src: 'oasis-render-sala-reuniones.webp', alt: 'Sala de reuniones con la marca oasis aplicada, render 3D.' },
  { src: 'oasis-render-propuesta.webp', alt: 'Propuesta comercial impresa con la identidad de oasis, render 3D.' },
]

// Lo que cubre el manual, contado en vez de mostrar sus páginas: las láminas
// del brandbook funcionan dentro del manual, no como imágenes sueltas acá.
// El número es la página real; la 1 es la portada.
const manual = [
  'Concepto',
  'Logotipo',
  'Isologo',
  'Firmas',
  'Área de protección y tamaños',
  'Paleta',
  'Versiones de color',
  'Tipografía',
  'Usos incorrectos',
]

function Media({ item, className = '' }) {
  if (item.video) {
    return <LoopVideo src={BASE + item.video} poster={BASE + item.poster} label={item.alt} className={className} />
  }
  return <img src={BASE + item.src} alt={item.alt} loading="lazy" decoding="async" className={className} />
}

/** Botón píldora como los del sitio de oasis: oscuro, con la flecha en lima. */
function Pill({ href, onClick, children, light = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
      style={{
        background: light ? C.humo : C.carbon,
        color: light ? C.carbon : C.humo,
        boxShadow: '0 14px 30px -14px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.12)',
      }}
    >
      {children}
      <span
        aria-hidden
        className="grid h-7 w-7 place-items-center md:h-9 md:w-9 rounded-full transition-transform duration-300 group-hover:rotate-45"
        style={{ background: light ? C.carbon : 'rgba(255,255,255,.06)', color: C.lima }}
      >
        ↗
      </span>
    </a>
  )
}

export default function OasisLanding({ page }) {
  const behance = page.caseMeta?.externalUrl

  return (
    <div style={{ ...body, background: C.niebla, color: C.carbon }} className="overflow-x-clip">
      {/* 1 · Portada: la firma animada es lo primero que se ve */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-10 md:px-12">
        {/* Franja bajo el menú: en modo oscuro el menú es claro y se perdería
            sobre el gris de la marca. */}
        <div aria-hidden className="-mx-6 h-[5.5rem] md:-mx-12 dark:bg-[#222426]" />
        <div className="pt-6 [&_a]:!text-[#5C6064] [&_span]:!text-[#5C6064] [&_[aria-current]]:!text-[#222426]">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <LoopVideo
            src={BASE + 'oasis-firma-animada.mp4'}
            poster={BASE + 'oasis-portada.webp'}
            label="La firma de oasis dibujándose: isologo de la palmera y logotipo."
            className="aspect-[5/2] w-full max-w-5xl object-cover [mask-image:radial-gradient(closest-side,#000_78%,transparent)] md:aspect-auto md:max-h-[38svh] md:object-contain md:[@media(max-height:760px)]:max-h-[26svh]"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-5">
          <h1
           
            className="text-balance text-[clamp(1.9rem,3.6vw,3.3rem)] font-bold leading-[1.04] tracking-[-0.03em] md:col-span-8"
          >
            {page.h1}
          </h1>
          <div className="hidden md:col-span-4 md:block md:justify-self-end md:pb-1">
            <Label>Identidad · Motion · 3D · 2026</Label>
          </div>
          <p className="max-w-2xl text-pretty text-[15px] leading-normal md:col-span-12 md:text-lg md:leading-relaxed" style={{ color: C.grafito }}>
            Un colectivo de marketing, tecnología y negocios que fundé con un socio. Diseñé toda su identidad, del
            logotipo al manual de marca.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-12">
            <Pill href={profile.whatsappLink} onClick={() => trackWhatsapp('oasis_hero')}>
              Hablemos de tu marca
            </Pill>
            {behance && (
              <Pill href={behance} onClick={() => trackOutbound(behance, 'Ver en Behance')} light>
                Ver en Behance
              </Pill>
            )}
          </div>
        </div>
      </section>

      {/* 2 · La idea en tres palabras. El punto final de "Meta" es el lima:
          la meta es lo único que se marca en color. */}
      <section className="px-6 py-28 md:px-12 md:py-40" style={{ background: C.carbon, color: C.humo }}>
        <Rise>
          <Label color={C.acero}>Tres palabras ordenaron todo</Label>
        </Rise>
        <div className="mt-10 space-y-3">
          {['Colectivo', 'Meta', 'Tecnología'].map((w, i) => (
            <Rise key={w} y={80 + i * 20}>
              <p className="text-[clamp(2.8rem,10vw,9.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
                {w}
                <span style={{ color: w === 'Meta' ? C.lima : C.humo }}>.</span>
              </p>
            </Rise>
          ))}
        </div>
        <Rise className="mt-14 max-w-2xl">
          <p className="text-pretty text-lg leading-relaxed md:text-xl" style={{ color: C.plata }}>
            Nos sumamos para conseguir clientes, abrir mercados y cerrar negocios juntos. El oasis es el lugar al que
            todos quieren llegar y la palmera es su señal.
          </p>
        </Rise>
      </section>

      {/* 3 · Mockups 3D en riel horizontal. Sigue en carbón, pegado a la idea. */}
      <section aria-labelledby="oasis-3d" className="pb-24 md:pb-0" style={{ background: C.carbon, color: C.humo }}>
        <div className="px-6 pb-10 md:px-12 md:pb-0">
          <Label color={C.acero}>Mockups 3D</Label>
          <h2 id="oasis-3d" className={`mt-5 max-w-3xl ${H2}`}>
            Así se ve la marca puesta en objetos
          </h2>
          <p className="mt-4 text-sm" style={{ color: C.acero }}>
            Son renders. El cliente y las cifras que aparecen en ellos son de ejemplo.
          </p>
        </div>
        <HorizontalReel count={renders.length} itemVw={71}>
          {renders.map((r) => (
            <figure key={r.alt} className="w-[85vw] shrink-0 snap-center md:w-[68vw]">
              <Media item={r} className="block aspect-[16/9] w-full rounded-2xl object-cover" />
            </figure>
          ))}
        </HorizontalReel>
      </section>

      {/* 4 · Construcción del logotipo: el video manda, las medidas acompañan */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <Rise>
              <Label>Logotipo sobre módulo</Label>
              <h2 className={`mt-5 ${H2}`}>
                Se puede reconstruir sin el archivo original
              </h2>
            </Rise>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl" style={{ background: C.plata }}>
              {[
                ['16', 'de alto'],
                ['4', 'de trazo'],
                ['24', 'de ancho por letra'],
                ['2,5', 'de espaciado'],
              ].map(([n, l]) => (
                <div key={l} className="p-5" style={{ background: C.humo }}>
                  <dt className="text-3xl font-bold tracking-[-0.04em] md:text-4xl">{n}</dt>
                  <dd className="mt-1 text-sm" style={{ color: C.grafito }}>{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <GrowMedia className="lg:col-span-8">
            <LoopVideo
              src={BASE + 'oasis-construccion-logo.mp4'}
              label="Construcción del logotipo de oasis sobre su retícula."
              className="block aspect-video w-full object-cover"
            />
          </GrowMedia>
        </div>
      </section>

      {/* 5 · El isologo */}
      <section className="px-6 pb-24 md:px-12 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <GrowMedia className="lg:col-span-7">
            <LoopVideo
              src={BASE + 'oasis-palmera.mp4'}
              label="El isologo de oasis: la palmera de siete hojas saliendo del cuadro."
              className="block aspect-video w-full object-cover"
            />
          </GrowMedia>
          <div className="lg:col-span-5">
            <Rise>
              <Label>Isologo</Label>
              <h2 className={`mt-5 ${H2}`}>
                Siete hojas que se escapan del cuadro
              </h2>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.grafito }}>
                La palmera nace dentro de un cuadro y lo rompe: se trabaja dentro de un sistema, pero la meta está
                afuera. Las puntas de las hojas caen sobre una espiral áurea.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      {/* 6 · Paleta viva. Seis grises a todo lo ancho y el lima como una franja
          angosta: el tamaño en pantalla cuenta la regla de uso. */}
      <section aria-labelledby="oasis-paleta">
        <div className="px-6 pb-10 md:px-12">
          <Label>Paleta</Label>
          <h2 id="oasis-paleta" className={`mt-5 max-w-3xl ${H2}`}>
            Seis grises de base. Un lima que solo acompaña.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed" style={{ color: C.grafito }}>
            El color fuerte lo ponen los proyectos de los clientes.
          </p>
        </div>
        <div className="flex flex-col md:h-[60vh] md:flex-row">
          <div className="grid flex-1 grid-cols-2 md:grid-cols-6">
            {grays.map((p) => (
              <div
                key={p.name}
                className="flex aspect-[3/4] flex-col justify-end p-5 md:aspect-auto"
                style={{ background: p.hex, color: p.dark ? C.humo : C.carbon }}
              >
                <p className="text-lg font-semibold tracking-[-0.01em] md:text-xl">{p.name}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] opacity-70">{p.hex}</p>
              </div>
            ))}
          </div>
          <div
            className="flex items-end justify-between p-5 md:w-[7.5%] md:min-w-[96px] md:flex-col md:items-start md:justify-end"
            style={{ background: C.lima, color: C.carbon }}
          >
            <p className="text-lg font-semibold tracking-[-0.01em]">Lima</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
              #C8F03C
              <br />
              acento
            </p>
          </div>
        </div>
      </section>

      {/* 7 · Tipografía: una sola familia, Inter */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.humo }}>
        <Label>Tipografía</Label>
        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:items-center">
          <Rise className="lg:col-span-5">
            <p aria-hidden className="text-[clamp(8rem,22vw,19rem)] font-bold leading-[0.85] tracking-[-0.05em]">Aa</p>
          </Rise>
          <Rise className="min-w-0 lg:col-span-7">
            <h2 className={H2}>Inter para todo</h2>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed" style={{ color: C.grafito }}>
              El logotipo está dibujado a mano, no es una fuente. Títulos, textos y documentos van en Inter, que es libre
              y se lee bien en cualquier tamaño. Los datos y las medidas van en Menlo.
            </p>
            <p className="mt-8 break-words text-[clamp(1rem,1.8vw,1.5rem)] font-medium leading-snug">
              ABCDEFGHIJKLMNÑOPQRSTUVWXYZ
              <br />
              abcdefghijklmnñopqrstuvwxyz 0123456789
            </p>
          </Rise>
        </div>
      </section>

      {/* 8 · Manual de marca, contado en HTML */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-5">
            <Label>Manual de marca</Label>
            <p className="mt-6 text-[clamp(5rem,12vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em]">
              10
            </p>
            <p className="mt-4 max-w-sm text-pretty text-lg leading-relaxed" style={{ color: C.grafito }}>
              páginas con reglas escritas, para que cualquiera del equipo aplique la marca igual.
            </p>
          </Rise>
          <ol className="lg:col-span-7">
            {manual.map((m, i) => (
              <li
                key={m}
                className="flex items-baseline justify-between gap-6 border-t py-4 last:border-b"
                style={{ borderColor: C.plata }}
              >
                <span className="text-lg font-semibold tracking-[-0.01em] md:text-2xl">{m}</span>
                <span className="font-mono text-xs" style={{ color: C.acero }}>{String(i + 2).padStart(2, '0')}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-40" style={{ background: C.carbon, color: C.humo }}>
        <img src={BASE + 'oasis-logotipo.svg'} alt="" aria-hidden className="mx-auto h-10 w-auto opacity-90 invert md:h-14" />
        <p className="mx-auto mt-10 max-w-3xl text-balance text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em]">
          ¿Tu marca necesita un sistema así de medido?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Pill href={profile.whatsappLink} onClick={() => trackWhatsapp('oasis_landing')} light>
            Hablemos de tu marca
          </Pill>
          {behance && (
            <Pill href={behance} onClick={() => trackOutbound(behance, 'Ver en Behance')}>
              Ver en Behance
            </Pill>
          )}
        </div>
      </section>
    </div>
  )
}
