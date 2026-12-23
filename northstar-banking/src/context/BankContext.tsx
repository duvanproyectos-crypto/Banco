import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  DEMO_USER,
  DEMO_USERNAME,
  DEMO_PASSWORD,
  EXTERNAL_PAYEES,
  INITIAL_ACCOUNTS,
  generateTransactions,
  type Account,
  type Transaction,
} from '../data/mock'
import { confirmationCode, toISODate } from '../lib/format'
import { localize, useLang } from '../i18n'

/* ─────────────────────────── Tipos ─────────────────────────── */

export interface Transfer {
  id: string
  confirmation: string
  fromId: string
  toId: string
  toLabel: string
  amount: number
  memo: string
  date: string
  frequency: 'once' | 'weekly' | 'monthly'
  createdAt: string
  status: 'completed' | 'scheduled'
}

export interface Preferences {
  hideBalances: boolean
  compact: boolean
  largeText: boolean
  language: 'es' | 'en'
  notifyLowBalance: boolean
  lowBalanceThreshold: number
  notifyLargeTx: boolean
  notifyTransfers: boolean
  notifyStatements: boolean
  channelEmail: boolean
  channelPush: boolean
  channelSms: boolean
}

export interface Profile {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
}

interface PersistedState {
  accounts: Account[]
  extraTx: Transaction[]
  transfers: Transfer[]
  preferences: Preferences
  profile: Profile
}

interface BankContextValue extends PersistedState {
  isAuthenticated: boolean
  /** true si el usuario cerró sesión voluntariamente (para redirigir a la portada) */
  signedOutManually: boolean
  signIn: (username: string, password: string) => boolean
  signOut: () => void
  transactions: Transaction[]
  getAccount: (id: string) => Account | undefined
  makeTransfer: (input: Omit<Transfer, 'id' | 'confirmation' | 'createdAt' | 'status' | 'toLabel'>) => Transfer
  setPreferences: (patch: Partial<Preferences>) => void
  setProfile: (p: Profile) => void
  resetDemo: () => void
}

const DEFAULT_PREFS: Preferences = {
  hideBalances: false,
  compact: false,
  largeText: false,
  language: 'es',
  notifyLowBalance: true,
  lowBalanceThreshold: 100,
  notifyLargeTx: true,
  notifyTransfers: true,
  notifyStatements: false,
  channelEmail: true,
  channelPush: true,
  channelSms: false,
}

const DEFAULT_PROFILE: Profile = {
  firstName: DEMO_USER.firstName,
  lastName: DEMO_USER.lastName,
  email: DEMO_USER.email,
  phone: DEMO_USER.phone,
  address: DEMO_USER.address,
}

const STORAGE_KEY = 'northstar-demo-state-v3-delia'
const SESSION_KEY = 'northstar-demo-session'

function initialState(): PersistedState {
  return {
    accounts: INITIAL_ACCOUNTS.map((a) => ({ ...a })),
    extraTx: [],
    transfers: [],
    preferences: DEFAULT_PREFS,
    profile: DEFAULT_PROFILE,
  }
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState()
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    const base = initialState()
    return {
      accounts: parsed.accounts ?? base.accounts,
      extraTx: parsed.extraTx ?? [],
      transfers: parsed.transfers ?? [],
      preferences: { ...DEFAULT_PREFS, ...parsed.preferences },
      profile: { ...DEFAULT_PROFILE, ...parsed.profile },
    }
  } catch {
    return initialState()
  }
}

const BankContext = createContext<BankContextValue | null>(null)

const BASE_TX = generateTransactions()

export function BankProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState)
  const [isAuthenticated, setAuth] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')
  const [signedOutManually, setSignedOutManually] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // Aplicar preferencias de interfaz al documento
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('ns-hide-balances', state.preferences.hideBalances)
    root.classList.toggle('ns-compact', state.preferences.compact)
    root.classList.toggle('ns-large-text', state.preferences.largeText)
  }, [state.preferences])

const signIn = useCallback((username: string, password: string) => {
  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    return false
  }

  sessionStorage.setItem(SESSION_KEY, '1')
  setSignedOutManually(false)
  setAuth(true)

  return true
}, [])

  const signOut = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY)
    setSignedOutManually(true)
    setAuth(false)
  }, [])

  // Stored data stays in its internal (Spanish) form; names and descriptions are localized for display.
  const { lang } = useLang()
  const accounts = useMemo(
    () => state.accounts.map((a) => ({ ...a, name: localize(a.name) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.accounts, lang],
  )
  const transfers = useMemo(
    () => state.transfers.map((x) => ({ ...x, toLabel: localize(x.toLabel) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.transfers, lang],
  )
  const transactions = useMemo(
    () =>
      [...state.extraTx, ...BASE_TX]
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
        .map((x) => ({ ...x, description: localize(x.description) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.extraTx, lang],
  )

  const getAccount = useCallback((id: string) => accounts.find((a) => a.id === id), [accounts])

  const makeTransfer: BankContextValue['makeTransfer'] = useCallback((input) => {
    const now = new Date()
    const today = toISODate(now)
    const isFuture = input.date > today
    const confirmation = confirmationCode()
    const internalTo = INITIAL_ACCOUNTS.find((a) => a.id === input.toId)
    const ext = EXTERNAL_PAYEES.find((p) => p.id === input.toId)
    const toLabel = internalTo ? `${internalTo.name} …${internalTo.mask}` : ext ? `${ext.name} …${ext.mask}` : input.toId

    const transfer: Transfer = {
      ...input,
      id: `tr-${now.getTime()}`,
      confirmation,
      toLabel,
      createdAt: now.toISOString(),
      status: isFuture ? 'scheduled' : 'completed',
    }

    setState((s) => {
      const from = s.accounts.find((a) => a.id === input.fromId)
      const newTx: Transaction[] = []
      let accounts = s.accounts
      if (!isFuture && from) {
        accounts = s.accounts.map((a) => {
          if (a.id === input.fromId) {
            return { ...a, balance: +(a.balance - input.amount).toFixed(2), available: +(a.available - input.amount).toFixed(2) }
          }
          if (a.id === input.toId) {
            return { ...a, balance: +(a.balance + input.amount).toFixed(2), available: +(a.available + input.amount).toFixed(2) }
          }
          return a
        })
        newTx.push({
          id: `${transfer.id}-out`,
          accountId: input.fromId,
          date: input.date,
          description: `Transferencia a ${toLabel}`,
          category: 'Transferencia',
          amount: -input.amount,
          status: 'pending',
        })
        if (internalTo) {
          newTx.push({
            id: `${transfer.id}-in`,
            accountId: input.toId,
            date: input.date,
            description: `Transferencia desde ${from.name} …${from.mask}`,
            category: input.toId.startsWith('cc-') ? 'Pago de tarjeta' : 'Transferencia',
            amount: input.amount,
            status: 'pending',
          })
        }
      }
      return { ...s, accounts, extraTx: [...newTx, ...s.extraTx], transfers: [transfer, ...s.transfers] }
    })
    return transfer
  }, [])

  const setPreferences = useCallback((patch: Partial<Preferences>) => {
    setState((s) => ({ ...s, preferences: { ...s.preferences, ...patch } }))
  }, [])

  const setProfile = useCallback((profile: Profile) => setState((s) => ({ ...s, profile })), [])

  const resetDemo = useCallback(() => setState(initialState()), [])

  const value: BankContextValue = {
    ...state,
    accounts,
    transfers,
    isAuthenticated,
    signedOutManually,
    signIn,
    signOut,
    transactions,
    getAccount,
    makeTransfer,
    setPreferences,
    setProfile,
    resetDemo,
  }

  return <BankContext.Provider value={value}>{children}</BankContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBank() {
  const ctx = useContext(BankContext)
  if (!ctx) throw new Error('useBank must be used inside <BankProvider>')
  return ctx
}
