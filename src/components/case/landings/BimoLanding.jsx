import { profile } from '../../../data'
import { courses, AULA_LEGAL } from '../../../content/aula.js'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { Nova } from '../../bimo/Nova'
import { Rise } from '../LandingKit'

// Landing del caso BIMO Academy, con la marca de la academia: azul propio,
// crema, Geist e Instrument Serif. Nada de azul claro (regla de la marca).
// Las pantallas de la academia se cuentan en HTML, no con capturas planas.
const C = {
  azul: '#1B3CFF',
  hondo: '#0A1A8A',
  crema: '#F5EEDC',
  papel: '#F4F3EE',
  tinta: '#06070D',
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

/** Ventana de la academia dibujada en HTML. */
function Window({ title, children, dark = false }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)]"
      style={{ background: dark ? '#0D0F18' : '#FFFFFF', borderColor: dark ? '#23263A' : '#E4E2DA' }}
    >
      <div className="flex items-center gap-2 border-b px-4 py-3" style={{ borderColor: dark ? '#23263A' : '#E4E2DA' }}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#E4E2DA]/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E4E2DA]/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E4E2DA]/40" />
        <span className="ml-3 font-mono text-[11px]" style={{ color: dark ? '#8A8FA8' : '#6B6A64' }}>{title}</span>
      </div>
      {children}
    </div>
  )
}

export default function BimoLanding({ page }) {
  const url = page.caseMeta?.externalUrl
  const count = courses.length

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
            <Wordmark className="text-[clamp(3.4rem,10vw,8.5rem)]" />
            <h1 className="mt-8 max-w-[22ch] text-balance font-grotesk text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              {page.h1}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <Nova className="mx-auto w-[70%] max-w-[420px] drop-shadow-[0_50px_60px_rgba(6,7,13,0.4)] lg:w-full" />
          </div>
        </div>

        <p className={`${mono} opacity-75`}>Producto propio · Código, IA, marketing y diseño · 2026</p>
      </section>

      {/* 2 · Las escuelas, contadas con los cursos reales */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-4">
            <p className={mono} style={{ color: C.azul }}>Escuelas y cursos</p>
            <p className="mt-6 font-grotesk text-[clamp(6rem,14vw,12rem)] font-extrabold leading-[0.8] tracking-[-0.06em]" style={{ color: C.azul }}>
              {count}
            </p>
            <p className="mt-5 max-w-xs text-lg leading-relaxed">
              cursos disponibles hoy, en cuatro escuelas, <span style={serif} className="text-xl">y contando</span>.
            </p>
          </Rise>
          <ol className="lg:col-span-8">
            {SCHOOLS.map((s, i) => {
              const list = courses.filter((c) => c.area === s.area)
              return (
                <li key={s.area} className="border-t" style={{ borderColor: '#DCDAD1' }}>
                  <Rise className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline">
                    <span className="font-mono text-xs md:col-span-1" style={{ color: C.azul }}>{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="font-grotesk text-2xl font-bold tracking-[-0.02em] md:col-span-5 md:text-3xl">{s.name}</h2>
                    <p className="text-sm leading-relaxed md:col-span-6" style={{ color: '#55544E' }}>
                      {list.map((c) => c.title).join(' · ')}
                    </p>
                  </Rise>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* 3 · Práctica que se corrige sola: un ejercicio de SQL y la terminal */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.tinta, color: C.crema }}>
        <Rise>
          <p className={mono} style={{ color: '#8EA0FF' }}>Se aprende haciendo</p>
          <h2 className="mt-5 max-w-3xl font-grotesk text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            SQL, Python y la terminal corren <span style={serif} className="font-normal">dentro</span> del navegador.
          </h2>
        </Rise>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Rise className="lg:col-span-7">
            <Window title="SQL desde cero · Módulo 3 · Reto" dark>
              <div className="p-5 font-mono text-[13px] leading-relaxed md:p-6">
                <p style={{ color: '#8A8FA8' }}>-- Ejemplo: ¿qué ciudades venden más de 10 pedidos?</p>
                <p className="mt-2">
                  <span style={{ color: '#8EA0FF' }}>SELECT</span> ciudad, <span style={{ color: '#8EA0FF' }}>COUNT</span>(*) <span style={{ color: '#8EA0FF' }}>AS</span> pedidos
                </p>
                <p><span style={{ color: '#8EA0FF' }}>FROM</span> pedidos</p>
                <p><span style={{ color: '#8EA0FF' }}>GROUP BY</span> ciudad</p>
                <p><span style={{ color: '#8EA0FF' }}>HAVING</span> <span style={{ color: '#8EA0FF' }}>COUNT</span>(*) &gt; 10;</p>
                <table className="mt-5 w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr style={{ color: '#8A8FA8' }}>
                      <th className="border-b py-2 font-normal" style={{ borderColor: '#23263A' }}>ciudad</th>
                      <th className="border-b py-2 font-normal" style={{ borderColor: '#23263A' }}>pedidos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[['Bogotá', 42], ['Medellín', 31], ['Cali', 14]].map(([c, n]) => (
                      <tr key={c}>
                        <td className="border-b py-2" style={{ borderColor: '#23263A' }}>{c}</td>
                        <td className="border-b py-2" style={{ borderColor: '#23263A' }}>{n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px]" style={{ background: 'rgba(27,60,255,.18)', color: '#C9D1FF' }}>
                  ✓ Correcto: tu consulta devuelve las filas esperadas
                </p>
              </div>
            </Window>
          </Rise>

          <Rise className="lg:col-span-5 lg:pt-16">
            <Window title="Terminal de práctica" dark>
              <div className="space-y-1.5 p-5 font-mono text-[13px] leading-relaxed md:p-6">
                <p><span style={{ color: '#8EA0FF' }}>$</span> git init</p>
                <p style={{ color: '#8A8FA8' }}>Repositorio vacío creado.</p>
                <p><span style={{ color: '#8EA0FF' }}>$</span> git add .</p>
                <p><span style={{ color: '#8EA0FF' }}>$</span> git commit -m "mi primera versión"</p>
                <p style={{ color: '#8A8FA8' }}>1 archivo cambiado.</p>
                <p><span style={{ color: '#8EA0FF' }}>$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse" style={{ background: C.crema }} /></p>
              </div>
            </Window>
            <p className="mt-5 max-w-sm text-sm leading-relaxed opacity-70">
              Comandos de verdad en una terminal de práctica, sin miedo a dañar nada. Después se hace en tu computador.
            </p>
          </Rise>
        </div>
      </section>

      {/* 4 · Nova */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Rise>
              <p className={mono} style={{ color: C.azul }}>Nova, la asistente</p>
              <h2 className="mt-5 font-grotesk text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                Responde sin IA <span style={serif} className="font-normal">y sin conexión</span>.
              </h2>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: '#55544E' }}>
                Busca en unas 3.500 entradas armadas con el contenido real de los cursos y le da más peso al paso donde
                estás. Lee en voz alta y acepta dictado.
              </p>
            </Rise>
            <div className="mt-10 flex items-end gap-4">
              {['pensando', 'alegria'].map((m) => (
                <div key={m} className="w-24 md:w-28">
                  <Nova mood={m} label={`Nova ${m === 'alegria' ? 'con cara de alegría' : 'pensando'}`} />
                </div>
              ))}
            </div>
          </div>

          <Rise className="lg:col-span-6">
            <Window title="Nova · ⌘K">
              <div className="space-y-4 p-5 md:p-7">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md px-4 py-3 text-sm" style={{ background: C.azul, color: '#FFFFFF' }}>
                  ¿Qué diferencia hay entre WHERE y HAVING?
                </p>
                <div className="flex items-start gap-3">
                  <Nova className="w-10 shrink-0" />
                  <p className="max-w-[85%] rounded-2xl rounded-tl-md px-4 py-3 text-sm leading-relaxed" style={{ background: '#F1F0EA' }}>
                    WHERE filtra filas antes de agrupar; HAVING filtra los grupos después del GROUP BY.
                    <span className="mt-2 block font-mono text-[11px]" style={{ color: C.azul }}>De: SQL desde cero · Módulo 3</span>
                  </p>
                </div>
                <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: '#8C8A82' }}>Ejemplo de conversación</p>
              </div>
            </Window>
          </Rise>
        </div>
      </section>

      {/* 5 · Certificado verificable */}
      <section className="px-6 py-24 md:px-12 md:py-36" style={{ background: C.hondo, color: C.crema }}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <p className={mono} style={{ color: '#AFC0FF' }}>Al terminar</p>
            <h2 className="mt-5 font-grotesk text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              Un certificado que <span style={serif} className="font-normal">cualquiera</span> puede comprobar.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">
              PDF con un código propio, un enlace de verificación y un botón para sumarlo a LinkedIn.
            </p>
          </Rise>
          <Rise className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl rotate-[-2deg] rounded-xl p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)] md:p-10" style={{ background: C.crema, color: C.tinta }}>
              <div className="flex items-center justify-between">
                <Wordmark className="text-2xl" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: '#8C8A82' }}>Ejemplo</span>
              </div>
              <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: C.azul }}>Certificado de finalización</p>
              <p className="mt-3 text-3xl md:text-4xl" style={serif}>Nombre del estudiante</p>
              <p className="mt-4 text-sm" style={{ color: '#55544E' }}>completó el curso</p>
              <p className="mt-1 font-grotesk text-xl font-bold">SQL desde cero · 8 módulos</p>
              <div className="mt-10 flex items-end justify-between border-t pt-4 font-mono text-[11px]" style={{ borderColor: '#DCD5C2', color: '#6B6A64' }}>
                <span>Verificar en bimo.ivansantiagoduarte.com</span>
                <span style={{ color: C.azul }}>ID · XXXX-XXXX</span>
              </div>
            </div>
          </Rise>
        </div>
      </section>

      {/* 6 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.azul, color: C.crema }}>
        <Nova className="mx-auto w-28 md:w-36" />
        <p className="mx-auto mt-8 max-w-2xl text-balance font-grotesk text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.02em]">
          ¿Quieres enseñar en línea con práctica de verdad?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('bimo_landing')}
            className="rounded-full px-7 py-3.5 font-grotesk text-sm font-bold transition-transform hover:-translate-y-0.5"
            style={{ background: C.crema, color: C.azul }}
          >
            Hablemos de tu plataforma
          </a>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              onClick={() => trackOutbound(url, 'Entrar a BIMO Academy')}
              className="rounded-full border px-7 py-3.5 font-grotesk text-sm font-bold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'rgba(245,238,220,.45)', color: C.crema }}
            >
              Entrar a BIMO Academy ↗
            </a>
          )}
        </div>
        <p className="mx-auto mt-10 max-w-md text-xs opacity-70">{AULA_LEGAL}</p>
      </section>
    </div>
  )
}
