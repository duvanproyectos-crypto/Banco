import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../../components/app/AppLayout'
import { TransactionsBrowser } from '../../components/app/TransactionsBrowser'
import { tr } from '../../i18n'

export default function Transactions() {
  const [params] = useSearchParams()
  return (
    <>
      <PageHeader title={tr("Activity", "Movimientos")} subtitle={tr("History of simulated transactions across all your accounts.", "Historial de operaciones simuladas de todas tus cuentas.")} />
      <div className="container-ns py-6 md:py-8">
        <TransactionsBrowser initialAccount={params.get('account') ?? undefined} />
      </div>
    </>
  )
}
