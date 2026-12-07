import { Breadcrumbs } from '../../page/Breadcrumbs'
import { CaseCtas, LoopVideo, Rise, GrowMedia } from '../LandingKit'

// Landing del caso BLU Smartphones en Colombia. Todo lo que se ve son piezas del
// proyecto: la web, el arte de Mercado Libre, el banner del K50 y los reels.
// La identidad es de BLU global (tiene su propia guía): aquí se cuenta cómo se
// aplicó, no que se diseñó. Las búsquedas salen de la investigación SEO real.
const C = {
  hielo: '#F3F6FB',
  blanco: '#FFFFFF',
  azul: '#0A35C9',
  noche: '#1E2350',
  tinta: '#05060F',
  gris: '#5B6178',
  linea: '#D5DCEB',
}
const BASE = '/casos/blu/'
const display = 'text-balance font-grotesk text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1] tracking-[-0.035em]'

const CHANNELS = [
  { t: 'Instagram', d: 'Presentaba los equipos y reunía a la comunidad de @colombiaesblu.' },
  { t: 'WhatsApp Business', d: 'Tenía el catálogo y el enlace de compra en el mismo chat.' },
  { t: 'Página web', d: 'Mostraba cada modelo y enviaba a comprarlo.' },
  { t: 'Club VIP', d: 'Guardaba los datos de quien todavía no estaba listo para comprar.' },
]

const SEARCHES = [
  ['blu k50 precio', 'Página del K50'],
  ['blu k20 vs k50', 'Página del K20'],
  ['donde comprar blu en colombia', 'Dónde comprar'],
  ['garantia blu colombia', 'Soporte y garantía'],
]

const REELS = [
  { v: 'blu-reel-k50', alt: 'Reel de BLU: una música muestra su BOLD K50.' },
  { v: 'blu-rock-al-parque', alt: 'Video de BLU en Rock al Parque.' },
]

export default function BluLanding({ page }) {
  return (
    <div className="overflow-x-clip" style={{ background: C.hielo, color: C.tinta }}>
      {/* 1 · Portada: el producto */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12" style={{ background: `linear-gradient(160deg, ${C.blanco} 0%, ${C.hielo} 70%)` }}>
        {/* Franja bajo el menú, para que el menú se lea en modo oscuro. */}
        <div aria-hidden className="-mx-6 h-[5.5rem] md:-mx-12 dark:bg-[#0B0E24]" />
        <div className="pt-6 [&_a]:!text-[#5B6178] [&_span]:!text-[#5B6178] [&_[aria-current]]:!text-[#0B0E24]">
          <Breadcrumbs path={page.path} />
        </div>
        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img src={BASE + 'blu-logo.svg'} alt="BLU Smartphones" width="1422" height="536" className="h-auto w-32 md:w-44" />
            <h1 className={`mt-7 max-w-[19ch] ${display}`} style={{ color: C.noche }}>{page.h1}</h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              La marca de celulares de Estados Unidos necesitaba página, redes y un lugar donde vender. Me encargué de
              conectar todo.
            </p>
            <CaseCtas meta={page.caseMeta} label="Hablemos de tu proyecto" source="blu_hero" solid={{ background: C.noche, color: C.blanco }} line="rgba(11,14,36,.3)" className="mt-8" />
          </div>
          <div className="lg:col-span-6">
            <img
              src={BASE + 'blu-k50-perfil.webp'}
              alt="BOLD K50 de BLU en azul noche, visto de espaldas con su cámara circular de 64 MP."
              width="1200"
              height="1200"
              className="nova-float mx-auto w-[85%] max-w-[min(560px,70svh)] mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 2 · La página web */}
      <section className="relative" style={{ background: '#000', color: C.blanco }}>
        {/* La foto trae el tercio de arriba en negro: ahí va el texto. */}
        <Rise className="relative z-10 px-6 pt-20 md:px-12 lg:absolute lg:inset-x-0 lg:top-0 lg:pt-24">
          <h2 className={`max-w-[18ch] ${display}`}>Una página con un solo destino: comprar</h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80">
            La hice en WordPress. Reunía los equipos, el soporte y el Club VIP, y el botón de compra llevaba a Mercado Libre.
          </p>
        </Rise>
        <img src={BASE + 'blu-web.webp'} alt="Página de BLU Colombia en un portátil: anuncia la llegada a Mercado Libre, con el BOLD K50 y el botón para comprar." width="2000" height="1500" loading="lazy" className="block h-auto w-full max-lg:-mt-6 max-lg:aspect-square max-lg:object-cover max-lg:object-[58%_50%]" />
      </section>

      {/* 3 · Los canales y Mercado Libre */}
      <section className="overflow-hidden" style={{ background: C.azul, color: C.blanco }}>
        <div className="grid gap-x-12 lg:grid-cols-12">
          <div className="px-6 py-20 md:px-12 md:py-28 lg:col-span-6">
            <Rise>
              <h2 className={display}>Todos los canales llevaban a Mercado Libre</h2>
            </Rise>
            <ul className="mt-10">
              {CHANNELS.map((c) => (
                <li key={c.t} className="grid gap-x-6 gap-y-1 border-t border-white/25 py-5 sm:grid-cols-[11rem_1fr]">
                  <h3 className="font-grotesk text-lg font-bold tracking-[-0.02em]">{c.t}</h3>
                  <p className="text-pretty leading-relaxed opacity-85">{c.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-end justify-end lg:col-span-6">
            <img src={BASE + 'blu-mercado-libre.webp'} alt="Arte para la página: cuatro celulares BLU salen de una caja de Mercado Libre." width="1352" height="1227" loading="lazy" className="block h-auto w-full max-w-[760px]" />
          </div>
        </div>
      </section>

      {/* 4 · SEO */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <h2 className={display} style={{ color: C.noche }}>En Colombia, «Blu» también es una emisora</h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              Para que Google no confundiera la marca con Blu Radio, investigué cómo se buscan los celulares y le asigné a
              cada búsqueda una página.
            </p>
          </Rise>
          <dl className="lg:col-span-7">
            {SEARCHES.map(([q, to]) => (
              <div key={q} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t py-6 last:border-b" style={{ borderColor: C.linea }}>
                <dt className="font-grotesk text-[clamp(1.25rem,2.2vw,2rem)] font-bold tracking-[-0.03em]" style={{ color: C.noche }}>{q}</dt>
                <dd style={{ color: C.gris }}>{to}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 5 · Reels */}
      <section className="px-6 py-20 md:px-12 md:py-32" style={{ background: C.tinta, color: C.blanco }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <h2 className={display}>El celular, en manos de músicos</h2>
            <p className="mt-6 max-w-sm text-pretty text-lg leading-relaxed opacity-80">
              Grabamos un reel con una artista y fuimos a Rock al Parque, para mostrar los equipos en uso.
            </p>
          </Rise>
          <div className="flex justify-center gap-5 md:gap-8 lg:col-span-7">
            {REELS.map((x, i) => (
              <GrowMedia key={x.v} className={`w-[46%] max-w-[300px] ${i === 1 ? 'mt-16' : ''}`}>
                <LoopVideo src={BASE + x.v + '.mp4'} poster={BASE + x.v + '.webp'} label={x.alt} className="block aspect-[9/16] w-full object-cover" />
              </GrowMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · La marca aplicada */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-7">
            <h2 className={display} style={{ color: C.noche }}>La marca de BLU, en piezas para Colombia</h2>
          </Rise>
          <Rise className="lg:col-span-5">
            <p className="max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              BLU ya tenía su guía de marca. La seguí en los banners, en las redes y en este montaje de stand.
            </p>
          </Rise>
        </div>
        <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-2">
          <img src={BASE + 'blu-banner-k50.webp'} alt="Banner del BOLD K50 5G en un monitor: «El mejor smartphone solo para ti»." width="2000" height="1250" loading="lazy" className="aspect-[4/3] h-full w-full rounded-3xl object-cover" />
          <img src={BASE + 'blu-stand.webp'} alt="Montaje de un stand de BLU Smartphones con el logo en una cara y el BOLD K50 en la otra." width="2000" height="1500" loading="lazy" className="aspect-[4/3] h-full w-full rounded-3xl object-cover" />
        </div>
      </section>

      {/* 7 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.noche, color: C.blanco }}>
        <p className={`mx-auto max-w-3xl ${display}`}>¿Tu marca va a llegar a un mercado nuevo?</p>
        <CaseCtas meta={page.caseMeta} label="Hablemos de tu proyecto" source="blu_landing" solid={{ background: C.blanco, color: C.noche }} line="rgba(255,255,255,.3)" className="mt-10 justify-center" />
      </section>
    </div>
  )
}
