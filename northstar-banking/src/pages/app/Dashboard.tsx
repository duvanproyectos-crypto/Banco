import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeftRight,
  ChevronRight,
  FileText,
  Info,
  Lightbulb,
  ReceiptText,
  ScanLine,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { AccountRow, CashFlowChart, CategoryBars, TransactionList } from '../../components/app/banking'
import { Card, CardHeader, Money, Tooltip } from '../../components/ui'
import { useBank } from '../../context/BankContext'
import { useToast } from '../../context/ToastContext'
import type { Category } from '../../data/mock'
import { formatLongDate, greeting, toISODate } from '../../lib/format'
import { locale, tr } from '../../i18n'

export default function Dashboard() {
  const { accounts, transactions, profile } = useBank()
  const toast = useToast()
  const navigate = useNavigate()

  const cash = accounts.filter((a) => a.type === 'checking')
  const savings = accounts.filter((a) => a.type === 'savings')
  const credit = accounts.filter((a) => a.type === 'credit')
  const totalCash = cash.reduce((s, a) => s + a.balance, 0)
  const totalSavings = savings.reduce((s, a) => s + a.balance, 0)
  const creditOwed = credit.reduce((s, a) => s + Math.abs(a.balance), 0)
  const creditLimit = credit.reduce((s, a) => s + (a.limit ?? 0), 0)
  const utilization = creditLimit ? (creditOwed / creditLimit) * 100 : 0

  const { byCategory, monthly, spend30, income30 } = useMemo(() => {
    const now = new Date()
    const cutoff = new Date(now)
    cutoff.setDate(cutoff.getDate() - 30)
    const cutoffIso = toISODate(cutoff)
    const internal: Category[] = ['Transferencia', 'Pago de tarjeta']
    const posted = transactions.filter((t) => t.status !== 'declined' && !internal.includes(t.category))
    const last30 = posted.filter((t) => t.date >= cutoffIso)

    const cat = new Map<Category, number>()
    last30.filter((t) => t.amount < 0).forEach((t) => cat.set(t.category, (cat.get(t.category) ?? 0) + Math.abs(t.amount)))
    const byCategory = [...cat.entries()]
      .map(([category, total]) => ({ category, total: Math.round(total * 100) / 100 }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 6)

    const fmt = new Intl.DateTimeFormat(locale(), { month: 'short' })
    const monthly = [3, 2, 1, 0].map((back) => {
      const d = new Date(now.getFullYear(), now.getMonth() - back, 1)
      const key = toISODate(d).slice(0, 7)
      const inMonth = posted.filter((t) => t.date.startsWith(key))
      return {
        label: fmt.format(d).replace('.', ''),
        income: inMonth.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0),
        spend: inMonth.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0),
      }
    })
    return {
      byCategory,
      monthly,
      spend30: last30.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0),
      income30: last30.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0),
    }
  }, [transactions])

  const quick = [
    { icon: ArrowLeftRight, label: tr("Transfer", "Transferir"), onClick: () => navigate('/app/transfers') },
    { icon: ReceiptText, label: tr("Pay bills", "Pagar facturas"), onClick: () => toast({ title: tr("Bill pay", "Pago de facturas"), body: tr("This feature.", " ") }) },
    { icon: ScanLine, label: tr("Mobile deposit", "Depósito móvil"), onClick: () => toast({ title: tr("Mobile deposit", "Depósito móvil"), body: tr("checks are processed.", "se procesan cheques.") }) },
    { icon: FileText, label: tr("Statements", "Estados de cuenta"), onClick: () => toast({ title: tr("Statements", "Estados de cuenta"), body: tr(" documents are available for download.", "Documentos de ejemplo disponibles para descarga.") }) },
  ]

  return (
    <>
      {/* Bienvenida */}
      <section className="bg-gradient-to-br from-wine-900 to-wine-800 text-white">
        <div className="container-ns py-7 md:py-9">
          <p className="text-sm text-white/70 capitalize">{formatLongDate(new Date())}</p>
          <h1 className="mt-1 text-[26px] font-semibold md:text-[32px]">
            {greeting()}, {profile.firstName}
          </h1>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <SummaryTile label={tr("Available cash", "Efectivo disponible")} value={totalCash} hint={`${cash.length} ${tr("checking accounts", "cuentas corrientes")}`} />
            <SummaryTile label={tr("Savings", "Ahorros")} value={totalSavings} hint={`${savings.length} ${tr("savings accounts", "cuentas de ahorro")}`} />
            <SummaryTile label={tr("Card balances", "Saldo de tarjetas")} value={creditOwed} hint={`${utilization.toFixed(0)}% ${tr("of limit used", "del límite usado")}`} />
            <SummaryTile label={tr("Net worth", "Patrimonio neto")} value={totalCash + totalSavings - creditOwed} hint={tr("Cash + savings − credit", "Efectivo + ahorro − crédito")} />
          </div>
        </div>
      </section>

      <div className="container-ns grid gap-6 py-6 md:py-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-6">
          {/* Accesos rápidos */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {quick.map((q) => (
              <button
                key={q.label}
                onClick={q.onClick}
                className="flex flex-col items-center gap-2 rounded-card bg-white px-2 py-4 text-center text-[13px] font-semibold text-wine-900 shadow-card transition-shadow hover:shadow-raised"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-claret-50 text-claret-600">
                  <q.icon className="size-5" />
                </span>
                {q.label}
              </button>
            ))}
          </div>

          <AccountGroup title={tr("Checking accounts", "Cuentas corrientes")} total={totalCash} accounts={cash} />
          <AccountGroup title={tr("Savings", "Ahorro")} total={totalSavings} accounts={savings} />
          <AccountGroup title={tr("Credit cards", "Tarjetas de crédito")} total={creditOwed} accounts={credit} />

          <Card>
            <CardHeader
              title={tr("Recent activity", "Actividad reciente")}
              subtitle={tr("Latest transactions across all your accounts", "Últimos movimientos de todas tus cuentas")}
              action={
                <Link to="/app/transactions" className="inline-flex items-center gap-1 text-sm link-ns">
                  {tr("See all", "Ver todo")} <ChevronRight className="size-4" />
                </Link>
              }
            />
            <TransactionList transactions={transactions.slice(0, 7)} />
          </Card>
        </div>

        <aside className="min-w-0 space-y-6">
          <Card>
            <CardHeader title={tr("Cash flow", "Flujo de caja")} subtitle={tr("Last 4 months", "Últimos 4 meses")} />
            <div className="px-5 py-5">
              <div className="mb-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-claret-50 p-3">
                  <p className="flex items-center gap-1 text-xs font-semibold text-claret-700">
                    <TrendingUp className="size-3.5" /> {tr("Income, 30 days", "Ingresos 30 días")}
                  </p>
                  <Money value={income30} className="mt-1 block text-lg font-semibold text-ink" />
                </div>
                <div className="rounded-lg bg-wine-50 p-3">
                  <p className="flex items-center gap-1 text-xs font-semibold text-wine-800">
                    <TrendingDown className="size-3.5" /> {tr("Spending, 30 days", "Gastos 30 días")}
                  </p>
                  <Money value={spend30} className="mt-1 block text-lg font-semibold text-ink" />
                </div>
              </div>
              <CashFlowChart data={monthly} />
            </div>
          </Card>

          <Card>
            <CardHeader
              title={
                <span className="flex items-center gap-2">
                  {tr("Spending by category", "Gasto por categoría")}
                  <Tooltip content={tr("Excludes transfers between your accounts and card payments.", "Excluye transferencias entre tus cuentas y pagos de tarjeta.")}>
                    <button aria-label={tr("About this calculation", "Información sobre el cálculo")} className="text-muted hover:text-wine-900">
                      <Info className="size-4" />
                    </button>
                  </Tooltip>
                </span>
              }
              subtitle={tr("Last 30 days", "Últimos 30 días")}
            />
            <div className="px-5 py-5">
              <CategoryBars data={byCategory} />
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-claret-600 to-claret-500 p-5 text-white">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Lightbulb className="size-4" /> {tr("Savings idea", "Idea de ahorro")}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/95">
                {tr("Scheduling a small monthly transfer to your emergency fund helps it grow over the year (example).", "Programar una pequeña transferencia mensual a tu fondo de emergencia lo hace crecer durante el año.")}
              </p>
              <Link to="/app/transfers" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">
                {tr("Schedule a transfer", "Programar transferencia")} <ChevronRight className="size-4" />
              </Link>
            </div>
            <div className="flex items-start gap-3 p-5">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-claret-600" />
              <p className="text-sm text-ink-soft">
                {tr("Security tip: a real bank will never ask for your password by email or phone.", "Consejo de seguridad: un banco real nunca te pedirá tu contraseña por correo o teléfono.")}
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </>
  )
}

function SummaryTile({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div className="rounded-card bg-white/[0.08] p-4 ring-1 ring-white/10 backdrop-blur">
      <p className="text-xs font-semibold text-white/75 sm:text-[13px]">{label}</p>
      <Money value={value} className="mt-1 block text-[19px] font-semibold sm:text-[22px]" />
      <p className="mt-0.5 truncate text-xs text-claret-400">{hint}</p>
    </div>
  )
}

function AccountGroup({ title, total, accounts }: { title: string; total: number; accounts: ReturnType<typeof useBank>['accounts'] }) {
  if (!accounts.length) return null
  return (
    <Card>
      <div className="flex items-center justify-between border-b border-line-soft px-5 py-3.5">
        <h2 className="text-[17px] font-semibold text-ink">{title}</h2>
        <p className="text-sm text-muted">
          Total <Money value={total} className="ml-1 font-semibold text-ink" />
        </p>
      </div>
      <div className="divide-y divide-line-soft">
        {accounts.map((a) => (
          <AccountRow key={a.id} account={a} />
        ))}
      </div>
    </Card>
  )
}
