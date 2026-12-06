import { courses, aulaUrl, AULA_LEGAL } from '../../content/aula.js'
import { trackOutbound } from '../../seo/analytics'

// Piezas de la sección de BIMO Academy en la home. La página /cursos/ tiene su
// propia landing (components/bimo/CursosLanding.jsx). Cada enlace al aula sale de aulaUrl() con la
// campaña de la sección que lo muestra, así el aula sabe desde dónde llegó
// cada visita.

const arrow = (
  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
)

/** Aviso legal obligatorio (Decreto 1075 de 2015). Nunca se oculta. */
export function AulaLegal({ className = '' }) {
  return (
    <p className={`max-w-[68ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted ${className}`}>
      {AULA_LEGAL}
    </p>
  )
}

/** Grilla de cursos. `limit` recorta para la home. */
export function AulaCourses({ campaign, limit }) {
  const items = limit ? courses.slice(0, limit) : courses

  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => {
        const href = aulaUrl(`/cursos/${c.slug}`, campaign)
        return (
          <li key={c.slug}>
            <a
              href={href}
              target="_blank"
              rel="noopener"
              onClick={() => trackOutbound(href, `Curso ${c.title}`)}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-santi/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {c.area}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    c.level === 'Avanzado' ? 'bg-santi text-white' : 'bg-santi/10 text-santi'
                  }`}
                >
                  {c.level}
                </span>
              </div>
              <span className="mt-5 block font-grotesk text-xl font-bold tracking-[-0.01em] text-fg">
                {c.title}
              </span>
              <span className="mt-3 block flex-1 text-pretty text-sm leading-relaxed text-muted">{c.summary}</span>
              <span className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-muted">{c.modules} módulos</span>
                <span className="inline-flex items-center gap-1.5 text-santi">Ver curso {arrow}</span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
