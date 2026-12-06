import { useEffect, useRef, useState } from 'react'

/**
 * Sección que se queda quieta mientras la siguiente se desliza por encima.
 *
 * Una sección más alta que la pantalla no puede pegarse por arriba (se
 * perdería su parte de abajo), así que se ancla por su borde inferior:
 * `top = alto de pantalla - alto de la sección`. Recorres la sección entera
 * y, al llegar al final, se detiene y la siguiente la tapa.
 *
 * Solo en pantallas anchas y sin "reducir movimiento"; en móvil es una
 * sección normal.
 */
export function StickyStage({ children, className = '' }) {
  const ref = useRef(null)
  const [top, setTop] = useState(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const wide = window.matchMedia('(min-width: 768px)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')

    const measure = () => {
      if (!wide.matches || calm.matches) return setTop(null)
      setTop(Math.min(0, Math.round(window.innerHeight - el.offsetHeight)))
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    wide.addEventListener('change', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      wide.removeEventListener('change', measure)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={top === null ? undefined : { position: 'sticky', top }}
      className={`relative bg-bg ${className}`}
    >
      {children}
    </div>
  )
}
