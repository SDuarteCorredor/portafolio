import OasisLanding from './OasisLanding'
import BimoLanding from './BimoLanding'
import LumiLanding from './LumiLanding'
import BluLanding from './BluLanding'
import LimonadaLanding from './LimonadaLanding'
import AiisoLanding from './AiisoLanding'
import GrowthbroLanding from './GrowthbroLanding'
import CursosLanding from '../../bimo/CursosLanding'

// Casos y páginas que tienen landing propia, por ruta. Los que no estén aquí usan la
// plantilla editorial de siempre.
const LANDINGS = {
  '/cursos/': CursosLanding,
  '/trabajo/oasis/': OasisLanding,
  '/trabajo/bimo-academy/': BimoLanding,
  '/trabajo/lumi/': LumiLanding,
  '/trabajo/blu-smartphones/': BluLanding,
  '/trabajo/limonada-pink/': LimonadaLanding,
  '/trabajo/aiiso-consulting/': AiisoLanding,
  '/trabajo/growthbro/': GrowthbroLanding,
}

export function landingFor(path) {
  return LANDINGS[path] || null
}
