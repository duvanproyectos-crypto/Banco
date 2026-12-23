import { tr } from '../i18n'

/**
 * Datos 100 % ficticios para la demo educativa de Northstar Banking.
 * Ningún número, nombre o saldo corresponde a personas o cuentas reales.
 */

export type AccountType = 'checking' | 'savings' | 'credit'

export interface Account {
  id: string
  name: string
  type: AccountType
  mask: string
  balance: number
  available: number
  /** Solo crédito */
  limit?: number
  apy?: number
  openedOn: string
  routing: string
}

export type TxStatus = 'posted' | 'pending' | 'declined'

export interface Transaction {
  id: string
  accountId: string
  date: string // ISO yyyy-mm-dd
  description: string
  category: Category
  amount: number // negativo = cargo
  status: TxStatus
}

export const CATEGORIES = [
  'Supermercado',
  'Restaurantes',
  'Transporte',
  'Hogar',
  'Servicios',
  'Compras',
  'Ocio',
  'Salud',
  'Viajes',
  'Nómina',
  'Transferencia',
  'Intereses',
  'Pago de tarjeta',
] as const
export type Category = (typeof CATEGORIES)[number]

export const DEMO_USER = {
  firstName: 'Delia Elizabeth',
  lastName: 'Ramos',
  username: 'delia.ramos',
  email: 'delia.ramos@demobank.test',
  phone: '+1 (555) 010-2040',
  address: '1200 Avenue, Suite 4, Springfield, ST 00000',
  memberSince: '2019-04-12',
}

export const DEMO_USERNAME = 'delia.ramos'
export const DEMO_PASSWORD = 'delia1045'

/** Identificador de la cuenta de prueba. No existe ninguna contraseña en la demo. */

export const INITIAL_ACCOUNTS: Account[] = [
{
  id: 'chk-everyday',
  name: 'Everyday Checking',
  type: 'checking',
  mask: '4821',
  balance: 1924219,
  available: 1924219,
  openedOn: '2019-04-12',
  routing: '000000000',
},
  {
    id: 'chk-premier',
    name: 'Premier Checking',
    type: 'checking',
    mask: '7310',
    balance: 0,
    available: 0,
    openedOn: '2021-09-03',
    routing: '000000000',
  },
  {
    id: 'sav-way2save',
    name: 'Wells Fargo Way Savings',
    type: 'savings',
    mask: '1196',
    balance: 0,
    available: 0,
    apy: 2.15,
    openedOn: '2019-04-12',
    routing: '000000000',
  },
  {
    id: 'sav-goal',
    name: 'Fondo de emergencia',
    type: 'savings',
    mask: '5583',
    balance: 0,
    available: 0,
    apy: 3.1,
    openedOn: '2023-02-18',
    routing: '000000000',
  },
  {
    id: 'cc-active',
    name: 'Wells Fargo Active Cash Card',
    type: 'credit',
    mask: '9047',
    balance: 0,
    available: 0,
    limit: 0,
    openedOn: '2020-11-22',
    routing: '—',
  },
]

export const EXTERNAL_PAYEES = [
  { id: 'ext-jordan', name: 'Jordan Lee', bank: 'Credit Union', mask: '3321' },
  { id: 'ext-sam', name: 'Sam Patel', bank: 'Sample Savings Bank', mask: '8870' },
  { id: 'ext-landlord', name: 'Maple Rentals LLC', bank: 'Test Trust Co.', mask: '1044' },
]

/** Demo sin datos de dinero: cuentas en cero y sin movimientos. */
export const ZERO_DEMO: boolean = true

/* ──────────── Generador determinista de movimientos ──────────── */

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const MERCHANTS: Array<{ d: string; c: Category; min: number; max: number }> = [
  { d: 'Green Valley Market', c: 'Supermercado', min: 18, max: 165 },
  { d: 'FreshCart Grocery', c: 'Supermercado', min: 22, max: 140 },
  { d: 'Corner Bistro', c: 'Restaurantes', min: 12, max: 78 },
  { d: 'Blue Bean Coffee', c: 'Restaurantes', min: 4, max: 16 },
  { d: 'Metro Transit Pass', c: 'Transporte', min: 2.75, max: 45 },
  { d: 'QuickFuel Station', c: 'Transporte', min: 30, max: 72 },
  { d: 'RideNow Trip', c: 'Transporte', min: 9, max: 38 },
  { d: 'HomeGoods Depot', c: 'Hogar', min: 15, max: 220 },
  { d: 'City Power & Light', c: 'Servicios', min: 68, max: 142 },
  { d: 'StreamBox Subscription', c: 'Servicios', min: 11.99, max: 15.99 },
  { d: 'Mobile One Wireless', c: 'Servicios', min: 55, max: 85 },
  { d: 'Northside Outfitters', c: 'Compras', min: 25, max: 190 },
  { d: 'Online Marketplace', c: 'Compras', min: 9, max: 260 },
  { d: 'Cinema Ten', c: 'Ocio', min: 14, max: 48 },
  { d: 'Riverside Pharmacy', c: 'Salud', min: 8, max: 64 },
  { d: 'SkyHigh Airlines', c: 'Viajes', min: 180, max: 540 },
  { d: 'Harbor Hotel', c: 'Viajes', min: 140, max: 420 },
]

function daysAgo(n: number) {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() - n)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function round2(n: number) {
  return Math.round(n * 100) / 100
}

export function generateTransactions(): Transaction[] {
  // Demo en ceros: sin movimientos ni datos de dinero.
  if (ZERO_DEMO) return []
  const rand = mulberry32(20261201)
  const txs: Transaction[] = []
  let id = 1
  const push = (t: Omit<Transaction, 'id'>) => txs.push({ ...t, id: `tx-${String(id++).padStart(4, '0')}` })

  for (let day = 0; day < 120; day++) {
    // Nómina quincenal
    if (day % 14 === 3) {
      push({ accountId: 'chk-everyday', date: daysAgo(day), description: 'Nómina — Acme Demo Corp', category: 'Nómina', amount: 2875.4, status: 'posted' })
    }
    // Intereses mensuales
    if (day % 30 === 1) {
      push({ accountId: 'sav-way2save', date: daysAgo(day), description: 'Intereses abonados', category: 'Intereses', amount: round2(30 + rand() * 6), status: 'posted' })
      push({ accountId: 'sav-goal', date: daysAgo(day), description: 'Intereses abonados', category: 'Intereses', amount: round2(14 + rand() * 4), status: 'posted' })
    }
    // Alquiler mensual
    if (day % 30 === 5) {
      push({ accountId: 'chk-premier', date: daysAgo(day), description: 'Maple Rentals — Alquiler', category: 'Hogar', amount: -1650, status: 'posted' })
    }
    // Pago de tarjeta
    if (day % 30 === 10) {
      const amt = round2(600 + rand() * 500)
      push({ accountId: 'chk-everyday', date: daysAgo(day), description: 'Pago tarjeta Active Cash …9047', category: 'Pago de tarjeta', amount: -amt, status: 'posted' })
      push({ accountId: 'cc-active', date: daysAgo(day), description: 'Pago recibido — Gracias', category: 'Pago de tarjeta', amount: amt, status: 'posted' })
    }
    // Ahorro automático
    if (day % 30 === 4) {
      push({ accountId: 'chk-everyday', date: daysAgo(day), description: 'Transferencia a Way Savings …1196', category: 'Transferencia', amount: -250, status: 'posted' })
      push({ accountId: 'sav-way2save', date: daysAgo(day), description: 'Transferencia desde Everyday …4821', category: 'Transferencia', amount: 250, status: 'posted' })
    }
    // Compras diarias
    const n = Math.floor(rand() * 3) + (day < 3 ? 1 : 0)
    for (let i = 0; i < n; i++) {
      const m = MERCHANTS[Math.floor(rand() * MERCHANTS.length)]
      if (m.c === 'Viajes' && rand() > 0.25) continue
      const amount = -round2(m.min + rand() * (m.max - m.min))
      const accountId = rand() > 0.45 ? 'cc-active' : rand() > 0.25 ? 'chk-everyday' : 'chk-premier'
      let status: TxStatus = 'posted'
      if (day <= 2) status = 'pending'
      else if (rand() < 0.015) status = 'declined'
      push({ accountId, date: daysAgo(day), description: m.d, category: m.c, amount, status })
    }
  }
  return txs.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1))
}

export const accountTypeLabel = (t: AccountType) =>
  ({
    checking: tr('Checking account', 'Cuenta corriente'),
    savings: tr('Savings account', 'Cuenta de ahorro'),
    credit: tr('Credit card', 'Tarjeta de crédito'),
  })[t]

export const statusLabel = (s: TxStatus) =>
  ({
    posted: tr('Posted', 'Contabilizado'),
    pending: tr('Pending', 'Pendiente'),
    declined: tr('Declined', 'Rechazado'),
  })[s]
