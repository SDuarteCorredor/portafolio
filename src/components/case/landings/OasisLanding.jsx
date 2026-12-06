import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { LoopVideo, HorizontalReel, Rise, GrowMedia } from '../LandingKit'

// Landing del caso oasis. Usa la paleta y la tipografía de la marca, no las del
// sitio: el caso se ve como oasis aunque el visitante tenga el modo oscuro.
const C = {
  niebla: '#ECEDEE',
  humo: '#F4F5F5',
  plata: '#D7D9DB',
  acero: '#A6AAAE',
  grafito: '#5C6064',
  carbon: '#222426',
}
const BASE = '/casos/oasis/'
const font = { fontFamily: "'Inter', 'Geist', system-ui, sans-serif" }
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

const palette = [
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

const laminas = [
  { src: 'oasis-lamina-isologo.webp', alt: 'Lámina del manual: construcción del isologo de la palmera.' },
  { src: 'oasis-lamina-firmas.webp', alt: 'Lámina del manual: firmas horizontal y vertical de oasis.' },
  { src: 'oasis-lamina-versiones-color.webp', alt: 'Lámina del manual: versiones de color de la marca.' },
  { src: 'oasis-lamina-pruebas-fallidas.webp', alt: 'Lámina del manual: pruebas que se descartaron en el proceso.' },
]

function Media({ item, className = '' }) {
  if (item.video) {
    return <LoopVideo src={BASE + item.video} poster={BASE + item.poster} label={item.alt} className={className} />
  }
  return <img src={BASE + item.src} alt={item.alt} loading="lazy" decoding="async" className={className} />
}

export default function OasisLanding({ page }) {
  const behance = page.caseMeta?.externalUrl

  return (
    <div style={{ ...font, background: C.niebla, color: C.carbon }} className="overflow-x-clip">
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
            className="max-h-[52svh] w-full max-w-5xl object-contain"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="text-balance text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] md:col-span-8">
            {page.h1}
          </h1>
          <p className={`${mono} md:col-span-4 md:text-right`} style={{ color: C.grafito }}>
            Identidad de marca · Motion · 3D
            <br />
            2026
          </p>
        </div>
      </section>

      {/* 2 · La idea en tres palabras */}
      <section className="px-6 py-28 md:px-12 md:py-40" style={{ background: C.carbon, color: C.humo }}>
        <Rise>
          <p className={mono} style={{ color: C.acero }}>Tres palabras ordenaron todo</p>
        </Rise>
        <div className="mt-10 space-y-2">
          {['Colectivo.', 'Meta.', 'Tecnología.'].map((w, i) => (
            <Rise key={w} y={80 + i * 20}>
              <p className="text-[clamp(3.2rem,12vw,11rem)] font-semibold leading-[0.9] tracking-[-0.05em]">{w}</p>
            </Rise>
          ))}
        </div>
        <Rise className="mt-14 max-w-2xl">
          <p className="text-pretty text-lg leading-relaxed md:text-xl" style={{ color: C.plata }}>
            Un colectivo de marketing, tecnología y negocios. El oasis es el lugar al que todos quieren llegar y la
            palmera es su señal. La marca es gris a propósito: el color lo ponen los proyectos de los clientes.
          </p>
        </Rise>
      </section>

      {/* 3 · Construcción del logotipo: el video manda, las medidas acompañan */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <Rise>
              <p className={mono} style={{ color: C.grafito }}>Logotipo sobre módulo</p>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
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
                  <dt className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{n}</dt>
                  <dd className="mt-1 text-sm" style={{ color: C.grafito }}>{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <GrowMedia className="lg:col-span-8" >
            <LoopVideo
              src={BASE + 'oasis-construccion-logo.mp4'}
              poster={BASE + 'oasis-lamina-logotipo.webp'}
              label="Construcción del logotipo de oasis sobre su retícula."
              className="block aspect-video w-full object-cover"
            />
          </GrowMedia>
        </div>
      </section>

      {/* 4 · El isologo */}
      <section className="px-6 pb-24 md:px-12 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <GrowMedia className="lg:order-1 lg:col-span-7">
            <LoopVideo
              src={BASE + 'oasis-palmera.mp4'}
              poster={BASE + 'oasis-lamina-isologo.webp'}
              label="El isologo de oasis: la palmera de siete hojas saliendo del cuadro."
              className="block aspect-video w-full object-cover"
            />
          </GrowMedia>
          <div className="lg:order-2 lg:col-span-5">
            <Rise>
              <p className={mono} style={{ color: C.grafito }}>Isologo</p>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Siete hojas que se escapan del cuadro
              </h2>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.grafito }}>
                La palmera nace dentro de un cuadro y lo rompe. Las puntas de las hojas caen sobre una espiral áurea.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      {/* 5 · Paleta viva: los colores son HTML, no una foto de los colores */}
      <section aria-labelledby="oasis-paleta">
        <div className="px-6 pb-10 md:px-12">
          <p className={mono} style={{ color: C.grafito }}>Paleta</p>
          <h2 id="oasis-paleta" className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Solo grises. Sin negro puro, sin blanco puro.
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6">
          {palette.map((p) => (
            <div
              key={p.name}
              className="group flex aspect-[3/4] flex-col justify-end p-5 transition-[flex] md:aspect-auto md:h-[62vh]"
              style={{ background: p.hex, color: p.dark ? C.humo : C.carbon }}
            >
              <p className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">{p.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] opacity-70">{p.hex}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 · Tipografía */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.humo }}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-6">
            <p aria-hidden className="text-[clamp(9rem,26vw,22rem)] font-semibold leading-[0.8] tracking-[-0.06em]">Aa</p>
          </Rise>
          <Rise className="lg:col-span-6">
            <p className={mono} style={{ color: C.grafito }}>Tipografía · Inter</p>
            <p className="mt-6 break-words text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-snug tracking-[-0.02em]">
              ABCDEFGHIJKLMNÑOPQRSTUVWXYZ
              <br />
              abcdefghijklmnñopqrstuvwxyz
              <br />
              0123456789
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg" style={{ color: C.grafito }}>
              <span className="font-normal">Regular</span>
              <span className="font-medium">Medium</span>
              <span className="font-semibold">Semibold</span>
              <span className="font-bold">Bold</span>
            </div>
          </Rise>
        </div>
      </section>

      {/* 7 · Mockups 3D en riel horizontal */}
      <section aria-labelledby="oasis-3d" className="py-24 md:py-0" style={{ background: C.carbon, color: C.humo }}>
        <div className="px-6 pb-10 md:px-12 md:pb-0 md:pt-32">
          <p className={mono} style={{ color: C.acero }}>Mockups 3D</p>
          <h2 id="oasis-3d" className="mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            La marca puesta en objetos que el colectivo usa de verdad
          </h2>
        </div>
        <HorizontalReel count={renders.length} itemVw={64}>
          {renders.map((r) => (
            <figure key={r.alt} className="w-[85vw] shrink-0 snap-center md:w-[58vw]">
              <Media item={r} className="block aspect-[16/9] w-full rounded-2xl object-cover" />
            </figure>
          ))}
        </HorizontalReel>
      </section>

      {/* 8 · Manual de marca */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <Rise>
          <p className={mono} style={{ color: C.grafito }}>Manual de marca · 10 páginas</p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Reglas escritas para que cualquiera del equipo la aplique igual
          </h2>
        </Rise>
        <GrowMedia className="mt-14">
          <img
            src={BASE + 'oasis-lamina-logotipo.webp'}
            alt="Lámina del manual: logotipo de oasis con su retícula y medidas."
            loading="lazy"
            className="block aspect-[16/10] w-full object-cover"
          />
        </GrowMedia>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {laminas.map((l) => (
            <Rise key={l.src}>
              <img src={BASE + l.src} alt={l.alt} loading="lazy" className="block aspect-[16/10] w-full rounded-2xl object-cover" />
            </Rise>
          ))}
        </div>
      </section>

      {/* 9 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-40" style={{ background: C.carbon, color: C.humo }}>
        <img src={BASE + 'oasis-logotipo.svg'} alt="" aria-hidden className="mx-auto h-10 w-auto opacity-90 invert md:h-14" />
        <p className="mx-auto mt-10 max-w-2xl text-balance text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em]">
          ¿Tu marca necesita un sistema así de medido?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('oasis_landing')}
            className="rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: C.humo, color: C.carbon }}
          >
            Hablemos de tu marca
          </a>
          {behance && (
            <a
              href={behance}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackOutbound(behance, 'Ver en Behance')}
              className="rounded-full border px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: C.grafito, color: C.humo }}
            >
              Ver el proyecto en Behance ↗
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
