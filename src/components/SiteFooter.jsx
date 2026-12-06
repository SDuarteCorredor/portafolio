import { NombreSantiago, SelloS } from './MarcaSantiago.jsx'
import { Link } from 'react-router-dom'
import { profile } from '../data'
import { childrenOf } from '../content/index.js'
import { aulaUrl } from '../content/aula.js'
import { trackWhatsapp, trackEmail, trackOutbound } from '../seo/analytics'

// Punto 17 — el pie es el mapa del sitio en cada página: expone los dos
// clusters completos, así ninguna página queda a más de dos clics de otra.

export function SiteFooter() {
  const servicios = childrenOf('/servicios/')
  const casos = childrenOf('/trabajo/')
  const year = new Date().getFullYear()

  const Column = ({ title, hub, items }) => (
    <div>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-santi">
        <Link to={hub} className="transition-colors hover:text-fg">{title}</Link>
      </h2>
      <ul className="mt-5 space-y-2.5">
        {items.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="footer-link">
              {p.navLabel}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2.5 font-grotesk text-lg font-bold tracking-tight text-fg">
              <SelloS className="h-8 w-8 shrink-0" />
              <NombreSantiago className="h-[19px] w-auto" />
              <span className="sr-only">Iván Santiago Duarte, inicio</span>
            </Link>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted">
              Marketing digital, diseño y producto con IA. Trabajo con marcas, enseño en BIMO Academy
              y publico recursos abiertos, desde Bogotá para toda Latinoamérica.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={profile.whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackWhatsapp('footer')}
                className="rounded-full bg-santi px-5 py-2.5 font-grotesk text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => trackEmail('footer')}
                className="rounded-full border border-line px-5 py-2.5 font-grotesk text-sm text-fg transition-colors duration-300 hover:border-santi hover:text-santi"
              >
                Escríbeme
              </a>
            </div>
          </div>

          <Column title="Servicios" hub="/servicios/" items={servicios} />
          <Column title="Trabajo" hub="/trabajo/" items={casos} />

          <div>
            <div>
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-santi">Sitio</h2>
                <ul className="mt-5 space-y-2.5">
                  <li><Link to="/" className="footer-link">Inicio</Link></li>
                  <li><Link to="/aprende/" className="footer-link">Aprende</Link></li>
                  <li>
                    <a
                      href={aulaUrl('/', 'footer')}
                      target="_blank"
                      rel="noopener"
                      onClick={() => trackOutbound(aulaUrl('/', 'footer'), 'Aula footer')}
                      className="footer-link"
                    >
                      BIMO Academy ↗
                    </a>
                  </li>
                  <li><Link to="/recursos/" className="footer-link">Recursos</Link></li>
                  <li><Link to="/perfil/" className="footer-link">Perfil</Link></li>
                  <li><Link to="/contacto/" className="footer-link">Contacto</Link></li>
                  <li>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackOutbound(profile.linkedin, 'LinkedIn')}
                      className="footer-link"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.behance}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackOutbound(profile.behance, 'Behance')}
                      className="footer-link"
                    >
                      Behance ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackOutbound(profile.github, 'GitHub')}
                      className="footer-link"
                    >
                      GitHub ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center">
          <span>© {year} {profile.name} · Bogotá, Colombia</span>
          <span className="font-mono text-xs">Hecho en Bogotá · con Claude Code</span>
        </div>
      </div>
    </footer>
  )
}
