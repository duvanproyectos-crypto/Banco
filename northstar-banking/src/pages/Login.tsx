import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, UserRound } from 'lucide-react'
import { Button, Logo } from '../components/ui'
import { useBank } from '../context/BankContext'
import { DEMO_USER } from '../data/mock'

export default function Login() {
  const { signIn, isAuthenticated } = useBank()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: string } | null)?.from ?? '/app'

  const [stage, setStage] = useState<null | 'start' | 'load'>(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated && !stage) {
    return <Navigate to={from} replace />
  }

  const enter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (username !== 'delia.ramos' || password !== 'delia1045') {
      setError('Usuario o contraseña incorrectos.')
      return
    }

    setStage('start')

    window.setTimeout(() => setStage('load'), 600)

    window.setTimeout(() => {
      const success = signIn(username, password)

      if (success) {
        navigate(from, { replace: true })
      } else {
        setStage(null)
        setError('No fue posible iniciar sesión.')
      }
    }, 1200)
  }

  const loading = stage !== null

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="bg-wine-900">
        <div className="container-ns flex h-16 items-center justify-between">
          <Link to="/" aria-label="Northstar Banking — inicio">
            <Logo />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-lg">

          {/* Formulario de inicio de sesión */}
          <div className="rounded-card bg-white shadow-raised">
            <div className="border-b border-line-soft px-6 py-5 sm:px-8">
              <h1 className="text-2xl font-semibold text-ink">
                Iniciar sesión
              </h1>

              <p className="mt-1 text-sm text-muted">
                Ingresa tus credenciales para acceder a tu cuenta.
              </p>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8" aria-busy={loading}>

              {/* Información del usuario */}
              <div className="flex items-center gap-4 rounded-card border border-line-soft p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-claret-50 text-claret-600">
                  <UserRound className="size-6" />
                </span>

                <div className="min-w-0">
                  <p className="font-semibold text-ink">
                    {DEMO_USER.firstName} {DEMO_USER.lastName}
                  </p>

                  <p className="text-sm text-muted">
                    Cuenta personal
                  </p>
                </div>
              </div>

              {/* Campos de acceso */}
              <form onSubmit={enter} className="space-y-4">

                <div>
                  <label
                    htmlFor="username"
                    className="mb-1 block text-sm font-semibold text-ink"
                  >
                    Usuario
                  </label>

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ingresa tu usuario"
                    autoComplete="username"
                    required
                    disabled={loading}
                    className="w-full rounded-md border border-line p-3 outline-none focus:border-claret-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1 block text-sm font-semibold text-ink"
                  >
                    Contraseña
                  </label>

                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    className="w-full rounded-md border border-line p-3 outline-none focus:border-claret-600"
                  />
                </div>

                {/* Mensaje de error */}
                {error && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  loading={loading}
                  disabled={loading}
                >
                  Iniciar sesión
                </Button>
              </form>

              {/* Estado de carga */}
              {loading && (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-md bg-wine-50 px-4 py-3 text-sm text-wine-900"
                >
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-claret-400 opacity-70" />
                    <span className="relative inline-flex size-3 rounded-full bg-claret-500" />
                  </span>

                  {stage === 'start'
                    ? 'Preparando la sesión...'
                    : 'Cargando cuentas...'}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
