import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { LoopVideo, Rise, GrowMedia } from '../LandingKit'

// Landing del caso BLU Smartphones: fondo claro de tienda, el azul noche del
// BOLD K50 y un cian eléctrico de acento. El proyecto fue de punta a punta,
// así que la página recorre la cadena: marca → tienda → contenido → medición.
const C = {
  hielo: '#F3F6FB',
  blanco: '#FFFFFF',
  noche: '#1E2350',
  tinta: '#0B0E24',
  gris: '#5B6178',
  linea: '#DCE2EE',
  cian: '#00C2FF',
}
const BASE = '/casos/blu/'
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

function Eyebrow({ children, light = false }) {
  return (
    <p className={`${mono} flex items-center gap-2.5`} style={{ color: light ? '#9FE6FF' : C.noche }}>
      <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: C.cian }} />
      {children}
    </p>
  )
}

const CHAIN = [
  { n: '01', t: 'Identidad', d: 'Reglas de marca pensadas también para la tienda y las redes.' },
  { n: '02', t: 'Tienda', d: 'La ficha de producto como la pieza donde se gana la venta.' },
  { n: '03', t: 'Contenido', d: 'Piezas para redes con el producto en la mano de la gente.' },
  { n: '04', t: 'Medición', d: 'Qué es una conversión, decidido antes de construir.' },
]

const FICHA = [
  'Especificaciones legibles y comparables',
  'Fotografía consistente en todo el catálogo',
  'Garantía, compatibilidad y qué trae la caja, en la misma página',
  'Lo que diferencia arriba; lo que describe, abajo',
]

export default function BluLanding({ page }) {
  const behance = page.caseMeta?.externalUrl

  return (
    <div className="overflow-x-clip" style={{ background: C.hielo, color: C.tinta }}>
      {/* 1 · Portada: el producto primero */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12" style={{ background: `linear-gradient(160deg, ${C.blanco} 0%, ${C.hielo} 70%)` }}>
        {/* Franja bajo el menú, para que el menú se lea en modo oscuro. */}
        <div aria-hidden className="-mx-6 h-[5.5rem] md:-mx-12 dark:bg-[#0B0E24]" />
        <div className="pt-6 [&_a]:!text-[#5B6178] [&_span]:!text-[#5B6178] [&_[aria-current]]:!text-[#0B0E24]">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>BLU Smartphones · 2025</Eyebrow>
            <h1 className="mt-7 max-w-[16ch] text-balance font-grotesk text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em]" style={{ color: C.noche }}>
              {page.h1}
            </h1>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              Identidad, tienda en línea, contenido y analítica en un solo encargo, para que nadie le eche la culpa al
              eslabón anterior.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div aria-hidden className="absolute inset-[15%] rounded-full blur-3xl" style={{ background: C.cian, opacity: 0.18 }} />
            <img
              src={BASE + 'blu-k50-perfil.webp'}
              alt="BOLD K50 de BLU en azul noche, visto de espaldas con su cámara circular de 64 MP."
              width="1200"
              height="1200"
              className="nova-float relative mx-auto w-[85%] max-w-[560px] mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 2 · La cadena completa */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.noche, color: C.blanco }}>
        <Rise>
          <Eyebrow light>Un solo encargo</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-grotesk text-[clamp(2rem,4.2vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.035em]">
            Cuatro frentes que suelen ir por separado, <span style={{ color: C.cian }}>en una sola línea.</span>
          </h2>
        </Rise>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-[1.4rem] hidden h-px md:block" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,194,255,.6), transparent)' }} />
          {CHAIN.map((s, i) => (
            <Rise key={s.t} y={40 + i * 20}>
              <li className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-full font-mono text-xs" style={{ background: C.tinta, border: `1px solid ${C.cian}`, color: C.cian }}>
                  {s.n}
                </span>
                <p className="mt-6 font-grotesk text-2xl font-bold tracking-[-0.02em]">{s.t}</p>
                <p className="mt-2 max-w-[26ch] text-sm leading-relaxed opacity-70">{s.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </section>

      {/* 3 · La ficha de producto, dibujada en HTML */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <Eyebrow>La pieza central</Eyebrow>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]" style={{ color: C.noche }}>
              En electrónica, la venta se gana o se pierde en la ficha de producto.
            </h2>
            <ul className="mt-8 space-y-3">
              {FICHA.map((f) => (
                <li key={f} className="flex gap-3 text-base leading-relaxed" style={{ color: C.gris }}>
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: C.cian }} />
                  {f}
                </li>
              ))}
            </ul>
          </Rise>

          <Rise className="lg:col-span-7">
            <div className="grid overflow-hidden rounded-3xl border shadow-[0_40px_90px_-40px_rgba(30,35,80,.45)] md:grid-cols-2" style={{ background: C.blanco, borderColor: C.linea }}>
              <div className="flex items-center justify-center p-6" style={{ background: '#F7F8FB' }}>
                <img src={BASE + 'blu-k50-frente.webp'} alt="BOLD K50 de frente y de espaldas." loading="lazy" width="1200" height="1200" className="w-full max-w-[320px] mix-blend-multiply" />
              </div>
              <div className="p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: C.gris }}>BLU · BOLD</p>
                <p className="mt-2 font-grotesk text-3xl font-extrabold tracking-[-0.03em]" style={{ color: C.noche }}>K50</p>
                <div className="mt-6 divide-y text-sm" style={{ borderColor: C.linea }}>
                  {['Cámara', 'Pantalla', 'Batería', 'Memoria'].map((k) => (
                    <div key={k} className="flex items-center justify-between py-3" style={{ borderColor: C.linea }}>
                      <span style={{ color: C.gris }}>{k}</span>
                      {k === 'Cámara' ? (
                        <span className="font-semibold">64 MP</span>
                      ) : (
                        <span aria-hidden className="h-2.5 w-20 rounded-full" style={{ background: C.linea }} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2 text-[11px]">
                  {['Garantía', 'Compatibilidad', 'Qué trae la caja'].map((t) => (
                    <span key={t} className="rounded-full border px-3 py-1" style={{ borderColor: C.linea, color: C.gris }}>{t}</span>
                  ))}
                </div>
                <span className="mt-6 block rounded-full py-3 text-center text-sm font-semibold text-white" style={{ background: C.noche }}>
                  Agregar al carrito
                </span>
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: C.gris }}>Esquema de la ficha, redibujado en HTML</p>
          </Rise>
        </div>
      </section>

      {/* 4 · Contenido para redes: los videos reales */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.tinta, color: C.blanco }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-4">
            <Eyebrow light>Contenido</Eyebrow>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              El teléfono en la mano de la gente, no sobre un fondo blanco.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed opacity-70">
              Reels con músicos y cobertura en Rock al Parque, pensados para que el producto se vea usado.
            </p>
          </Rise>
          <div className="flex justify-center gap-5 md:gap-8 lg:col-span-8">
            {[
              { v: 'blu-reel-k50', alt: 'Reel de BLU: una música muestra su BOLD K50.' },
              { v: 'blu-rock-al-parque', alt: 'Video de BLU en Rock al Parque.' },
            ].map((x, i) => (
              <GrowMedia key={x.v} className={`w-[44%] max-w-[300px] rounded-[2rem] border-[6px] ${i === 1 ? 'mt-16' : ''}`}>
                <LoopVideo src={BASE + x.v + '.mp4'} poster={BASE + x.v + '.webp'} label={x.alt} className="block aspect-[9/16] w-full object-cover" />
              </GrowMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Medición desde el principio */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-6">
            <Eyebrow>Medición</Eyebrow>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]" style={{ color: C.noche }}>
              Qué cuenta como conversión se decide <span style={{ color: C.cian }}>antes</span> de construir la tienda.
            </h2>
          </Rise>
          <div className="space-y-3 lg:col-span-6">
            {['Visita', 'Ficha de producto', 'Carrito', 'Compra'].map((s, i) => (
              <Rise key={s} y={30 + i * 15}>
                <div
                  className="flex items-center justify-between rounded-2xl px-6 py-4"
                  style={{ width: `${100 - i * 16}%`, background: i === 3 ? C.noche : C.blanco, color: i === 3 ? C.blanco : C.noche, border: `1px solid ${C.linea}` }}
                >
                  <span className="font-grotesk text-lg font-bold">{s}</span>
                  <span className="font-mono text-[11px] opacity-60">evento {String(i + 1).padStart(2, '0')}</span>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.noche, color: C.blanco }}>
        <p className="mx-auto max-w-3xl text-balance font-grotesk text-[clamp(1.7rem,3.4vw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
          ¿Tu proyecto está partido entre proveedores?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('blu_landing')}
            className="rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: C.cian, color: C.tinta }}
          >
            Hablemos de tu proyecto
          </a>
          {behance && (
            <a
              href={behance}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackOutbound(behance, 'Ver en Behance')}
              className="rounded-full border px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'rgba(255,255,255,.3)' }}
            >
              Ver el caso en Behance ↗
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
