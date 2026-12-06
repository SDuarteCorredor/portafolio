import OasisLanding from './OasisLanding'
import BimoLanding from './BimoLanding'

// Casos que tienen landing propia, por ruta. Los que no estén aquí usan la
// plantilla editorial de siempre.
const LANDINGS = {
  '/trabajo/oasis/': OasisLanding,
  '/trabajo/bimo-academy/': BimoLanding,
}

export function landingFor(path) {
  return LANDINGS[path] || null
}
