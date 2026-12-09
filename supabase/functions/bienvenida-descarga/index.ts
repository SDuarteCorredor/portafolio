// Correo de bienvenida para quien descarga un recurso en ivansantiagoduarte.com/recursos/.
//
// Lo dispara un trigger de la tabla public.descargas_leads (pg_net) con el id
// de la fila nueva. Se envía UNA sola vez por correo: si esa dirección ya
// recibió la bienvenida, no se vuelve a escribir, aunque descargue más cosas.
//
// Sale por el SMTP de Hostinger con el buzón del dominio. Secretos que se
// configuran en Supabase → Edge Functions → Secrets (nunca en el código):
//   SMTP_USER   el buzón completo, p. ej. hola@ivansantiagoduarte.com
//   SMTP_PASS   la contraseña de ese buzón
//   SMTP_NAME   opcional, nombre del remitente (por defecto "Iván Santiago Duarte")
//
// Para cambiar el catálogo, regenera RECURSOS desde src/content/recursos.js.
import nodemailer from 'npm:nodemailer@6.9.16'
import { createClient } from 'npm:@supabase/supabase-js@2'

const SITE = 'https://www.ivansantiagoduarte.com'
const RECURSOS: Record<string, { t: string; p: string; g: string; h: string; d: boolean }> = {"generacion-carruseles": {"t": "Generación de carruseles", "p": "/recursos/generacion-carruseles/", "g": "codigo", "h": "Del link de un carrusel que funcionó a los PNG de tu marca, listos para publicar.", "d": false}, "skill-copy-redes-sociales": {"t": "Skill de copy para redes", "p": "/recursos/skill-copy-redes-sociales/", "g": "skills", "h": "Claude escribe el caption de cada red con su largo, su gancho y un solo CTA, en la voz de tu marca.", "d": true}, "skill-calendario-contenido": {"t": "Skill de calendario de contenido", "p": "/recursos/skill-calendario-contenido/", "g": "skills", "h": "De un objetivo del mes a una parrilla con fechas, formatos, ideas y estados, lista para abrir en Sheets.", "d": true}, "skill-voz-marca": {"t": "Skill de voz de marca", "p": "/recursos/skill-voz-marca/", "g": "skills", "h": "Revisa un texto contra la voz de tu marca, lo califica y te devuelve la versión corregida.", "d": true}, "skill-reporte-meta-ads": {"t": "Skill de reporte de Meta Ads", "p": "/recursos/skill-reporte-meta-ads/", "g": "skills", "h": "Subes el export de Ads Manager y te devuelve qué funciona, qué no y qué cambiar primero.", "d": true}, "skill-automatizaciones-redes": {"t": "Skill de automatizaciones con n8n", "p": "/recursos/skill-automatizaciones-redes/", "g": "skills", "h": "Describes la tarea repetida y Claude te entrega el workflow de n8n listo para importar.", "d": true}, "skill-edicion-premiere": {"t": "Skill de edición en Premiere", "p": "/recursos/skill-edicion-premiere/", "g": "skills", "h": "De la toma cruda a una secuencia editable en Premiere: cortes, zooms, voz limpia, color y subtítulos.", "d": true}, "plantilla-proyecto-premiere": {"t": "Plantilla de proyecto para Premiere", "p": "/recursos/plantilla-proyecto-premiere/", "g": "plantillas", "h": "La estructura de carpetas que uso para cada video, con biblioteca compartida y dos LUTs propios.", "d": true}, "guia-prompts-higgsfield": {"t": "Guía de prompts para Higgsfield", "p": "/recursos/guia-prompts-higgsfield/", "g": "guias", "h": "Cómo escribir prompts de foto y video con IA que mantienen la cara de una persona real y no se ven de plástico.", "d": true}, "plantilla-plan-contenido": {"t": "Plantilla de plan de contenido", "p": "/recursos/plantilla-plan-contenido/", "g": "plantillas", "h": "Una hoja con 14 columnas para planear el mes por fases, de la idea al enlace publicado.", "d": true}, "plantilla-estructuras-carrusel": {"t": "Estructuras de carrusel", "p": "/recursos/plantilla-estructuras-carrusel/", "g": "plantillas", "h": "Cinco estructuras de carrusel, slide por slide, para escribir uno que se guarde en diez minutos.", "d": true}, "script-investigacion-reels": {"t": "Script de investigación de reels", "p": "/recursos/script-investigacion-reels/", "g": "codigo", "h": "Le das una carpeta de videos y te devuelve hojas de cuadros, transcripciones y un inventario en CSV.", "d": true}, "vertical-video-kit": {"t": "Vertical Video Kit", "p": "/recursos/vertical-video-kit/", "g": "codigo", "h": "TikToks, Reels y Shorts por código: voz natural, subtítulos palabra por palabra y render real.", "d": false}}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

function recomendados(slug: string) {
  const r = RECURSOS[slug]
  const otros = Object.entries(RECURSOS).filter(([s]) => s !== slug)
  const mismo = otros.filter(([, o]) => o.g === r?.g)
  const resto = otros.filter(([, o]) => o.g !== r?.g)
  return [...mismo, ...resto].slice(0, 2).map(([, o]) => o)
}

function correo(nombre: string | null, slug: string, desde: string) {
  const r = RECURSOS[slug] ?? { t: 'tu recurso', p: '/recursos/', h: '', g: '', d: true }
  const saludo = nombre ? `Hola, ${nombre.split(' ')[0]}:` : 'Hola:'
  const recs = recomendados(slug)
  const link = (p: string, campaña: string) => `${SITE}${p}?utm_source=correo&utm_medium=email&utm_campaign=${campaña}`
  const archivo = r.d ? `${SITE}/descargas/${slug}.zip` : link(r.p, 'bienvenida')

  const texto = [
    saludo,
    '',
    `Gracias por descargar ${r.t}. Si la descarga no empezó o la perdiste, aquí está otra vez: ${archivo}`,
    '',
    'La ficha explica cómo instalarlo y usarlo: ' + link(r.p, 'bienvenida'),
    '',
    'Otros dos recursos que te pueden servir:',
    ...recs.map((o) => `- ${o.t}: ${link(o.p, 'bienvenida')}`),
    '',
    'Si lo pruebas, respóndeme este correo y cuéntame cómo te fue. Leo todas las respuestas.',
    '',
    'Iván Santiago Duarte',
    'Diseño y marketing digital · Bogotá',
    SITE,
    '',
    `Recibes este correo porque descargaste un recurso en mi sitio y aceptaste recibir novedades. Para no recibir más, responde "baja" o escribe a ${desde}.`,
  ].join('\n')

  const btn = (href: string, label: string) =>
    `<a href="${href}" style="display:inline-block;background:#1B3CFF;color:#ffffff;text-decoration:none;font-weight:600;padding:13px 24px;border-radius:999px;font-size:15px">${label}</a>`

  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#F4F3EE;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#06070D">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;border:1px solid #E4E3DD">
<tr><td style="padding:36px 36px 8px">
<p style="margin:0;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#1B3CFF;font-family:Menlo,monospace">Recursos gratis</p>
<h1 style="margin:14px 0 0;font-size:26px;line-height:1.2;letter-spacing:-.02em">${esc(r.t)}</h1>
<p style="margin:18px 0 0;font-size:16px;line-height:1.6">${esc(saludo)}</p>
<p style="margin:12px 0 0;font-size:16px;line-height:1.6">Gracias por descargarlo. Si la descarga no empezó o perdiste el archivo, aquí está otra vez:</p>
<p style="margin:22px 0 0">${btn(archivo, r.d ? 'Descargar de nuevo' : 'Ver el recurso')}</p>
<p style="margin:22px 0 0;font-size:15px;line-height:1.6;color:#4A4C57">En <a href="${link(r.p, 'bienvenida')}" style="color:#1B3CFF">la ficha</a> está cómo instalarlo y empezar a usarlo.</p>
</td></tr>
<tr><td style="padding:24px 36px 8px">
<p style="margin:0;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#6B6E7B;font-family:Menlo,monospace">También te puede servir</p>
${recs.map((o) => `<p style="margin:14px 0 0;font-size:15px;line-height:1.5"><a href="${link(o.p, 'bienvenida')}" style="color:#06070D;font-weight:600;text-decoration:none">${esc(o.t)} →</a><br><span style="color:#4A4C57">${esc(o.h)}</span></p>`).join('')}
</td></tr>
<tr><td style="padding:24px 36px 34px">
<p style="margin:0;font-size:15px;line-height:1.6">Si lo pruebas, respóndeme este correo y cuéntame cómo te fue. Leo todas las respuestas.</p>
<p style="margin:18px 0 0;font-size:15px;line-height:1.5"><strong>Iván Santiago Duarte</strong><br><span style="color:#4A4C57">Diseño y marketing digital · Bogotá</span><br><a href="${SITE}" style="color:#1B3CFF">ivansantiagoduarte.com</a></p>
</td></tr></table>
<p style="max-width:520px;margin:18px auto 0;font-size:12px;line-height:1.5;color:#6B6E7B">Recibes este correo porque descargaste un recurso en mi sitio y aceptaste recibir novedades. Para no recibir más, responde "baja" o escribe a <a href="mailto:${desde}?subject=baja" style="color:#6B6E7B">${desde}</a>.</p>
</td></tr></table></body></html>`

  return { asunto: `Tu recurso: ${r.t}`, texto, html }
}

Deno.serve(async (req) => {
  const user = Deno.env.get('SMTP_USER')
  const pass = Deno.env.get('SMTP_PASS')
  if (!user || !pass) return new Response('Faltan SMTP_USER y SMTP_PASS', { status: 503 })

  let id: number
  try {
    id = Number((await req.json()).id)
  } catch {
    return new Response('Cuerpo inválido', { status: 400 })
  }
  if (!Number.isInteger(id)) return new Response('Falta id', { status: 400 })

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: fila } = await db.from('descargas_leads').select('id,email,nombre,recurso').eq('id', id).maybeSingle()
  if (!fila) return new Response('No existe', { status: 404 })

  // Una sola bienvenida por dirección.
  const { count } = await db
    .from('descargas_leads')
    .select('id', { count: 'exact', head: true })
    .eq('email', fila.email)
    .not('bienvenida_enviada', 'is', null)
  if (count && count > 0) return new Response('Ya recibió la bienvenida', { status: 200 })

  const { asunto, texto, html } = correo(fila.nombre, fila.recurso, user)
  const smtp = nodemailer.createTransport({ host: 'smtp.hostinger.com', port: 465, secure: true, auth: { user, pass } })
  try {
    await smtp.sendMail({
      from: { name: Deno.env.get('SMTP_NAME') || 'Iván Santiago Duarte', address: user },
      to: fila.email,
      subject: asunto,
      text: texto,
      html,
      headers: { 'List-Unsubscribe': `<mailto:${user}?subject=baja>` },
    })
  } catch (e) {
    console.error('SMTP', String(e))
    return new Response('No se pudo enviar', { status: 502 })
  }
  await db.from('descargas_leads').update({ bienvenida_enviada: new Date().toISOString() }).eq('id', id)
  return new Response('Enviado', { status: 200 })
})
