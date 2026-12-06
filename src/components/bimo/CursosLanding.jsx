import { useState } from 'react'
import { Link } from 'react-router-dom'
import { courses, fullStackRoute, modes, aulaUrl, AULA_LEGAL } from '../../content/aula.js'
import { trackCta, trackOutbound, trackWhatsapp } from '../../seo/analytics'
import { Breadcrumbs } from '../page/Breadcrumbs'
import { Rise } from '../case/LandingKit'
import { Nova } from './Nova'
import { C, Em, IMG, Phone, Practice, SCHOOLS, Screen, Wordmark, display } from './BimoKit'

// /cursos/: la página madre de BIMO Academy. Habla a quien quiere estudiar, así
// que el catálogo va arriba y todo lleva a empezar un curso. Cómo se construyó
// la academia se cuenta en /trabajo/bimo-academy/.
const CAMPAIGN = 'pagina-cursos'
const totalModules = courses.reduce((n, c) => n + c.modules, 0)
const button = 'inline-flex items-center justify-center rounded-full px-5 py-3.5 text-sm md:px-6 font-semibold transition-transform hover:-translate-y-0.5'
// Las portadas traen las esquinas redondeadas en la imagen: esto las recorta justo ahí.
const coverRadius = { borderRadius: '7% / 12.4%' }

function AulaLink({ path = '/bienvenida', source, label, children, ...props }) {
  const href = aulaUrl(path, `${CAMPAIGN}-${source}`)
  return (
    <a href={href} target="_blank" rel="noopener" onClick={() => trackOutbound(href, label)} {...props}>
      {children}
    </a>
  )
}

const Cover = ({ slug, className = '', ...props }) => (
  <img src={`${IMG}curso-${slug}.webp`} alt="" width="640" height="360" className={`block h-auto w-full ${className}`} style={coverRadius} {...props} />
)

function CourseCard({ course: c }) {
  return (
    <li>
      <AulaLink path={`/cursos/${c.slug}`} source="catalogo" label={`Curso ${c.title}`} className="group flex h-full flex-col">
        <Cover slug={c.slug} loading="lazy" className="transition-transform duration-500 group-hover:-translate-y-1.5" />
        <h4 className="mt-5 font-grotesk text-xl font-bold leading-tight tracking-[-0.02em] group-hover:text-[#1B3CFF]">{c.title}</h4>
        <p className="mt-1.5 text-sm font-medium" style={{ color: C.azul }}>{c.level}, {c.modules} módulos</p>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed" style={{ color: C.gris }}>{c.summary}</p>
      </AulaLink>
    </li>
  )
}

function Catalog() {
  const [area, setArea] = useState(null)
  const shown = SCHOOLS.filter((s) => !area || s.area === area)
  const filters = [{ area: null, name: 'Todos' }, ...SCHOOLS]

  return (
    <section id="catalogo" className="scroll-mt-20 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <h2 className={display}>Elige <Em>por dónde empezar</Em></h2>
        <div role="group" aria-label="Filtrar cursos por escuela" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const on = area === f.area
            return (
              <button
                key={f.name}
                type="button"
                aria-pressed={on}
                onClick={() => { setArea(f.area); trackCta(`Filtro ${f.name}`, 'cursos_catalogo') }}
                className="rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
                style={on ? { background: C.azul, borderColor: C.azul, color: C.crema } : { borderColor: 'rgba(6,7,13,.2)' }}
              >
                {f.name}
              </button>
            )
          })}
        </div>
        {shown.map((s) => (
          <div key={s.area} className="mt-14 md:mt-20">
            <h3 className="font-grotesk text-2xl font-extrabold tracking-[-0.03em] md:text-3xl">{s.name}</h3>
            <p className="mt-2" style={{ color: C.gris }}>{s.detail}</p>
            <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {courses.filter((c) => c.area === s.area).map((c) => <CourseCard key={c.slug} course={c} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function CursosLanding({ page }) {
  const route = fullStackRoute.slugs.map((slug) => courses.find((c) => c.slug === slug))

  return (
    <div className="overflow-x-clip" style={{ background: C.papel, color: C.tinta }}>
      {/* 1 · Portada: la marca, Nova y las portadas de los cursos pasando */}
      <section className="flex min-h-[100svh] flex-col" style={{ background: C.azul, color: C.crema }}>
        {/* Franja bajo el menú, para que el menú se lea en claro y en oscuro. */}
        <div aria-hidden className="h-[5.5rem] shrink-0 bg-[#F4F3EE] dark:bg-[#06070D]" />
        <div className="px-6 pt-6 md:px-12 [&_a]:!text-[#F5EEDC]/70 [&_nav]:!mb-0 [&_span]:!text-[#F5EEDC]/70 [&_[aria-current]]:!text-[#F5EEDC]">
          <Breadcrumbs path={page.path} />
        </div>
        <div className="grid flex-1 items-center gap-x-10 gap-y-6 px-6 py-8 md:px-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Wordmark className="w-full max-w-[min(820px,88vw)]" />
            <h1 className="mt-6 max-w-[30ch] text-balance font-grotesk text-[clamp(1.3rem,2.1vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
              {page.h1}
            </h1>
            <div className="mt-7 flex flex-wrap gap-3">
              <AulaLink source="portada" label="Empezar gratis" className={button} style={{ background: C.crema, color: C.azul }}>Empezar gratis</AulaLink>
              <a href="#catalogo" onClick={() => trackCta('Ver los cursos', 'cursos_portada')} className={`${button} border`} style={{ borderColor: 'rgba(245,238,220,.45)' }}>Ver los {courses.length} cursos</a>
            </div>
            <p className="mt-4 text-sm opacity-80">El primer módulo de cada curso es gratis, sin tarjeta y sin cuenta.</p>
          </div>
          <div className="lg:col-span-4">
            <Nova className="mx-auto w-[46%] max-w-[min(360px,42svh)] drop-shadow-[0_50px_60px_rgba(6,7,13,0.4)] lg:w-full" />
          </div>
        </div>
        <div aria-hidden className="overflow-hidden py-5" style={{ background: C.crema }}>
          <div className="bimo-cinta flex w-max">
            {[...courses, ...courses].map((c, i) => (
              <div key={i} className="w-40 shrink-0 pr-4 md:w-52"><Cover slug={c.slug} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 · El catálogo */}
      <Catalog />

      {/* 3 · Una ruta completa */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.azul, color: C.crema }}>
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className={display}>De abrir la terminal a <Em>publicar tu aplicación</Em></h2>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-85">
                La ruta de desarrollo full stack junta seis cursos en orden. Ya están todos disponibles.
              </p>
              <AulaLink path={fullStackRoute.aulaPath} source="ruta" label="Ruta full stack" className={`${button} mt-8`} style={{ background: C.crema, color: C.azul }}>Ver la ruta</AulaLink>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {route.map((c, i) => (
              <li key={c.slug} className="border-t border-[#F5EEDC]/25 last:border-b">
                <AulaLink path={`/cursos/${c.slug}`} source="ruta" label={`Curso ${c.title}`} className="group flex items-center gap-5 py-5 md:gap-8">
                  <span className="w-8 shrink-0 font-grotesk text-3xl font-extrabold tracking-[-0.04em] md:w-12 md:text-5xl">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-balance font-grotesk text-lg font-bold leading-tight tracking-[-0.02em] md:text-2xl">{c.title}</span>
                    <span className="mt-1 block text-sm opacity-80">{c.modules} módulos</span>
                  </span>
                  <span className="w-24 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 md:w-40"><Cover slug={c.slug} loading="lazy" /></span>
                </AulaLink>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 · La práctica, grabada en la academia */}
      <section className="space-y-24 px-6 py-20 md:space-y-32 md:px-12 md:py-28" style={{ background: C.tinta, color: C.crema }}>
        <h2 className="sr-only">Cómo se practica</h2>
        <Practice
          video="practica-sql"
          label="Ejercicio de SQL: se completa la consulta, se ejecuta y la academia confirma que las filas son las correctas."
          title={<>Menos video, <Em>más práctica</Em></>}
        >
          Escribes, ejecutas y la academia te dice al instante si está bien y por qué. El SQL corre en el navegador, sin
          instalar nada.
        </Practice>
        <Practice
          flip
          video="practica-simulador"
          label="Simulador de Economía del marketing: se mueven los costos de una venta hasta cumplir la misión."
          title={<>Aplicado a <Em>tu negocio</Em></>}
        >
          Primero mueves los números en un simulador. Después, el desafío del módulo te pide hacerlo con tu negocio o tu
          trabajo.
        </Practice>
      </section>

      {/* 5 · La academia por dentro */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.crema }}>
        <div className="mx-auto max-w-[1180px]">
          <Rise>
            <h2 className={display}>Entras y ya sabes <Em>por dónde seguir</Em></h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
              Respondes unas preguntas cortas y Nova te dice por qué curso empezar, según lo que buscas y el tiempo que tienes.
            </p>
          </Rise>
          <Rise className="relative mt-12 md:mt-16 md:pb-16 md:pr-24">
            <Screen src="pantalla-inicio" w="2000" h="1203" alt="Inicio de BIMO Academy: el siguiente módulo, lo que hay por repasar, la meta, la semana y los cursos en marcha." />
            <Phone src="celular-ejercicio" alt="Ejercicio de Diseño gráfico en el celular: decidir si un color cumple el contraste mínimo." className="mx-auto mt-8 md:absolute md:bottom-0 md:right-0 md:mt-0 md:!w-[210px]" />
          </Rise>
        </div>
      </section>

      {/* 6 · Nova */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.hondo, color: C.crema }}>
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Rise>
              <h2 className={display}>Si te trabas, <Em>pregúntale a Nova</Em></h2>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed opacity-85">
                Busca la respuesta en el contenido de los cursos y le da prioridad al paso donde estás. También lee en voz
                alta y acepta dictado.
              </p>
            </Rise>
            <Nova mood="pensando" label="Nova pensando" className="mt-10 w-40 md:w-64" />
          </div>
          <Rise className="lg:col-span-5">
            <Screen src="nova-conversacion" w="1000" h="1752" className="mx-auto max-w-[400px]" alt="Conversación con Nova: explica la diferencia entre WHERE y HAVING con un ejemplo y dice que es del mismo módulo." />
          </Rise>
        </div>
      </section>

      {/* 7 · Formas de estudiar */}
      <section id="formas" className="scroll-mt-20 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <h2 className={display}>Solo, en grupo <Em>o conmigo</Em></h2>
          <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {modes.map((m) => {
              const cta = `${button} mt-7 self-start border border-[#1B3CFF] text-[#1B3CFF]`
              return (
                <li key={m.id} className="flex flex-col border-t-2 pt-6" style={{ borderColor: C.azul }}>
                  <h3 className="font-grotesk text-2xl font-extrabold tracking-[-0.03em]">{m.title}</h3>
                  <p className="mt-2 font-semibold" style={{ color: C.azul }}>{m.price}</p>
                  <p className="mt-4 flex-1 text-pretty leading-relaxed" style={{ color: C.gris }}>{m.body}</p>
                  {m.externalHref ? (
                    <a href={m.externalHref} target="_blank" rel="noreferrer" onClick={() => trackWhatsapp('cursos_grupo')} className={cta}>{m.cta}</a>
                  ) : (
                    <AulaLink path={m.aulaPath} source="formas" label={m.title} className={cta}>{m.cta}</AulaLink>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 8 · Certificado */}
      <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: C.tinta, color: C.crema }}>
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Rise className="lg:col-span-5">
            <h2 className={display}>Terminas con un certificado <Em>verificable</Em></h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-85">
              Tiene un código propio y un enlace para comprobarlo. Lo descargas en PDF o lo agregas a LinkedIn.
            </p>
            <p className="mt-5 max-w-md text-sm opacity-75">{AULA_LEGAL}</p>
          </Rise>
          <Rise className="lg:col-span-7">
            <Screen src="certificado-verificable" w="1800" h="1013" alt="Página de un certificado de ejemplo del curso SQL desde cero, con su código y los botones para descargar el PDF, agregarlo a LinkedIn y copiar el enlace." />
          </Rise>
        </div>
      </section>

      {/* 9 · Quién enseña */}
      <section className="grid lg:grid-cols-2" style={{ background: C.crema }}>
        <picture>
          <source srcSet="/img/ivan-santiago-duarte-estudio-fotografico.avif" type="image/avif" />
          <source srcSet="/img/ivan-santiago-duarte-estudio-fotografico.webp" type="image/webp" />
          <img
            src="/img/ivan-santiago-duarte-estudio-fotografico.jpg"
            alt="Iván Santiago Duarte, creador y profesor de BIMO Academy, en un estudio de fotografía"
            width="1200"
            height="1500"
            loading="lazy"
            className="aspect-square h-full w-full object-cover object-[50%_15%] "
          />
        </picture>
        <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
          <h2 className={display}>Te enseño <Em>lo que uso</Em></h2>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: C.gris }}>
            Soy Iván Santiago Duarte. Llevo más de 6 años en marketing digital y he trabajado con más de 24 marcas. Vengo del
            diseño gráfico y hoy también construyo producto con IA. BIMO la hice yo, de la marca al código.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/perfil/" className={button} style={{ background: C.azul, color: C.crema }}>Conocer mi trayectoria</Link>
            <Link to="/trabajo/bimo-academy/" className={`${button} border border-[#06070D]/25`}>Ver cómo hice BIMO</Link>
          </div>
        </div>
      </section>

      {/* 10 · Cierre */}
      <section className="px-6 py-24 text-center md:px-12 md:py-32" style={{ background: C.azul, color: C.crema }}>
        <Nova mood="alegria" label="Nova contenta" className="mx-auto w-36 md:w-48" />
        <h2 className={`${display} mt-8`}>Empieza por <Em>el módulo 1</Em></h2>
        <p className="mt-5 text-lg opacity-85">{courses.length} cursos y {totalModules} módulos. El primero de cada curso es gratis.</p>
        <AulaLink source="cierre" label="Empezar gratis cierre" className={`${button} mt-8`} style={{ background: C.crema, color: C.azul }}>Empezar gratis</AulaLink>
      </section>
    </div>
  )
}
