import { useEffect, useState } from 'react'

// Interruptor oscuro/claro, tal como lo diseñó Gilberto en su plantilla: un
// switch con etiquetas "Oscuro / Claro" y una perilla de vidrio que se desliza.
// La preferencia se guarda en localStorage y se aplica antes del primer
// pintado (ver script en index.html). Modo oscuro = clase `dark` en <html>.
const META = { claro: '#F7F6F2', oscuro: '#06070D' }

export function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = (e) => {
    const btn = e.currentTarget
    btn.classList.remove('mov')
    void btn.offsetWidth // reinicia la animación de la perilla
    btn.classList.add('mov')
    setTimeout(() => btn.classList.remove('mov'), 700)

    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch (err) {}
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => m.setAttribute('content', next ? META.oscuro : META.claro))
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!dark}
      aria-label="Modo claro"
      onClick={toggle}
      className={`tema ${className}`}
    >
      <span className="tema-l tema-l--o" aria-hidden="true">Oscuro</span>
      <span className="tema-l tema-l--c" aria-hidden="true">Claro</span>
      <span className="tema-g" aria-hidden="true">
        <span className="tema-v" />
        <svg className="tema-i tema-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg className="tema-i tema-luna" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
      </span>
    </button>
  )
}
