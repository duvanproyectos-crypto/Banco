import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Eye,
  EyeOff,
  Landmark,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Settings,
  UserRound,
} from 'lucide-react'
import { Button, Logo, Modal, Tooltip } from '../ui'
import { useBank } from '../../context/BankContext'
import { useToast } from '../../context/ToastContext'
import { cx } from '../../lib/format'
import { tr } from '../../i18n'

const getNav = () => [
  { to: '/app', label: tr("Summary", "Resumen"), short: tr("Home", "Inicio"), icon: LayoutDashboard, end: true },
  { to: '/app/accounts', label: tr("Accounts", "Cuentas"), short: tr("Accounts", "Cuentas"), icon: Landmark },
  { to: '/app/transactions', label: tr("Activity", "Movimientos"), short: tr("Activity", "Movim."), icon: ListOrdered },
  { to: '/app/transfers', label: tr("Transfers", "Transferencias"), short: tr("Transfer", "Transferir"), icon: ArrowLeftRight },
  { to: '/app/settings', label: tr("Profile & settings", "Perfil y ajustes"), short: tr("Profile", "Perfil"), icon: Settings },
]

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, signedOutManually } = useBank()
  const location = useLocation()
  if (!isAuthenticated) {
    if (signedOutManually) return <Navigate to="/" replace />
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <>{children}</>
}

/** Hook compartido para el flujo de cierre de sesión con confirmación. */
export function useSignOutFlow() {
  const [open, setOpen] = useState(false)
  const { signOut } = useBank()
  const toast = useToast()
  const modal = (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title={tr("Sign off?", "¿Cerrar sesión?")}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {tr("Cancel", "Cancelar")}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setOpen(false)
              // RequireAuth redirige a la portada tras un cierre voluntario.
              signOut()
              toast({ tone: 'success', title: tr("Session ended", "Sesión cerrada"), body: tr("Thanks for trying Wells Fargo Banking.", "Gracias por probar Wells Fargo Banking.") })
            }}
          >
            <LogOut className="size-4" /> {tr("Sign off", "Cerrar sesión")}
          </Button>
        </>
      }
    >
      <p className="text-ink-soft">{tr("You'll leave online banking.", "Saldrás de la banca en línea.")}</p>
    </Modal>
  )
  return { ask: () => setOpen(true), modal }
}

export function AppLayout() {
  const { profile, preferences, setPreferences } = useBank()
  const { pathname } = useLocation()
  const signOutFlow = useSignOutFlow()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const initials = `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`.toUpperCase()

  return (
    <div className="flex min-h-screen flex-col bg-canvas pb-[68px] lg:pb-0">
      <a href="#app-main" className="sr-only focus:not-sr-only focus:absolute focus:z-[80] focus:m-2 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        {tr("Skip to content", "Saltar al contenido")}
      </a>
      <header className="sticky top-0 z-40">
        <div className="bg-wine-900">
          <div className="container-ns flex h-16 items-center gap-6">
            <Link to="/app" aria-label={tr("Account summary", "Resumen de cuentas")} className="shrink-0">
              <Logo />
            </Link>

            <nav aria-label={tr("Online banking", "Banca en línea")} className="hidden h-full flex-1 items-stretch lg:flex">
              {getNav().map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    cx(
                      'relative flex items-center px-3 text-[14px] font-semibold transition-colors lg:px-4',
                      isActive
                        ? 'text-white after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-claret-400 lg:after:inset-x-4'
                        : 'text-white/75 hover:text-white',
                    )
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1">
              <Tooltip content={preferences.hideBalances ? tr("Show balances", "Mostrar saldos") : tr("Hide balances", "Ocultar saldos")}>
                <button
                  onClick={() => setPreferences({ hideBalances: !preferences.hideBalances })}
                  className="rounded-full p-2.5 text-white/90 hover:bg-white/10"
                  aria-pressed={preferences.hideBalances}
                  aria-label={preferences.hideBalances ? tr("Show balances", "Mostrar saldos") : tr("Hide balances", "Ocultar saldos")}
                >
                  {preferences.hideBalances ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </Tooltip>
              <NotificationsMenu />
              <UserMenu initials={initials} name={`${profile.firstName} ${profile.lastName}`} onSignOut={signOutFlow.ask} />
            </div>
          </div>
        </div>
      </header>

      <main id="app-main" className="flex-1">
        <Outlet />
      </main>

      <footer className="hidden border-t border-line bg-white lg:block">
        <div className="container-ns flex flex-wrap items-center justify-between gap-3 py-5 text-[12.5px] text-muted">
          {/* <p>{tr("Simulated data · No connection to banking services · Northstar is a fictitious brand", "Datos simulados · Sin conexión con servicios bancarios · Northstar es una marca ficticia")}</p> */}
        </div>
      </footer>

      {/* Barra de navegación inferior (móvil) */}
      <nav aria-label={tr("Mobile navigation", "Navegación móvil")} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white lg:hidden">
        <ul className="grid grid-cols-5">
          {getNav().map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  cx(
                    'flex h-[68px] flex-col items-center justify-center gap-1 text-[11px] font-semibold',
                    isActive ? 'text-claret-700' : 'text-muted',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={cx('flex h-7 w-12 items-center justify-center rounded-full transition-colors', isActive && 'bg-claret-100')}>
                      <n.icon className="size-5" />
                    </span>
                    {n.short}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {signOutFlow.modal}
    </div>
  )
}

function useDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return { open, setOpen, ref }
}

function NotificationsMenu() {
  const { open, setOpen, ref } = useDropdown()
  const [read, setRead] = useState(false)
  const items = [
    { t: tr("Payroll deposit received", "Depósito de nómina recibido"), d: 'Everyday Checking …4821', time: tr("3 days ago", "Hace 3 días") },
    { t: tr("Your statement is ready", "Tu estado de cuenta está listo"), d: 'Active Cash Card …9047', time: tr("5 days ago", "Hace 5 días") },
    { t: tr("New sign-on", "Nuevo inicio de sesión"), d: tr("This device's browser", "Navegador de este equipo"), time: tr("Today", "Hoy") },
  ]
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => {
          setOpen(!open)
          setRead(true)
        }}
        className="relative rounded-full p-2.5 text-white/90 hover:bg-white/10"
        aria-label={tr("Notifications", "Notificaciones")}
        aria-expanded={open}
      >
        <Bell className="size-5" />
        {!read && <span className="absolute top-2 right-2 size-2.5 rounded-full bg-copper ring-2 ring-wine-900" />}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] animate-slide-up overflow-hidden rounded-card border border-line bg-white shadow-menu">
          <p className="border-b border-line-soft px-4 py-3 text-sm font-semibold text-ink">{tr("Notifications (simulated)", "Notificaciones (simuladas)")}</p>
          <ul className="divide-y divide-line-soft">
            {items.map((i) => (
              <li key={i.t} className="px-4 py-3">
                <p className="text-sm font-semibold text-ink">{i.t}</p>
                <p className="text-xs text-muted">
                  {i.d} · {i.time}
                </p>
              </li>
            ))}
          </ul>
          <Link to="/app/settings#notifications" onClick={() => setOpen(false)} className="block border-t border-line-soft px-4 py-3 text-sm link-ns">
            {tr("Manage alerts", "Gestionar alertas")}
          </Link>
        </div>
      )}
    </div>
  )
}

function UserMenu({ initials, name, onSignOut }: { initials: string; name: string; onSignOut: () => void }) {
  const { open, setOpen, ref } = useDropdown()
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="ml-1 flex items-center gap-2 rounded-full py-1 pr-2 pl-1 text-white hover:bg-white/10"
        aria-label={tr("User menu", "Menú de usuario")}
        aria-expanded={open}
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-claret-400 text-sm font-bold text-wine-950">{initials}</span>
        <ChevronDown className="hidden size-4 sm:block" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-60 animate-slide-up overflow-hidden rounded-card border border-line bg-white shadow-menu">
          <div className="border-b border-line-soft px-4 py-3">
            <p className="font-semibold text-ink">{name}</p>
            <p className="text-xs text-muted">{tr(" user", "Usuario")}</p>
          </div>
          <Link to="/app/settings" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink hover:bg-wine-50">
            <UserRound className="size-4 text-muted" /> {tr("Profile & settings", "Perfil y ajustes")}
          </Link>
          <button
            onClick={() => {
              setOpen(false)
              onSignOut()
            }}
            className="flex w-full items-center gap-3 border-t border-line-soft px-4 py-2.5 text-left text-sm text-danger hover:bg-danger-soft"
          >
            <LogOut className="size-4" /> {tr("Sign off", "Cerrar sesión")}
          </button>
        </div>
      )}
    </div>
  )
}

export function PageHeader({ title, subtitle, actions, back }: { title: string; subtitle?: ReactNode; actions?: ReactNode; back?: ReactNode }) {
  return (
    <div className="border-b border-line bg-white">
      <div className="container-ns py-6 md:py-7">
        {back}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[26px] font-semibold text-ink md:text-[30px]">{title}</h1>
            {subtitle && <div className="mt-1 text-[15px] text-muted">{subtitle}</div>}
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </div>
  )
}
