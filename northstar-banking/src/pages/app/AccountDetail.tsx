import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeftRight, ChevronLeft, Copy, FileText, Lock } from 'lucide-react'
import { PageHeader } from '../../components/app/AppLayout'
import { TransactionsBrowser } from '../../components/app/TransactionsBrowser'
import { accountIcon } from '../../components/app/banking'
import { Badge, Button, Card, Money, Tooltip } from '../../components/ui'
import { useBank } from '../../context/BankContext'
import { useToast } from '../../context/ToastContext'
import { accountTypeLabel } from '../../data/mock'
import { cx, formatDate } from '../../lib/format'
import NotFound from '../NotFound'
import { tr } from '../../i18n'

export default function AccountDetail() {
  const { id = '' } = useParams()
  const { getAccount, accounts } = useBank()
  const navigate = useNavigate()
  const toast = useToast()
  const [tab, setTab] = useState<'activity' | 'details'>('activity')
  const [locked, setLocked] = useState(false)
  const account = getAccount(id)
  if (!account) return <NotFound />

  const Icon = accountIcon[account.type]
  const isCredit = account.type === 'credit'
  const details: Array<[string, string]> = [
    [tr("Product type", "Tipo de producto"), accountTypeLabel(account.type)],
    [tr("Account number", "Número de cuenta"), `•••• •••• ${account.mask}`],
    [tr("Routing number", "Número de ruta"), account.routing],
    [tr("Date opened", "Fecha de apertura"), formatDate(account.openedOn)],
    ...(account.apy ? ([[tr("Annual percentage yield (APY)", "Rendimiento anual (APY)"), `${account.apy.toFixed(2)}%`]] as Array<[string, string]>) : []),
    ...(account.limit ? ([[tr("Credit limit", "Límite de crédito"), `$${account.limit.toLocaleString('en-US')}`]] as Array<[string, string]>) : []),
    [tr("Account holder", "Titular"), "Delia Elizabeth Ramos"],
  ]

  return (
    <>
      <PageHeader
        back={
          <Link to="/app/accounts" className="mb-3 inline-flex items-center gap-1 text-sm link-ns">
            <ChevronLeft className="size-4" /> {tr("All accounts", "Todas las cuentas")}
          </Link>
        }
        title={account.name}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <Icon className="size-4" /> {accountTypeLabel(account.type)} …{account.mask}
            {locked && <Badge tone="danger">{tr("Card locked", "Tarjeta bloqueada")}</Badge>}
          </span>
        }
        actions={
          <>
            <Button variant="primary" onClick={() => navigate(`/app/transfers?from=${account.id}`)}>
              <ArrowLeftRight className="size-4" /> {isCredit ? tr("Pay card", "Pagar tarjeta") : tr("Transfer", "Transferir")}
            </Button>
            <Button variant="outline" onClick={() => toast({ title: tr("Statements", "Estados de cuenta"), body: tr("Sample documents are not available.", "Documentos de ejemplo no disponibles.") })}>
              <FileText className="size-4" /> {tr("Statements", "Estados")}
            </Button>
          </>
        }
      />

      <div className="container-ns space-y-6 py-6 md:py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-sm text-muted">{isCredit ? tr("Current balance", "Saldo actual") : tr("Ledger balance", "Saldo contable")}</p>
            <Money value={isCredit ? Math.abs(account.balance) : account.balance} className="mt-1 block text-[28px] font-semibold text-ink" />
          </Card>
          <Card className="p-5">
            <p className="flex items-center gap-1 text-sm text-muted">
              {isCredit ? tr("Available credit", "Crédito disponible") : tr("Available balance", "Saldo disponible")}
            </p>
            <Money value={account.available} className="mt-1 block text-[28px] font-semibold text-claret-700" />
          </Card>
          <Card className="p-5">
            {isCredit ? (
              <>
                <p className="text-sm text-muted">{tr("Minimum payment (example)", "Pago mínimo (ejemplo)")}</p>
                <Money value={account.balance ? Math.max(35, Math.abs(account.balance) * 0.03) : 0} className="mt-1 block text-[28px] font-semibold text-ink" />
                <p className="text-xs text-muted">{tr("Due in 18 days", "Vence en 18 días")}</p>
              </>
            ) : (
              <>
                <p className="text-sm text-muted">{tr("Other accounts", "Otras cuentas")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {accounts
                    .filter((a) => a.id !== account.id)
                    .slice(0, 3)
                    .map((a) => (
                      <Link key={a.id} to={`/app/accounts/${a.id}`} className="rounded-pill border border-line px-3 py-1 text-xs font-semibold text-wine-800 hover:border-wine-800">
                        {a.name.split(' ')[0]} …{a.mask}
                      </Link>
                    ))}
                </div>
              </>
            )}
          </Card>
        </div>

        <div role="tablist" className="flex gap-1 border-b border-line">
          {(
            [
              ['activity', tr("Activity", "Actividad")],
              ['details', tr("Account details", "Detalles de la cuenta")],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cx(
                'relative px-4 py-3 text-[15px] font-semibold',
                tab === k ? 'text-wine-900 after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:rounded-t after:bg-claret-500' : 'text-muted hover:text-wine-900',
              )}
            >
              {l}
            </button>
          ))}
        </div>

        {tab === 'activity' ? (
          <TransactionsBrowser key={account.id} fixedAccountId={account.id} />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <Card>
              <dl className="divide-y divide-line-soft">
                {details.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="flex items-center gap-2 text-right font-medium text-ink">
                      {v}
                      {v === account.routing && (
                        <Tooltip content={tr("Copy (value)", "Copiar (valor)")}>
                          <button
                            onClick={() => {
                              navigator.clipboard?.writeText(v).catch(() => {})
                              toast({ tone: 'success', title: tr("Copied", "Copiado"), body: tr("Routing number copied.", "Número de ruta copiado.") })
                            }}
                            className="rounded p-1 text-muted hover:bg-line-soft"
                            aria-label={tr("Copy routing number", "Copiar número de ruta")}
                          >
                            <Copy className="size-4" />
                          </button>
                        </Tooltip>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
            <Card className="p-5">
              <p className="font-semibold text-ink">{tr("Account management", "Gestión de la cuenta")}</p>
              <p className="mt-1 text-sm text-muted">{tr("Simulated actions with no real effect.", "Acciones simuladas sin efecto real.")}</p>
              <div className="mt-4 space-y-2">
                {account.type !== 'savings' && (
                  <Button
                    variant={locked ? 'primary' : 'outline'}
                    className="w-full"
                    onClick={() => {
                      setLocked((l) => !l)
                      toast({ tone: 'success', title: locked ? tr("Card unlocked", "Tarjeta desbloqueada") : tr("Card locked", "Tarjeta bloqueada") })
                    }}
                  >
                    <Lock className="size-4" /> {locked ? tr("Unlock card", "Desbloquear tarjeta") : tr("Lock card", "Bloquear tarjeta")}
                  </Button>
                )}
                <Button variant="outline" className="w-full" onClick={() => toast({ title: tr("Account alerts", "Alertas de cuenta"), body: tr("Set them up in Profile & settings.", "Configúralas en Perfil y ajustes.") })}>
                  {tr("Set up alerts", "Configurar alertas")}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
