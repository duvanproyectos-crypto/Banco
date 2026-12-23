import type { LucideIcon } from 'lucide-react'
import { cx } from '../../lib/format'
import { tr } from '../../i18n'

/** Cabeceras ilustradas (sin fotografías externas) para tarjetas editoriales. */
export function SceneHeader({
  icons,
  from,
  to,
  className,
}: {
  icons: LucideIcon[]
  from: string
  to: string
  className?: string
}) {
  const [A, B, C] = icons
  return (
    <div className={cx('relative h-44 overflow-hidden sm:h-48', className)} style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} aria-hidden>
      <div className="absolute -top-10 -right-10 size-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 -left-8 size-56 rounded-full bg-white/10" />
      <div className="absolute top-6 left-8 h-2 w-24 rounded-full bg-white/25" />
      <div className="absolute top-11 left-8 h-2 w-14 rounded-full bg-white/20" />
      {A && (
        <div className="absolute right-[38%] bottom-6 flex size-20 rotate-[-6deg] items-center justify-center rounded-2xl bg-white shadow-raised">
          <A className="size-10 text-wine-900" strokeWidth={1.6} />
        </div>
      )}
      {B && (
        <div className="absolute right-[14%] bottom-12 flex size-16 rotate-[8deg] items-center justify-center rounded-2xl bg-copper shadow-raised">
          <B className="size-8 text-wine-950" strokeWidth={1.8} />
        </div>
      )}
      {C && (
        <div className="absolute top-6 right-8 flex size-11 items-center justify-center rounded-full bg-claret-400 shadow-card">
          <C className="size-5 text-wine-950" strokeWidth={2} />
        </div>
      )}
    </div>
  )
}

/** Tarjeta de crédito ficticia en SVG. */
export function DemoCard({ className, tone = 'navy' }: { className?: string; tone?: 'navy' | 'teal' }) {
  const fill = tone === 'navy' ? ['#C92335', '#7F1B28'] : ['#C92335', '#F1AAB3']
  const gid = `card-grad-${tone}`
  return (
    <svg viewBox="0 0 340 214" className={className} role="img" aria-label={tr('Wells Fargo card', 'Tarjeta Wells Fargo')}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={fill[0]} />
          <stop offset="1" stopColor={fill[1]} />
        </linearGradient>
      </defs>
      <rect width="340" height="214" rx="16" fill={`url(#${gid})`} />
      <circle cx="300" cy="20" r="90" fill="#fff" opacity="0.06" />
      <rect x="26" y="74" width="44" height="34" rx="6" fill="#1FA58A" />
      <path d="M26 91h44M48 74v34" stroke="#157A66" strokeWidth="1.5" />
      <text x="26" y="44" fill="#fff" fontFamily="Segoe UI, Arial" fontWeight="700" fontSize="15" letterSpacing="2.5">
        WELLS FARGO BANK
      </text>
      <text x="26" y="150" fill="#fff" fontFamily="Consolas, monospace" fontSize="17" letterSpacing="2" opacity="0.9">
        •••• •••• •••• 0000
      </text>
      <text x="26" y="184" fill="#fff" fontFamily="Segoe UI, Arial" fontSize="11" opacity="0.75">
        {tr('CARD', 'TARJETA')}
      </text>
      <path d="M296 166l5 15h16l-13 9 5 15-13-9-13 9 5-15-13-9h16z" fill="#F1AAB3" />
    </svg>
  )
}

/** Mockup de teléfono con la app ficticia. */
export function PhoneMock({ className }: { className?: string }) {
  return (
    <div className={cx('relative mx-auto w-[220px] rounded-[34px] bg-wine-950 p-2.5 shadow-raised', className)} aria-hidden>
      <div className="flex h-full flex-col overflow-hidden rounded-[26px] bg-canvas">
        <div className="bg-wine-900 px-4 pt-6 pb-4 text-white">
          <p className="text-[10px] tracking-[0.3em] text-claret-400">WELLS FARGO</p>
          <p className="mt-1 text-sm font-semibold">{tr('Good afternoon, Alex', 'Buenas tardes, Alex')}</p>
        </div>
        <div className="space-y-2 p-3">
          {[
            ['Everyday Checking', '$0.00'],
            ['Way Savings', '$0.00'],
          ].map(([n, v]) => (
            <div key={n} className="rounded-lg bg-white p-2.5 shadow-card">
              <p className="text-[9px] text-muted">{n}</p>
              <p className="text-[13px] font-semibold text-ink">{v}</p>
            </div>
          ))}
          <div className="rounded-lg bg-white p-2.5 shadow-card">
            <p className="text-[9px] text-muted">{tr('Spending by category', 'Gasto por categoría')}</p>
            <div className="mt-1.5 flex h-12 items-end gap-1">
              {[2, 2, 2, 2, 2, 2].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-claret-500" style={{ height: `${h}%`, opacity: 0.5 + i * 0.08 }} />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {['#D94553', '#1FA58A', '#7F1B28', '#F1AAB3'].map((c) => (
              <div key={c} className="h-7 rounded-md" style={{ background: c, opacity: 0.85 }} />
            ))}
          </div>
          <div className="space-y-1.5 rounded-lg bg-white p-2.5 shadow-card">
            <p className="text-[9px] text-muted">{tr('Recent activity', 'Movimientos recientes')}</p>
            {[
              ["Café Aurora", "$0.00"],
              [tr("Payroll", "Nómina"), "$0.00"],
              [tr("Central Market", "Mercado Central"), "$0.00"],
            ].map(([n, v]) => (
              <div key={n} className="flex justify-between text-[10px]">
                <span className="text-ink-soft">{n}</span>
                <span className="font-semibold text-ink">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto grid grid-cols-4 border-t border-line bg-white px-3 py-2.5" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i === 0 ? "mx-auto h-1.5 w-6 rounded-full bg-claret-500" : "mx-auto h-1.5 w-6 rounded-full bg-line"} />
          ))}
        </div>
      </div>
    </div>
  )
}
