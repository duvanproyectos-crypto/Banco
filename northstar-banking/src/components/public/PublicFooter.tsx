import { Link } from 'react-router-dom'
import { AtSign, Globe, Mail, MessageCircle, Rss, Share2 } from 'lucide-react'
import { Logo } from '../ui'
import { useToast } from '../../context/ToastContext'
import { tr } from '../../i18n'

export function PublicFooter() {
  const toast = useToast()
  const info = () =>
    toast({
      title: tr('information page', 'Página informativa'),
      body: tr('This link is part of the design.', 'Este enlace es parte del diseño.'),
    })
  const legal = [
    tr('Privacy, Cookies & Security', 'Privacidad, cookies y seguridad'),
    tr('Notice of Data Collection', 'Aviso de recopilación de datos'),
    tr('Terms of Use', 'Términos de uso'),
    tr('Online Access Agreement', 'Acuerdo de acceso en línea'),
    tr('Report Fraud', 'Reportar fraude'),
    tr('About Wells Fargo', 'Sobre Wells Fargo'),
    tr('Careers', 'Empleo'),
    tr('Accessibility', 'Accesibilidad'),
    tr('Sitemap', 'Mapa del sitio'),
  ]
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-ns py-10">
        <nav aria-label={tr('Legal links', 'Enlaces legales')}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-ink-soft sm:flex sm:flex-wrap sm:gap-x-0 sm:gap-y-2">
            {legal.map((l, i) => (
              <li key={l} className="flex items-center">
                {i > 0 && <span className="mx-4 hidden h-3.5 w-px bg-line sm:block" aria-hidden />}
                <button onClick={info} className="text-left hover:text-wine-900 hover:underline">
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex gap-2" aria-label={tr('Social media', 'Redes sociales')}>
          {[Globe, AtSign, MessageCircle, Share2, Rss, Mail].map((Icon, i) => (
            <button key={i} onClick={info} className="rounded-md p-2 text-wine-800 hover:bg-white" aria-label={tr('social network', 'Red social')}>
              <Icon className="size-5" />
            </button>
          ))}
        </div>

        {/* <div className="mt-6 max-w-2xl border border-wine-900/60 bg-white p-4">
          <p className="font-semibold text-ink">
            {tr('Investment and Insurance Products (sample regulatory notice):', 'Productos de inversión y seguros (ejemplo de aviso regulatorio):')}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-ink-soft">
            <li>{tr('Are not insured by any government agency', 'No están asegurados por ninguna agencia gubernamental')}</li>
            <li>{tr('Are not deposits or obligations guaranteed by the bank', 'No son depósitos ni obligaciones garantizadas por el banco')}</li>
            <li>{tr('Are subject to investment risks, including possible loss of principal', 'Están sujetos a riesgos de inversión, incluida la posible pérdida del capital')}</li>
          </ul>
        </div> */}

        <div className="mt-6 space-y-3 text-[12.5px] leading-relaxed text-muted">
          {/* <p>
            {tr(
              'Northstar Banking is a fictitious brand created exclusively for an educational interface-design demo. It is not affiliated with, sponsored or endorsed by any financial institution. No real products, accounts, loans or services are offered.',
              'Northstar Banking es una marca ficticia creada exclusivamente para una demostración educativa de diseño de interfaces. No está afiliada, patrocinada ni respaldada por ninguna entidad financiera. No se ofrecen productos, cuentas, préstamos ni servicios reales.',
            )}
          </p> */}
          <p>
            {tr(
              " ",
              ' ',
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" aria-label={tr('Home', 'Inicio')}>
            <Logo inverse={false} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
