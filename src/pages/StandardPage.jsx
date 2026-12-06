import { ContentPage } from '../components/page/ContentPage'
import { landingFor } from '../components/case/landings'

// Páginas de servicio, casos de estudio, perfil y contacto. Un caso con landing
// propia abre con ella; debajo queda el contenido editorial (detalle, FAQ,
// relacionados) sin repetir la cabecera.
export default function StandardPage({ page }) {
  const Landing = landingFor(page.path)
  if (!Landing) return <ContentPage page={page} />
  return (
    <>
      <Landing page={page} />
      <ContentPage page={page} withLanding />
    </>
  )
}
