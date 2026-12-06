import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { homeAula, courses, aulaUrl } from '../content/aula.js'
import { AulaCourses, AulaLegal } from './aula/AulaBlocks'
import { Nova } from './bimo/Nova'
import { trackCta, trackOutbound } from '../seo/analytics'

// Segunda puerta en la home: BIMO Academy. Va entre el trabajo con clientes y
// los recursos abiertos, que es el orden de las tres puertas.
//
// El bloque usa la marca de la academia (azul #1B3CFF, crema #F5EEDC y Nova)
// en vez de la del portafolio: tiene que reconocerse como BIMO de un vistazo.

const CAMPAIGN = 'home-aprende'
const AZUL = '#1B3CFF'
const CREMA = '#F5EEDC'

export function LearnWithMe() {
  const primaryHref = aulaUrl(homeAula.primary.aulaPath, CAMPAIGN)
  const schools = [...new Set(courses.map((c) => c.area))]

  return (
    <section id="aprende" className="container-x py-16 md:py-24">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[2rem] px-7 py-12 md:px-14 md:py-16"
          style={{ background: AZUL, color: CREMA }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative z-10 lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-70">(05)</span>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-80">{homeAula.eyebrow}</p>
              </div>

              <h2 className="font-grotesk leading-[0.9] tracking-[-0.04em]">
                <span className="text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold">BIMO</span>{' '}
                <span className="text-[clamp(2.4rem,6.5vw,5.5rem)] font-normal">academy</span>
              </h2>

              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed md:text-lg" style={{ color: CREMA, opacity: 0.88 }}>
                {homeAula.body}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {schools.map((s) => (
                  <li key={s} className="rounded-full border px-3.5 py-1.5 text-xs" style={{ borderColor: 'rgba(245,238,220,.35)' }}>
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackOutbound(primaryHref, 'BIMO Academy home')}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-grotesk text-sm font-bold transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ background: CREMA, color: AZUL }}
                >
                  {homeAula.primary.label} ↗
                </a>
                <Link
                  to={homeAula.secondary.to}
                  onClick={() => trackCta('Ver página aprende', 'home_aprende')}
                  className="link-underline font-grotesk text-sm"
                  style={{ color: CREMA }}
                >
                  {homeAula.secondary.label}
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <Nova className="mx-auto w-[62%] max-w-[360px] drop-shadow-[0_40px_50px_rgba(6,7,13,0.35)] lg:w-[85%]" />
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                Nova, la asistente de la academia
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-10">
          <AulaCourses campaign={CAMPAIGN} limit={homeAula.shown} />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <AulaLegal />
          {courses.length > homeAula.shown && (
            <Link
              to="/aprende/"
              onClick={() => trackCta('Ver todos los cursos', 'home_aprende_cursos')}
              className="link-underline font-grotesk text-sm text-santi"
            >
              Ver los {courses.length} cursos →
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  )
}
