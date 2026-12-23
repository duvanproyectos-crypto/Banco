/* eslint-disable react-refresh/only-export-components */
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Car,
  ChevronRight,
  CreditCard,
  HeartPulse,
  Home,
  Landmark,
  PiggyBank,
  Plane,
  Popcorn,
  Receipt,
  Repeat,
  ShoppingBag,
  ShoppingCart,
  Utensils,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { accountTypeLabel, statusLabel, type Account, type Category, type Transaction } from '../../data/mock'
import { Badge, Money, Modal } from '../ui'
import { cx, formatDate, formatShortDate } from '../../lib/format'
import { useBank } from '../../context/BankContext'
import { localize, tr } from '../../i18n'

export const categoryIcon: Record<Category, LucideIcon> = {
  Supermercado: ShoppingCart,
  Restaurantes: Utensils,
  Transporte: Car,
  Hogar: Home,
  Servicios: Zap,
  Compras: ShoppingBag,
  Ocio: Popcorn,
  Salud: HeartPulse,
  Viajes: Plane,
  Nómina: Landmark,
  Transferencia: Repeat,
  Intereses: PiggyBank,
  'Pago de tarjeta': CreditCard,
}

export const accountIcon = { checking: Wallet, savings: PiggyBank, credit: CreditCard }

export function StatusBadge({ status }: { status: Transaction['status'] }) {
  const tone = status === 'posted' ? 'success' : status === 'pending' ? 'warning' : 'danger'
  return <Badge tone={tone}>{statusLabel(status)}</Badge>
}

/* ─────────────────────────── Account row ─────────────────────────── */

export function AccountRow({ account }: { account: Account }) {
  const Icon = accountIcon[account.type]
  const isCredit = account.type === 'credit'
  return (
    <Link
      to={`/app/accounts/${account.id}`}
      className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-wine-50/60 density-row"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-wine-50 text-wine-800">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-wine-900 group-hover:underline">
          {account.name} <span className="font-normal text-muted">…{account.mask}</span>
        </p>
        <p className="text-sm text-muted">
          {accountTypeLabel(account.type)}
          {account.apy ? ` · ${account.apy.toFixed(2)}% APY` : ''}
        </p>
      </div>
      <div className="text-right">
        <Money value={isCredit ? Math.abs(account.balance) : account.balance} className="block text-[17px] font-semibold text-ink" />
        <p className="text-xs text-muted">{isCredit ? tr("Outstanding balance", "Saldo pendiente") : tr("Available balance", "Saldo disponible")}</p>
      </div>
      <ChevronRight className="size-5 shrink-0 text-muted" />
    </Link>
  )
}

/* ─────────────────────────── Transactions ─────────────────────────── */

export function TransactionList({
  transactions,
  showAccount = true,
  emptyText = tr("No transactions match your filters.", "No hay movimientos que coincidan con los filtros."),
}: {
  transactions: Transaction[]
  showAccount?: boolean
  emptyText?: string
}) {
  const { getAccount } = useBank()
  const [selected, setSelected] = useState<Transaction | null>(null)

  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center px-6 py-12 text-center">
        <Receipt className="size-8 text-muted" />
        <p className="mt-2 font-semibold text-ink">{tr("No results", "Sin resultados")}</p>
        <p className="mt-1 text-sm text-muted">{emptyText}</p>
      </div>
    )
  }

  return (
    <>
      {/* Tabla (≥ md) */}
      <div className="hidden md:block">
        <table className="w-full text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-line bg-canvas/60 text-xs font-bold tracking-wider text-muted uppercase">
              <th scope="col" className="px-5 py-3">{tr("Date", "Fecha")}</th>
              <th scope="col" className="px-3 py-3">{tr("Description", "Descripción")}</th>
              <th scope="col" className="hidden px-3 py-3 lg:table-cell">{tr("Category", "Categoría")}</th>
              <th scope="col" className="px-3 py-3">{tr("Status", "Estado")}</th>
              <th scope="col" className="px-5 py-3 text-right">{tr("Amount", "Importe")}</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => {
              const acc = getAccount(t.accountId)
              const Icon = categoryIcon[t.category]
              return (
                <tr
                  key={t.id}
                  onClick={() => setSelected(t)}
                  className={cx('cursor-pointer border-b border-line-soft transition-colors last:border-0 hover:bg-wine-50/60', t.status === 'declined' && 'text-muted')}
                >
                  <td className="px-5 py-3 whitespace-nowrap text-ink-soft density-row">{formatShortDate(t.date)}</td>
                  <td className="px-3 py-3 density-row">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelected(t)
                      }}
                      className={cx('text-left font-semibold text-ink hover:underline', t.status === 'declined' && 'line-through decoration-muted')}
                    >
                      {t.description}
                    </button>
                    {showAccount && acc && <p className="text-xs text-muted">{acc.name} …{acc.mask}</p>}
                  </td>
                  <td className="hidden px-3 py-3 lg:table-cell density-row">
                    <span className="inline-flex items-center gap-2 text-ink-soft">
                      <Icon className="size-4 text-claret-600" /> {localize(t.category)}
                    </span>
                  </td>
                  <td className="px-3 py-3 density-row">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-5 py-3 text-right font-semibold whitespace-nowrap density-row">
                    <Money value={t.amount} signed colored />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Lista (móvil) */}
      <ul className="divide-y divide-line-soft md:hidden">
        {transactions.map((t) => {
          const Icon = categoryIcon[t.category]
          return (
            <li key={t.id}>
              <button onClick={() => setSelected(t)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-wine-50">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-claret-50 text-claret-600">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cx('block truncate font-semibold text-ink', t.status === 'declined' && 'text-muted line-through')}>{t.description}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                    {formatShortDate(t.date)}
                    {t.status !== 'posted' && <StatusBadge status={t.status} />}
                  </span>
                </span>
                <Money value={t.amount} signed colored className="font-semibold" />
              </button>
            </li>
          )
        })}
      </ul>

      <TransactionDetail tx={selected} onClose={() => setSelected(null)} />
    </>
  )
}

function TransactionDetail({ tx, onClose }: { tx: Transaction | null; onClose: () => void }) {
  const { getAccount } = useBank()
  if (!tx) return null
  const acc = getAccount(tx.accountId)
  const Icon = categoryIcon[tx.category]
  const rows: Array<[string, ReactNode]> = [
    [tr("Date", "Fecha"), formatDate(tx.date)],
    [tr("Account", "Cuenta"), acc ? `${acc.name} …${acc.mask}` : '—'],
    [tr("Category", "Categoría"), localize(tx.category)],
    [tr("Status", "Estado"), <StatusBadge key="s" status={tx.status} />],
    [tr("Type", "Tipo"), tx.amount < 0 ? tr("Debit", "Cargo") : tr("Credit", "Abono")],
    [tr("Reference", "Referencia"), tx.id.toUpperCase()],
  ]
  return (
    <Modal open onClose={onClose} title={tr("Transaction details", "Detalle del movimiento")}>
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-claret-50 text-claret-600">
          <Icon className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-ink">{tx.description}</p>
          <p className="flex items-center gap-1 text-sm text-muted">
            {tx.amount < 0 ? <ArrowUpRight className="size-4" /> : <ArrowDownLeft className="size-4 text-success" />}
            {tx.amount < 0 ? tr("Money out", "Salida de fondos") : tr("Money in", "Entrada de fondos")}
          </p>
        </div>
        <Money value={tx.amount} signed colored className="ml-auto text-xl font-semibold" />
      </div>
      <dl className="mt-5 divide-y divide-line-soft rounded-lg border border-line-soft">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {tx.status === 'declined' && (
        <p className="mt-3 text-sm text-danger">{tr("This sample charge was declined and does not affect the balance.", "Este cargo de ejemplo fue rechazado y no afecta al saldo.")}</p>
      )}
      <p className="mt-3 text-xs text-muted">{tr("Simulated transaction for educational purposes.", "Movimiento simulado con fines educativos.")}</p>
    </Modal>
  )
}

/* ─────────────────────────── Charts ─────────────────────────── */

export function CategoryBars({ data }: { data: Array<{ category: Category; total: number }> }) {
  const max = Math.max(...data.map((d) => d.total), 1)
  return (
    <ul className="space-y-3">
      {data.map((d) => {
        const Icon = categoryIcon[d.category]
        return (
          <li key={d.category}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink-soft">
                <Icon className="size-4 text-claret-600" /> {localize(d.category)}
              </span>
              <Money value={d.total} className="font-semibold text-ink" />
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-line-soft" role="presentation">
              <div className="h-full rounded-full bg-gradient-to-r from-claret-500 to-claret-400 transition-[width] duration-500" style={{ width: `${(d.total / max) * 100}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function CashFlowChart({ data }: { data: Array<{ label: string; income: number; spend: number }> }) {
  const max = Math.max(...data.flatMap((d) => [d.income, d.spend]), 1)
  return (
    <div>
      <div className="flex h-44 items-end gap-3 border-b border-line pb-px sm:gap-5" role="img" aria-label={tr("Income and spending by month", "Ingresos y gastos por mes")}>
        {data.map((d) => (
          <div key={d.label} className="flex h-full flex-1 items-end justify-center gap-1">
            <div className="w-full max-w-7 rounded-t bg-claret-500" style={{ height: `${(d.income / max) * 100}%` }} title={`${tr("Income", "Ingresos")} ${d.label}`} />
            <div className="w-full max-w-7 rounded-t bg-wine-700" style={{ height: `${(d.spend / max) * 100}%` }} title={`${tr("Spending", "Gastos")} ${d.label}`} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3 sm:gap-5">
        {data.map((d) => (
          <p key={d.label} className="flex-1 text-center text-xs font-semibold text-muted capitalize">
            {d.label}
          </p>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-claret-500" /> {tr("Income", "Ingresos")}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-wine-700" /> {tr("Spending", "Gastos")}
        </span>
      </div>
    </div>
  )
}
