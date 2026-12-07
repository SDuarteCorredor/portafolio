import { useState } from 'react'
import { Link } from 'react-router-dom'
import { courses, fullStackRoute, modes, aulaUrl, AULA_LEGAL } from '../../content/aula.js'
import { trackCta, trackOutbound, trackWhatsapp } from '../../seo/analytics'
import { Accent } from '../page/Accent'
import { Breadcrumbs } from '../page/Breadcrumbs'
import { LoopVideo } from '../case/LandingKit'
import { Reveal } from '../Reveal'
import { Nova } from './Nova'
import { IMG, Phone, SCHOOLS, Screen, Wordmark } from './BimoKit'

// /cursos/: la página madre de BIMO Academy. Usa el sistema del sitio (fondos
// claro y oscuro, márgenes, tarjetas, botones); BIMO aparece en su logo, en Nova
// y en paneles azules contenidos, como en la home. Nada de fondos de color a
// todo el ancho: Santiago lo sintió como otro sitio. Cómo se construyó la
// academia se cuenta en /trabajo/bimo-academy/.
const CAMPAIGN = 'pagina-cursos'
const totalModules = courses.reduce((n, c) => n + c.modules, 0)
const card = 'rounded-2xl border border-line bg-surface'
const cardHover = 'transition-all duration-300 hover:-translate-y-1 hover:border-santi/40'
const panel = 'overflow-hidden rounded-[2rem] bg-[#1B3CFF] text-[#F5EEDC]'
const creamButton = 'inline-flex items-center rounded-full bg-[#F5EEDC] px-7 py-3.5 font-grotesk text-sm font-bold text-[#1B3CFF] transition-transform duration-300 hover:-translate-y-0.5'

function AulaLink({ path = '/bienvenida', source, label, children, ...props }) {
  const href = aulaUrl(path, `${CAMPAIGN}-${source}`)
  return (
    <a href={href} target="_blank" rel="noopener" onClick={() => trackOutbound(href, label)} {...props}>
      {children}
    </a>
  )
}

const Title = ({ text, className = '' }) => (
  <h2 className={`text-balance font-grotesk text-huge font-bold leading-[0.98] tracking-[-0.03em] ${className}`}>
    <Accent text={text} />
  </h2>
)

// Las portadas traen las esquinas redondeadas en la imagen: se agrandan un poco
// para que el recorte lo haga la tarjeta.
const Cover = ({ slug, className = '' }) => (
  <span className={`block aspect-video overflow-hidden ${className}`}>
    <img src={`${IMG}curso-${slug}.webp`} alt="" width="640" height="360" loading="lazy" className="block h-full w-full scale-[1.07] object-cover transition-transform duration-500 group-hover:scale-[1.12]" />
  </span>
)

function CourseCard({ course: c }) {
  return (
    <li className="w-[80%] shrink-0 snap-start sm:w-auto">
      <AulaLink path={`/cursos/${c.slug}`} source="catalogo" label={`Curso ${c.title}`} className={`group flex h-full flex-col overflow-hidden ${card} ${cardHover}`}>
        <Cover slug={c.slug} />
        <span className="flex flex-1 flex-col p-6">
          <h4 className="font-grotesk text-xl font-bold leading-tight tracking-[-0.02em] text-fg">{c.title}</h4>
          <span className="mt-3 block flex-1 text-pretty text-sm leading-relaxed text-muted">{c.summary}</span>
          <span className="mt-6 flex items-center justify-between gap-4 text-sm">
            <span className="text-muted">{c.level}, {c.modules} módulos</span>
            <span className="shrink-0 whitespace-nowrap font-semibold text-santi dark:text-santi-soft">Ver curso ↗</span>
          </span>
        </span>
      </AulaLink>
    </li>
  )
}

function Catalog() {
  const [area, setArea] = useState(null)
  const shown = SCHOOLS.filter((s) => !area || s.area === area)

  return (
    <section id="catalogo" className="container-x scroll-mt-16 py-16 md:py-24">
      <Title text="Elige *por dónde* empezar." />
      <div role="group" aria-label="Filtrar cursos por escuela" className="mt-8 flex flex-wrap gap-2">
        {[{ area: null, name: 'Todos' }, ...SCHOOLS].map((f) => {
          const on = area === f.area
          return (
            <button
              key={f.name}
              type="button"
              aria-pressed={on}
              onClick={() => { setArea(f.area); trackCta(`Filtro ${f.name}`, 'cursos_catalogo') }}
              className={`rounded-full border px-5 py-2.5 font-grotesk text-sm font-medium transition-colors duration-300 ${on ? 'border-santi bg-santi text-white' : 'border-line text-fg hover:border-santi'}`}
            >
              {f.name}
            </button>
          )
        })}
      </div>
      {shown.map((s) => (
        <div key={s.area} className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
            <h3 className="font-grotesk text-2xl font-bold tracking-[-0.02em]">{s.name}</h3>
            <p className="text-muted">{s.detail}</p>
          </div>
          {/* En celular cada escuela se desliza de lado: 17 tarjetas apiladas eran 9.000 px. */}
          <ul className="-mx-6 mt-7 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:p-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {courses.filter((c) => c.area === s.area).map((c) => <CourseCard key={c.slug} course={c} />)}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** Un ejercicio grabado en la academia, en tarjeta. */
function PracticeCard({ video, label, title, children }) {
  return (
    <article className={`flex h-full flex-col overflow-hidden ${card}`}>
      <div className="p-7 md:p-9">
        <h3 className="font-grotesk text-2xl font-bold tracking-[-0.02em]">{title}</h3>
        <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">{children}</p>
      </div>
      <div className="mt-auto px-7 pb-7 md:px-9 md:pb-9">
        <LoopVideo src={`${IMG}${video}.mp4`} poster={`${IMG}${video}.webp`} label={label} className="mx-auto block aspect-[660/860] w-full max-w-[440px] rounded-2xl border border-line" />
      </div>
    </article>
  )
}

export default function CursosLanding({ page }) {
  const route = fullStackRoute.slugs.map((slug) => courses.find((c) => c.slug === slug))

  return (
    <div>
      {/* 1 · Portada: la misma cabecera a dos columnas de las demás páginas */}
      <header className="container-x pt-32 md:pt-36">
        <Breadcrumbs path={page.path} />
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Wordmark className="w-full max-w-[300px] text-santi md:max-w-[400px] dark:text-fg" />
            <h1 className="mt-7 max-w-[24ch] text-balance font-grotesk text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              {page.h1}
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <AulaLink source="portada" label="Empezar gratis" className="btn-blue max-sm:!px-5">Empezar gratis</AulaLink>
              <a href="#catalogo" onClick={() => trackCta('Ver los cursos', 'cursos_portada')} className="btn-ghost max-sm:!px-5">Ver los {courses.length} cursos</a>
            </div>
            <p className="mt-5 text-muted">El primer módulo de cada curso es gratis, sin tarjeta y sin cuenta.</p>
          </div>
          <div className="lg:col-span-5">
            <div className={`grid aspect-[4/3] place-items-center lg:aspect-square lg:max-h-[58svh] lg:w-full ${panel}`}>
              <Nova className="w-[52%] drop-shadow-[0_40px_50px_rgba(6,7,13,0.35)] lg:w-[min(66%,40svh)]" />
            </div>
          </div>
        </div>
      </header>

      {/* 2 · El catálogo */}
      <Catalog />

      {/* 3 · Una ruta completa, en filas como los servicios de la home */}
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Title text="De abrir la terminal a *publicar* tu aplicación." />
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">
                La ruta de desarrollo full stack junta seis cursos en orden. Ya están todos disponibles.
              </p>
              <AulaLink path={fullStackRoute.aulaPath} source="ruta" label="Ruta full stack" className="btn-ghost mt-8">Ver la ruta</AulaLink>
            </div>
          </div>
          <ol className="border-t border-line lg:col-span-7">
            {route.map((c, i) => (
              <li key={c.slug} className="border-b border-line">
                <AulaLink path={`/cursos/${c.slug}`} source="ruta" label={`Curso ${c.title}`} className="group flex items-center gap-5 py-5 md:gap-8">
                  <span className="w-5 shrink-0 font-mono text-sm text-santi dark:text-santi-soft">{i + 1}</span>
                  <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-1">
                    <span className="block text-balance font-grotesk text-lg font-bold leading-tight tracking-[-0.02em] md:text-2xl">{c.title}</span>
                    <span className="mt-1 block text-sm text-muted">{c.modules} módulos</span>
                  </span>
                  <Cover slug={c.slug} className="w-24 shrink-0 rounded-lg border border-line md:w-36 md:rounded-xl" />
                </AulaLink>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 · Cómo se practica */}
      <section className="container-x py-16 md:py-24">
        <Title text="Menos video, más *práctica*." />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <PracticeCard video="practica-sql" title="Escribes y se corrige sola" label="Ejercicio de SQL: se completa la consulta, se ejecuta y la academia confirma que las filas son las correctas.">
            Ejecutas y la academia te dice al instante si está bien y por qué. El SQL corre en el navegador, sin instalar nada.
          </PracticeCard>
          <PracticeCard video="practica-simulador" title="Lo aplicas a tu negocio" label="Simulador de Economía del marketing: se mueven los costos de una venta hasta cumplir la misión.">
            Primero mueves los números en un simulador. Después, el desafío del módulo te pide hacerlo con tu negocio o tu trabajo.
          </PracticeCard>
        </div>
      </section>

      {/* 5 · La academia por dentro */}
      <section className="container-x py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Title text="Entras y ya sabes por dónde *seguir*." className="max-w-[16ch]" />
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted">
            Respondes unas preguntas cortas y Nova te dice por qué curso empezar, según lo que buscas y el tiempo que tienes.
          </p>
        </div>
        <Reveal className="relative mt-12 md:pb-14 md:pr-20">
          <Screen src="pantalla-inicio" w="2000" h="1203" className="border border-line" alt="Inicio de BIMO Academy: el siguiente módulo, lo que hay por repasar, la meta, la semana y los cursos en marcha." />
          <Phone src="celular-ejercicio" alt="Ejercicio de Diseño gráfico en el celular: decidir si un color cumple el contraste mínimo." className="mx-auto mt-8 md:absolute md:bottom-0 md:right-0 md:mt-0 md:!w-[220px]" />
        </Reveal>
      </section>

      {/* 6 · Nova, en el panel azul de la home */}
      <section className="container-x py-16 md:py-24">
        <div className={`grid gap-x-12 gap-y-10 px-7 pt-12 md:px-14 md:pt-16 lg:grid-cols-12 ${panel}`}>
          <div className="lg:col-span-7 lg:pb-16">
            <h2 className="text-balance font-grotesk text-huge font-bold leading-[0.98] tracking-[-0.03em]">
              Si te trabas, <span className="font-serif font-normal italic">pregúntale</span> a Nova.
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed opacity-90">
              Busca la respuesta en el contenido de los cursos y le da prioridad al paso donde estás. También lee en voz alta y
              acepta dictado.
            </p>
            <Nova mood="pensando" label="Nova pensando" className="mt-10 w-36 md:w-56" />
          </div>
          <div className="max-h-[460px] overflow-hidden lg:col-span-5 lg:max-h-[560px] lg:self-end">
            <Screen src="nova-conversacion" w="1000" h="1752" className="mx-auto max-w-[400px] !rounded-b-none" alt="Conversación con Nova: explica la diferencia entre WHERE y HAVING con un ejemplo y dice que es del mismo módulo." />
          </div>
        </div>
      </section>

      {/* 7 · Formas de estudiar */}
      <section id="formas" className="container-x scroll-mt-16 py-16 md:py-24">
        <Title text="Solo, en grupo o *conmigo*." />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {modes.map((m) => (
            <li key={m.id} className={`flex flex-col p-6 md:p-7 ${card}`}>
              <h3 className="font-grotesk text-2xl font-bold tracking-[-0.02em]">{m.title}</h3>
              <p className="mt-2 font-medium text-santi dark:text-santi-soft">{m.price}</p>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-muted">{m.body}</p>
              {m.externalHref ? (
                <a href={m.externalHref} target="_blank" rel="noreferrer" onClick={() => trackWhatsapp('cursos_grupo')} className="btn-ghost mt-7 self-start">{m.cta}</a>
              ) : (
                <AulaLink path={m.aulaPath} source="formas" label={m.title} className="btn-ghost mt-7 self-start">{m.cta}</AulaLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* 8 · Certificado */}
      <section className="container-x py-16 md:py-24">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Title text="Terminas con un certificado *verificable*." />
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">
              Tiene un código propio y un enlace para comprobarlo. Lo descargas en PDF o lo agregas a LinkedIn.
            </p>
            <p className="mt-5 max-w-md text-sm text-muted">{AULA_LEGAL}</p>
          </div>
          <Reveal className="lg:col-span-7">
            <Screen src="certificado-verificable" w="1800" h="1013" className="border border-line" alt="Página de un certificado de ejemplo del curso SQL desde cero, con su código y los botones para descargar el PDF, agregarlo a LinkedIn y copiar el enlace." />
          </Reveal>
        </div>
      </section>

      {/* 9 · Quién enseña */}
      <section className="container-x py-16 md:py-24">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <picture className="lg:col-span-5">
            <source srcSet="/img/ivan-santiago-duarte-estudio-fotografico.avif" type="image/avif" />
            <source srcSet="/img/ivan-santiago-duarte-estudio-fotografico.webp" type="image/webp" />
            <img
              src="/img/ivan-santiago-duarte-estudio-fotografico.jpg"
              alt="Iván Santiago Duarte, creador y profesor de BIMO Academy, en un estudio de fotografía"
              width="1200"
              height="1500"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-line object-cover"
            />
          </picture>
          <div className="lg:col-span-7">
            <Title text="Te enseño lo que *uso*." />
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted">
              Soy Iván Santiago Duarte. Llevo más de 6 años en marketing digital y he trabajado con más de 24 marcas. Vengo del
              diseño gráfico y hoy también construyo producto con IA. BIMO la hice yo, de la marca al código.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/perfil/" className="btn-blue">Conocer mi trayectoria</Link>
              <Link to="/trabajo/bimo-academy/" className="btn-ghost">Ver cómo hice BIMO</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 · Cierre */}
      <section className="container-x pt-16 md:pt-24">
        <div className={`flex flex-col items-start gap-x-12 gap-y-8 px-7 py-12 md:flex-row md:items-center md:justify-between md:px-14 ${panel}`}>
          <div>
            <h2 className="font-grotesk text-huge font-bold leading-[0.98] tracking-[-0.03em]">
              Empieza por el <span className="font-serif font-normal italic">módulo 1</span>.
            </h2>
            <p className="mt-4 text-lg opacity-90">{courses.length} cursos y {totalModules} módulos. El primero de cada curso es gratis.</p>
            <AulaLink source="cierre" label="Empezar gratis cierre" className={`${creamButton} mt-8`}>Empezar gratis</AulaLink>
          </div>
          <Nova mood="alegria" label="Nova contenta" className="w-36 shrink-0 md:w-60" />
        </div>
      </section>
    </div>
  )
}
