import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowLeftRight, CalendarClock, Check, CheckCircle2, History, Printer } from 'lucide-react'
import { PageHeader } from '../../components/app/AppLayout'
import { Alert, Badge, Button, ButtonLink, Card, CardHeader, EmptyState, Input, Modal, Money, Select } from '../../components/ui'
import { useBank, type Transfer } from '../../context/BankContext'
import { EXTERNAL_PAYEES } from '../../data/mock'
import { cx, formatDate, formatMoney, toISODate } from '../../lib/format'
import { localize, tr } from '../../i18n'

type Step = 1 | 2 | 3
interface FormState {
  fromId: string
  toId: string
  amount: string
  date: string
  frequency: Transfer['frequency']
  memo: string
}
type Errors = Partial<Record<keyof FormState, string>>

const LIMIT = 25000

export default function Transfers() {
  const { accounts, makeTransfer, transfers, getAccount } = useBank()
  const [params] = useSearchParams()
  const today = toISODate(new Date())
  const maxDate = toISODate(new Date(Date.now() + 365 * 86400000))

  const presetFrom = params.get('from')
  const presetIsCredit = presetFrom?.startsWith('cc-')
  const initial: FormState = {
    fromId: presetFrom && !presetIsCredit ? presetFrom : '',
    toId: presetIsCredit ? presetFrom! : '',
    amount: '',
    date: today,
    frequency: 'once',
    memo: '',
  }

  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [ack, setAck] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<Transfer | null>(null)

  const sources = accounts.filter((a) => a.type !== 'credit')
  const from = getAccount(form.fromId)
  const amountNum = Number(form.amount.replace(/,/g, ''))
  const toLabel = useMemo(() => {
    const a = getAccount(form.toId)
    if (a) return `${a.name} …${a.mask}`
    const p = EXTERNAL_PAYEES.find((x) => x.id === form.toId)
    return p ? `${localize(p.name)} · ${p.bank} …${p.mask}` : ''
  }, [form.toId, getAccount])

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.fromId) e.fromId = tr("Select the source account.", "Selecciona la cuenta de origen.")
    if (!form.toId) e.toId = tr("Select the destination account.", "Selecciona la cuenta de destino.")
    else if (form.toId === form.fromId) e.toId = tr("The destination must be different from the source.", "El destino debe ser distinto del origen.")
    if (!form.amount) e.amount = tr("Enter an amount.", "Introduce un importe.")
    else if (!/^\d+(\.\d{1,2})?$/.test(form.amount.replace(/,/g, '')) || amountNum <= 0) e.amount = tr("Enter a valid amount (max. 2 decimals).", "Introduce un importe válido (máx. 2 decimales).")
    else if (amountNum > LIMIT) e.amount = `${tr("The per-transfer limit is", "El límite por transferencia es")} ${formatMoney(LIMIT)}.`
    else if (from && form.date === today && amountNum > from.available) e.amount = `${tr("Insufficient funds. Available:", "Fondos insuficientes. Disponible:")} ${formatMoney(from.available)}.`
    if (!form.date) e.date = tr("Select a date.", "Selecciona una fecha.")
    else if (form.date < today) e.date = tr("The date can't be earlier than today.", "La fecha no puede ser anterior a hoy.")
    else if (form.date > maxDate) e.date = tr("The date must be within the next 12 months.", "La fecha debe estar dentro de los próximos 12 meses.")
    if (form.memo.length > 60) e.memo = tr("Maximum 60 characters.", "Máximo 60 caracteres.")
    return e
  }

  const review = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setStep(2)
  }

  const confirm = () => {
    setSubmitting(true)
    window.setTimeout(() => {
      const t = makeTransfer({
        fromId: form.fromId,
        toId: form.toId,
        amount: Math.round(amountNum * 100) / 100,
        date: form.date,
        frequency: form.frequency,
        memo: form.memo.trim(),
      })
      setResult(t)
      setSubmitting(false)
      setConfirmOpen(false)
      setAck(false)
      setStep(3)
    }, 1200)
  }

  const reset = () => {
    setForm({ ...initial, fromId: '', toId: '' })
    setErrors({})
    setResult(null)
    setStep(1)
  }

  const freqLabel = { once: tr("One time", "Una vez"), weekly: tr("Weekly", "Semanal"), monthly: tr("Monthly", "Mensual") }

  return (
    <>
      <PageHeader title={tr("Transfers", "Transferencias")} subtitle={tr("Move money between accounts.", "Mueve dinero entre cuentas.")} />
      <div className="container-ns grid gap-6 py-6 md:py-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-6">
          <Stepper step={step} />

          {step === 1 && (
            <Card>
              <CardHeader title={tr("Transfer details", "Detalles de la transferencia")} />
              <form onSubmit={review} noValidate className="space-y-5 px-5 py-5 sm:px-6">
                <Select label={tr("From", "Desde")} value={form.fromId} onChange={(e) => set('fromId', e.target.value)} error={errors.fromId}>
                  <option value="">{tr("Select an account", "Selecciona una cuenta")}</option>
                  {sources.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} …{a.mask} — Disponible {formatMoney(a.available)}
                    </option>
                  ))}
                </Select>
                <div className="flex justify-center" aria-hidden>
                  <span className="flex size-8 items-center justify-center rounded-full bg-wine-50 text-wine-700">
                    <ArrowDown className="size-4" />
                  </span>
                </div>
                <Select label={tr("To", "Hacia")} value={form.toId} onChange={(e) => set('toId', e.target.value)} error={errors.toId}>
                  <option value="">{tr("Select a destination", "Selecciona un destino")}</option>
                  <optgroup label={tr("My accounts", "Mis cuentas")}>
                    {accounts
                      .filter((a) => a.id !== form.fromId)
                      .map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} …{a.mask}
                          {a.type === 'credit' ? tr(' (card payment)', ' (pago de tarjeta)') : ''}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label={tr("External recipients", "Destinatarios externos")}>
                    {EXTERNAL_PAYEES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {localize(p.name)} · {p.bank} …{p.mask}
                      </option>
                    ))}
                  </optgroup>
                </Select>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label={tr("Amount", "Importe")}
                    inputMode="decimal"
                    prefix="$"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) => set('amount', e.target.value.replace(/[^\d.,]/g, ''))}
                    error={errors.amount}
                    hint={from ? `${tr("Available:", "Disponible:")} ${formatMoney(from.available)}` : `${tr(" limit:", "Límite:")} ${formatMoney(LIMIT)}`}
                  />
                  <Input
                    label={tr("Date", "Fecha")}
                    type="date"
                    min={today}
                    max={maxDate}
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    error={errors.date}
                    hint={form.date > today ? tr("It will be scheduled for that date.", "Se programará para esa fecha.") : tr("It will be processed today (simulated).", "Se procesará hoy (simulado).")}
                  />
                </div>

                <fieldset>
                  <legend className="label-ns">{tr("Frequency", "Frecuencia")}</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(['once', 'weekly', 'monthly'] as const).map((f) => (
                      <label
                        key={f}
                        className={cx(
                          'flex cursor-pointer items-center justify-center rounded-md border px-3 py-2.5 text-sm font-semibold transition-colors',
                          form.frequency === f ? 'border-claret-600 bg-claret-50 text-claret-700' : 'border-line text-ink-soft hover:border-muted',
                        )}
                      >
                        <input type="radio" name="freq" value={f} checked={form.frequency === f} onChange={() => set('frequency', f)} className="sr-only" />
                        {freqLabel[f]}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Input
                  label={tr("Memo", "Concepto")}
                  optional
                  maxLength={80}
                  value={form.memo}
                  onChange={(e) => set('memo', e.target.value)}
                  error={errors.memo}
                  hint={`${form.memo.length}/60`}
                  placeholder={tr("e.g. Monthly savings", "Ej.: Ahorro mensual")}
                />

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                  <Button type="button" variant="outline" onClick={reset}>
{tr("Clear", "Limpiar")}
                  </Button>
                  <Button type="submit">{tr("Continue", "Continuar")}</Button>
                </div>
              </form>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader title={tr("Review your transfer", "Revisa la transferencia")} subtitle={tr("Check the details before confirming.", "Comprueba los datos antes de confirmar.")} />
              <div className="space-y-5 px-5 py-5 sm:px-6">
                <Summary form={form} fromLabel={from ? `${from.name} …${from.mask}` : ''} toLabel={toLabel} amount={amountNum} freq={freqLabel[form.frequency]} />
                <Alert tone="info">{tr("This is a simulation: no real money will move and no bank will be contacted.", "Esta es una simulación: no se moverá dinero real ni se contactará con ningún banco.")}</Alert>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button variant="outline" onClick={() => setStep(1)}>
{tr("Edit", "Editar")}
                  </Button>
                  <Button onClick={() => setConfirmOpen(true)}>{tr("Confirm transfer", "Confirmar transferencia")}</Button>
                </div>
              </div>
            </Card>
          )}

          {step === 3 && result && (
            <Card className="overflow-hidden">
              <div className="flex flex-col items-center bg-success-soft px-6 py-8 text-center">
                <CheckCircle2 className="size-14 text-success" />
                <h2 className="mt-3 text-2xl font-semibold text-ink">
                  {result.status === 'scheduled' ? tr("Transfer scheduled", "Transferencia programada") : tr("Transfer complete", "Transferencia completada")}
                </h2>
                <p className="mt-1 text-ink-soft">
                  <Money value={result.amount} className="font-semibold" /> {tr("to", "a")} {result.toLabel}
                </p>
                <p className="mt-3 rounded-pill bg-white px-4 py-1.5 font-mono text-sm font-semibold text-wine-900">
                  {tr("Confirmation", "Confirmación")}: {result.confirmation}
                </p>
              </div>
              <div className="px-5 py-5 sm:px-6">
                <Summary form={form} fromLabel={from ? `${from.name} …${from.mask}` : ''} toLabel={result.toLabel} amount={result.amount} freq={freqLabel[result.frequency]} />
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Button variant="ghost" onClick={() => window.print()}>
                    <Printer className="size-4" /> {tr("Print", "Imprimir")}
                  </Button>
                  <ButtonLink to="/app/transactions" variant="outline">
{tr("View activity", "Ver movimientos")}
                  </ButtonLink>
                  <Button onClick={reset}>{tr("New transfer", "Nueva transferencia")}</Button>
                </div>
              </div>
            </Card>
          )}
        </div>

        <aside className="min-w-0 space-y-6">
          <Card>
            <CardHeader title={tr("Current balances", "Saldos actuales")} />
            <ul className="divide-y divide-line-soft">
              {accounts.map((a) => (
                <li key={a.id} className={cx('flex items-center justify-between gap-3 px-5 py-3 text-sm', (a.id === form.fromId || a.id === form.toId) && 'bg-claret-50')}>
                  <span className="min-w-0 truncate text-ink-soft">
                    {a.name} <span className="text-muted">…{a.mask}</span>
                  </span>
                  <Money value={a.type === 'credit' ? Math.abs(a.balance) : a.available} className="font-semibold text-ink" />
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title={<span className="flex items-center gap-2"><History className="size-4" /> {tr("Transfer history", "Historial de transferencias")}</span>} subtitle={tr("transfers in this session", "Transferencias en esta sesión")} />
            {transfers.length === 0 ? (
              <EmptyState icon={<ArrowLeftRight className="size-5" />} title={tr("No transfers yet", "Aún no hay transferencias")} body={tr("Transfers you confirm will appear here.", "Las transferencias que confirmes aparecerán aquí.")} />
            ) : (
              <ul className="max-h-[420px] divide-y divide-line-soft overflow-y-auto">
                {transfers.map((t) => (
                  <li key={t.id} className="px-5 py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{t.toLabel}</p>
                        <p className="text-xs text-muted">
                          {formatDate(t.date)} · {t.confirmation}
                        </p>
                      </div>
                      <Money value={-t.amount} className="text-sm font-semibold text-ink" />
                    </div>
                    <div className="mt-1.5 flex gap-2">
                      {t.status === 'scheduled' ? (
                        <Badge tone="info">
                          <CalendarClock className="size-3" /> {tr("Scheduled", "Programada")}
                        </Badge>
                      ) : (
                        <Badge tone="success">
                          <Check className="size-3" /> {tr("Completed", "Completada")}
                        </Badge>
                      )}
                      {t.frequency !== 'once' && <Badge tone="teal">{freqLabel[t.frequency]}</Badge>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </aside>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => !submitting && setConfirmOpen(false)}
        title={tr("Confirm simulated transfer", "Confirmar transferencia simulada")}
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={submitting}>
{tr("Cancel", "Cancelar")}
            </Button>
            <Button onClick={confirm} disabled={!ack} loading={submitting}>
              {submitting ? tr("Processing…", "Procesando…") : `${tr("Send", "Enviar")} ${formatMoney(amountNum || 0)}`}
            </Button>
          </>
        }
      >
        <p className="text-ink-soft">
          {tr("You're about to transfer", "Vas a transferir")} <strong className="text-ink">{formatMoney(amountNum || 0)}</strong> {tr("to", "a")} <strong className="text-ink">{toLabel}</strong>.
        </p>
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-md border border-line p-3 text-sm text-ink-soft">
          <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5 size-4 accent-claret-600" />
{tr("I understand this is an educational simulation and moves no real money.", "Entiendo que esta operación es una simulación educativa y no mueve dinero real.")}
        </label>
      </Modal>
    </>
  )
}

function Stepper({ step }: { step: Step }) {
  const steps = [tr("Details", "Detalles"), tr("Review", "Revisión"), tr("Confirmation", "Confirmación")]
  return (
    <ol className="flex items-center gap-2" aria-label={tr("Progress", "Progreso")}>
      {steps.map((s, i) => {
        const n = (i + 1) as Step
        const done = step > n
        const active = step === n
        return (
          <li key={s} className="flex flex-1 items-center gap-2" aria-current={active ? 'step' : undefined}>
            <span
              className={cx(
                'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                done && 'bg-claret-600 text-white',
                active && 'bg-wine-900 text-white',
                !done && !active && 'bg-line-soft text-muted',
              )}
            >
              {done ? <Check className="size-4" /> : n}
            </span>
            <span className={cx('text-sm font-semibold', active ? 'text-ink' : 'text-muted', 'hidden sm:inline')}>{s}</span>
            {i < steps.length - 1 && <span className={cx('h-0.5 flex-1 rounded', done ? 'bg-claret-500' : 'bg-line')} />}
          </li>
        )
      })}
    </ol>
  )
}

function Summary({ form, fromLabel, toLabel, amount, freq }: { form: FormState; fromLabel: string; toLabel: string; amount: number; freq: string }) {
  const rows: Array<[string, string]> = [
    [tr("From", "Desde"), fromLabel],
    [tr("To", "Hacia"), toLabel],
    [tr("Date", "Fecha"), formatDate(form.date)],
    [tr("Frequency", "Frecuencia"), freq],
    [tr("Memo", "Concepto"), form.memo || '—'],
    [tr("Fee", "Comisión"), formatMoney(0)],
  ]
  return (
    <div className="rounded-lg border border-line-soft">
      <div className="flex items-center justify-between border-b border-line-soft bg-canvas/60 px-4 py-4">
        <span className="text-sm text-muted">{tr("Amount", "Importe")}</span>
        <span className="text-2xl font-semibold text-ink tabular-nums">{formatMoney(amount)}</span>
      </div>
      <dl className="divide-y divide-line-soft">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
