import OasisLanding from './OasisLanding'
import BimoLanding from './BimoLanding'
import LumiLanding from './LumiLanding'
import BluLanding from './BluLanding'
import LimonadaLanding from './LimonadaLanding'
import AiisoLanding from './AiisoLanding'

// Casos que tienen landing propia, por ruta. Los que no estén aquí usan la
// plantilla editorial de siempre.
const LANDINGS = {
  '/trabajo/oasis/': OasisLanding,
  '/trabajo/bimo-academy/': BimoLanding,
  '/trabajo/lumi/': LumiLanding,
  '/trabajo/blu-smartphones/': BluLanding,
  '/trabajo/limonada-pink/': LimonadaLanding,
  '/trabajo/aiiso-consulting/': AiisoLanding,
}

export function landingFor(path) {
  return LANDINGS[path] || null
}
