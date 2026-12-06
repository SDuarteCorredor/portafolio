import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { otherWork } from '../data'
import { accentVars, accentText } from './CaseCard'
import { trackOutbound, trackCta } from '../seo/analytics'

// "Otros proyectos": carrusel de solo texto, debajo de los casos en /trabajo/.
// La sección se queda fija y las tarjetas avanzan mientras bajas; al llegar a
// la última, la página sigue. Con "reducir movimiento", o antes de que cargue
// el JavaScript, es un carrusel normal que se desliza con el dedo.

function Card({ p }) {
  // Los casos con página propia abren adentro; los de Behance, afuera.
  const Wrap = p.to ? Link : 'a'
  const wrapProps = p.to
    ? { to: p.to, onClick: () => trackCta(`Otros proyectos ${p.title}`, 'trabajo_otros') }
    : { href: p.link, target: '_blank', rel: 'noopener', onClick: () => trackOutbound(p.link, `Behance ${p.title}`) }
  return (
    <Wrap
      {...wrapProps}
      style={{ ...accentVars(p), borderColor: 'var(--a)' }}
      className="group flex h-full flex-col rounded-[1.75rem] border-2 bg-surface p-7 transition-colors duration-300 hover:bg-[color:var(--a-08)] md:p-9"
    >
      <span className={`font-mono text-[11px] uppercase tracking-widest ${accentText}`}>{p.kind}</span>
      <h3 className="mt-4 text-balance font-grotesk text-3xl font-extrabold leading-none tracking-[-0.03em] text-fg md:text-4xl">
        {p.title}
      </h3>
      <p className="mb-7 mt-4 text-pretty text-base leading-relaxed text-fg/80">{p.desc}</p>
      <span className="mt-auto inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-fg px-5 py-2.5 font-grotesk text-sm font-semibold text-bg">
        {p.to ? 'Ver el caso' : 'Ver en Behance'}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">{p.to ? '→' : '↗'}</span>
      </span>
    </Wrap>
  )
}

export function OtherProjects() {
  const section = useRef(null)
  const track = useRef(null)
  const reduce = useReducedMotion()
  // Cuánto sobra el riel a la derecha. Es también lo que dura fija la sección:
  // un píxel de scroll mueve un píxel las tarjetas.
  const [distance, setDistance] = useState(0)

  useEffect(() => {
    if (reduce) return setDistance(0)
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    ro.observe(document.documentElement)
    return () => ro.disconnect()
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => -v * distance)
  const pinned = distance > 0

  // Con el teclado, la tarjeta enfocada puede estar fuera de la pantalla: se
  // lleva el scroll de la página hasta el punto en que se ve.
  const onFocus = (e) => {
    const card = e.target.closest('li')
    if (!pinned || !card || !e.target.matches(':focus-visible')) return
    const top = section.current.getBoundingClientRect().top + window.scrollY
    const left = card.offsetLeft - track.current.firstElementChild.offsetLeft
    window.scrollTo({ top: top + Math.min(left, distance), behavior: 'instant' })
  }

  return (
    <section
      ref={section}
      aria-labelledby="otros-proyectos"
      className="relative mx-[calc(50%-50vw)] mt-28"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip pt-16' : ''}>
        <div className="container-x w-full">
          <h2 id="otros-proyectos" className="font-grotesk text-big font-bold leading-[1.06] tracking-[-0.02em]">
            Otros proyectos
          </h2>
        </div>

        <div className={`mt-8 md:mt-10 ${pinned ? '' : 'overflow-x-auto pb-4'}`}>
          <motion.ul
            ref={track}
            onFocus={onFocus}
            style={{ x: pinned ? x : 0 }}
            className="relative flex w-max gap-4 px-[calc(max(0px,50vw-700px)+1.5rem)] md:gap-6 md:px-[calc(max(0px,50vw-700px)+2.5rem)] lg:px-[calc(max(0px,50vw-700px)+4rem)]"
          >
            {otherWork.map((p) => (
              <li key={p.title} className="min-h-[20rem] w-[78vw] max-w-[26rem] shrink-0">
                <Card p={p} />
              </li>
            ))}
          </motion.ul>
        </div>

        {pinned && (
          <div aria-hidden className="container-x mt-8 w-full">
            <div className="h-0.5 overflow-hidden rounded-full bg-line">
              <motion.div className="h-full origin-left bg-santi" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
