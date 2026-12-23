import { locale, tr } from '../i18n'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function formatMoney(value: number, opts: { signed?: boolean } = {}) {
  const formatted = usd.format(Math.abs(value))
  if (value < 0) return `−${formatted}`
  if (opts.signed && value > 0) return `+${formatted}`
  return formatted
}

const cache = new Map<string, Intl.DateTimeFormat>()
/** Date formatter for the active language (cached per locale + options). */
export function dateFormatter(opts: Intl.DateTimeFormatOptions) {
  const key = locale() + JSON.stringify(opts)
  let f = cache.get(key)
  if (!f) cache.set(key, (f = new Intl.DateTimeFormat(locale(), opts)))
  return f
}
const dateFmt = () => dateFormatter({ day: '2-digit', month: 'short', year: 'numeric' })
const shortDateFmt = () => dateFormatter({ day: '2-digit', month: 'short' })
const longDateFmt = () => dateFormatter({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

/** Interpreta yyyy-mm-dd como fecha local (evita desfases por zona horaria). */
const parseISO = (iso: string) => (iso.length === 10 ? new Date(`${iso}T12:00:00`) : new Date(iso))

export const formatDate = (iso: string) => dateFmt().format(parseISO(iso))
export const formatShortDate = (iso: string) => shortDateFmt().format(parseISO(iso))
export const formatLongDate = (d: Date) => longDateFmt().format(d)

export function greeting(date = new Date()) {
  const h = date.getHours()
  if (h < 12) return tr('Good morning', 'Buenos días')
  if (h < 19) return tr('Good afternoon', 'Buenas tardes')
  return tr('Good evening', 'Buenas noches')
}

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function toISODate(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function confirmationCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = 'NS-'
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}
