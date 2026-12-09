// Empaca cada carpeta de recursos-descargables/ en public/descargas/<slug>.zip
// y escribe src/content/descargas.json con el peso y la lista de archivos, que
// es lo que muestra la ficha. Correr después de cambiar cualquier recurso:
//   node scripts/empacar-descargas.mjs
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, statSync, writeFileSync, cpSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const root = new URL('..', import.meta.url).pathname
const src = join(root, 'recursos-descargables')
const out = join(root, 'public', 'descargas')

// carpeta → slug. `comun: true` suma la guía de instalación y la plantilla de voz de marca.
const PAQUETES = [
  { carpeta: 'copy-redes', slug: 'skill-copy-redes-sociales', comun: true },
  { carpeta: 'calendario-contenido', slug: 'skill-calendario-contenido', comun: true },
  { carpeta: 'voz-marca', slug: 'skill-voz-marca', comun: true },
  { carpeta: 'reporte-meta-ads', slug: 'skill-reporte-meta-ads', comun: true },
  { carpeta: 'flujos-n8n-redes', slug: 'skill-automatizaciones-redes', comun: true },
  { carpeta: 'edicion-premiere', slug: 'skill-edicion-premiere', comun: true },
  { carpeta: 'proyecto-premiere', slug: 'plantilla-proyecto-premiere' },
  { carpeta: 'guia-higgsfield', slug: 'guia-prompts-higgsfield' },
  { carpeta: 'plan-contenido', slug: 'plantilla-plan-contenido' },
  { carpeta: 'estructuras-carrusel', slug: 'plantilla-estructuras-carrusel' },
  { carpeta: 'investigacion-reels', slug: 'script-investigacion-reels' },
]

const kb = (b) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB`)

function listar(dir, base = '') {
  const res = []
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith('.')) continue
    const rel = base ? `${base}/${e.name}` : e.name
    if (e.isDirectory()) res.push(...listar(join(dir, e.name), rel))
    else res.push(rel)
  }
  return res
}

mkdirSync(out, { recursive: true })
const manifest = {}
for (const p of PAQUETES) {
  const tmp = join(tmpdir(), `descarga-${p.slug}`)
  rmSync(tmp, { recursive: true, force: true })
  const dest = join(tmp, p.slug)
  cpSync(join(src, p.carpeta), dest, { recursive: true })
  if (p.comun) cpSync(join(src, '_comun'), dest, { recursive: true })
  const zip = join(out, `${p.slug}.zip`)
  rmSync(zip, { force: true })
  // -X sin atributos extra de macOS; los .mantener conservan las carpetas vacías.
  execFileSync('zip', ['-rqX', zip, p.slug, '-x', '*.DS_Store'], { cwd: tmp })
  const files = listar(dest).filter((f) => !f.endsWith('.mantener'))
  manifest[p.slug] = {
    file: `/descargas/${p.slug}.zip`,
    bytes: statSync(zip).size,
    size: kb(statSync(zip).size),
    files,
  }
  rmSync(tmp, { recursive: true, force: true })
  console.log(`${p.slug}.zip  ${manifest[p.slug].size}  ${files.length} archivos`)
}
writeFileSync(join(root, 'src', 'content', 'descargas.json'), `${JSON.stringify(manifest, null, 2)}\n`)
