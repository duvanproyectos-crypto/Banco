import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, LogOut, Monitor, Pencil, RotateCcw, ShieldCheck, UserRound } from 'lucide-react'
import { PageHeader, useSignOutFlow } from '../../components/app/AppLayout'
import { Alert, Button, Card, CardHeader, Input, Modal, Select, Toggle } from '../../components/ui'
import { useBank, type Profile } from '../../context/BankContext'
import { useToast } from '../../context/ToastContext'
import { DEMO_USER } from '../../data/mock'
import { cx, formatDate } from '../../lib/format'
import { tr, useLang, type Lang } from '../../i18n'

const getSections = () => [
  { id: 'profile', label: tr("Profile", "Perfil"), icon: UserRound },
  { id: 'notifications', label: tr("Notifications", "Notificaciones"), icon: Bell },
  { id: 'interface', label: tr("Interface", "Interfaz"), icon: Monitor },
  { id: 'security', label: tr("Security & session", "Seguridad y sesión"), icon: ShieldCheck },
]

export default function Settings() {
  const { profile, setProfile, preferences: p, setPreferences, resetDemo } = useBank()
  const toast = useToast()
  const signOutFlow = useSignOutFlow()
  const { hash } = useLocation()
  const [active, setActive] = useState('profile')
  const [editOpen, setEditOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      setActive(id)
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    }
  }, [hash])

  const { lang, setLang } = useLang()
  const save = (patch: Parameters<typeof setPreferences>[0], msg = tr("Preference saved", "Preferencia guardada")) => {
    setPreferences(patch)
    toast({ tone: 'success', title: msg })
  }

  return (
    <>
      <PageHeader title={tr("Profile & settings", "Perfil y ajustes")} subtitle={tr("Manage your profile, alerts and interface preferences.", "Gestiona tu perfil, alertas y preferencias de la interfaz.")} />
      <div className="container-ns grid gap-6 py-6 md:py-8 lg:grid-cols-[240px_1fr]">
        {/* Navegación lateral */}
        <nav aria-label={tr("Settings sections", "Secciones de ajustes")} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
            {getSections().map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  onClick={() => setActive(s.id)}
                  className={cx(
                    'flex items-center gap-2.5 rounded-pill px-4 py-2 text-sm font-semibold transition-colors lg:rounded-md lg:px-3 lg:py-2.5',
                    active === s.id ? 'bg-wine-900 text-white' : 'bg-white text-ink-soft shadow-card hover:text-wine-900 lg:bg-transparent lg:shadow-none lg:hover:bg-white',
                  )}
                >
                  <s.icon className="size-4" /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-6">
          {/* Perfil */}
          <section id="profile" className="scroll-mt-32">
            <Card>
              <CardHeader
                title={tr("Profile", "Perfil")}
                subtitle={tr("user details", "Datos del usuario")}
                action={
                  <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                    <Pencil className="size-3.5" /> {tr("Edit", "Editar")}
                  </Button>
                }
              />
              <div className="flex flex-col gap-6 px-5 py-5 sm:flex-row sm:items-start">
                <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-claret-500 to-wine-800 text-2xl font-bold text-white">
                  {profile.firstName[0]}
                  {profile.lastName[0]}
                </div>
                <dl className="grid flex-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {[
                    [tr("Name", "Nombre"), `${profile.firstName} ${profile.lastName}`],
                    [tr("Username", "Usuario"), DEMO_USER.username],
                    [tr("Email", "Correo electrónico"), profile.email],
                    [tr("Phone", "Teléfono"), profile.phone],
                    [tr("Address", "Dirección"), profile.address],
                    [tr("Customer since", "Cliente desde"), formatDate(DEMO_USER.memberSince)],
                  ].map(([k, v]) => (
                    <div key={k} className="min-w-0">
                      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{k}</dt>
                      <dd className="mt-0.5 break-words text-[15px] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Card>
          </section>

          {/* Notificaciones */}
          <section id="notifications" className="scroll-mt-32">
            <Card>
              <CardHeader title={tr("Notifications", "Notificaciones")} subtitle={tr("Simulated alerts: no real messages are sent.", "Alertas simuladas: no se envían mensajes reales.")} />
              <div className="divide-y divide-line-soft px-5">
                <Toggle
                  label={tr("Low balance", "Saldo bajo")}
                  description={`${tr("Alert me when an account drops below", "Avisar cuando una cuenta baje de")} $${p.lowBalanceThreshold}.`}
                  checked={p.notifyLowBalance}
                  onChange={(v) => save({ notifyLowBalance: v })}
                />
                {p.notifyLowBalance && (
                  <div className="pb-4">
                    <Select
                      label={tr("Low balance threshold", "Umbral de saldo bajo")}
                      value={p.lowBalanceThreshold}
                      onChange={(e) => save({ lowBalanceThreshold: Number(e.target.value) }, tr("Threshold updated", "Umbral actualizado"))}
                      className="sm:max-w-xs"
                    >
                      {[50, 100, 250, 500, 1000].map((n) => (
                        <option key={n} value={n}>
                          ${n}
                        </option>
                      ))}
                    </Select>
                  </div>
                )}
                <Toggle label={tr("Large transactions", "Movimientos grandes")} description={tr("Unusually large charges.", "Cargos inusualmente altos.")} checked={p.notifyLargeTx} onChange={(v) => save({ notifyLargeTx: v })} />
                <Toggle label={tr("Transfers", "Transferencias")} description={tr("Confirmations of transfers sent and received.", "Confirmaciones de transferencias enviadas y recibidas.")} checked={p.notifyTransfers} onChange={(v) => save({ notifyTransfers: v })} />
                <Toggle label={tr("Statements", "Estados de cuenta")} description={tr("Notify me when a new statement is available.", "Aviso cuando haya un nuevo estado disponible.")} checked={p.notifyStatements} onChange={(v) => save({ notifyStatements: v })} />
              </div>
              <div className="border-t border-line-soft px-5 py-4">
                <p className="label-ns">{tr("Channels", "Canales")}</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['channelEmail', tr("Email", "Correo")],
                      ['channelPush', 'Push'],
                      ['channelSms', 'SMS'],
                    ] as const
                  ).map(([k, l]) => (
                    <label
                      key={k}
                      className={cx(
                        'flex cursor-pointer items-center gap-2 rounded-pill border px-4 py-2 text-sm font-semibold',
                        p[k] ? 'border-claret-600 bg-claret-50 text-claret-700' : 'border-line text-ink-soft',
                      )}
                    >
                      <input type="checkbox" checked={p[k]} onChange={(e) => save({ [k]: e.target.checked })} className="size-4 accent-claret-600" />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
            </Card>
          </section>

          {/* Interfaz */}
          <section id="interface" className="scroll-mt-32">
            <Card>
              <CardHeader title={tr("Interface options", "Opciones de interfaz")} subtitle={tr("Applied instantly and saved in this browser.", "Se aplican al instante y se guardan en este navegador.")} />
              <div className="divide-y divide-line-soft px-5">
                <Toggle
                  label={tr("Hide balances", "Ocultar saldos")}
                  description={tr("Blurs amounts on screen (privacy mode).", "Difumina importes en pantalla (modo privacidad).")}
                  checked={p.hideBalances}
                  onChange={(v) => save({ hideBalances: v })}
                />
                <Toggle label={tr("Compact view", "Vista compacta")} description={tr("Reduces spacing in lists and tables.", "Reduce el espaciado de listas y tablas.")} checked={p.compact} onChange={(v) => save({ compact: v })} />
                <Toggle label={tr("Large text", "Texto grande")} description={tr("Increases the base text size.", "Aumenta el tamaño base del texto.")} checked={p.largeText} onChange={(v) => save({ largeText: v })} />
                <div className="py-4">
                  <Select
                    label={tr("Language", "Idioma")}
                    value={lang}
                    onChange={(e) => {
                      const next = e.target.value as Lang
                      setLang(next)
                      toast({ tone: 'success', title: next === 'es' ? 'Idioma cambiado a español' : 'Language changed to English' })
                    }}
                    className="sm:max-w-xs"
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                  </Select>
                </div>
              </div>
            </Card>
          </section>

          {/* Seguridad */}
          <section id="security" className="scroll-mt-32">
            <Card>
              <CardHeader title={tr("Security & session", "Seguridad y sesión")} />
              <div className="space-y-4 px-5 py-5">
                <Alert tone="info" title={tr(" session", "Sesión")}>
                  {tr("The session is stored only in this browser tab. There are no real passwords or two-step verification.", "La sesión se guarda solo en esta pestaña del navegador. No hay contraseñas reales ni verificación en dos pasos.")}
                </Alert>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button variant="secondary" onClick={signOutFlow.ask}>
                    <LogOut className="size-4" /> {tr("Sign off", "Cerrar sesión")}
                  </Button>
                  <Button variant="outline" onClick={() => setResetOpen(true)}>
                    <RotateCcw className="size-4" /> {tr("Reset data", "Restablecer datos")}
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </div>

      <EditProfileModal
        open={editOpen}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSave={(pr) => {
          setProfile(pr)
          setEditOpen(false)
          toast({ tone: 'success', title: tr("Profile updated", "Perfil actualizado"), body: tr("Your changes were saved in this browser.", "Los cambios se guardaron en este navegador.") })
        }}
      />

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title={tr("Reset?", "¿Restablecer?")}
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setResetOpen(false)}>
{tr("Cancel", "Cancelar")}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                resetDemo()
                setResetOpen(false)
                toast({ tone: 'success', title: tr("Data reset", "Datos restablecidos"), body: tr("Balances, transfers and preferences are back to their initial state.", "Saldos, transferencias y preferencias vuelven a su estado inicial.") })
              }}
            >
{tr("Reset", "Restablecer")}
            </Button>
          </>
        }
      >
        <p className="text-ink-soft">{tr("Simulated transfers, profile changes and preferences saved in this browser will be deleted.", "Se borrarán las transferencias simuladas, los cambios de perfil y las preferencias guardadas en este navegador.")}</p>
      </Modal>
      {signOutFlow.modal}
    </>
  )
}

function EditProfileModal({ open, profile, onClose, onSave }: { open: boolean; profile: Profile; onClose: () => void; onSave: (p: Profile) => void }) {
  const [draft, setDraft] = useState(profile)
  const [errors, setErrors] = useState<Partial<Record<keyof Profile, string>>>({})

  useEffect(() => {
    if (open) {
      setDraft(profile)
      setErrors({})
    }
  }, [open, profile])

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    const errs: typeof errors = {}
    if (!draft.firstName.trim()) errs.firstName = tr("Required.", "Obligatorio.")
    if (!draft.lastName.trim()) errs.lastName = tr("Required.", "Obligatorio.")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) errs.email = tr("Enter a valid email format.", "Introduce un correo con formato válido.")
    if (!/^[+\d\s()-]{7,20}$/.test(draft.phone)) errs.phone = tr("Enter a valid phone format.", "Introduce un teléfono con formato válido.")
    setErrors(errs)
    if (!Object.keys(errs).length) onSave({ ...draft, firstName: draft.firstName.trim(), lastName: draft.lastName.trim() })
  }

  const field = (k: keyof Profile) => ({
    value: draft[k],
    error: errors[k],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setDraft((d) => ({ ...d, [k]: e.target.value })),
  })

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={tr("Edit profile", "Editar perfil")}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={() => submit()}>{tr("Save changes", "Guardar cambios")}</Button>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label={tr("First name", "Nombre")} {...field('firstName')} />
          <Input label={tr("Last name", "Apellido")} {...field('lastName')} />
        </div>
        <Input label={tr("Email", "Correo electrónico")} type="email" {...field('email')} />
        <Input label={tr("Phone", "Teléfono")} type="tel" {...field('phone')} />
        <Input label={tr("Address", "Dirección")} {...field('address')} />
        <button type="submit" className="hidden" />
      </form>
    </Modal>
  )
}
