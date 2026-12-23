import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronRight, Globe, Lock, MapPin, Menu, Search, X } from 'lucide-react'
import { Logo, buttonClass } from '../ui'
import { getProducts, getTier1, type Product } from '../../data/site'
import { cx } from '../../lib/format'
import { useToast } from '../../context/ToastContext'
import { tr, useLang } from '../../i18n'

export function PublicHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const location = useLocation()
  const navRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)
  const toast = useToast()
  const { lang, setLang } = useLang()

  // Cerrar menús al navegar
  useEffect(() => {
    setOpenMenu(null)
    setDrawer(false)
    setSearch(false)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setSearch(false)
        setDrawer(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
  }, [drawer])

  const activeProduct = getProducts().find((p) => p.slug === openMenu)

  const hoverOpen = (slug: string) => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpenMenu(slug), 140)
  }
  const hoverClose = () => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 220)
  } 

  return (
    <header className="relative z-40">
      {/* ── Barra de marca ── */}
    <div className="border-b-[4px] border-[#ffb300] bg-wine-900">
        <div className="container-ns flex h-16 items-center justify-between gap-4 lg:h-[68px]">
          <Link to="/" aria-label={tr('Wells Fargo — home', 'Wells Fargo — inicio')} className="rounded-md">
            <Logo />
          </Link>

          <div className="flex items-center gap-1 lg:gap-2">
            <nav aria-label={tr('Utilities', 'Utilidades')} className="hidden items-center gap-1 lg:flex">
              <button
                onClick={() => toast({ title: tr('Simulated locator', 'Localizador simulado'), body: tr('Use "Find a location" at the bottom of the page.', 'Usa "Buscar una oficina" al final de la página.') })}
                className="rounded px-3 py-2 text-[13px] font-semibold text-white/90 hover:text-white hover:underline"
              >
                {tr('ATMs/Locations', 'Cajeros/Oficinas')}
              </button>
              <Link to="/products/financial-guidance" className="rounded px-3 py-2 text-[13px] font-semibold text-white/90 hover:text-white hover:underline">
                {tr('Help', 'Ayuda')}
              </Link>
              <button
                onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                lang={lang === 'en' ? 'es' : 'en'}
                aria-label={lang === 'en' ? 'Ver en español' : 'View in English'}
                className="rounded px-3 py-2 text-[13px] font-semibold text-white/90 hover:text-white hover:underline"
              >
                {lang === 'en' ? 'Español' : 'English'}
              </button>
            </nav>
            <button
              onClick={() => setSearch((s) => !s)}
              className="hidden rounded-full p-2.5 text-white hover:bg-white/10 lg:inline-flex"
              aria-label={tr('Search', 'Buscar')}
              aria-expanded={search}
            >
              <Search className="size-5" />
            </button>
            <Link to="/login" className={buttonClass('inverse', 'md', 'ml-1 h-9 px-4 text-sm sm:px-5 lg:ml-2')}>
              <Lock className="hidden size-3.5 sm:block" />
              <span className="sm:hidden">{tr('Sign On', 'Entrar')}</span>
              <span className="hidden sm:inline">{tr('Sign On', 'Iniciar sesión')}</span>
            </Link>
            <button
              className="ml-1 flex flex-col items-center rounded-md px-2 py-1 text-white hover:bg-white/10 lg:hidden"
              onClick={() => setDrawer(true)}
              aria-label={tr('Open menu', 'Abrir menú')}
              aria-expanded={drawer}
            >
              <Menu className="size-6" />
              <span className="text-[10px] font-bold tracking-wider">{tr('MENU', 'MENÚ')}</span>
            </button>
          </div>
        </div>
      </div>
      {/* ── Buscador ── */}
      {search && <SearchPanel onClose={() => setSearch(false)} />}

      {/* ── Navegación escritorio ── */}
      <div ref={navRef} className="hidden border-b border-line bg-white lg:block" onMouseLeave={hoverClose}>
        <div className="container-ns">
          <nav aria-label={tr('Segments', 'Segmentos')} className="flex gap-1 border-b border-line-soft">
            {getTier1().map((t) => (
              <NavLink
                key={t.label}
                to={t.active ? '/' : `/products/${t.slug}`}
                end
                className={({ isActive }) =>
                  cx(
                    'relative px-3 py-3.5 text-[14px] font-semibold transition-colors',
                    isActive || (t.active && location.pathname === '/')
                      ? 'text-wine-900 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-claret-500'
                      : 'text-ink-soft hover:text-wine-900',
                  )
                }
              >
                {t.label}
              </NavLink>
            ))}
          </nav>
          <nav aria-label={tr('Products', 'Productos')} className="flex flex-wrap">
            {getProducts().map((p) => (
              <button
                key={p.slug}
                onMouseEnter={() => hoverOpen(p.slug)}
                onClick={() => setOpenMenu((o) => (o === p.slug ? null : p.slug))}
                aria-expanded={openMenu === p.slug}
                aria-haspopup="true"
                className={cx(
                  'relative flex items-center gap-1 px-3 py-3 text-[13.5px] transition-colors',
                  openMenu === p.slug ? 'font-semibold text-wine-900' : 'text-ink-soft hover:text-wine-900',
                )}
              >
                {p.label}
                <ChevronDown className={cx('size-3.5 transition-transform', openMenu === p.slug && 'rotate-180')} />
                {openMenu === p.slug && <span className="absolute inset-x-3 bottom-0 h-[2px] bg-wine-900" />}
              </button>
            ))}
          </nav>
        </div>

        {activeProduct && (
          <MegaMenu
            product={activeProduct}
            onEnter={() => window.clearTimeout(hoverTimer.current)}
            onClose={() => setOpenMenu(null)}
          />
        )}
      </div>

      {/* ── Drawer móvil ── */}
      {drawer && <MobileDrawer onClose={() => setDrawer(false)} />}
    </header>
  )
}

function MegaMenu({ product, onEnter, onClose }: { product: Product; onEnter: () => void; onClose: () => void }) {
  const Icon = product.icon
  return (
    <div
      onMouseEnter={onEnter}
      className="absolute inset-x-0 top-full animate-fade-in border-t border-line bg-white shadow-menu"
      role="region"
      aria-label={tr(`${product.label} menu`, `Menú de ${product.label}`)}
    >
      <div className="container-ns grid grid-cols-12 gap-8 py-8">
        <div className="col-span-3 border-r border-line-soft pr-6">
          <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-claret-50 text-claret-600">
            <Icon className="size-6" />
          </div>
          <p className="text-xl font-semibold text-wine-900">{product.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{product.tagline}</p>
          <Link to={`/products/${product.slug}`} onClick={onClose} className="mt-4 inline-flex items-center gap-1 text-sm link-ns">
            {tr('See all', 'Ver todo')} <ChevronRight className="size-4" />
          </Link>
        </div>
        <div className="col-span-6 grid grid-cols-3 gap-6">
          {product.columns.map((c) => (
            <div key={c.heading}>
              <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">{c.heading}</p>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <Link to={`/products/${product.slug}`} onClick={onClose} className="text-[14px] text-wine-800 hover:text-claret-700 hover:underline">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="col-span-3">
          <div className="h-full rounded-card bg-gradient-to-br from-wine-900 to-wine-700 p-5 text-white">
            <p className="text-xs font-bold tracking-wider text-claret-400 uppercase">{tr('Featured', 'Destacado')}</p>
            <p className="mt-2 text-lg font-semibold">{product.promo.title}</p>
            <p className="mt-1.5 text-sm text-white/80">{product.promo.body}</p>
            <Link to={`/products/${product.slug}`} onClick={onClose} className={buttonClass('inverse', 'sm', 'mt-4')}>
              {product.promo.cta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const results = q.trim()
    ? getProducts().filter((p) =>
        [p.label, p.title, p.tagline, ...p.columns.flatMap((c) => c.links)].join(' ').toLowerCase().includes(q.toLowerCase()),
      )
    : getProducts().slice(0, 5)
  return (
    <div className="absolute inset-x-0 z-50 animate-fade-in border-b border-line bg-white shadow-menu">
      <div className="container-ns py-6">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (results[0]) navigate(`/products/${results[0].slug}`)
          }}
          className="flex items-center gap-3"
        >
          <Search className="size-5 text-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tr('What are you looking for? e.g. savings, card, mortgage', '¿Qué estás buscando? Ej.: ahorro, tarjeta, hipoteca')}
            className="h-12 flex-1 border-b-2 border-wine-900 bg-transparent text-lg outline-none placeholder:text-muted/70"
            aria-label={tr('Search Wells Fargo', 'Buscar en Wells Fargo')}
          />
          <button type="button" onClick={onClose} className="rounded-full p-2 text-muted hover:bg-line-soft" aria-label={tr('Close search', 'Cerrar búsqueda')}>
            <X className="size-5" />
          </button>
        </form>
        <p className="mt-4 text-xs font-bold tracking-wider text-muted uppercase">{q ? tr('Results', 'Resultados') : tr('Popular searches', 'Búsquedas populares')}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {results.length ? (
            results.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-pill border border-line px-3.5 py-1.5 text-sm text-wine-800 hover:border-wine-800">
                  <p.icon className="size-4" /> {p.label}
                </Link>
              </li>
            ))
          ) : (
            <li className="text-sm text-muted">{tr('No results for', 'Sin resultados para')} “{q}”.</li>
          )}
        </ul>
      </div>
    </div>
  )
}

function LanguageItem() {
  const { lang, setLang } = useLang()
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
      lang={lang === 'en' ? 'es' : 'en'}
      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[15px] text-wine-900"
    >
      <Globe className="size-4 text-claret-600" /> {lang === 'en' ? 'Ver en español' : 'View in English'}
    </button>
  )
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 animate-fade-in bg-wine-950/55" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" aria-label={tr('Main menu', 'Menú principal')} className="absolute inset-y-0 right-0 flex w-[88%] max-w-[420px] animate-slide-in-right flex-col bg-white shadow-raised">
        <div className="flex h-16 items-center justify-between bg-wine-900 px-4">
          <Logo />
          <button onClick={onClose} className="rounded-full p-2 text-white hover:bg-white/10" aria-label={tr('Close menu', 'Cerrar menú')}>
            <X className="size-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-line p-4">
            <Link to="/login" className={buttonClass('primary', 'lg', 'w-full')}>
              <Lock className="size-4" /> {tr('Sign On', 'Iniciar sesión')}
            </Link>
          </div>
          <p className="px-4 pt-4 pb-2 text-xs font-bold tracking-wider text-muted uppercase">Personal</p>
          <ul>
            {getProducts().map((p) => (
              <li key={p.slug} className="border-b border-line-soft">
                <button
                  onClick={() => setExpanded((e) => (e === p.slug ? null : p.slug))}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-[15px] font-semibold text-wine-900"
                  aria-expanded={expanded === p.slug}
                >
                  <span className="flex items-center gap-3">
                    <p.icon className="size-5 text-claret-600" /> {p.label}
                  </span>
                  <ChevronDown className={cx('size-4 text-muted transition-transform', expanded === p.slug && 'rotate-180')} />
                </button>
                {expanded === p.slug && (
                  <ul className="animate-fade-in bg-canvas px-4 py-2">
                    <li>
                      <Link to={`/products/${p.slug}`} className="block py-2 pl-8 text-sm font-semibold text-claret-700">
                        {tr('See all in', 'Ver todo en')} {p.label}
                      </Link>
                    </li>
                    {p.columns.flatMap((c) => c.links).map((l) => (
                      <li key={l}>
                        <Link to={`/products/${p.slug}`} className="block py-2 pl-8 text-sm text-ink-soft">
                          {l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p className="px-4 pt-5 pb-2 text-xs font-bold tracking-wider text-muted uppercase">{tr('More', 'Más')}</p>
          <ul className="pb-6">
            {getTier1().slice(1).map((t) => (
              <li key={t.slug}>
                <Link to={`/products/${t.slug}`} className="flex items-center justify-between px-4 py-3 text-[15px] text-wine-900">
                  {t.label} <ChevronRight className="size-4 text-muted" />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/#help" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-[15px] text-wine-900">
                <MapPin className="size-4 text-claret-600" /> {tr('ATMs and locations', 'Cajeros y oficinas')}
              </Link>
            </li>
            <li>
              <LanguageItem />
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
