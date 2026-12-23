import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '../../components/app/AppLayout'
import { AccountRow } from '../../components/app/banking'
import { Button, Card, Modal, Money, Select } from '../../components/ui'
import { useBank } from '../../context/BankContext'
import { useToast } from '../../context/ToastContext'
import type { AccountType } from '../../data/mock'
import { cx } from '../../lib/format'
import { tr } from '../../i18n'

const getTabs = (): Array<{ key: 'all' | AccountType; label: string }> => [
  { key: 'all', label: tr("All", "Todas") },
  { key: 'checking', label: tr("Checking", "Corrientes") },
  { key: 'savings', label: tr("Savings", "Ahorro") },
  { key: 'credit', label: tr("Credit", "Crédito") },
]

export default function Accounts() {
  const { accounts } = useBank()
  const toast = useToast()
  const [tab, setTab] = useState<'all' | AccountType>('all')
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('')
  const [err, setErr] = useState('')

  const list = accounts.filter((a) => tab === 'all' || a.type === tab)
  const deposits = accounts.filter((a) => a.type !== 'credit').reduce((s, a) => s + a.balance, 0)
  const credit = accounts.filter((a) => a.type === 'credit')

  return (
    <>
      <PageHeader
        title={tr("Accounts", "Cuentas")}
        subtitle={tr("Checking, savings and card accounts.", "Cuentas corrientes, de ahorro y tarjetas.")}
        actions={
          <Button variant="outline" onClick={() => setOpen(true)}>
            <Plus className="size-4" /> {tr("Open an account", "Abrir una cuenta")}
          </Button>
        }
      />
      <div className="container-ns space-y-6 py-6 md:py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-sm text-muted">{tr("Total deposits", "Total en depósitos")}</p>
            <Money value={deposits} className="mt-1 block text-2xl font-semibold text-ink" />
          </Card>
          {credit.map((c) => (
            <Card key={c.id} className="p-5">
              <p className="text-sm text-muted">{tr("Available credit", "Crédito disponible")} …{c.mask}</p>
              <Money value={c.available} className="mt-1 block text-2xl font-semibold text-ink" />
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-line-soft">
                <div className="h-full rounded-full bg-wine-700" style={{ width: `${c.limit ? (Math.abs(c.balance) / c.limit) * 100 : 0}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-muted">
                {tr('Used', 'Usado')} <Money value={Math.abs(c.balance)} /> {tr('of', 'de')} <Money value={c.limit ?? 0} />
              </p>
            </Card>
          ))}
          <Card className="p-5">
            <p className="text-sm text-muted">{tr("Number of products", "Número de productos")}</p>
            <p className="mt-1 text-2xl font-semibold text-ink">{accounts.length}</p>
          </Card>
        </div>

        <Card>
          <div role="tablist" aria-label={tr("Account type", "Tipo de cuenta")} className="flex gap-1 overflow-x-auto border-b border-line-soft px-3">
            {getTabs().map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={cx(
                  'relative shrink-0 px-3 py-3.5 text-sm font-semibold',
                  tab === t.key ? 'text-wine-900 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-claret-500' : 'text-muted hover:text-wine-900',
                )}
              >
                {t.label}
                <span className="ml-1.5 rounded-pill bg-line-soft px-1.5 text-xs">{accounts.filter((a) => t.key === 'all' || a.type === t.key).length}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" className="divide-y divide-line-soft">
            {list.map((a) => (
              <AccountRow key={a.id} account={a} />
            ))}
          </div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={tr("Open an account (simulated)", "Abrir una cuenta (simulado)")}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {tr("Cancel", "Cancelar")}
            </Button>
            <Button
              onClick={() => {
                if (!kind) return setErr(tr("Select an account type.", "Selecciona un tipo de cuenta."))
                setErr('')
                setOpen(false)
                setKind('')
                toast({ tone: 'success', title: tr("Simulated request sent", "Solicitud simulada enviada"), body: `${kind}: ${tr("in a real app you would receive a confirmation.", "en una app real recibirías una confirmación.")}` })
              }}
            >
              {tr("Continue", "Continuar")}
            </Button>
          </>
        }
      >
        <Select label={tr("Account type", "Tipo de cuenta")} value={kind} onChange={(e) => setKind(e.target.value)} error={err}>
          <option value="">{tr("Select…", "Selecciona…")}</option>
          <option>{tr("Checking account", "Cuenta corriente")}</option>
          <option>{tr("Savings account", "Cuenta de ahorro")}</option>
          <option>{tr("Certificate of deposit", "Certificado de depósito")}</option>
        </Select>
        {/* <p className="mt-3 text-sm text-muted">{tr("No real account is created. This flo.", "No se crea ninguna cuenta real. Este flujo es solo demostrativo.")}</p> */}
      </Modal>
    </>
  )
}
