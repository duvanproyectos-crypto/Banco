
import { Link } from 'react-router-dom'
import { ShieldCheck, UserRound } from 'lucide-react'
import { Button } from '../ui'
import { useBank } from '../../context/BankContext'
import { greeting } from '../../lib/format'
import { DEMO_USER } from '../../data/mock'
import { tr } from '../../i18n'

export function SignOnPanel() {
  const { isAuthenticated } = useBank()

  return (
    <div className="w-full overflow-hidden rounded-card bg-white shadow-panel">
      <div className="px-6 pt-5 pb-5">
        <p className="text-[22px] font-semibold text-ink">
          {greeting()}
        </p>

        <p className="mt-0.5 text-sm text-muted">
          {tr(
            'Access your online banking account.',
            'Ingresa a tu cuenta de banca en línea.',
          )}
        </p>

        {isAuthenticated && (
          <div className="mt-4 flex items-center gap-3 rounded-md border border-dashed border-claret-500/60 bg-claret-50 px-3 py-2.5">
            <UserRound className="size-5 text-claret-600" />

            <div className="text-sm">
              <p className="font-semibold text-ink">
                {tr('Account holder', 'Titular de la cuenta')}
              </p>

              <p className="text-muted">
                {DEMO_USER.firstName} {DEMO_USER.lastName}
              </p>
            </div>
          </div>
        )}

        <div className="mt-4">
          <Button
            asChild
            className="w-full"
            size="md"
          >
            <Link to={isAuthenticated ? '/app' : '/login'}>
              {isAuthenticated
                ? tr('Go to my accounts', 'Ir a mis cuentas')
                : tr('Sign in', 'Iniciar sesión')}
            </Link>
          </Button>
        </div>
      </div>

      <div className="space-y-1.5 bg-canvas px-6 py-4 text-[13px]">
        <Link
          to="/login"
          className="block text-wine-800 hover:underline"
        >
          {tr('Access with username', 'Acceder con usuario y contraseña')}
        </Link>

        <Link
          to="/products/financial-guidance"
          className="block text-wine-800 hover:underline"
        >
          {tr('How does this work?', '¿Cómo funciona?')}
        </Link>

        <p className="flex items-center gap-1.5 pt-1 text-muted">
          <ShieldCheck className="size-4 text-claret-600" />
          {tr('Security Center', 'Centro de seguridad')}
        </p>
      </div>
    </div>
  )
}
