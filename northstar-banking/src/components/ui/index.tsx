/* eslint-disable react-refresh/only-export-components */
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react'
import { createPortal } from 'react-dom'
import { Link, type LinkProps } from 'react-router-dom'
import { AlertCircle, CheckCircle2, ChevronDown, Info, Loader2, TriangleAlert, X } from 'lucide-react'
import { cx, formatMoney } from '../../lib/format'
import { tr } from '../../i18n'

/* ─────────────────────────── Button ─────────────────────────── */

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'inverse' | 'outlineInverse'
type Size = 'sm' | 'md' | 'lg' | 'cta'

const variantCls: Record<Variant, string> = {
  primary: 'bg-claret-600 text-white hover:bg-claret-700 active:bg-claret-700 shadow-sm',
  secondary: 'bg-wine-900 text-white hover:bg-wine-800 active:bg-wine-950',
  outline: 'border border-wine-900/70 bg-white text-wine-900 hover:bg-wine-50 hover:border-wine-900',
  ghost: 'text-wine-800 hover:bg-wine-50',
  danger: 'bg-danger text-white hover:brightness-95',
  inverse: 'bg-white text-wine-900 hover:bg-wine-50',
  outlineInverse: 'border border-white/80 text-white hover:bg-white/10',
}
const sizeCls: Record<Size, string> = {
  sm: 'h-8 px-3.5 text-sm',
  md: 'h-10 px-5 text-[15px]',
  lg: 'h-12 px-7 text-base',
  /** CTA de marketing: 42px de alto, 17px semibold (escala pública). */
  cta: 'h-[42px] px-6 text-body-lg',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string) {
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-pill font-semibold whitespace-nowrap transition-[background,border,box-shadow,filter] duration-150 disabled:opacity-55 disabled:pointer-events-none select-none',
    variantCls[variant],
    sizeCls[size],
    extra,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button ref={ref} className={buttonClass(variant, size, className)} disabled={disabled || loading} {...rest}>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  )
})

export function ButtonLink({ variant = 'primary', size = 'md', className, ...rest }: LinkProps & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...rest} />
}

/* ─────────────────────────── Card ─────────────────────────── */

export function Card({ className, children, as: As = 'div' }: { className?: string; children: ReactNode; as?: 'div' | 'section' | 'article' }) {
  return <As className={cx('rounded-card border border-line-soft bg-white shadow-card', className)}>{children}</As>
}

export function CardHeader({ title, action, subtitle }: { title: ReactNode; subtitle?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line-soft px-5 py-4">
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/* ─────────────────────────── Form fields ─────────────────────────── */

interface FieldWrapProps {
  label: string
  hint?: ReactNode
  error?: string
  id: string
  children: ReactNode
  optional?: boolean
}

function FieldWrap({ label, hint, error, id, children, optional }: FieldWrapProps) {
  return (
    <div>
      <label htmlFor={id} className="label-ns">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(opcional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger" role="alert">
          <AlertCircle className="size-4 shrink-0" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label: string
  hint?: ReactNode
  error?: string
  optional?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, optional, prefix, suffix, id, className, ...rest },
  ref,
) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <FieldWrap label={label} hint={hint} error={error} id={fid} optional={optional}>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted">{prefix}</span>}
        <input
          ref={ref}
          id={fid}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fid}-err` : hint ? `${fid}-hint` : undefined}
          className={cx('field-ns', prefix ? 'pl-8' : '', suffix ? 'pr-16' : '', className)}
          {...rest}
        />
        {suffix && <span className="absolute inset-y-0 right-2 flex items-center">{suffix}</span>}
      </div>
    </FieldWrap>
  )
})

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  hint?: ReactNode
  error?: string
  children: ReactNode
}

export function Select({ label, hint, error, id, className, children, ...rest }: SelectProps) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <FieldWrap label={label} hint={hint} error={error} id={fid}>
      <div className="relative">
        <select
          id={fid}
          aria-invalid={error ? true : undefined}
          className={cx('field-ns appearance-none pr-10', className)}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
      </div>
    </FieldWrap>
  )
}

/* ─────────────────────────── Toggle ─────────────────────────── */

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-6 py-3.5">
      <div className="min-w-0">
        <label htmlFor={id} className="cursor-pointer text-[15px] font-semibold text-ink">
          {label}
        </label>
        {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cx(
          'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-claret-600' : 'bg-line',
        )}
      >
        <span
          className={cx(
            'inline-block size-5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  )
}

/* ─────────────────────────── Badge ─────────────────────────── */

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'teal'
const toneCls: Record<Tone, string> = {
  neutral: 'bg-line-soft text-ink-soft',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-wine-100 text-wine-800',
  teal: 'bg-claret-100 text-claret-700',
}

export function Badge({ tone = 'neutral', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-xs font-semibold', toneCls[tone], className)}>
      {children}
    </span>
  )
}

/* ─────────────────────────── Alert ─────────────────────────── */

export function Alert({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  children?: ReactNode
  className?: string
}) {
  const map = {
    info: { cls: 'border-wine-700/25 bg-wine-50 text-wine-900', Icon: Info },
    success: { cls: 'border-success/30 bg-success-soft text-success', Icon: CheckCircle2 },
    warning: { cls: 'border-warning/30 bg-warning-soft text-warning', Icon: TriangleAlert },
    danger: { cls: 'border-danger/30 bg-danger-soft text-danger', Icon: AlertCircle },
  }[tone]
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('flex gap-3 rounded-lg border px-4 py-3', map.cls, className)}>
      <map.Icon className="mt-0.5 size-5 shrink-0" />
      <div className="text-sm">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cx(title && 'mt-0.5', 'text-ink-soft')}>{children}</div>}
      </div>
    </div>
  )
}

/* ─────────────────────────── Modal ─────────────────────────── */

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-autofocus], button, input, select')?.focus(), 10)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-fade-in bg-wine-950/55" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          'relative flex max-h-[92vh] w-full animate-slide-up flex-col rounded-t-2xl bg-white shadow-raised sm:rounded-xl',
          size === 'sm' && 'sm:max-w-md',
          size === 'md' && 'sm:max-w-lg',
          size === 'lg' && 'sm:max-w-2xl',
        )}
      >
        <div className="flex items-center justify-between border-b border-line-soft px-6 py-4">
          <h2 id={titleId} className="text-lg font-semibold text-ink">
            {title}
          </h2>
          <button onClick={onClose} className="-mr-2 rounded-full p-2 text-muted hover:bg-line-soft" aria-label={tr('Close', 'Cerrar')}>
            <X className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex flex-col-reverse gap-2 border-t border-line-soft px-6 py-4 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

/* ─────────────────────────── Tooltip ─────────────────────────── */

export function Tooltip({ content, children }: { content: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-[240px] -translate-x-1/2 animate-fade-in rounded-md bg-wine-950 px-3 py-2 text-xs leading-snug font-medium text-white shadow-menu"
        >
          {content}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-wine-950" />
        </span>
      )}
    </span>
  )
}

/* ─────────────────────────── Money ─────────────────────────── */

export function Money({ value, className, signed, colored }: { value: number; className?: string; signed?: boolean; colored?: boolean }) {
  return (
    <span
      className={cx(
        'amount-sensitive tabular-nums',
        colored && value > 0 && 'text-success',
        colored && value < 0 && 'text-ink',
        className,
      )}
    >
      {formatMoney(value, { signed })}
    </span>
  )
}

/* ─────────────────────────── Brand ─────────────────────────── */

export function Logo({ inverse = true, className }: { inverse?: boolean; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <span className={cx('leading-none', inverse ? 'text-white' : 'text-wine-900')}>
        <span className="block text-[16px] font-bold tracking-[0.12em] uppercase sm:text-[19px] sm:tracking-[0.14em]">Wells Fargo</span>
      </span>
    </span>
  )
}

export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cx('animate-spin', className)} aria-label={tr('Loading', 'Cargando')} />
}

export function EmptyState({ icon, title, body, action }: { icon: ReactNode; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-wine-50 text-wine-700">{icon}</div>
      <p className="font-semibold text-ink">{title}</p>
      {body && <p className="mt-1 max-w-sm text-sm text-muted">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
