import { Link, useParams } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import { getExtraPages, getProducts } from '../../data/site'
import { ButtonLink } from '../../components/ui'
import NotFound from '../NotFound'
import { tr } from '../../i18n'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProducts().find((p) => p.slug === slug)
  const extra = getExtraPages()[slug]
  if (!product && !extra) return <NotFound />

  const title = product?.title ?? extra.title
  const tagline = product?.tagline ?? extra.tagline
  const Icon = product?.icon ?? extra.icon

  return (
    <>
      <nav aria-label={tr('Breadcrumb', 'Ruta de navegación')} className="border-b border-line-soft bg-white">
        <ol className="container-ns flex items-center gap-1.5 py-3 text-[13px] text-muted">
          <li>
            <Link to="/" className="hover:text-wine-900 hover:underline">
              {tr('Home', 'Inicio')}
            </Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li className="font-semibold text-ink" aria-current="page">
            {product?.label ?? extra.title}
          </li>
        </ol>
      </nav>

      <section className="bg-canvas">
        <div className="container-ns grid items-center gap-8 py-12 md:grid-cols-[1fr_auto] md:py-16">
          <div>
            <h1 className="text-[34px] leading-tight font-normal text-ink sm:text-[44px]">{title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">{tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/login">{tr('Try online banking', 'Probar la banca en línea')}</ButtonLink>
              <ButtonLink to="/" variant="outline">
                {tr('Back to home', 'Volver al inicio')}
              </ButtonLink>
            </div>
          </div>
          <div className="hidden size-40 items-center justify-center rounded-full bg-white text-claret-600 shadow-card md:flex" aria-hidden>
            <Icon className="size-20" strokeWidth={1.3} />
          </div>
        </div>
      </section>

      {product && (
        <>
          <section className="bg-white py-12">
            <div className="container-ns grid gap-6 md:grid-cols-3">
              {product.features.map((f) => (
                <article key={f.title} className="rounded-card border border-line-soft p-6 shadow-card">
                  {f.stat && <p className="text-[34px] font-light text-wine-900">{f.stat}</p>}
                  <h2 className="mt-2 text-lg font-semibold text-ink">{f.title}</h2>
                  <p className="mt-1.5 text-[15px] text-ink-soft">{f.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-canvas py-12">
            <div className="container-ns">
              <h2 className="text-2xl font-normal text-ink">{tr('Explore', 'Explora')} {product.label.toLowerCase()}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {product.columns.map((c) => (
                  <div key={c.heading} className="rounded-card bg-white p-6 shadow-card">
                    <p className="text-xs font-bold tracking-wider text-muted uppercase">{c.heading}</p>
                    <ul className="mt-3 space-y-2.5">
                      {c.links.map((l) => (
                        <li key={l} className="flex items-center gap-2 text-[15px] text-wine-800">
                          <Check className="size-4 text-claret-600" /> {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {/* <p className="mt-8 text-xs text-muted">
                {tr(
                  'Illustrative content. Northstar Banking is a fictitious brand and offers no real financial products.',
                  'Contenido ilustrativo. Northstar Banking es una marca ficticia y no ofrece productos financieros reales.',
                )}
              </p> */}
            </div>
          </section>
        </>
      )}
    </>
  )
}
