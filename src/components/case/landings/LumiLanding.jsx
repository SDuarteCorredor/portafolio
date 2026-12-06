import { Breadcrumbs } from '../../page/Breadcrumbs'
import { CaseCtas, Creature, LoopVideo, Rise } from '../LandingKit'

// Landing del caso Lumi, con la marca de la app: noche ciruela, el degradé
// naranja → rosa de la criatura, Bricolage Grotesque para titular y Geist para
// leer. Las pantallas y los videos son de la app real, con datos de ejemplo.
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

/** Teléfono con una pantalla real de la app: imagen fija o grabación en bucle. */
function Phone({ src, video, alt, className = '' }) {
  return (
    <div className={`rounded-[2.6rem] bg-[#050406] p-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,.8)] ring-1 ring-[#4B4148] ${className}`}>
      <div className="relative overflow-hidden rounded-[2.15rem] bg-[#16131A] pt-[11%]">
        <span aria-hidden className="absolute left-1/2 top-[1.2%] z-10 h-[2.6%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
        {video ? (
          <LoopVideo src={BASE + video} poster={BASE + src} label={alt} className="block aspect-[720/1558] w-full" />
        ) : (
          <img src={BASE + src} alt={alt} loading="lazy" width="720" height="1558" className="block w-full" />
        )}
      </div>
    </div>
  )
}

const h2 = 'mt-5 text-balance text-[clamp(1.65rem,2.8vw,2.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em]'
const texto = 'mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80'

const STATES = [
  { src: 'lumi-escuchando.webp', name: 'Escuchando' },
  { src: 'lumi-acompanando.webp', name: 'Acompañando' },
  { src: 'lumi-alegria.webp', name: 'Alegría' },
  { src: 'lumi-calma.webp', name: 'Calma' },
]

export default function LumiLanding({ page }) {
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
            <h1 style={display} className="mt-7 max-w-[21ch] text-balance text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1] tracking-[-0.035em]">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed opacity-80">
              Conversas con una criatura que te escucha, registras cómo te sientes y te cuidas con misiones cortas. Hice
              la idea, el diseño, el desarrollo y la publicación.
            </p>
            <CaseCtas meta={page.caseMeta} label="Cuéntame tu idea" source="lumi_hero" solid={{ ...grad, color: '#1A0F14' }} line="rgba(255,240,225,.3)" className="mt-8" />
          </div>
          <div className="relative lg:col-span-5">
            <div aria-hidden className="absolute inset-[12%] rounded-full blur-3xl" style={{ ...grad, opacity: 0.35 }} />
            <Creature
              src={BASE + 'lumi-calma.webp'}
              blink={BASE + 'lumi-parpadeo.webp'}
              label="Lumi, la criatura de la app: un cubo peludo naranja y rosa con una pantalla por cara."
              className="relative mx-auto w-[70%] max-w-[min(440px,56svh)] lg:w-full"
            />
          </div>
        </div>
      </section>

      {/* 2 · El registro: cómo llega la persona */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Rise>
              <Eyebrow>El registro</Eyebrow>
              <h2 style={display} className={h2}>Primero, cómo llegas.</h2>
              <p className={texto}>
                Antes de conversar, Lumi hace cinco preguntas cortas: qué sientes, qué tan fuerte es, con qué se
                relaciona, cómo has dormido y, si quieres, qué más pasa.
              </p>
              <p className={texto}>Con los días, esos registros te muestran cómo va tu semana.</p>
            </Rise>
          </div>
          <div className="flex items-start justify-center gap-4 md:gap-8 lg:col-span-7">
            <Phone src="lumi-registro-poster.webp" video="lumi-registro.mp4" alt="Grabación del registro emocional de Lumi: la persona elige una emoción y responde preguntas cortas." className="w-[48%] max-w-[290px]" />
            <Phone src="lumi-pantalla-semana.webp" alt="Pantalla Tu bienestar: la racha, los colores de la semana y el botón para registrar cómo te sientes." className="mt-12 w-[48%] max-w-[290px] md:mt-20" />
          </div>
        </div>
      </section>

      {/* 3 · La conversación */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: `radial-gradient(60% 80% at 28% 50%, rgba(240,86,122,.28) 0%, transparent 70%), ${C.ciruela}` }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="order-last flex justify-center lg:order-first lg:col-span-6">
            <Phone src="lumi-pantalla-chat.webp" alt="Chat de Lumi: propone un ejercicio corto de respiración y después pregunta por la presentación que preocupa a la persona." className="w-[72%] max-w-[330px]" />
          </div>
          <Rise className="lg:col-span-5">
            <Eyebrow>La conversación</Eyebrow>
            <h2 style={display} className={h2}>
              Que se sienta como hablar, <span style={gradText}>no como llenar un formulario.</span>
            </h2>
            <p className={texto}>
              Puedes escribir o hablar en voz alta, y la respuesta aparece mientras se escribe. El resto de la pantalla
              es discreto: lo importante es lo que se está diciendo.
            </p>
          </Rise>
        </div>
      </section>

      {/* 4 · La criatura y sus estados */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: 'rgba(255,240,225,.03)' }}>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Rise className="lg:col-span-4">
            <Eyebrow>La criatura</Eyebrow>
            <h2 style={display} className="mt-5 text-[clamp(1.65rem,2.8vw,2.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Una cara que dice mucho con pocas palabras.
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

      {/* 5 · La travesía */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Rise>
              <Eyebrow>La travesía</Eyebrow>
              <h2 style={display} className={h2}>Sesenta paradas para cuidarse de a poco.</h2>
              <p className={texto}>
                Son misiones cortas repartidas en seis temas. Cada parada enciende una estrella y, al completar un tema,
                las estrellas forman una constelación.
              </p>
            </Rise>
          </div>
          <div className="flex items-start justify-center gap-4 md:gap-8 lg:col-span-7">
            <Phone src="lumi-travesia-poster.webp" video="lumi-travesia.mp4" alt="Grabación del mapa de la travesía: un camino de paradas sobre un cielo nocturno." className="w-[48%] max-w-[290px]" />
            <Phone src="lumi-pantalla-constelaciones.webp" alt="Pantalla Tu constelación interior: El Espejo completa, con diez estrellas unidas, y El Río en camino." className="mt-12 w-[48%] max-w-[290px] md:mt-20" />
          </div>
        </div>
      </section>

      {/* 6 · La decisión que más pesó */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: 'rgba(255,240,225,.04)' }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="order-last flex justify-center lg:order-first lg:col-span-5">
            <Phone src="lumi-pantalla-ayuda.webp" alt="Pantalla de ayuda de Lumi con el mensaje «No estás solo» y botones para llamar a líneas de atención en Colombia." className="w-[72%] max-w-[310px]" />
          </div>
          <Rise className="lg:col-span-7">
            <Eyebrow>La decisión más difícil</Eyebrow>
            <h2 style={display} className={h2}>
              Ante una señal de riesgo, Lumi deja de conversar <span style={gradText}>y muestra a quién llamar.</span>
            </h2>
            <p className={texto}>
              La detección funciona con reglas fijas, no con IA generativa, y lleva a líneas de ayuda en Colombia. Lumi
              acompaña; no reemplaza la atención profesional.
            </p>
          </Rise>
        </div>
      </section>

      {/* 7 · Los personajes */}
      <section className="overflow-hidden px-6 pt-20 md:px-12 md:pt-28" style={{ background: C.crema, color: C.ciruela }}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Rise className="lg:col-span-5 lg:pb-28">
            <h2 style={display} className={h2}>Llama y Luna, para que elijas quién eres en la app.</h2>
            <p className={texto}>Cada persona escoge el personaje que la representa y la acompaña en la travesía.</p>
          </Rise>
          <div className="flex items-end justify-center gap-6 md:gap-14 lg:col-span-7">
            <img src={BASE + 'lumi-personaje-llama.webp'} alt="Llama: personaje con cabeza de fuego, saco tejido crema y bufanda roja." loading="lazy" width="600" height="1200" className="w-[42%] max-w-[270px]" />
            <img src={BASE + 'lumi-personaje-luna.webp'} alt="Luna: personaje con cabeza de luna y gorro tejido oscuro." loading="lazy" width="600" height="1200" className="w-[42%] max-w-[270px]" />
          </div>
        </div>
      </section>

      {/* 8 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36">
        <Creature
          src={BASE + 'lumi-alegria.webp'}
          label="Lumi con cara de alegría"
          className="mx-auto w-32 md:w-40"
        />
        <p style={display} className="mx-auto mt-8 max-w-3xl text-balance text-[clamp(1.65rem,2.8vw,2.6rem)] font-extrabold leading-tight tracking-[-0.03em]">
          ¿Tienes una idea y quieres verla funcionando?
        </p>
        <CaseCtas meta={page.caseMeta} label="Cuéntame tu idea" source="lumi_landing" solid={{ ...grad, color: '#1A0F14' }} line="rgba(255,240,225,.3)" className="mt-10 justify-center" />
      </section>
    </div>
  )
}
