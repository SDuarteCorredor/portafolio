import { CaseCard } from './CaseCard'

// Casos apilados: cada tarjeta se queda fija arriba mientras la siguiente sube
// y la cubre, dejando asomar un borde de las anteriores. Misma mecánica que la
// plantilla de Gilberto (top escalonado por tarjeta). Solo desde md; en móvil
// es una lista normal.
export function CaseStack({ items, source = 'work_stack' }) {
  return (
    <ol className="space-y-6 md:space-y-[18vh]">
      {items.map((w, i) => (
        <li
          key={w.slug || w.title}
          className="md:sticky"
          style={{ top: `calc(6rem + ${i * 14}px)` }}
        >
          <CaseCard w={w} source={source} wide="md" />
        </li>
      ))}
    </ol>
  )
}
