// Guarda el correo de quien descarga un recurso en Supabase (tabla
// public.descargas_leads). La clave es la publicable: solo permite insertar
// filas con consentimiento, no leerlas. Los correos se ven desde el panel de
// Supabase o se exportan a la herramienta de email marketing.

const URL = 'https://slehjjhoebvzcwvbztjv.supabase.co/rest/v1/descargas_leads'
const KEY = 'sb_publishable_mIGfLDP-FgNAJ_Z_XHMArA_EdTbiuBu'
const STORE = 'isd_descargas_correo'

export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/** Correo que la persona ya dejó en este navegador, con su consentimiento. */
export function savedEmail() {
  try {
    return JSON.parse(localStorage.getItem(STORE) || 'null')
  } catch {
    return null
  }
}

export async function saveLead({ email, nombre, recurso }) {
  const body = {
    email: email.trim().toLowerCase(),
    nombre: nombre?.trim() || null,
    recurso,
    acepta_correos: true,
    origen: typeof location !== 'undefined' ? location.pathname.slice(0, 200) : null,
  }
  try {
    localStorage.setItem(STORE, JSON.stringify({ email: body.email, nombre: body.nombre }))
  } catch {
    // Sin almacenamiento local el formulario se vuelve a pedir en la próxima descarga.
  }
  const res = await fetch(URL, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`No se pudo guardar el correo (${res.status})`)
}

/** Dispara la descarga del archivo sin salir de la página. */
export function startDownload(file) {
  const a = document.createElement('a')
  a.href = file
  a.download = ''
  document.body.appendChild(a)
  a.click()
  a.remove()
}
