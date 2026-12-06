import { Link } from 'react-router-dom'
import { ContentPage } from '../components/page/ContentPage'
import { childrenOf } from '../content/index.js'
import { Reveal } from '../components/Reveal'
import { trackCta } from '../seo/analytics'
import { work, featuredSlugs } from '../data'
import { OtherProjects } from '../components/OtherProjects'
import { CaseStack } from '../components/CaseStack'
import { ResourceGrid } from '../components/ResourceCard'
import { resources } from '../content/recursos.js'

// Punto 17 — los hubs son la cabeza del cluster: enlazan a TODOS sus hijos con
// un enlace descriptivo cada uno. Es lo que convierte un montón de páginas
// sueltas en una estructura que Google puede recorrer entera.
//
// Los dos hubs no se comportan igual, y no deberían:
//
//   /trabajo/   es la página a la que se manda a un reclutador o a un cliente.
//               Mostraba los ocho proyectos como filas de una tabla y fichas de
//               texto, así que había que leer para saber qué hay. Ahora abre con
//               la misma grilla de tarjetas de la home, con portada, arriba del
//               cuerpo editorial.
//
//   /servicios/ se explica mejor con texto: lo que se compara entre servicios
//               es el alcance, no una imagen. Conserva las fichas, al final.
//
//   /recursos/  como /trabajo/: las tarjetas de los repos arriba del texto. La
//               lista sale del catálogo sincronizado con GitHub, así que un
//               repo público nuevo aparece acá sin tocar este archivo.

/** Fichas de texto — el índice clásico del cluster. */
function CardIndex({ pages }) {
  return (
    <div className="mt-9 grid gap-4 md:grid-cols-2">
      {pages.map((c, i) => (
        <Link
          key={c.path}
          to={c.path}
          onClick={() => trackCta(c.navLabel, 'cluster_hub')}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-santi/40 md:p-8"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-2 -top-5 select-none font-grotesk text-[5.5rem] font-extrabold leading-none text-outline opacity-[0.05] transition-opacity duration-500 group-hover:opacity-[0.1]"
          >
            {String(i + 1).padStart(2, '0')}
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-santi">
            {c.caseMeta?.headline || c.intent?.type || 'Página'}
          </span>

          <h3 className="mt-3.5 font-grotesk text-2xl font-bold tracking-[-0.02em] text-fg">
            {c.navLabel}
          </h3>

          <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted">
            {c.metaDescription}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors group-hover:text-santi">
            Ver detalle
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </span>
        </Link>
      ))}
    </div>
  )
}

/** Casos apilados con scroll — lo primero que se ve en /trabajo/. */
function WorkStack({ items }) {
  return (
    <section aria-labelledby="cluster-title" className="mt-12">
      {/* Sin título visible: los proyectos hablan solos. El H2 queda para
          lectores de pantalla y para que la jerarquía H1 → H2 → H3 no salte. */}
      <h2 id="cluster-title" className="sr-only">Proyectos</h2>
      <CaseStack items={items} source="cluster_hub" />
    </section>
  )
}

/** Grilla de repos — el índice del cluster de recursos. */
function ResourcesIndex({ items }) {
  return (
    <section aria-labelledby="cluster-title" className="mt-14">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-santi">Índice</span>
        <span className="h-px w-10 bg-line" />
      </div>

      <h2 id="cluster-title" className="font-grotesk text-big font-bold leading-[1.06] tracking-[-0.02em]">
        {items.length === 1 ? 'El primer recurso' : `Los ${items.length} recursos`}
      </h2>

      <div className="mt-9">
        <ResourceGrid items={items} source="cluster_hub" />
      </div>
    </section>
  )
}

export default function ClusterHub({ page }) {
  const children = childrenOf(page.path)
  const isWork = page.cluster === 'trabajo'
  const isResources = page.cluster === 'recursos'

  // El orden lo manda `work` en data.js, que es donde está la prioridad con la
  // que se quiere que se lean los casos — la home usa ese mismo orden, así que
  // el hub no puede contradecirla. Solo se muestran los que además tienen
  // página propia en el registro de contenido.
  const cases = isWork
    ? featuredSlugs
        .map((slug) => work.find((w) => w.slug === slug))
        .filter((w) => w && children.some((c) => c.path === `/trabajo/${w.slug}/`))
    : []

  let afterHeader = null
  if (isWork && cases.length > 0) afterHeader = (
    <>
      <WorkStack items={cases} />
      <OtherProjects />
    </>
  )
  if (isResources && resources.length > 0) afterHeader = <Reveal><ResourcesIndex items={resources} /></Reveal>

  return (
    <ContentPage page={page} afterHeader={afterHeader} projectsFirst={isWork}>
      {!isWork && !isResources && children.length > 0 && (
        <Reveal>
          <section aria-labelledby="cluster-title" className="mt-16 border-t border-line pt-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-santi">Índice</span>
              <span className="h-px w-10 bg-line" />
            </div>

            <h2 id="cluster-title" className="font-grotesk text-big font-bold leading-[1.06] tracking-[-0.02em]">
              Todos los servicios
            </h2>

            <CardIndex pages={children} />
          </section>
        </Reveal>
      )}
    </ContentPage>
  )
}
