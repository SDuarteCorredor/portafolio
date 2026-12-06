import { courses, AULA_LEGAL } from '../../../content/aula.js'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { Nova } from '../../bimo/Nova'
import { CaseCtas, LoopVideo, Rise } from '../LandingKit'

// Landing del caso BIMO Academy, con la marca de la academia: azul propio,
// crema, Geist e Instrument Serif. Nada de azul claro (regla de la marca).
// Las pantallas y los ejercicios son reales, los mismos del proyecto en Behance.
const C = {
  azul: '#1B3CFF',
  hondo: '#0A1A8A',
  crema: '#F5EEDC',
  papel: '#F4F3EE',
  tinta: '#06070D',
  gris: '#55544E',
}
const serif = { fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic' }
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

const SCHOOLS = [
  { area: 'Marketing', name: 'Marketing' },
  { area: 'IA', name: 'Inteligencia artificial' },
  { area: 'Diseño', name: 'Diseño y video' },
  { area: 'Programación', name: 'Programación' },
]

function Wordmark({ className = '' }) {
  return (
    <p className={`font-grotesk leading-none tracking-[-0.04em] ${className}`}>
      <span className="font-extrabold">BIMO</span> <span className="font-normal">academy</span>
    </p>
  )
}

const IMG = '/casos/bimo/bimo-'
const display = 'text-balance font-grotesk text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]'

/** La parte del titular que va en Instrument Serif, como en la marca. */
const Em = ({ children }) => <span style={serif} className="text-[1.08em] font-normal tracking-[-0.02em]">{children}</span>

/** Pantalla real de la academia. Las capturas usan una cuenta de ejemplo. */
function Screen({ src, alt, w, h, className = '' }) {
  return (
    <img
      src={`${IMG}${src}.webp`}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      className={`block h-auto w-full rounded-2xl shadow-[0_40px_90px_-35px_rgba(6,7,13,.6)] md:rounded-3xl ${className}`}
    />
  )
}

function Phone({ src, alt, className = '' }) {
  return (
    <div className={`w-[62vw] max-w-[270px] shrink-0 snap-center rounded-[2.6rem] bg-[#06070D] p-2 shadow-[0_40px_80px_-35px_rgba(6,7,13,.6)] ${className}`}>
      <div className="relative overflow-hidden rounded-[2.15rem] bg-[#F3F1ED] pt-8">
        <span aria-hidden className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
        <img src={`${IMG}${src}.webp`} alt={alt} width="780" height="1688" loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  )
}

/** Un ejercicio grabado en la academia, al lado de lo que hace. */
function Practice({ video, label, title, children, flip = false }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Rise className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        <h3 className={display}>{title}</h3>
        <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80">{children}</p>
      </Rise>
      <Rise className="lg:col-span-6">
        <LoopVideo
          src={`${IMG}${video}.mp4`}
          poster={`${IMG}${video}.webp`}
          label={label}
          className="mx-auto block aspect-[660/860] w-full max-w-[500px] rounded-[1.35rem]"
        />
      </Rise>
    </div>
  )
}

export default function BimoLanding({ page }) {
  return (
    <div className="overflow-x-clip" style={{ background: C.papel, color: C.tinta }}>
      {/* 1 · Portada en el azul de la marca, con Nova viva */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12" style={{ background: C.azul, color: C.crema }}>
        {/* Franja bajo el menú, para que el menú se lea en claro y en oscuro. */}
        <div aria-hidden className="-mx-6 h-[5.5rem] bg-[#F4F3EE] md:-mx-12 dark:bg-[#06070D]" />
        <div className="pt-6 [&_a]:!text-[#F5EEDC]/70 [&_span]:!text-[#F5EEDC]/70 [&_[aria-current]]:!text-[#F5EEDC]">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Wordmark className="text-[clamp(2.8rem,6vw,5.4rem)]" />
            <h1 className="mt-8 max-w-[22ch] text-balance font-grotesk text-[clamp(1.4rem,2.2vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              {page.h1}
            </h1>
            <CaseCtas meta={page.caseMeta} label="Hablemos de tu plataforma" source="bimo_hero" solid={{ background: C.crema, color: C.azul }} line="rgba(245,238,220,.45)" className="mt-8" />
          </div>
          <div className="lg:col-span-5">
            <Nova className="mx-auto w-[70%] max-w-[min(420px,56svh)] drop-shadow-[0_50px_60px_rgba(6,7,13,0.4)] lg:w-full" />
          </div>
        </div>

        <p className={`${mono} opacity-75`}>Producto propio · Código, IA, marketing y diseño · 2026</p>
      </section>

      {/* 2 · El inicio del alumno */}
      <section className="px-6 pt-20 md:px-12 md:pt-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-7">
            <h2 className={display}>Entras y ya sabes <Em>por dónde seguir</Em></h2>
          </Rise>
          <Rise className="lg:col-span-5">
            <p className="max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              Una bienvenida corta pregunta qué quieres aprender, tu nivel y cuántos minutos al día tienes. Con eso arma tu ruta.
            </p>
          </Rise>
        </div>
        <Rise className="mx-auto mt-12 max-w-[1180px] md:mt-16">
          <Screen src="pantalla-inicio" w="2000" h="1203" alt="Inicio de BIMO Academy: el siguiente módulo, lo que hay por repasar, la meta, la semana y los cursos en marcha." />
        </Rise>
      </section>

      {/* 3 · Las escuelas, con las portadas reales de los cursos */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-7">
            <h2 className={display} style={{ color: C.azul }}>{courses.length} cursos, <Em>cuatro escuelas</Em></h2>
          </Rise>
          <Rise className="lg:col-span-5">
            <p className="max-w-md text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              Las portadas se hacen con código: cada escuela tiene su tono y cada curso, una palabra y un objeto.
            </p>
          </Rise>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:gap-x-6 lg:grid-cols-4">
          {SCHOOLS.map((s) => (
            <div key={s.area}>
              <h3 className="font-grotesk text-lg font-bold leading-tight tracking-[-0.02em] md:text-xl">{s.name}</h3>
              <ul className="mt-4 space-y-5">
                {courses.filter((c) => c.area === s.area).map((c) => (
                  <li key={c.slug}>
                    <img src={`${IMG}curso-${c.slug}.webp`} alt="" width="640" height="360" loading="lazy" className="block h-auto w-full rounded-xl" />
                    <p className="mt-2 text-sm font-medium leading-snug">{c.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4 · La práctica, grabada en la academia */}
      <section className="space-y-24 px-6 py-20 md:space-y-32 md:px-12 md:py-28" style={{ background: C.tinta, color: C.crema }}>
        <h2 className="sr-only">La práctica</h2>
        <Practice
          video="practica-sql"
          label="Ejercicio de SQL: se completa la consulta, se ejecuta y la academia confirma que las filas son las correctas."
          title={<>Escribes la consulta <Em>y se corrige sola</Em></>}
        >
          El SQL corre en el navegador, sobre una base de datos de práctica. Si algo falla, la academia te explica por qué.
        </Practice>
        <Practice
          flip
          video="practica-simulador"
          label="Simulador de Economía del marketing: se mueven los costos de una venta hasta cumplir la misión."
          title={<>Mueves el costo <Em>y ves qué te queda</Em></>}
        >
          En Economía del marketing los conceptos se entienden moviendo controles. Aquí la misión es llegar a un ROAS de
          equilibrio de 2,0.
        </Practice>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Rise className="lg:col-span-6">
            <h3 className={display}>Una terminal para ensayar <Em>sin miedo</Em></h3>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80">
              Los comandos se prueban en el navegador, sin instalar nada. En Python escribes el programa en tu computador y
              pegas el resultado para comprobarlo.
            </p>
          </Rise>
          <Rise className="lg:col-span-6">
            <Screen src="terminal-practica" w="1206" h="1606" className="mx-auto max-w-[500px]" alt="Terminal de práctica: el ejercicio pide los comandos pwd y ls, y marca los dos como logrados." />
          </Rise>
        </div>
      </section>

      {/* 5 · Nova */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.hondo, color: C.crema }}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Rise>
              <h2 className={display}>Pregunta y Nova <Em>busca en el curso</Em></h2>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed opacity-80">
                Nova no usa IA generativa. Busca en más de 3.700 entradas armadas con el contenido de los cursos y le da más
                peso al paso donde estás. También lee en voz alta y acepta dictado.
              </p>
            </Rise>
            <Nova mood="pensando" label="Nova pensando" className="mt-10 w-40 md:w-64" />
          </div>
          <Rise className="lg:col-span-5">
            <Screen src="nova-conversacion" w="1000" h="1752" className="mx-auto max-w-[420px]" alt="Conversación con Nova: explica la diferencia entre WHERE y HAVING con un ejemplo y dice que es del mismo módulo." />
          </Rise>
        </div>
      </section>

      {/* 6 · En el celular */}
      <section className="py-20 md:py-28" style={{ background: C.crema }}>
        <Rise className="px-6 text-center md:px-12">
          <h2 className={display}>En el bus, <Em>también</Em></h2>
        </Rise>
        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-12 md:justify-center md:gap-10 md:overflow-visible md:px-12 md:pb-0">
          <Phone src="celular-inicio" alt="Inicio de la academia en el celular, con el siguiente módulo." className="md:mt-12" />
          <Phone src="celular-ejercicio" alt="Ejercicio de Diseño gráfico en el celular: decidir si un color cumple el contraste mínimo." />
          <Phone src="celular-repaso" alt="Repaso rápido en el celular: una card pregunta qué trae una consulta de SQL." className="md:mt-12" />
        </div>
      </section>

      {/* 7 · Los personajes */}
      <section aria-labelledby="bimo-personajes">
        <h2 id="bimo-personajes" className="sr-only">Los personajes</h2>
        <div className="grid grid-cols-2">
          {[['Rumbo', 'rumbo', '#F0C9B2'], ['Mora', 'mora', '#F2B6CB']].map(([name, file, bg]) => (
            <div key={file} className="px-4 pt-6 md:px-12 md:pt-10" style={{ background: bg }}>
              <h3 className="font-grotesk text-2xl font-extrabold tracking-[-0.04em] md:text-5xl">{name}</h3>
              <img src={`${IMG}personaje-${file}.webp`} alt={`${name}, uno de los personajes 3D de la academia.`} width="600" height="1200" loading="lazy" className="mx-auto mt-2 block h-auto max-h-[78vh] w-auto max-w-full pb-6" />
            </div>
          ))}
        </div>
        <p className="px-6 py-8 text-center text-lg" style={{ color: C.gris }}>Cada estudiante puede elegir un personaje para su perfil.</p>
      </section>

      {/* 8 · Certificado verificable */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.hondo, color: C.crema }}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Rise className="lg:col-span-5">
            <h2 className={display}>Un certificado que <Em>cualquiera comprueba</Em></h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80">
              Es un PDF con un código propio y un enlace para verificarlo. También se puede agregar a LinkedIn.
            </p>
          </Rise>
          <Rise className="lg:col-span-7">
            <Screen src="certificado-verificable" w="1800" h="1013" alt="Página de un certificado de ejemplo del curso SQL desde cero, con su código y los botones para descargar el PDF, agregarlo a LinkedIn y copiar el enlace." />
          </Rise>
        </div>
      </section>

      {/* 9 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.azul, color: C.crema }}>
        <Nova className="mx-auto w-28 md:w-36" />
        <p className="mx-auto mt-8 max-w-2xl text-balance font-grotesk text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.02em]">
          ¿Quieres enseñar en línea con práctica de verdad?
        </p>
        <CaseCtas meta={page.caseMeta} label="Hablemos de tu plataforma" source="bimo_landing" solid={{ background: C.crema, color: C.azul }} line="rgba(245,238,220,.45)" className="mt-10 justify-center" />
        <p className="mx-auto mt-10 max-w-md text-xs opacity-70">{AULA_LEGAL}</p>
      </section>
    </div>
  )
}
