/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

/**
 * Minimal i18n for the demo (no extra dependencies).
 * - English is the default; Spanish is optional.
 * - The choice is stored in localStorage.
 * - `tr(en, es)` returns the string for the active language. The router subtree is
 *   keyed by language (see App.tsx), so every page re-renders on change.
 * - Persisted demo data (categories, descriptions) is stored in Spanish as stable
 *   internal keys and translated for display with `localize()`.
 */

export type Lang = 'en' | 'es'
const KEY = 'wells-fargo-lang'

function readStored(): Lang {
  try {
    return localStorage.getItem(KEY) === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

let current: Lang = readStored()
const syncDocument = (l: Lang) => {
  document.documentElement.lang = l
  document.title = 'Wells Fargo'
}
if (typeof document !== 'undefined') syncDocument(current)

export const getLang = () => current
export const tr = (en: string, es: string) => (current === 'es' ? es : en)
export const locale = () => (current === 'es' ? 'es-ES' : 'en-US')

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void } | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState<Lang>(current)
  const setLang = useCallback((l: Lang) => {
    current = l
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* ignore */
    }
    syncDocument(l)
    setState(l)
  }, [])
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

/* ───────────── Display translation of persisted demo data ───────────── */

const EXACT: Record<string, string> = {
  // Categories
  Supermercado: 'Groceries',
  Restaurantes: 'Dining',
  Transporte: 'Transportation',
  Hogar: 'Home',
  Servicios: 'Utilities',
  Compras: 'Shopping',
  Ocio: 'Entertainment',
  Salud: 'Health',
  Viajes: 'Travel',
  Nómina: 'Payroll',
  Transferencia: 'Transfer',
  Intereses: 'Interest',
  'Pago de tarjeta': 'Card payment',
  // Account names / descriptions
  'Fondo de emergencia': 'Emergency Fund',
  'Intereses abonados': 'Interest credited',
  'Nómina — Acme Corp': 'Payroll — Acme Corp',
  'Maple Rentals — Alquiler': 'Maple Rentals — Rent',
  'Pago recibido — Gracias': 'Payment received — Thank you',
}

const PATTERNS: Array<[RegExp, string]> = [
  [/^Pago tarjeta /, 'Card payment '],
  [/^Transferencia a /, 'Transfer to '],
  [/^Transferencia desde /, 'Transfer from '],
  [/^Pago a /, 'Payment to '],
  // [/\(ficticio\)/g, '(fictitious)'],
  // [/\(ficticia\)/g, '(fictitious)'],
]

/** Translates a stored (Spanish) data string for display in the active language. */
export function localize(s: string): string {
  if (current === 'es' || !s) return s
  if (EXACT[s]) return EXACT[s]
  let out = s
  for (const [re, rep] of PATTERNS) out = out.replace(re, rep)
  return out
}
