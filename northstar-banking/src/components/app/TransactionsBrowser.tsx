import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, Search, SlidersHorizontal, X } from 'lucide-react'
import { CATEGORIES, type Transaction } from '../../data/mock'
import { useBank } from '../../context/BankContext'
import { Badge, Button, Card, Money, Select } from '../ui'
import { TransactionList } from './banking'
import { cx, toISODate } from '../../lib/format'
import { localize, tr } from '../../i18n'

interface Filters {
  q: string
  account: string
  category: string
  status: string
  type: 'all' | 'debit' | 'credit'
  period: '30' | '60' | '90' | 'all'
  sort: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
}

const DEFAULTS: Filters = { q: '', account: 'all', category: 'all', status: 'all', type: 'all', period: '90', sort: 'date-desc' }

export function TransactionsBrowser({ fixedAccountId, initialAccount }: { fixedAccountId?: string; initialAccount?: string }) {
  const { transactions, accounts } = useBank()
  const [f, setF] = useState<Filters>({ ...DEFAULTS, account: initialAccount ?? 'all' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [showFilters, setShowFilters] = useState(false)

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((s) => ({ ...s, [k]: v }))
  useEffect(() => {
    setPage(1)
  }, [f, pageSize])

  const filtered = useMemo(() => {
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - Number(f.period))
    const cutoffIso = f.period === 'all' ? '' : toISODate(cutoff)
    const q = f.q.trim().toLowerCase()
    const acc = fixedAccountId ?? f.account
    const list = transactions.filter(
      (t) =>
        (acc === 'all' || t.accountId === acc) &&
        (f.category === 'all' || t.category === f.category) &&
        (f.status === 'all' || t.status === f.status) &&
        (f.type === 'all' || (f.type === 'debit' ? t.amount < 0 : t.amount > 0)) &&
        (!cutoffIso || t.date >= cutoffIso) &&
        (!q || t.description.toLowerCase().includes(q) || localize(t.category).toLowerCase().includes(q) || Math.abs(t.amount).toFixed(2).includes(q)),
    )
    const sorters: Record<Filters['sort'], (a: Transaction, b: Transaction) => number> = {
      'date-desc': (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0),
      'date-asc': (a, b) => (a.date > b.date ? 1 : a.date < b.date ? -1 : 0),
      'amount-desc': (a, b) => Math.abs(b.amount) - Math.abs(a.amount),
      'amount-asc': (a, b) => Math.abs(a.amount) - Math.abs(b.amount),
    }
    return [...list].sort(sorters[f.sort])
  }, [transactions, f, fixedAccountId])

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = filtered.slice((page - 1) * pageSize, page * pageSize)
  const valid = filtered.filter((t) => t.status !== 'declined')
  const totalIn = valid.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const totalOut = valid.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)

  const activeChips = (
    [
      !fixedAccountId && f.account !== 'all' && { k: 'account', label: accounts.find((a) => a.id === f.account)?.name ?? f.account },
      f.category !== 'all' && { k: 'category', label: localize(f.category) },
      f.status !== 'all' && { k: 'status', label: { posted: tr("Posted", "Contabilizados"), pending: tr("Pending", "Pendientes"), declined: tr("Declined", "Rechazados") }[f.status] },
      f.type !== 'all' && { k: 'type', label: f.type === 'debit' ? tr("Debits", "Cargos") : tr("Credits", "Abonos") },
    ] as Array<false | { k: keyof Filters; label: string }>
  ).filter(Boolean) as Array<{ k: keyof Filters; label: string }>

  const exportCsv = () => {
    const header = 'fecha,descripcion,categoria,estado,importe\n'
    const body = filtered.map((t) => [t.date, `"${t.description}"`, localize(t.category), t.status, t.amount.toFixed(2)].join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([header + body], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'Wells-Fargo-movimientos.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const filterFields = (
    <>
      {!fixedAccountId && (
        <Select label={tr("Account", "Cuenta")} value={f.account} onChange={(e) => set('account', e.target.value)}>
          <option value="all">{tr("All accounts", "Todas las cuentas")}</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} …{a.mask}
            </option>
          ))}
        </Select>
      )}
      <Select label={tr("Category", "Categoría")} value={f.category} onChange={(e) => set('category', e.target.value)}>
        <option value="all">{tr("All", "Todas")}</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {localize(c)}
          </option>
        ))}
      </Select>
      <Select label={tr("Status", "Estado")} value={f.status} onChange={(e) => set('status', e.target.value)}>
        <option value="all">{tr("All", "Todos")}</option>
        <option value="posted">{tr("Posted", "Contabilizado")}</option>
        <option value="pending">{tr("Pending", "Pendiente")}</option>
        <option value="declined">{tr("Declined", "Rechazado")}</option>
      </Select>
      <Select label={tr("Type", "Tipo")} value={f.type} onChange={(e) => set('type', e.target.value as Filters['type'])}>
        <option value="all">{tr("Debits and credits", "Cargos y abonos")}</option>
        <option value="debit">{tr("Debits only", "Solo cargos")}</option>
        <option value="credit">{tr("Credits only", "Solo abonos")}</option>
      </Select>
      <Select label={tr("Period", "Periodo")} value={f.period} onChange={(e) => set('period', e.target.value as Filters['period'])}>
        <option value="30">{tr("Last 30 days", "Últimos 30 días")}</option>
        <option value="60">{tr("Last 60 days", "Últimos 60 días")}</option>
        <option value="90">{tr("Last 90 days", "Últimos 90 días")}</option>
        <option value="all">{tr("All history", "Todo el historial")}</option>
      </Select>
    </>
  )

  return (
    <Card>
      <div className="space-y-4 border-b border-line-soft px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="relative flex-1">
            <label htmlFor="tx-search" className="label-ns">
              {tr("Search activity", "Buscar movimientos")}
            </label>
            <Search className="pointer-events-none absolute bottom-3 left-3 size-5 text-muted" />
            <input
              id="tx-search"
              type="search"
              value={f.q}
              onChange={(e) => set('q', e.target.value)}
              placeholder={tr("Merchant, category or amount", "Comercio, categoría o importe")}
              className="field-ns pl-10"
            />
          </div>
          <div className="flex gap-2">
            <div className="w-full sm:w-48">
              <Select label={tr("Sort by", "Ordenar por")} value={f.sort} onChange={(e) => set('sort', e.target.value as Filters['sort'])}>
                <option value="date-desc">{tr("Date (newest)", "Fecha (reciente)")}</option>
                <option value="date-asc">{tr("Date (oldest)", "Fecha (antigua)")}</option>
                <option value="amount-desc">{tr("Amount (highest)", "Importe (mayor)")}</option>
                <option value="amount-asc">{tr("Amount (lowest)", "Importe (menor)")}</option>
              </Select>
            </div>
            <Button
              variant="outline"
              className="mt-auto h-11 shrink-0 lg:hidden"
              onClick={() => setShowFilters((s) => !s)}
              aria-expanded={showFilters}
              aria-label={tr("Show filters", "Mostrar filtros")}
            >
              <SlidersHorizontal className="size-4" />
              <span className="hidden sm:inline">{tr("Filters", "Filtros")}</span>
            </Button>
          </div>
        </div>

        <div className={cx('gap-3 sm:grid-cols-2 lg:grid', fixedAccountId ? 'lg:grid-cols-4' : 'lg:grid-cols-5', showFilters ? 'grid' : 'hidden')}>
          {filterFields}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((c) => (
            <button
              key={c.k}
              onClick={() => set(c.k, 'all' as never)}
              className="inline-flex items-center gap-1 rounded-pill bg-wine-100 px-3 py-1 text-xs font-semibold text-wine-800 hover:bg-wine-100/70"
              aria-label={`${tr("Remove filter", "Quitar filtro")} ${c.label}`}
            >
              {c.label} <X className="size-3.5" />
            </button>
          ))}
          {(activeChips.length > 0 || f.q || f.period !== '90') && (
            <button onClick={() => setF({ ...DEFAULTS })} className="text-xs font-semibold text-claret-700 hover:underline">
              {tr("Reset filters", "Restablecer filtros")}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-canvas/50 px-4 py-3 text-sm sm:px-5">
        <p className="text-ink-soft" aria-live="polite">
          <span className="font-semibold text-ink">{filtered.length}</span> {tr("transactions", "movimientos")}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-muted">
            {tr("Credits", "Abonos")} <Money value={totalIn} className="font-semibold text-success" />
          </span>
          <span className="text-muted">
            {tr("Debits", "Cargos")} <Money value={totalOut} className="font-semibold text-ink" />
          </span>
          <Button variant="ghost" size="sm" onClick={exportCsv} disabled={!filtered.length}>
            <Download className="size-4" /> CSV
          </Button>
        </div>
      </div>

      <TransactionList transactions={current} showAccount={!fixedAccountId} />

      {filtered.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line-soft px-4 py-4 sm:flex-row sm:px-5">
          <div className="flex items-center gap-2 text-sm text-muted">
            <label htmlFor="page-size">{tr("Rows per page", "Filas por página")}</label>
            <select
              id="page-size"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="h-8 rounded border border-line bg-white px-2 text-sm text-ink"
            >
              {[10, 25, 50].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <span className="hidden sm:inline">
              · {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} {tr("of", "de")} {filtered.length}
            </span>
          </div>
          <nav aria-label={tr("Pagination", "Paginación")} className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              className="flex size-9 items-center justify-center rounded-md text-wine-900 hover:bg-wine-50 disabled:opacity-35"
              aria-label={tr("Previous page", "Página anterior")}
            >
              <ChevronLeft className="size-5" />
            </button>
            {pageList(page, pages).map((p, i) =>
              p === '…' ? (
                <span key={`e${i}`} className="px-1 text-muted">
                  …
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  aria-current={p === page ? 'page' : undefined}
                  className={cx(
                    'size-9 rounded-md text-sm font-semibold',
                    p === page ? 'bg-wine-900 text-white' : 'text-wine-900 hover:bg-wine-50',
                  )}
                >
                  {p}
                </button>
              ),
            )}
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === pages}
              className="flex size-9 items-center justify-center rounded-md text-wine-900 hover:bg-wine-50 disabled:opacity-35"
              aria-label={tr("Next page", "Página siguiente")}
            >
              <ChevronRight className="size-5" />
            </button>
          </nav>
        </div>
      )}
      {f.status === 'declined' && <div className="px-5 pb-4"><Badge tone="danger">{tr("Declined items don't affect the balance", "Los rechazados no afectan al saldo")}</Badge></div>}
    </Card>
  )
}

function pageList(current: number, total: number): Array<number | '…'> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const out: Array<number | '…'> = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) out.push('…')
  for (let i = start; i <= end; i++) out.push(i)
  if (end < total - 1) out.push('…')
  out.push(total)
  return out
}
