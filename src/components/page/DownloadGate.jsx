import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, X, Check } from 'lucide-react'
import { profile } from '../../data'
import { track } from '../../seo/analytics'
import { EMAIL_RE, saveLead, savedEmail, startDownload } from '../../lib/leads'

// Botón de descarga de un recurso. La primera vez abre un formulario corto que
// pide el correo (con autorización expresa, Ley 1581 de 2012); al enviarlo la
// descarga empieza sola. Si la persona ya dejó su correo en este navegador, el
// botón descarga directo y solo registra qué recurso se llevó.

const shell =
  'group inline-flex items-center gap-2.5 rounded-full bg-santi px-7 py-3.5 font-grotesk text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(27,60,255,0.7)] disabled:opacity-60'

export function DownloadButton({ meta, label = 'Descargar gratis', source = 'ficha' }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const click = async () => {
    const saved = savedEmail()
    if (!saved?.email) {
      setOpen(true)
      track('download_gate_open', { recurso: meta.slug, cta_location: source })
      return
    }
    setBusy(true)
    try {
      await saveLead({ ...saved, recurso: meta.slug })
    } catch {
      // Si falla el registro, la descarga sigue: la persona ya dejó su correo antes.
    }
    startDownload(meta.file)
    track('file_download', { recurso: meta.slug, cta_location: source })
    setBusy(false)
  }

  return (
    <>
      <button type="button" onClick={click} disabled={busy} className={shell}>
        <Download aria-hidden className="h-4 w-4" strokeWidth={2.2} />
        {label}
      </button>
      {open && <GateModal meta={meta} onClose={() => setOpen(false)} />}
    </>
  )
}

function GateModal({ meta, onClose }) {
  const [email, setEmail] = useState('')
  const [nombre, setNombre] = useState('')
  const [ok, setOk] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [error, setError] = useState('')
  const first = useRef(null)

  useEffect(() => {
    first.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const submit = async (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) return setError('Revisa el correo: parece que le falta algo.')
    if (!ok) return setError('Para enviarte el recurso necesito tu autorización.')
    setError('')
    setStatus('sending')
    try {
      await saveLead({ email, nombre, recurso: meta.slug })
      track('generate_lead', { recurso: meta.slug, method: 'descarga' })
    } catch {
      // No castigar a la persona por un fallo de red: la descarga sigue igual.
      track('lead_error', { recurso: meta.slug })
    }
    startDownload(meta.file)
    track('file_download', { recurso: meta.slug, cta_location: 'formulario' })
    setStatus('done')
  }

  const input =
    'mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-muted/70 focus:border-santi'

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      data-lenis-prevent
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-7 shadow-2xl md:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 rounded-full p-2 text-muted transition-colors hover:text-fg"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>

        {status === 'done' ? (
          <div>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-santi/15 text-santi">
              <Check aria-hidden className="h-5 w-5" />
            </span>
            <p id="gate-title" className="mt-5 font-grotesk text-2xl font-bold tracking-[-0.02em] text-fg">
              Tu descarga empezó
            </p>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
              Si no ves el archivo, <a href={meta.file} download className="text-santi underline underline-offset-2">descárgalo acá</a>.
              Cuando publique algo nuevo te escribo a {email.trim().toLowerCase()}.
            </p>
            <button type="button" onClick={onClose} className="btn-ghost mt-7">Seguir viendo recursos</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-santi">{meta.kind} · {meta.size}</p>
            <p id="gate-title" className="mt-3 pr-8 font-grotesk text-2xl font-bold leading-tight tracking-[-0.02em] text-fg">
              {meta.title}
            </p>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
              Es gratis. Déjame tu correo y la descarga empieza enseguida.
            </p>

            <label className="mt-6 block text-sm font-medium text-fg">
              Correo
              <input
                ref={first}
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className={input}
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-fg">
              Nombre <span className="font-normal text-muted">(opcional)</span>
              <input
                type="text"
                autoComplete="given-name"
                maxLength={80}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={input}
              />
            </label>

            <label className="mt-5 flex cursor-pointer gap-3 text-pretty text-xs leading-relaxed text-muted">
              <input
                type="checkbox"
                checked={ok}
                onChange={(e) => setOk(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-santi"
              />
              <span>
                Autorizo a Iván Santiago Duarte a guardar mi correo para enviarme este recurso, novedades y contenido
                de marketing. Puedo pedir que lo borre cuando quiera.
              </span>
            </label>

            <details className="mt-3 text-xs leading-relaxed text-muted">
              <summary className="cursor-pointer select-none text-fg/80 hover:text-santi">Cómo uso tus datos</summary>
              <p className="mt-2 text-pretty">
                Responsable: Iván Santiago Duarte Corredor, Bogotá, Colombia. Guardo tu correo, tu nombre si lo das y
                qué recurso descargaste, solo para enviarte recursos, novedades y contenido de marketing. No los vendo
                ni los comparto con terceros. Según la Ley 1581 de 2012 puedes conocer, actualizar, corregir o pedir
                que borre tus datos, y revocar esta autorización, escribiendo a{' '}
                <a href={`mailto:${profile.email}`} className="text-santi underline underline-offset-2">{profile.email}</a>.
                Cada correo trae también la opción de darte de baja.
              </p>
            </details>

            {error && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}

            <button type="submit" disabled={status === 'sending'} className={`${shell} mt-6 w-full justify-center`}>
              <Download aria-hidden className="h-4 w-4" strokeWidth={2.2} />
              {status === 'sending' ? 'Preparando la descarga…' : 'Descargar'}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}
