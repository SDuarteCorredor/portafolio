import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { Creature, Rise } from '../LandingKit'

// Landing del caso Lumi, con la marca de la app: noche ciruela, el degradé
// naranja → rosa de la criatura, Bricolage Grotesque para titular y Geist para
// leer. Las pantallas se cuentan en HTML, como las muestra la propia app.
const C = {
  noche: '#110E14',
  ciruela: '#2A1824',
  crema: '#F6F1EB',
  arena: '#FFE7C2',
  naranja: '#FF8A3D',
  rosa: '#F0567A',
}
const BASE = '/casos/lumi/'
const display = { fontFamily: "'Bricolage Grotesque', 'Geist', system-ui, sans-serif" }
const grad = { backgroundImage: `linear-gradient(90deg, ${C.naranja}, ${C.rosa})` }
const gradText = { ...grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
const label = 'flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em]'

function Eyebrow({ children }) {
  return (
    <p className={label} style={{ color: C.arena }}>
      <span aria-hidden className="h-2 w-2 rounded-full" style={grad} />
      {children}
    </p>
  )
}

/** Tarjeta de vidrio oscuro, como los paneles de la app. */
function Glass({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border p-6 backdrop-blur md:p-7 ${className}`}
      style={{ background: 'rgba(255,240,225,.05)', borderColor: 'rgba(255,240,225,.1)' }}
    >
      {children}
    </div>
  )
}

const STATES = [
  { src: 'lumi-escuchando.webp', name: 'Escuchando' },
  { src: 'lumi-acompanando.webp', name: 'Acompañando' },
  { src: 'lumi-alegria.webp', name: 'Alegría' },
  { src: 'lumi-calma.webp', name: 'Calma' },
]

const STACK = [
  ['Interfaz', 'React 19'],
  ['Conversación', 'Claude'],
  ['Datos y sesión', 'Supabase'],
  ['Publicación', 'Vercel'],
]

export default function LumiLanding({ page }) {
  const live = page.caseMeta?.externalUrl

  return (
    <div
      className="overflow-x-clip"
      style={{
        background: `radial-gradient(1200px 700px at 75% 10%, #3A1C2C 0%, transparent 60%), ${C.noche}`,
        color: C.crema,
      }}
    >
      {/* 1 · Portada */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12">
        {/* Franja bajo el menú: en modo claro el menú es oscuro y no se leería sobre la noche de Lumi. */}
        <div aria-hidden className="-mx-6 h-[5.5rem] bg-[#F7F6F2] md:-mx-12 dark:bg-transparent" />
        <div className="pt-6 [&_a]:!text-[#F6F1EB]/60 [&_span]:!text-[#F6F1EB]/60 [&_[aria-current]]:!text-[#F6F1EB]">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Producto propio · Bienestar emocional · 2026</Eyebrow>
            <h1 style={display} className="mt-7 max-w-[18ch] text-balance text-[clamp(2.3rem,5.2vw,4.6rem)] font-extrabold leading-[1] tracking-[-0.035em]">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed opacity-80">
              Una app de bienestar emocional con IA: habla cuando la necesitas, detecta señales de riesgo y te da una
              razón para volver al día siguiente.
            </p>
          </div>
          <div className="relative lg:col-span-5">
            <div aria-hidden className="absolute inset-[12%] rounded-full blur-3xl" style={{ ...grad, opacity: 0.35 }} />
            <Creature
              src={BASE + 'lumi-calma.webp'}
              blink={BASE + 'lumi-parpadeo.webp'}
              label="Lumi, la criatura de la app: un cubo peludo naranja y rosa con una pantalla por cara."
              className="relative mx-auto w-[70%] max-w-[440px] lg:w-full"
            />
          </div>
        </div>
      </section>

      {/* 2 · Las tres piezas del MVP, cada una mostrada como se ve en la app */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Rise>
          <Eyebrow>Lo que entró en el MVP</Eyebrow>
          <h2 style={display} className="mt-5 max-w-3xl text-[clamp(2rem,4.2vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            Tres piezas. <span style={gradText}>Nada más.</span>
          </h2>
        </Rise>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Rise>
            <Glass className="h-full">
              <p className="font-mono text-xs opacity-60">01 · Chat en tiempo real</p>
              <div className="mt-6 space-y-3 text-sm">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5" style={{ ...grad, color: '#1A0F14' }}>
                  Hoy no paro de pensar en la entrevista de mañana.
                </p>
                <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md px-4 py-2.5" style={{ background: 'rgba(255,240,225,.08)' }}>
                  Tiene sentido que te ocupe la cabeza. ¿Qué es lo que más te preocupa
                  <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse" style={{ background: C.arena }} />
                </p>
              </div>
              <p className="mt-6 text-sm leading-relaxed opacity-70">La respuesta aparece mientras se escribe, no como un bloque al final.</p>
            </Glass>
          </Rise>

          <Rise y={90}>
            <Glass className="h-full">
              <p className="font-mono text-xs opacity-60">02 · Detección de crisis</p>
              <div className="mt-6 rounded-2xl border p-4 text-sm" style={{ borderColor: 'rgba(240,86,122,.45)', background: 'rgba(240,86,122,.08)' }}>
                <p className="font-semibold" style={{ color: '#FFB3C4' }}>Señal de riesgo detectada</p>
                <p className="mt-2 leading-relaxed opacity-85">La conversación sale del chat en vez de seguir corriendo.</p>
              </div>
              <p className="mt-6 text-sm leading-relaxed opacity-70">
                La regla se decidió antes de escribir código: frente a una señal de riesgo, el modelo no improvisa.
              </p>
            </Glass>
          </Rise>

          <Rise y={120}>
            <Glass className="h-full">
              <p className="font-mono text-xs opacity-60">03 · Journey gamificado</p>
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(255,240,225,.08)' }}>
                  <span>Racha</span>
                  <span style={display} className="text-lg font-extrabold">6 días</span>
                </div>
                <div className="rounded-2xl px-4 py-3 text-sm" style={{ background: 'rgba(255,240,225,.08)' }}>
                  <div className="flex justify-between">
                    <span>Meta del día</span>
                    <span>2/3</span>
                  </div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(255,240,225,.12)' }}>
                    <div className="h-full w-2/3 rounded-full" style={grad} />
                  </div>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed opacity-70">Sin una razón para volver, un chat de bienestar se usa una vez.</p>
            </Glass>
          </Rise>
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">Pantallas de ejemplo, redibujadas en HTML</p>
      </section>

      {/* 3 · La decisión que más pesó */}
      <section className="px-6 py-28 md:px-12 md:py-40">
        <Rise className="mx-auto max-w-5xl text-center">
          <Eyebrow>La decisión más difícil</Eyebrow>
          <p style={display} className="mt-8 text-balance text-[clamp(1.9rem,4.4vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            No fue técnica. Fue qué hace la app cuando aparece una señal de riesgo:{' '}
            <span style={gradText}>sacar la conversación del chat, no resolverla adentro.</span>
          </p>
        </Rise>
      </section>

      {/* 4 · La criatura y sus estados */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: 'rgba(255,240,225,.03)' }}>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Rise className="lg:col-span-4">
            <Eyebrow>La criatura</Eyebrow>
            <h2 style={display} className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Una cara que acompaña el tono de la conversación.
            </h2>
          </Rise>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
            {STATES.map((s, i) => (
              <Rise key={s.name} y={40 + i * 20}>
                <figure className="text-center">
                  <img src={BASE + s.src} alt={`Lumi en estado ${s.name.toLowerCase()}`} loading="lazy" width="512" height="512" className="mx-auto w-full max-w-[200px]" />
                  <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">{s.name}</figcaption>
                </figure>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · El stack, capa por capa */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <Eyebrow>Cómo está hecha</Eyebrow>
            <h2 style={display} className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              La menor cantidad de piezas entre la idea y algo publicado.
            </h2>
          </Rise>
          <ol className="space-y-3 lg:col-span-7">
            {STACK.map(([layer, tool], i) => (
              <Rise key={layer} y={30 + i * 15}>
                <li
                  className="flex items-center justify-between rounded-2xl border px-6 py-5"
                  style={{ borderColor: 'rgba(255,240,225,.1)', background: 'rgba(255,240,225,.04)', marginLeft: `${i * 4}%` }}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] opacity-60">{layer}</span>
                  <span style={display} className="text-2xl font-extrabold md:text-3xl">{tool}</span>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36">
        <Creature
          src={BASE + 'lumi-alegria.webp'}
          label="Lumi con cara de alegría"
          className="mx-auto w-32 md:w-40"
        />
        <p style={display} className="mx-auto mt-8 max-w-3xl text-balance text-[clamp(1.7rem,3.4vw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
          ¿Tienes una idea de producto con IA que no se puede quedar en Figma?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('lumi_landing')}
            className="rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ ...grad, color: '#1A0F14' }}
          >
            Cuéntame tu idea
          </a>
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackOutbound(live, 'Ver Lumi en vivo')}
              className="rounded-full border px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'rgba(255,240,225,.25)' }}
            >
              Ver Lumi en vivo ↗
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
