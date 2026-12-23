import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { cx } from '../lib/format'
import { tr } from '../i18n'

type ToastTone = 'success' | 'info' | 'warning'
interface Toast {
  id: number
  title: string
  body?: string
  tone: ToastTone
}

const ToastContext = createContext<(t: Omit<Toast, 'id' | 'tone'> & { tone?: ToastTone }) => void>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = (id: number) => setToasts((ts) => ts.filter((t) => t.id !== id))

  const push = useCallback((t: Omit<Toast, 'id' | 'tone'> & { tone?: ToastTone }) => {
    const id = Date.now() + Math.random()
    setToasts((ts) => [...ts.slice(-2), { tone: 'info', ...t, id }])
    window.setTimeout(() => dismiss(id), 4500)
  }, [])

  const icon = { success: CheckCircle2, info: Info, warning: TriangleAlert }

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex flex-col items-center gap-2 px-4 md:items-end md:pr-6 lg:bottom-6"
      >
        {toasts.map((t) => {
          const Icon = icon[t.tone]
          return (
            <div
              key={t.id}
              role="status"
              className="pointer-events-auto flex w-full max-w-sm animate-slide-up items-start gap-3 rounded-lg border border-line bg-white p-4 shadow-raised"
            >
              <Icon
                className={cx(
                  'mt-0.5 size-5 shrink-0',
                  t.tone === 'success' && 'text-success',
                  t.tone === 'info' && 'text-wine-700',
                  t.tone === 'warning' && 'text-warning',
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{t.title}</p>
                {t.body && <p className="mt-0.5 text-sm text-muted">{t.body}</p>}
              </div>
              <button onClick={() => dismiss(t.id)} className="rounded p-0.5 text-muted hover:bg-line-soft" aria-label={tr('Dismiss notification', 'Cerrar aviso')}>
                <X className="size-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastContext)
