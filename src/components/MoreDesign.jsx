import { Link } from 'react-router-dom'
import { designWork } from '../data'
import { Reveal } from './Reveal'
import { trackOutbound, trackCta } from '../seo/analytics'

// "Más diseño": los proyectos que solo están en Behance. Va debajo de los
// casos en /trabajo/. Es una galería: imagen grande, nombre y a dónde ir.
// Las miniaturas extra aparecen al lado de la principal en pantallas grandes.

function Tile({ p, big }) {
  const [main, ...rest] = p.images
  // Los casos con página propia abren adentro; los de Behance, afuera.
  const Wrap = p.to ? Link : 'a'
  const wrapProps = p.to
    ? { to: p.to, onClick: () => trackCta(`Galería ${p.title}`, 'trabajo_galeria') }
    : { href: p.link, target: '_blank', rel: 'noopener', onClick: () => trackOutbound(p.link, `Behance ${p.title}`) }
  return (
    <Wrap
      {...wrapProps}
      className="group relative block overflow-hidden rounded-[1.75rem] border border-line bg-surface"
    >
      <div className={`relative overflow-hidden ${big ? 'aspect-[16/10]' : 'aspect-[4/5]'}`} style={{ background: p.accent }}>
        <img
          src={main}
          alt={`${p.title}: ${p.kind}.`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {big && rest.length > 0 && (
          <div className="absolute bottom-4 right-4 hidden gap-3 md:flex">
            {rest.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="h-28 w-36 rounded-xl object-cover shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] ring-2 ring-white/70 transition-transform duration-500 group-hover:-translate-y-1"
              />
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-grotesk text-xl font-extrabold tracking-[-0.025em] md:text-2xl">
            <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.accent }} />
            {p.title}
          </p>
          <p className="mt-1 line-clamp-2 text-[15px] text-fg/75">{p.kind}</p>
        </div>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-santi">
          {big ? (p.to ? 'Ver el caso →' : 'Behance ↗') : p.to ? '→' : '↗'}
        </span>
      </div>
    </Wrap>
  )
}

export function MoreDesign() {
  // Patrón: grande + chica, chica + grande, y así, para que la grilla respire.
  const isBig = (i) => i % 4 === 0 || i % 4 === 3
  return (
    <section aria-labelledby="mas-diseno" className="mt-28">
      <Reveal>
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-santi">Galería</span>
          <span className="h-px w-10 bg-line" />
        </div>
        <h2 id="mas-diseno" className="font-grotesk text-big font-bold leading-[1.06] tracking-[-0.02em]">
          Más diseño
        </h2>
        <p className="mt-4 max-w-xl text-lg text-fg/80">
          Más casos, identidades, empaques, piezas y dibujo. Los casos abren aquí; el resto, su galería en Behance.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {designWork.map((p, i) => (
          <Reveal key={p.title} className={isBig(i) ? 'md:col-span-2' : ''}>
            <Tile p={p} big={isBig(i)} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
