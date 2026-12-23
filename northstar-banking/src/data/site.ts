import type { LucideIcon } from 'lucide-react'
import {
  Banknote,
  Building2,
  Car,
  CreditCard,
  Crown,
  GraduationCap,
  Home,
  LineChart,
  PiggyBank,
  Wallet,
} from 'lucide-react'
import { tr } from '../i18n'

export interface MenuColumn {
  heading: string
  links: string[]
}

export interface Product {
  slug: string
  label: string
  icon: LucideIcon
  title: string
  tagline: string
  columns: MenuColumn[]
  promo: { title: string; body: string; cta: string }
  features: Array<{ title: string; body: string; stat?: string }>
}

/** Site content in the active language (call during render). */
export const getProducts = (): Product[] => [
  {
    slug: 'checking',
    label: tr('Checking', 'Cuentas corrientes'),
    icon: Wallet,
    title: tr('Wells Fargo checking accounts', 'Cuentas corrientes Wells Fargo'),
    tagline: tr(
      'Choose the account that fits your everyday life, with mobile banking, alerts and no surprises.',
      'Elige la cuenta que se adapta a tu día a día, con banca móvil, alertas y sin sorpresas.',
    ),
    columns: [
      {
        heading: tr('Accounts', 'Cuentas'),
        links: ['Everyday Checking', 'Premier Checking', tr('Student checking', 'Cuenta para estudiantes'), tr('Checkless account', 'Cuenta sin cheques')],
      },
      {
        heading: tr('Tools', 'Herramientas'),
        links: [tr('Compare accounts', 'Comparar cuentas'), tr('Mobile deposit', 'Depósito móvil'), tr('Balance alerts', 'Alertas de saldo'), tr('Overdraft protection', 'Protección de sobregiro')],
      },
      {
        heading: tr('Resources', 'Recursos'),
        links: [tr('Open an account', 'Abrir una cuenta'), tr('FAQs', 'Preguntas frecuentes'), tr('Sample fees', 'Tarifas de ejemplo')],
      },
    ],
    promo: {
      title: tr('welcome bonus', 'Bono de bienvenida'),
      body: tr('A promotional offer.', 'Una oferta promocional.'),
      cta: tr('See details', 'Ver detalles'),
    },
    features: [
      { title: tr('No sample monthly fee', 'Sin cargo mensual de ejemplo'), body: tr('When simulated balance or deposit requirements are met.', 'Cumpliendo requisitos simulados de saldo o depósitos.'), stat: tr('None', 'Ninguno') },
      { title: tr('Mobile deposit', 'Depósito móvil'), body: tr('Snap a check and deposit it from the app (simulated).', 'Fotografía un cheque y deposítalo desde la app (simulado).'), stat: '24/7' },
      { title: tr('ATM network', 'Red de cajeros'), body: tr('Access to a ATM network.', 'Acceso a una red de cajeros automáticos.'), stat: '12k+' },
    ],
  },
  {
    slug: 'savings',
    label: tr('Savings & CDs', 'Ahorro y CDs'),
    icon: PiggyBank,
    title: tr('Savings and certificates of deposit', 'Ahorro y certificados de depósito'),
    tagline: tr('Grow your money with savings accounts and CDs at illustrative rates.', 'Haz crecer tu dinero con cuentas de ahorro y CDs con tasas ilustrativas.'),
    columns: [
      { heading: tr('Savings', 'Ahorro'), links: ['Wells Fargo Way Savings', tr('Premier Savings', 'Ahorro Premier'), tr('Goal savings', 'Ahorro para metas')] },
      { heading: 'CDs', links: [tr('Fixed-rate CD', 'CD de tasa fija'), tr('12-month special CD', 'CD especial 12 meses'), tr('CD calculator', 'Calculadora de CDs')] },
      { heading: tr('Tips', 'Consejos'), links: [tr('Emergency fund', 'Fondo de emergencia'), tr('Automatic savings', 'Ahorro automático'), tr("Today's rates", 'Tasas de hoy')] },
    ],
    promo: {
      title: tr('Sample rates', 'Tasas de ejemplo'),
      body: tr('See illustrative rates in the rates section.', 'Consulta tasas ilustrativas en la sección de tasas.'),
      cta: tr('View rates', 'Ver tasas'),
    },
    features: [
      { title: tr('Illustrative APY', 'APY ilustrativo'), body: tr('Sample annual rate for savings accounts.', 'Tasa anual de ejemplo para cuentas de ahorro.'), stat: '3.10%' },
      { title: tr('Automatic savings', 'Ahorro automático'), body: tr('Schedule recurring (simulated) transfers.', 'Programa transferencias recurrentes (simuladas).'), stat: 'Auto' },
      { title: tr('Flexible terms', 'Plazos flexibles'), body: tr('CDs from 3 to 60 months.', 'CDs de 3 a 60 meses.'), stat: '3–60m' },
    ],
  },
  {
    slug: 'credit-cards',
    label: tr('Credit Cards', 'Tarjetas de crédito'),
    icon: CreditCard,
    title: tr('Credit cards', 'Tarjetas de crédito'),
    tagline: tr(
      'Rewards, cash back and intro rates.',
      'Recompensas, cashback y tasas introductorias.',
    ),
    columns: [
      { heading: tr('Cards', 'Tarjetas'), links: ['Active Cash Card', 'Reflect Card', 'Autograph Rewards', tr('Student card', 'Tarjeta para estudiantes')] },
      { heading: tr('Explore', 'Explorar'), links: [tr('Compare cards', 'Comparar tarjetas'), tr('Prequalify', 'Precalificación'), tr('Balance transfer', 'Transferencia de saldo')] },
      { heading: tr('Manage', 'Gestión'), links: [tr('Pay card', 'Pagar tarjeta'), tr('Lock card', 'Bloquear tarjeta'), tr('Credit score', 'Puntaje de crédito')] },
    ],
    promo: {
      title: tr('Sample reward points', 'Puntos de recompensa de ejemplo'),
      body: tr('Illustrative offer with no real value.', 'Oferta ilustrativa sin valor real.'),
      cta: tr('Learn more', 'Más información'),
    },
    features: [
      { title: tr('Sample cash back', 'Cashback de ejemplo'), body: tr('Illustrative reward on purchases.', 'Recompensa ilustrativa en compras.'), stat: '2%' },
      { title: tr('Intro rate', 'Tasa introductoria'), body: tr('promotional APR for 15 months.', 'APR promocional durante 15 meses.'), stat: '0%' },
      { title: tr('Protection', 'Protección'), body: tr('Instantly lock and unlock your card (simulated).', 'Bloqueo y desbloqueo inmediato de tarjeta (simulado).'), stat: tr('1 click', '1 clic') },
    ],
  },
  {
    slug: 'home-loans',
    label: tr('Home Loans', 'Hipotecas'),
    icon: Home,
    title: tr('Home loans', 'Préstamos hipotecarios'),
    tagline: tr('Explore options to buy or refinance a home with sample calculators.', 'Explora opciones para comprar o refinanciar vivienda con calculadoras de ejemplo.'),
    columns: [
      { heading: tr('Buy', 'Comprar'), links: [tr('First home', 'Primera vivienda'), tr('Payment calculator', 'Calculadora de pagos'), tr('Prequalify', 'Precalificación')] },
      { heading: tr('Refinance', 'Refinanciar'), links: [tr('Refinance rates', 'Tasas de refinanciación'), tr('Home equity line', 'Línea de crédito hipotecaria')] },
      { heading: tr('Learn', 'Aprender'), links: [tr("Buyer's guide", 'Guía del comprador'), tr('Mortgage glossary', 'Glosario hipotecario')] },
    ],
    promo: {
      title: tr('Down payment from 3% (sample)', 'Entrada desde 3 % (ejemplo)'),
      body: tr('Illustrative terms, not an offer.', 'Condiciones ilustrativas, no es una oferta.'),
      cta: tr('Learn more', 'Aprender más'),
    },
    features: [
      { title: tr('Minimum down payment', 'Entrada mínima'), body: tr('Illustrative percentage for buyers.', 'Porcentaje ilustrativo para compradores.'), stat: '3%' },
      { title: tr('Terms', 'Plazos'), body: tr('15- or 30-year mortgages.', 'Hipotecas de 15 o 30 años.'), stat: '15/30' },
      { title: tr('Guidance', 'Asesoría'), body: tr('Book a simulated appointment with an advisor.', 'Agenda una cita simulada con un asesor.'), stat: '1:1' },
    ],
  },
  {
    slug: 'personal-loans',
    label: tr('Personal Loans', 'Préstamos personales'),
    icon: Banknote,
    title: tr('Personal loans', 'Préstamos personales'),
    tagline: tr('Consolidate debt or fund projects with fixed-payment examples.', 'Consolida deudas o financia proyectos con ejemplos de cuotas fijas.'),
    columns: [
      { heading: tr('Loans', 'Préstamos'), links: [tr('Personal loan', 'Préstamo personal'), tr('Debt consolidation', 'Consolidación de deudas'), tr('Line of credit', 'Línea de crédito')] },
      { heading: tr('Tools', 'Herramientas'), links: [tr('Payment calculator', 'Calculadora de cuotas'), tr('View sample rates', 'Ver tasas de ejemplo')] },
    ],
    promo: {
      title: tr('Fast decision', 'Decisión rápida'),
      body: tr('Simulate an application with no real data.', 'Simula una solicitud sin datos reales.'),
      cta: tr('Simulate', 'Simular'),
    },
    features: [
      { title: tr('Fixed payment', 'Cuota fija'), body: tr('Predictable monthly payments in the example.', 'Pagos mensuales predecibles en el ejemplo.'), stat: tr('Fixed', 'Fija') },
      { title: tr('Amounts', 'Importes'), body: tr('Flexible amounts (illustrative).', 'Importes flexibles (ilustrativo).'), stat: tr('Flexible', 'Flexible') },
      { title: tr('No origination fee', 'Sin comisión de apertura'), body: tr('condition.', 'Condición.'), stat: tr('None', 'Ninguno') },
    ],
  },
  {
    slug: 'auto-loans',
    label: tr('Auto Loans', 'Préstamos de auto'),
    icon: Car,
    title: tr('Auto loans', 'Préstamos de auto'),
    tagline: tr('Finance your next vehicle with educational simulations.', 'Financia tu próximo vehículo con simulaciones educativas.'),
    columns: [
      { heading: 'Auto', links: [tr('Buy a vehicle', 'Comprar vehículo'), tr('Refinance auto', 'Refinanciar auto'), tr('Dealers', 'Concesionarios')] },
      { heading: tr('Manage', 'Gestión'), links: [tr('Pay loan', 'Pagar préstamo'), tr('Loan status', 'Estado del préstamo')] },
    ],
    promo: {
      title: tr('Auto calculator', 'Calculadora de auto'),
      body: tr('Estimate a sample monthly payment.', 'Estima un pago mensual de ejemplo.'),
      cta: tr('Calculate', 'Calcular'),
    },
    features: [
      { title: tr('Terms', 'Plazos'), body: tr('Between 24 and 72 months.', 'Entre 24 y 72 meses.'), stat: '72m' },
      { title: tr('New or used', 'Nuevo o usado'), body: tr('Illustrative options for both.', 'Opciones ilustrativas para ambos.'), stat: '2x' },
      { title: tr('Autopay', 'Pago automático'), body: tr('Set up simulated payments.', 'Configura pagos simulados.'), stat: 'Auto' },
    ],
  },
  {
    slug: 'investing',
    label: tr('Investing', 'Inversión'),
    icon: LineChart,
    title: tr('Investing & wealth', 'Inversión y patrimonio'),
    tagline: tr('Educational content about investing. Not financial advice.', 'Contenido educativo sobre inversión. No constituye asesoramiento financiero.'),
    columns: [
      { heading: tr('Invest', 'Invertir'), links: [tr('Self-directed investing', 'Inversión autogestionada'), tr('Guided portfolios', 'Carteras guiadas'), tr('Retirement plans', 'Planes de jubilación')] },
      { heading: tr('Learn', 'Aprender'), links: [tr('The basics', 'Conceptos básicos'), tr('Risk and diversification', 'Riesgo y diversificación')] },
    ],
    promo: {
      title: tr('Learn to invest', 'Aprende a invertir'),
      body: tr('Educational guides with no personalized recommendations.', 'Guías educativas sin recomendaciones personalizadas.'),
      cta: tr('Get started', 'Empezar'),
    },
    features: [
      { title: tr('Education', 'Educación'), body: tr('Intro articles about investing.', 'Artículos de introducción a la inversión.'), stat: '40+' },
      { title: tr('Tools', 'Herramientas'), body: tr(' projection tools.', 'Herramientas de proyección.'), stat: '3' },
      { title: tr('advice', 'asesoramiento'), body: tr('', 'asesoría personalizada.'), stat: 'Info' },
    ],
  },
  {
    slug: 'premier',
    label: 'Premier',
    icon: Crown,
    title: 'Wells Fargo Premier',
    tagline: tr('A experience with preferred banking benefits.', 'Una experiencia con beneficios de banca preferente.'),
    columns: [
      { heading: 'Premier', links: [tr('Premier benefits', 'Beneficios Premier'), 'Premier Checking', tr('Dedicated team', 'Equipo dedicado')] },
      { heading: tr('Wealth', 'Patrimonio'), links: [tr('Planning', 'Planificación'), tr('Private banking', 'Banca privada')] },
    ],
    promo: {
      title: tr('Relationship benefits', 'Beneficios de relación'),
      body: tr('Sample perks for Premier clients.', 'Ejemplos de ventajas para clientes Premier.'),
      cta: tr('Discover', 'Descubrir'),
    },
    features: [
      { title: tr('Dedicated team', 'Equipo dedicado'), body: tr('Simulated priority service.', 'Atención simulada prioritaria.'), stat: '1:1' },
      { title: tr('No ATM fees', 'Sin comisiones ATM'), body: tr('Illustrative benefit.', 'Beneficio ilustrativo.'), stat: tr('None', 'Ninguno') },
      { title: tr('Rate discounts', 'Descuentos en tasas'), body: tr('Sample relationship discounts.', 'Descuentos de relación de ejemplo.'), stat: '−0.25%' },
    ],
  },
  {
    slug: 'financial-guidance',
    label: tr('Financial Guidance', 'Guía financiera'),
    icon: GraduationCap,
    title: tr('Financial guidance', 'Guía financiera'),
    tagline: tr('Educational resources to budget, save and protect your money.', 'Recursos educativos para presupuestar, ahorrar y proteger tu dinero.'),
    columns: [
      { heading: tr('Topics', 'Temas'), links: [tr('Budgeting', 'Presupuesto'), tr('Credit', 'Crédito'), tr('Saving', 'Ahorro'), tr('Security', 'Seguridad')] },
      { heading: tr('Tools', 'Herramientas'), links: [tr('Calculators', 'Calculadoras'), tr('Goal planner', 'Planificador de metas')] },
    ],
    promo: {
      title: tr('A plan that fits you', 'Plan a tu medida'),
      body: tr('Build a sample plan in minutes.', 'Construye un plan de ejemplo en minutos.'),
      cta: tr('Get started', 'Empezar'),
    },
    features: [
      { title: tr('Articles', 'Artículos'), body: tr('Short reads on personal finance.', 'Lecturas breves sobre finanzas personales.'), stat: '60+' },
      { title: tr('Calculators', 'Calculadoras'), body: tr('Budget, debt and savings.', 'Presupuesto, deuda y ahorro.'), stat: '8' },
      { title: tr('Security', 'Seguridad'), body: tr('Tips to protect your accounts.', 'Consejos para proteger tus cuentas.'), stat: tr('Tips', 'Consejos') },
    ],
  },
]

export const getTier1 = () => [
  { label: 'Personal', slug: 'checking', active: true },
  { label: tr('Investing & Wealth', 'Inversión y patrimonio'), slug: 'investing' },
  { label: tr('Business', 'Empresas'), slug: 'business' },
  { label: tr('Commercial Banking', 'Banca comercial'), slug: 'commercial' },
  { label: tr('About Wells Fargo', 'Sobre Wells Fargo'), slug: 'about' },
]

export const getExtraPages = (): Record<string, { title: string; tagline: string; icon: LucideIcon }> => ({
  business: {
    title: tr('Business banking', 'Banca para empresas'),
    tagline: tr('Sample accounts, payments and financing for small businesses.', 'Cuentas, pagos y financiación de ejemplo para pequeños negocios.'),
    icon: Building2,
  },
  commercial: {
    title: tr('Commercial banking', 'Banca comercial'),
    tagline: tr('Illustrative solutions for mid-size and large companies.', 'Soluciones ilustrativas para empresas medianas y grandes.'),
    icon: Building2,
  },
  about: {
    title: tr('About Wells Fargo Banking', 'Sobre Wells Fargo Banking'),
    tagline: tr(
      'Wells Fargo Banking is a brand.',
      'Wells Fargo Banking es una marca.',
    ),
    icon: GraduationCap,
  },
})

export const getRates = () => [
  { product: 'Way Savings', term: '—', rate: '2.15% APY' },
  { product: tr('Emergency fund', 'Fondo de emergencia'), term: '—', rate: '3.10% APY' },
  { product: tr('Special CD', 'CD especial'), term: tr('12 months', '12 meses'), rate: '4.05% APY' },
  { product: tr('Fixed mortgage', 'Hipoteca fija'), term: tr('30 years', '30 años'), rate: '6.12% APR' },
  { product: tr('Auto loan', 'Préstamo de auto'), term: tr('60 months', '60 meses'), rate: '6.49% APR' },
]
