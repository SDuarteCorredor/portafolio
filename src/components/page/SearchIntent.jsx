// Punto 10 — intención de búsqueda declarada arriba de la página.
// Le dice al lector en tres segundos si está en el lugar correcto. La consulta y
// el tipo de intención (`intent.query`, `intent.type`) son notas de trabajo: no
// se muestran, porque a un cliente no le dicen nada.

export function SearchIntent({ intent }) {
  if (!intent) return null

  const rows = [
    { k: 'Para quién', v: intent.audience },
    { k: 'Qué resuelve', v: intent.problem },
    { k: 'Qué te llevas', v: intent.outcome },
  ].filter((r) => r.v)

  return (
    <section data-search-intent aria-label="Para quién es esta página" className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
      <dl className="grid gap-px bg-line sm:grid-cols-3">
        {rows.map((r) => (
          <div key={r.k} className="bg-surface p-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{r.k}</dt>
            <dd className="mt-2 text-pretty text-sm leading-relaxed text-fg">{r.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
