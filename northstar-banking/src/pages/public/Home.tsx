import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CreditCard,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Home as HomeIcon,
  KeyRound,
  Leaf,
  MapPin,
  PiggyBank,
  Plane,
  Shield,
  Sprout,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import { SignOnPanel } from '../../components/public/SignOnPanel'
import { DemoCard, PhoneMock, SceneHeader } from '../../components/public/Illustrations'
import { Button, ButtonLink, Input, Modal, Select } from '../../components/ui'
import { getProducts, getRates } from '../../data/site'
import { cx } from '../../lib/format'
import { useToast } from '../../context/ToastContext'
import { tr } from '../../i18n'

export default function Home() {
  return (
    <>
      <Hero />
      <ProductStrip />
      <OfferCards />
      <PromoBanner />
      <GuidanceSection />
      <AppPromo />
      <CommunitySection />
      <HelpSection />
    </>
  )
}

/* ───────────────────────────── Hero ───────────────────────────── */

function HeroCopy({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h1 className="text-[34px] leading-[1.15] font-normal text-ink lg:text-[48px] lg:leading-[1.12] hd:text-display">{tr("An illustrative welcome bonus for your account", "Un bono de bienvenida ilustrativo para tu cuenta")}</h1>
      <p className="mt-4 text-body-lg text-ink-soft lg:max-w-[624px] lg:text-lead">
        {tr("Open a checking account and see how an offer with qualifying direct deposits would be presented.", "Abre una cuenta corriente y descubre cómo se presentaría una oferta con depósitos directos que cumplan requisitos.")}
      </p>
      <ButtonLink to="/products/checking" variant="outline" size="cta" className="mt-7 w-full max-w-[300px] lg:w-auto">
        {tr("Get started", "Comenzar")} &gt;&gt;
      </ButtonLink>
      <p className="mt-3 text-xs text-muted">{tr("offer.", "oferta .")}</p>
    </div>
  )
}

function HeroStat() {
  return (
    <div className="py-12 text-center lg:py-0" aria-hidden>
      <div className="mx-auto h-[3px] w-24 bg-claret-500" />
      <p className="mt-4 text-xl text-claret-700">{tr("Enjoy", "Disfruta")}</p>
      <p className="text-[76px] leading-none font-light text-wine-900">
        <span className="align-top text-4xl">$</span>300
      </p>
      <div className="mx-auto mt-4 h-[3px] w-24 bg-claret-500" />
    </div>
  )
}

function Hero() {
  return (
    <section>
      <div className="bg-canvas">
        <div className="container-ns grid items-center lg:min-h-[501px] lg:grid-cols-[328px_1fr_220px] hd:min-h-[554px] lg:gap-14 lg:py-12">
          <div className="hidden lg:block">
            <SignOnPanel />
          </div>
          <HeroCopy className="hidden lg:block" />
          <HeroStat />
        </div>
      </div>
      <HeroCopy className="container-ns flex flex-col items-center py-10 text-center lg:hidden" />
    </section>
  )
}

/* ───────────────────────── Product strip ───────────────────────── */

function ProductStrip() {
  return (
    <section aria-label={tr("Products", "Productos")} className="bg-white lg:hidden">
      <div className="container-ns">
        <ul className="grid grid-cols-3 gap-2 border-t border-line-soft py-5">
          {getProducts().map((p) => (
            <li key={p.slug}>
              <Link
                to={`/products/${p.slug}`}
                className="group flex flex-col items-center gap-2 rounded-lg px-2 py-3 text-center text-[13px] font-semibold text-wine-900 hover:bg-wine-50 sm:flex-row sm:text-left sm:text-[14px]"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-claret-50 text-claret-600 transition-colors group-hover:bg-claret-600 group-hover:text-white">
                  <p.icon className="size-5" />
                </span>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ───────────────────────── Offer cards ───────────────────────── */

function OfferCards() {
  const [ratesOpen, setRatesOpen] = useState(false)
  const offers = [
    {
      icon: GraduationCap,
      title: tr("New customer? Say hello to a welcome bonus", "¿Cliente nuevo? Bono de bienvenida"),
      body: tr("Open a basic access account for students and more. Simulated requirements.", "Abre una cuenta de acceso básico para estudiantes y más. Requisitos simulados."),
      cta: tr("See details", "Ver detalles"),
      to: '/products/checking',
    },
    {
      icon: CreditCard,
      title: tr("Earn sample reward points", "Gana puntos de recompensa de ejemplo"),
      body: tr("Earn illustrative points on everyday categories with no annual fee.", "Acumula puntos ilustrativos en categorías cotidianas sin cuota anual."),
      cta: tr("Learn more", "Más información"),
      to: '/products/credit-cards',
    },
    {
      icon: KeyRound,
      title: tr("Find a credit card", "Encuentra una tarjeta"),
      body: tr("Intro rate, cash back, rewards and more — all for educational purposes.", "Tasa introductoria, cashback, recompensas y más, todo con fines educativos."),
      cta: tr("Learn more", "Más información"),
      to: '/products/credit-cards',
    },
  ]
  return (
    <section className="bg-white py-6 sm:py-9">
      <div className="container-ns grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
        {offers.map((o) => (
          <article
            key={o.title}
            className="flex gap-4 rounded-card bg-white p-4 shadow-card transition-shadow hover:shadow-raised sm:min-h-[262px] sm:flex-col sm:gap-0 sm:p-6 hd:min-h-[300px]"
          >
            <span className="flex size-14 shrink-0 items-center justify-center sm:mx-auto sm:size-auto">
              <o.icon className="size-10 text-claret-600 sm:size-12" strokeWidth={1.4} />
            </span>
            <div className="flex flex-1 flex-col">
              <h2 className="text-[18px] leading-snug font-normal text-ink sm:mt-5 sm:text-[22px] hd:text-lead">{o.title}</h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{o.body}</p>
              <Link to={o.to} className="mt-3 inline-flex items-center gap-1 text-[15px] link-ns sm:mt-5 sm:text-body-lg">
                {o.cta} <ChevronRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
        <article className="flex flex-col rounded-card bg-white p-4 shadow-card sm:p-6">
          <h2 className="text-[20px] font-normal text-ink sm:text-lead">{tr("Interest rates today", "Tasas de hoy")}</h2>
          <div className="relative mt-3 h-20" aria-hidden>
            <span className="absolute top-1 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-claret-600 text-2xl font-bold text-white">
              %
            </span>
            <span className="absolute top-6 left-[56%] h-2 w-20 rounded bg-copper/70" />
            <span className="absolute top-10 left-[58%] h-2 w-16 rounded bg-copper/50" />
            <span className="absolute top-14 left-[54%] h-2 w-24 rounded bg-copper/40" />
          </div>
          {ratesOpen && (
            <table className="mt-2 w-full animate-fade-in text-left text-[13px]">
              <caption className="sr-only">{tr("Illustrative rates", "Tasas ilustrativas")}</caption>
              <tbody>
                {getRates().map((r) => (
                  <tr key={r.product} className="border-b border-line-soft last:border-0">
                    <th scope="row" className="py-1.5 font-medium text-ink-soft">
                      {r.product}
                      <span className="block text-[11px] font-normal text-muted">{r.term}</span>
                    </th>
                    <td className="py-1.5 text-right font-semibold text-wine-900">{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <button onClick={() => setRatesOpen((o) => !o)} aria-expanded={ratesOpen} className="mt-auto inline-flex items-center gap-1 pt-5 text-[15px] link-ns">
            {ratesOpen ? tr("Hide rates", "Ocultar tasas") : tr("View rates", "Ver tasas")} <ChevronDown className={cx('size-4 transition-transform', ratesOpen && 'rotate-180')} />
          </button>
        </article>
      </div>
    </section>
  )
}

/* ───────────────────────── Promo banner ───────────────────────── */

function PromoBanner() {
  return (
    <section className="bg-white pt-4 sm:pt-6">
      <div className="mx-auto max-w-(--container-page)">
        <div className="relative overflow-hidden bg-gradient-to-br from-wine-900 via-wine-800 to-claret-700 lg:min-h-[560px]">
          <div className="absolute -right-24 -bottom-32 size-[420px] rounded-full bg-claret-400/15" aria-hidden />
          <div className="absolute top-10 right-[30%] size-3 rounded-full bg-copper" aria-hidden />
          <div className="absolute top-24 right-[8%] size-2 rounded-full bg-white/60" aria-hidden />
          <div className="relative grid items-center gap-8 px-4 py-10 sm:px-12 md:grid-cols-2 md:py-14 lg:min-h-[560px] lg:px-[114px]">
            <div className="text-white">
              <p className="flex items-center gap-2 text-sm font-semibold text-claret-400">
                <Plane className="size-4" /> Wells Fargo Voyage ({tr("location", "location")})
              </p>
              <h2 className="mt-3 max-w-[444px] text-[32px] leading-tight font-light lg:text-section">{tr("Earn sample travel rewards", "Gana recompensas de viaje de ejemplo")}</h2>
              <p className="mt-4 max-w-[444px] text-body-lg text-white/85 lg:text-lead">{tr("Use illustrative rewards on hotels and flights. terms apply.", "Usa recompensas ilustrativas en hoteles y vuelos. Aplican términos.")}</p>
              <ButtonLink to="/products/credit-cards" variant="inverse" size="cta" className="mt-8 lg:px-11">
                {tr("Learn more", "Más información")}
              </ButtonLink>
            </div>
            <div className="flex justify-center md:justify-end">
              <DemoCard className="w-64 rotate-[-8deg] drop-shadow-2xl sm:w-80 lg:w-[420px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Guidance ───────────────────────── */

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="text-center">
      <h2 className="pt-6 text-[32px] leading-tight font-light text-ink lg:text-section">{children}</h2>
    </div>
  )
}

function GuidanceSection() {
  const cards = [
    {
      title: tr("Loans that fit your needs", "Préstamos a tu medida"),
      body: tr("Discover sample financing options for every stage of life.", "Descubre opciones de financiación de ejemplo para cada etapa de tu vida."),
      cta: tr("Explore loans", "Explorar préstamos"),
      to: '/products/personal-loans',
      icons: [HomeIcon, HandCoins, TrendingUp],
      from: '#A51C2C',
      to2: '#D94553',
    },
    {
      title: tr("Savings you can count on", "Ahorro con el que puedes contar"),
      body: tr("Learn how steady saving brings you closer to your goals.", "Aprende cómo el ahorro constante te acerca a tus metas."),
      cta: tr("Grow your savings", "Haz crecer tu ahorro"),
      to: '/products/savings',
      icons: [PiggyBank, Target, Sprout],
      from: '#C92335',
      to2: '#F1AAB3',
    },
    {
      title: tr("Take the next step toward your future", "Da el paso hacia tu futuro"),
      body: tr("Track your goals and get ideas for your financial future with sample tools.", "Sigue tus metas y obtén ideas para tu futuro financiero con herramientas de ejemplo."),
      cta: tr("Find out how", "Descubrir cómo"),
      to: '/products/financial-guidance',
      icons: [Plane, TrendingUp, Shield],
      from: '#7F1B28',
      to2: '#1FA58A',
    },
  ]
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="container-ns">
        <SectionTitle>{tr("Financial guidance and support", "Guía y apoyo financiero")}</SectionTitle>
        <div className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-11 lg:gap-8">
          {cards.map((c) => (
            <article key={c.title} className="flex flex-col overflow-hidden rounded-card bg-white shadow-card transition-shadow hover:shadow-raised">
              <SceneHeader icons={c.icons} from={c.from} to={c.to2} className="aspect-video h-auto sm:h-auto" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] leading-snug font-semibold text-ink lg:text-lead">{c.title}</h3>
                <p className="mt-2 flex-1 text-body-lg text-ink-soft">{c.body}</p>
                <ButtonLink to={c.to} variant="outline" size="cta" className="mt-6 self-start">
                  {c.cta}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── App promo ───────────────────────── */

function AppPromo() {
  return (
    <section className="bg-gradient-to-br from-wine-950 via-wine-900 to-wine-800 py-12 text-white lg:py-2">
      <div className="container-ns grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[290px]">
          <PhoneMock className="h-[520px] w-[260px] ring-1 ring-white/15 lg:h-[582px] lg:w-[290px]" />
        </div>
        <div>
          <p className="text-sm font-bold tracking-wider text-claret-400 uppercase">{tr("virtual assistant", "Asistente virtual")}</p>
          <h2 className="mt-2 text-[34px] leading-tight font-semibold lg:text-section">{tr("Need help? Ask Nova", "¿Necesitas ayuda? Pregunta a Nova")}</h2>
          <p className="mt-4 max-w-[608px] text-[20px] leading-snug text-white/90 lg:text-[28px]">
            {tr("Nova would show you a summary of your spending by category, merchant and account. In this, that summary lives in the online banking dashboard.", "Nova te mostraría un resumen de tus gastos por categoría, comercio y cuenta. ese resumen está en el panel interno.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/login" variant="inverse" size="cta">
              {tr("Try it in the", "Probar")}
            </ButtonLink>
            <ButtonLink to="/products/financial-guidance" variant="outlineInverse" size="cta">
              {tr("Learn more", "Más información")}
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs text-white/60">*{tr("Simulated screen image.", "Imagen de pantalla simulada.")}</p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Community ───────────────────────── */

function CommunitySection() {
  const toast = useToast()
  const cards = [
    {
      title: tr("Who we are", "Quiénes somos"),
      body: tr("Wells Fargo.", "Wells Fargo."),
      cta: tr("About Wells Fargo", "Sobre Wells Fargo"),
      icons: [Users, HeartHandshake, Leaf],
      from: '#C92335',
      to: '#7F1B28',
      link: '/products/about',
    },
    {
      title: tr("Why we're committed to communities", "Por qué nos comprometemos con las comunidades"),
      body: tr("Sample corporate content about supporting communities and local small businesses.", "Un ejemplo de contenido institucional sobre apoyo a comunidades y pequeños negocios locales."),
      cta: tr("Wells Fargo Stories", "Historias Wells Fargo"),
      icons: [Sprout, Users, HeartHandshake],
      from: '#A91F30',
      to: '#1FA58A',
      link: null,
    },
  ]
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="container-ns">
        <SectionTitle>{tr("Serving our customers and communities", "Al servicio de nuestras comunidades")}</SectionTitle>
        <p className="mx-auto mt-3 max-w-2xl text-center text-body-lg text-ink-soft lg:text-lead">
          {tr("It doesn't happen in one transaction or in one day. It's built one relationship at a time.", "No ocurre en una sola transacción ni en un solo día. Se construye relación a relación.")}
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-11 lg:gap-8">
          {cards.map((c) => (
            <article key={c.title} className="flex flex-col overflow-hidden rounded-card bg-white shadow-card transition-shadow hover:shadow-raised">
              <SceneHeader icons={c.icons} from={c.from} to={c.to} className="aspect-video h-auto sm:h-auto" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] leading-snug font-semibold text-ink lg:text-lead">{c.title}</h3>
                <p className="mt-2 flex-1 text-body-lg text-ink-soft">{c.body}</p>
                {c.link ? (
                  <ButtonLink to={c.link} variant="outline" size="cta" className="mt-6 self-start">
                    {c.cta}
                  </ButtonLink>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-5 self-start"
                    onClick={() => toast({ title: tr("Wells Fargo Stories", "Historias Wells Fargo"), body: tr("editorial content.", "Contenido editorial.") })}
                  >
                    {c.cta}
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Help ───────────────────────── */

const getBranches = () => [
  { name: tr("Downtown Branch", "Oficina Centro"), addr: '100 Main St', hours: tr("Mon–Fri 9am–5pm", "L–V 9:00–17:00"), dist: '0.6 mi' },
  { name: tr("North Park Branch", "Oficina Parque Norte"), addr: '2450 North Park Ave', hours: tr("Mon–Sat 9am–1pm", "L–S 9:00–13:00"), dist: '1.8 mi' },
  { name: tr("Plaza Mayor ATM", "Cajero Plaza Mayor"), addr: '75 Plaza Mayor', hours: tr("24 hours", "24 horas"), dist: '2.3 mi' },
]

function HelpSection() {
  const toast = useToast()
  const [open, setOpen] = useState<'location' | 'appt' | 'quick' | null>(null)
  const [zip, setZip] = useState('')
  const [zipErr, setZipErr] = useState('')
  const [results, setResults] = useState(false)
  const [appt, setAppt] = useState({ topic: '', date: '' })
  const [apptErr, setApptErr] = useState<{ topic?: string; date?: string }>({})

  const findBranches = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\d{5}$/.test(zip)) return setZipErr(tr("Enter a 5-digit ZIP code (e.g. 00000).", "Introduce un código postal de 5 dígitos (ej.: 00000)."))
    setZipErr('')
    setResults(true)
  }

  const book = () => {
    const errs: typeof apptErr = {}
    if (!appt.topic) errs.topic = tr("Select a reason.", "Selecciona un motivo.")
    if (!appt.date) errs.date = tr("Select a date.", "Selecciona una fecha.")
    setApptErr(errs)
    if (Object.keys(errs).length) return
    setOpen(null)
    setAppt({ topic: '', date: '' })
    toast({ tone: 'success', title: tr("Simulated appointment booked", "Cita simulada reservada"), body: tr("No real request was sent.", "No se ha enviado ninguna solicitud real.") })
  }

  const items = [
    { key: 'location' as const, icon: MapPin, label: tr("Find a location", "Buscar una oficina") },
    { key: 'appt' as const, icon: CalendarDays, label: tr("Make an appointment", "Pedir una cita") },
    { key: 'quick' as const, icon: CircleHelp, label: tr("Quick help", "Ayuda rápida") },
  ]

  return (
    <section id="help" className="border-t border-line-soft bg-white py-8">
      <div className="container-ns">
        <h2 className="text-lead font-semibold text-ink">{tr("How can we help?", "¿Cómo podemos ayudarte?")}</h2>
        <div className="mt-6 grid gap-2 sm:grid-cols-3 sm:gap-4 lg:max-w-[1010px]">
          {items.map((it) => (
            <div key={it.key} className="relative">
              <button
                onClick={() => setOpen((o) => (o === it.key ? null : it.key))}
                aria-expanded={open === it.key}
                className={cx(
                  "flex h-10 w-full items-center gap-2.5 rounded-md px-2 text-left text-[15px] font-semibold transition-colors hover:bg-wine-50",
                  open === it.key ? "text-claret-700" : "text-ink",
                )}
              >
                <it.icon className="size-6 shrink-0 text-claret-600" strokeWidth={1.6} />
                {it.label}
                {it.key !== 'appt' && <ChevronDown className={cx('size-4 transition-transform', open === it.key && 'rotate-180')} />}
              </button>

              {open === 'location' && it.key === 'location' && (
                <div className="mt-2 animate-slide-up rounded-card bg-white p-4 shadow-raised sm:absolute sm:inset-x-0 sm:z-10">
                  <form onSubmit={findBranches} className="space-y-3" noValidate>
                    <Input
                      label={tr("ZIP code", "Código postal")}
                      inputMode="numeric"
                      maxLength={5}
                      value={zip}
                      onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
                      error={zipErr}
                      placeholder="00000"
                    />
                    <Button type="submit" size="sm" className="w-full">
                      {tr("Search", "Buscar")}
                    </Button>
                  </form>
                </div>
              )}
              {open === 'quick' && it.key === 'quick' && (
                <ul className="mt-2 animate-slide-up space-y-1 rounded-card bg-white p-3 shadow-raised sm:absolute sm:inset-x-0 sm:z-10">
                  {[tr("Reset access", "Restablecer acceso"), tr("Report a lost card", "Reportar tarjeta perdida"), tr("Security tips", "Consejos de seguridad"), tr("Contact us (simulated)", "Contactar (simulado)")].map((l) => (
                    <li key={l}>
                      <button
                        onClick={() => {
                          setOpen(null)
                          toast({ title: l, body: tr("Simulated action: no real request is made.", "Acción simulada: no se realiza ningún trámite real.") })
                        }}
                        className="w-full rounded-md px-3 py-2 text-left text-sm text-wine-800 hover:bg-wine-50"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <Modal open={results} onClose={() => setResults(false)} title={`${tr("Locations near", "Ubicaciones cerca de")} ${zip}`}>
        <ul className="divide-y divide-line-soft">
          {getBranches().map((b) => (
            <li key={b.name} className="flex items-start justify-between gap-4 py-3">
              <div>
                <p className="font-semibold text-ink">{b.name}</p>
                <p className="text-sm text-muted">{b.addr}</p>
                <p className="text-sm text-ink-soft">{b.hours}</p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-claret-700">{b.dist}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">{tr("locations.", "Ubicaciones.")}</p>
      </Modal>

      <Modal
        open={open === 'appt'}
        onClose={() => setOpen(null)}
        title={tr("Make an appointment (simulated)", "Pedir una cita (simulada)")}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(null)}>
              {tr("Cancel", "Cancelar")}
            </Button>
            <Button onClick={book}>{tr("Book", "Reservar")}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select label={tr("Reason", "Motivo")} value={appt.topic} onChange={(e) => setAppt({ ...appt, topic: e.target.value })} error={apptErr.topic}>
            <option value="">{tr("Select…", "Selecciona…")}</option>
            <option>{tr("Open an account", "Abrir una cuenta")}</option>
            <option>{tr("Mortgages", "Hipotecas")}</option>
            <option>{tr("Loans", "Préstamos")}</option>
            <option>{tr("Financial planning", "Planificación financiera")}</option>
          </Select>
          <Input
            type="date"
            label={tr("Preferred date", "Fecha preferida")}
            value={appt.date}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setAppt({ ...appt, date: e.target.value })}
            error={apptErr.date}
          />
          <p className="text-xs text-muted">{tr("No personal data is collected. The booking is visual only.", "No se recopilan datos personales. La reserva es solo visual.")}</p>
        </div>
      </Modal>
    </section>
  )
}
