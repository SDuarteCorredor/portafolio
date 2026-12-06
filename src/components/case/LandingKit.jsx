import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { profile } from '../../data'
import { trackOutbound, trackWhatsapp } from '../../seo/analytics'

// Piezas compartidas por las landings de cada caso. Cada landing tiene su
// propia paleta y tipografía; esto solo resuelve el movimiento y los medios,
// para que ninguna landing tenga que reinventar el bucle de video o el riel
// horizontal.

/** Video en bucle, mudo, sin controles: se comporta como una imagen viva. */
export function LoopVideo({ src, poster, className = '', label }) {
  return (
    <video
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  )
}

/**
 * Riel horizontal guiado por el scroll: la sección se queda quieta y las
 * piezas pasan de derecha a izquierda mientras bajas. En móvil o con
 * "reducir movimiento" es un carrusel con scroll horizontal normal.
 */
export function HorizontalReel({ children, count, className = '', itemVw = 72 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // El riel mide `count` piezas; se desplaza hasta que la última queda a la vista.
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${((count - 1) / count) * 100}%`])

  if (reduce) {
    return (
      <div className={`flex snap-x gap-6 overflow-x-auto px-6 pb-6 ${className}`}>{children}</div>
    )
  }

  return (
    <>
      {/* Móvil: carrusel normal */}
      <div className={`flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 md:hidden ${className}`}>
        {children}
      </div>

      {/* Escritorio: riel fijo que avanza con el scroll */}
      <div ref={ref} className="relative hidden md:block" style={{ height: `${count * 70}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            style={{ x, width: `${count * itemVw}vw` }}
            className={`flex gap-[3vw] pl-[6vw] ${className}`}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </>
  )
}

/** Bloque que sube y se aclara al entrar, ligado al scroll (no a un temporizador). */
export function Rise({ children, className = '', y = 60 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.55'] })
  const ty = useTransform(scrollYProgress, [0, 1], [y, 0])
  const op = useTransform(scrollYProgress, [0, 1], [0, 1])
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div ref={ref} style={{ y: ty, opacity: op }} className={className}>
      {children}
    </motion.div>
  )
}

/** Medio que crece de una tarjeta a casi todo el ancho mientras pasa por la pantalla. */
export function GrowMedia({ children, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1])
  const radius = useTransform(scrollYProgress, [0, 1], [48, 20])
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div ref={ref} style={{ scale, borderRadius: radius }} className={`overflow-hidden ${className}`}>
      {children}
    </motion.div>
  )
}

/**
 * Personaje 3D que flota y parpadea: una imagen base y, encima, el cuadro de
 * ojos cerrados que se enciende un instante. Usa las clases .nova-float y
 * .nova-blink de index.css (se apagan con "reducir movimiento").
 */
export function Creature({ src, blink, className = '', label, size = 512 }) {
  return (
    <div className={`nova-float relative aspect-square ${className}`} role="img" aria-label={label}>
      <img src={src} alt="" width={size} height={size} className="absolute inset-0 h-full w-full" />
      {blink && <img src={blink} alt="" width={size} height={size} className="nova-blink absolute inset-0 h-full w-full" />}
    </div>
  )
}

/** Enlaces externos de un caso: el proyecto en vivo y su galería en Behance. */
export function caseLinks(meta) {
  if (!meta) return []
  return [
    meta.externalUrl && { href: meta.externalUrl, label: meta.externalLabel || 'Ver el proyecto' },
    meta.behanceUrl && { href: meta.behanceUrl, label: 'Ver en Behance' },
  ].filter(Boolean)
}

/**
 * Botones de un caso: escribir por WhatsApp y ver el proyecto. Van siempre en
 * la portada, sin tener que bajar, y se repiten en el cierre. Cada landing pone
 * sus colores: `solid` es el botón lleno y `line` el borde de los demás.
 */
export function CaseCtas({ meta, label, source, solid, line, className = '' }) {
  const shape = 'inline-flex items-center rounded-full px-4 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5 md:px-6 md:py-3.5 md:text-sm'
  return (
    <div className={`flex flex-wrap gap-x-2 gap-y-3 md:gap-3 ${className}`}>
      <a href={profile.whatsappLink} target="_blank" rel="noreferrer" onClick={() => trackWhatsapp(source)} className={shape} style={solid}>
        {label}
      </a>
      {caseLinks(meta).map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" onClick={() => trackOutbound(l.href, l.label)} className={`${shape} border`} style={{ borderColor: line }}>
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}
