import OasisLanding from './OasisLanding'

// Casos que tienen landing propia, por ruta. Los que no estén aquí usan la
// plantilla editorial de siempre.
const LANDINGS = {
  '/trabajo/oasis/': OasisLanding,
}

export function landingFor(path) {
  return LANDINGS[path] || null
}
