import { FileText } from 'lucide-react'
import { fecha } from '../../content/recursos.js'
import { Reveal } from '../Reveal'
import { DownloadButton } from './DownloadGate'

/**
 * Ficha de un recurso descargable, en el lugar que RepoMeta ocupa en un repo:
 * los datos del archivo y lo que trae, antes de decidir si se descarga.
 */
export function DownloadMeta({ meta }) {
  if (!meta) return null

  const rows = [
    { k: 'Tipo', v: meta.kind },
    { k: 'Formato', v: `ZIP · ${meta.size}` },
    { k: 'Licencia', v: meta.license },
    { k: 'Actualizado', v: fecha(meta.updatedAt) },
  ].filter((r) => r.v)

  return (
    <div className="mt-10">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {rows.map((r) => (
          <div key={r.k} className="bg-surface p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{r.k}</dt>
            <dd className="mt-2 text-pretty font-grotesk font-semibold leading-snug text-fg">{r.v}</dd>
          </div>
        ))}
      </dl>

      {meta.tags?.length > 0 && (
        <ul className="mt-5 flex flex-wrap items-center gap-3" aria-label="Temas">
          {meta.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Cierre de la ficha: quien leyó hasta acá es quien lo quiere descargar. */
export function DownloadOutro({ meta }) {
  if (!meta) return null
  return (
    <Reveal>
      <aside className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-2xl border border-santi/25 bg-santi/[0.06] p-7 md:p-9">
        <div className="min-w-0">
          <p className="eyebrow">Gratis</p>
          <p className="mt-3 max-w-xl text-pretty font-grotesk text-xl font-bold tracking-[-0.01em] text-fg md:text-2xl">
            {meta.title}, en un .zip de {meta.size} listo para usar.
          </p>
          <p className="mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <FileText aria-hidden className="h-3.5 w-3.5" />
            {meta.files.length} {meta.files.length === 1 ? 'archivo' : 'archivos'} · {meta.license}
          </p>
        </div>
        <DownloadButton meta={meta} source="cierre" />
      </aside>
    </Reveal>
  )
}
