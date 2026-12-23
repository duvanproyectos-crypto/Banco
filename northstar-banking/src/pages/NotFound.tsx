import { Compass } from 'lucide-react'
import { ButtonLink } from '../components/ui'
import { tr } from '../i18n'

export default function NotFound() {
  return (
    <section className="container-ns flex flex-col items-center py-24 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-wine-50 text-wine-700">
        <Compass className="size-8" />
      </div>
      <h1 className="mt-5 text-3xl font-normal text-ink">{tr('Page not found', 'Página no encontrada')}</h1>
      <p className="mt-2 max-w-md text-ink-soft">{tr("The page you're looking for doesn't exist in this demo.", 'La página que buscas no existe en esta demo.')}</p>
      <ButtonLink to="/" className="mt-6">
        {tr('Back to home', 'Volver al inicio')}
      </ButtonLink>
    </section>
  )
}
