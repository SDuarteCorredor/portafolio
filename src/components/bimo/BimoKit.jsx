import { LoopVideo, Rise } from '../case/LandingKit'
import { BIMO_ACADEMY } from './logo.js'

// Piezas de marca de BIMO Academy: azul propio, crema, Geist e Instrument Serif.
// Nada de azul claro (regla de la marca). Las usan la página /cursos/ y el caso
// en /trabajo/bimo-academy/. Pantallas y ejercicios son reales.
export const C = {
  azul: '#1B3CFF',
  hondo: '#0A1A8A',
  crema: '#F5EEDC',
  papel: '#F4F3EE',
  tinta: '#06070D',
  gris: '#55544E',
}
const serif = { fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic' }
export const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'

export const SCHOOLS = [
  { area: 'Marketing', name: 'Marketing', detail: 'Negocio, clientes, contenido, pauta y números.' },
  { area: 'IA', name: 'Inteligencia artificial', detail: 'Usar IA en el trabajo y construir con ella.' },
  { area: 'Diseño', name: 'Diseño y video', detail: 'Diseño gráfico, montaje y edición de video.' },
  { area: 'Programación', name: 'Programación', detail: 'Datos, backend y páginas web, hasta publicar una aplicación.' },
]

/** El logo real, en trazos. El ancho se da por clase y toma el color del texto. */
export function Wordmark({ className = '' }) {
  return (
    <svg viewBox={BIMO_ACADEMY.viewBox} role="img" aria-label="BIMO Academy" className={`block h-auto ${className}`}>
      <path fill="currentColor" d={BIMO_ACADEMY.d} />
    </svg>
  )
}

export const IMG = '/casos/bimo/bimo-'
export const display = 'text-balance font-grotesk text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]'

/** La parte del titular que va en Instrument Serif, como en la marca. */
export const Em = ({ children }) => <span style={serif} className="text-[1.08em] font-normal tracking-[-0.02em]">{children}</span>

/** Pantalla real de la academia. Las capturas usan una cuenta de ejemplo. */
export function Screen({ src, alt, w, h, className = '' }) {
  return (
    <img
      src={`${IMG}${src}.webp`}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      className={`block h-auto w-full rounded-2xl shadow-[0_40px_90px_-35px_rgba(6,7,13,.6)] md:rounded-3xl ${className}`}
    />
  )
}

export function Phone({ src, alt, className = '' }) {
  return (
    <div className={`w-[62vw] max-w-[270px] shrink-0 snap-center rounded-[2.6rem] bg-[#06070D] p-2 shadow-[0_40px_80px_-35px_rgba(6,7,13,.6)] ${className}`}>
      <div className="relative overflow-hidden rounded-[2.15rem] bg-[#F3F1ED] pt-8">
        <span aria-hidden className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
        <img src={`${IMG}${src}.webp`} alt={alt} width="780" height="1688" loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  )
}

/** Un ejercicio grabado en la academia, al lado de lo que hace. */
export function Practice({ video, label, title, children, flip = false }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Rise className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        <h3 className={display}>{title}</h3>
        <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed opacity-80">{children}</p>
      </Rise>
      <Rise className="lg:col-span-6">
        <LoopVideo
          src={`${IMG}${video}.mp4`}
          poster={`${IMG}${video}.webp`}
          label={label}
          className="mx-auto block aspect-[660/860] w-full max-w-[500px] rounded-[1.35rem]"
        />
      </Rise>
    </div>
  )
}
