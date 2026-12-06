import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { LoopVideo, Rise, GrowMedia } from '../LandingKit'

// Landing del caso AIISO Consulting: consultora de sistemas ISO e IA.
// Noche profunda de base y el degradado del símbolo (azul eléctrico → cian)
// como única luz. Los colores son las paradas del degradado del logo.
const C = {
  noche: '#06082A',
  hondo: '#0C0F3D',
  azul: '#1713F2',
  medio: '#2071E7',
  cian: '#27AAE1',
  blanco: '#FFFFFF',
  niebla: '#C9D3FF',
}
const DEG = `linear-gradient(120deg, ${C.azul} 0%, ${C.medio} 55%, ${C.cian} 100%)`
const BASE = '/casos/aiiso/'
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

function Eyebrow({ children }) {
  return (
    <p className={`${mono} flex items-center gap-2.5`} style={{ color: C.niebla }}>
      <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: DEG }} />
      {children}
    </p>
  )
}

// Mapa del sitio: las secciones reales que se diseñaron.
const SITIO = ['Inicio', 'Quiénes somos', 'Servicios', 'Servicio individual', 'Casos', 'Recursos', 'IA responsable']

// Temas reales de los videos del primer mes.
const TEMAS = ['3 reglas de IA', 'Gobierno', 'Matriz de riesgos', 'Validar la IA', 'Datos', 'Control', 'La ruta']

export default function AiisoLanding({ page }) {
  const behance = page.caseMeta?.externalUrl

  return (
    <div className="overflow-x-clip" style={{ background: C.noche, color: C.blanco }}>
      {/* 1 · Portada: el símbolo como luz */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12" style={{ background: `radial-gradient(90% 70% at 75% 45%, rgba(23,19,242,.45) 0%, rgba(6,8,42,0) 60%), ${C.noche}` }}>
        <div aria-hidden className="-mx-6 h-[5.5rem] bg-[#F7F6F2] md:-mx-12 dark:bg-transparent" />
        <div className="pt-6 [&_a]:!text-[#C9D3FF] [&_span]:!text-[#C9D3FF] [&_[aria-current]]:!text-white">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <Eyebrow>AIISO Consulting · 2025</Eyebrow>
            <h1 className="mt-7 max-w-[16ch] text-balance font-grotesk text-[clamp(2.4rem,5.2vw,4.6rem)] font-bold leading-[1] tracking-[-0.04em]">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: C.niebla }}>
              Perfil de negocio, redes y sitio web para una consultora que implementa sistemas ISO e inteligencia
              artificial. Hecho junto a GrowthBro.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <img
              src={BASE + 'aiiso-simbolo.svg'}
              alt="Símbolo de AIISO: dos trazos curvos que forman un triángulo abierto, en degradado de azul eléctrico a cian."
              width="600"
              height="600"
              className="nova-float relative mx-auto w-[70%] max-w-[460px] drop-shadow-[0_0_80px_rgba(39,170,225,.35)]"
            />
          </div>
        </div>
      </section>

      {/* 2 · AI + ISO: el nombre explica el negocio */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.hondo }}>
        <Rise>
          <Eyebrow>El nombre</Eyebrow>
          <p className="mt-10 font-grotesk text-[clamp(4.5rem,16vw,13rem)] leading-[0.85] tracking-[-0.05em]">
            <span className="font-extrabold" style={{ background: DEG, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>AI</span>
            <span className="font-extralight">ISO</span>
          </p>
        </Rise>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Rise y={40}>
            <p className="font-grotesk text-2xl font-bold">AI, en peso</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed" style={{ color: C.niebla }}>La inteligencia artificial como lo nuevo de la oferta, en el trazo grueso.</p>
          </Rise>
          <Rise y={60}>
            <p className="font-grotesk text-2xl font-light">ISO, en línea fina</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed" style={{ color: C.niebla }}>Las normas como la base que ya existe: precisa, liviana, de fondo.</p>
          </Rise>
        </div>
        <Rise y={50}>
          <div className="mt-16 overflow-hidden rounded-3xl">
            <div className="h-24 md:h-32" style={{ background: DEG }} />
            <div className="grid grid-cols-3 font-mono text-[11px]" style={{ background: C.noche }}>
              {[C.azul, C.medio, C.cian].map((c) => (
                <span key={c} className="px-4 py-3 md:px-6" style={{ color: C.niebla }}>{c}</span>
              ))}
            </div>
          </div>
        </Rise>
      </section>

      {/* 3 · El sitio */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-4">
            <Eyebrow>Sitio web</Eyebrow>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Orden para crecer, <span style={{ color: C.cian }}>IA para escalar.</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed" style={{ color: C.niebla }}>
              El titular del inicio. Siete secciones para que quien llega referido confirme a qué se dedica la consultora.
            </p>
            <ol className="mt-8 space-y-2">
              {SITIO.map((s, i) => (
                <li key={s} className="flex items-center gap-4 border-b py-2 text-sm" style={{ borderColor: 'rgba(201,211,255,.15)' }}>
                  <span className="font-mono text-[10px]" style={{ color: C.cian }}>{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
          </Rise>
          <div className="space-y-6 lg:col-span-8">
            <GrowMedia className="rounded-3xl">
              <img src={BASE + 'aiiso-web-escritorio.webp'} alt="Sitio de AIISO en un portátil: «Orden para crecer, IA para escalar»." loading="lazy" width="1600" height="1200" className="block w-full" />
            </GrowMedia>
            <Rise y={60}>
              <img src={BASE + 'aiiso-web-laptop.webp'} alt="Sección de servicios del sitio de AIISO en un portátil flotando." loading="lazy" width="1600" height="1200" className="block w-full rounded-3xl" />
            </Rise>
          </div>
        </div>
      </section>

      {/* 4 · Contenido */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.hondo }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <Eyebrow>Contenido</Eyebrow>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              La consultora hablando de lo que sabe, en video.
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {TEMAS.map((t) => (
                <li key={t} className="rounded-full border px-3.5 py-1.5 text-xs" style={{ borderColor: 'rgba(39,170,225,.4)', color: C.niebla }}>{t}</li>
              ))}
            </ul>
            <p className={`${mono} mt-6 !text-[10px]`} style={{ color: C.niebla }}>Temas de los videos del primer mes</p>
          </Rise>
          <div className="flex justify-center gap-5 md:gap-8 lg:col-span-7">
            {[
              { v: 'aiiso-reel-tres-reglas', alt: 'Video de AIISO: las tres reglas para usar IA en la empresa.' },
              { v: 'aiiso-reel-matriz-riesgos', alt: 'Video de AIISO sobre la matriz de riesgos.' },
            ].map((x, i) => (
              <GrowMedia key={x.v} className={`w-[44%] max-w-[300px] rounded-[2rem] border-[6px] border-black ${i === 1 ? 'mt-16' : ''}`}>
                <LoopVideo src={BASE + x.v + '.mp4'} poster={BASE + x.v + '.webp'} label={x.alt} className="block aspect-[9/16] w-full object-cover" />
              </GrowMedia>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Redes: historia y banner */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Rise>
          <Eyebrow>Redes</Eyebrow>
        </Rise>
        <div className="mt-10 grid items-center gap-6 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <img src={BASE + 'aiiso-historia.webp'} alt="Historia de Instagram de AIISO en un teléfono, sobre bloques de concreto." loading="lazy" width="1200" height="900" className="block w-full rounded-3xl" />
          </Rise>
          <Rise y={60} className="lg:col-span-7">
            <img src={BASE + 'aiiso-banner-linkedin.webp'} alt="Banner de LinkedIn de AIISO: «Implementamos sistemas ISO HSEQ e IA para eficiencia y mejora continua»." loading="lazy" width="1584" height="396" className="block w-full rounded-2xl" />
            <div className="mt-6 flex items-center gap-5">
              <img src={BASE + 'aiiso-logo-blanco.svg'} alt="Logotipo de AIISO Consulting en blanco." loading="lazy" width="378" height="104" className="h-12 w-auto" />
              <span className="h-px flex-1" style={{ background: DEG }} />
            </div>
          </Rise>
        </div>
      </section>

      {/* 6 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: DEG }}>
        <p className="mx-auto max-w-3xl text-balance font-grotesk text-[clamp(1.8rem,3.6vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">
          ¿Tu negocio vende conocimiento pero no lo muestra en ningún lado?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('aiiso_landing')}
            className="rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: C.blanco, color: C.azul }}
          >
            Hablemos de tu presencia digital
          </a>
          {behance && (
            <a
              href={behance}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackOutbound(behance, 'Ver en Behance')}
              className="rounded-full border px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'rgba(255,255,255,.5)' }}
            >
              Ver el caso en Behance ↗
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
