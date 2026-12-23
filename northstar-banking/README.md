# Northstar Banking — Demo educativa de banca digital

> **DEMO EDUCATIVA — NO ES UNA INSTITUCIÓN FINANCIERA REAL.**
> Marca ficticia. Todos los datos son simulados. No se conecta a ningún servicio bancario.

Aplicación de banca digital construida con fines educativos. Su composición (barra de marca, navegación en dos niveles con
mega-menús, hero con panel de acceso, tarjetas de oferta, módulos editoriales, “¿Cómo podemos ayudarte?” y footer legal) toma
como referencia la estructura de los portales bancarios de EE. UU., con identidad visual propia (rojo rubí #C92335 /
cobre sobre neutros cálidos), sin logotipos, imágenes ni textos de terceros.

## Ejecutar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + build de producción en dist/
npm run preview    # sirve dist/
```

Acceso de prueba: botón **“Entrar a la demo”** (inicio) o **“Entrar con la cuenta de prueba”** (`/login`).
No existe ningún formulario de usuario/contraseña: no se piden ni se guardan credenciales.

Sistema de diseño (tokens, componentes, responsive): ver [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · Lucide Icons. Estado en Context; datos persistidos en
`localStorage` (sesión en `sessionStorage`).

## Estructura

```
src/
├─ index.css                    # tokens de diseño (@theme): colores, sombras, radios, animaciones
├─ App.tsx                      # rutas
├─ lib/format.ts                # moneda, fechas, utilidades
├─ data/
│  ├─ mock.ts                   # cuentas, usuario, generador determinista de movimientos
│  └─ site.ts                   # productos, menús, tasas ilustrativas
├─ context/
│  ├─ BankContext.tsx           # sesión, cuentas, transferencias, perfil, preferencias
│  └─ ToastContext.tsx          # avisos
├─ components/
│  ├─ ui/index.tsx              # Button, Card, Input, Select, Toggle, Badge, Alert, Modal, Tooltip, Money, Logo, DemoBanner…
│  ├─ public/                   # PublicHeader (mega-menús, búsqueda, drawer), PublicFooter, SignOnPanel, ilustraciones SVG
│  └─ app/                      # AppLayout (+RequireAuth), banking (filas, tabla, gráficos), TransactionsBrowser
└─ pages/
   ├─ public/Home.tsx, ProductPage.tsx
   ├─ Login.tsx, NotFound.tsx
   └─ app/Dashboard, Accounts, AccountDetail, Transactions, Transfers, Settings
```

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Portada pública |
| `/products/:slug` | Páginas de producto (checking, savings, credit-cards, …, business, about) |
| `/login` | Acceso demostrativo |
| `/app` | Resumen (protegido) |
| `/app/accounts`, `/app/accounts/:id` | Cuentas y detalle |
| `/app/transactions` | Movimientos (filtros, búsqueda, orden, paginación, CSV) |
| `/app/transfers` | Transferencias simuladas (3 pasos) |
| `/app/settings` | Perfil, notificaciones, interfaz, sesión |

## Seguridad y alcance

- Identidad 100 % ficticia y aviso educativo visible en todas las pantallas.
- Sin campos de credenciales reales: el acceso usa una cuenta de prueba fija.
- Sin APIs, pagos ni transferencias reales; todo ocurre en el navegador.
- “Restablecer datos de la demo” (Perfil y ajustes) devuelve todo al estado inicial.

## Idioma / Language

La interfaz se muestra en **inglés por defecto**. Puedes cambiar a español con el botón **“Español”** de la cabecera (o “Ver en español” en el menú móvil), o en **Perfil y ajustes → Interfaz → Idioma**. La elección se guarda en `localStorage` (`northstar-lang`).

Implementación: `src/i18n.tsx` (`tr('English', 'Español')`, `useLang()`, `localize()` para los datos simulados guardados).
