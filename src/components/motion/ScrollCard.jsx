import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

/**
 * Tarjeta que avanza con el scroll, no con un temporizador: sube y se
 * aclara mientras entra a la pantalla, y queda asentada cuando llega al
 * centro. Si se sube de nuevo, hace el recorrido inverso.
 *
 * Solo se mueve en vertical y cambia de opacidad: nada de escala ni
 * inclinación, para no deformar las portadas.
 */
export function ScrollCard({ children, className = '', lift = 64 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.98', 'start 0.55'] })
  const y = useTransform(scrollYProgress, [0, 1], [lift, 0])
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1])

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div ref={ref} style={{ y, opacity }} className={className}>
      {children}
    </motion.div>
  )
}
