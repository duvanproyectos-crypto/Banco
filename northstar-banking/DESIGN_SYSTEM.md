# Northstar Banking — Sistema de diseño

> Demo educativa. Identidad visual **original** (vino / clarete / cobre sobre neutros cálidos).
> La referencia se usó solo para medir **composición, jerarquía y espaciado**; no se
> reutilizan logotipos, colores corporativos, tipografías propietarias, imágenes ni textos.

Todos los tokens viven en `src/index.css` (bloque `@theme` de Tailwind v4) y se consumen
como utilidades (`bg-wine-900`, `text-display`, `shadow-card`, …).

## 1. Color

Paleta cálida propia. Los **neutros** (fondos gris cálido y texto casi negro) se igualaron a los de la referencia porque son genéricos. El **color de marca** es un rojo rubí (`#C92335`, elegido por el usuario) con acento cobre. La identidad sigue siendo propia: nombre, logotipo de estrella y avisos de demo en todas las páginas.

| Token | Valor | Uso |
|---|---|---|
| `wine-950/900/800/700` | `#5E0E18 / #C92335 / #B01E2F / #951A28` | Barra de marca, texto de marca, bandas oscuras |
| `wine-100/50` | `#F8DDE0 / #FDF0F1` | Hover suave, fondos de icono |
| `claret-700/600/500` | `#8F1626 / #A81C2E / #D63A4A` | Acción primaria, enlaces, foco |
| `claret-400` | `#FFE4E6` | Acento claro sobre fondos oscuros |
| `claret-100/50` | `#F9E1E4 / #FDF2F3` | Fondos informativos |
| `copper` / `copper-soft` | `#C2703D / #FBEADF` | Franja bajo la cabecera, detalles |
| `ink / ink-soft / muted` | `#141414 / #3B3331 / #6B6360` | Texto principal / secundario / auxiliar |
| `line / line-soft` | `#DDD7D3 / #EDE8E4` | Bordes y divisores |
| `canvas` | `#F4F0ED` | Fondo cálido del hero y del pie |
| `band` | `#F9F7F6` | Fila de navegación de 1.er nivel |
| `success / warning / danger` (+ `-soft`) | — | Estados |

Contraste (WCAG): blanco sobre `wine-900` (rubí) 5.6:1 · blanco sobre `claret-600` 7.3:1 · `claret-700` sobre blanco 9.1:1 · `claret-400` sobre `wine-900` 4.6:1 · `wine-900` sobre `canvas` 4.9:1 · `muted` sobre `canvas` 5.2:1.

## 2. Tipografía

Pila del sistema: `"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif` (sin fuentes propietarias).

| Token / utilidad | Tamaño / interlineado | Peso | Uso |
|---|---|---|---|
| `text-display` | 56 / 62 px | 400 | Titular del hero (≥ 1400 px); 48 px en 1024–1399; 34 px en tablet/móvil |
| `text-section` | 42 / 54 px | 300 | Títulos de sección centrados; 32 px en móvil |
| `text-lead` | 24 / 32 px | 400 | Entradilla del hero y de banners; títulos de tarjeta (600) |
| `text-body-lg` | 17 / 24.6 px | 400–600 | Texto de botón CTA y cuerpo de marketing |
| `text-[15px]` | 15 px | 400–600 | Navegación y enlaces de ayuda |
| `text-[13px]` | 13 px | 400 | Enlaces utilitarios y legales |

## 3. Espaciado y layout

- Contenedor: `container-ns` → `max-width: var(--container-page)` (1400 px), padding lateral 16 / 24 / 32 px.
- Rejilla de tarjetas: separación 32 px (`gap-8`) en escritorio, 24 px en tablet, 16 px en móvil.
- Ritmo vertical de secciones: 56 px (`py-14`) en escritorio, 40 px en móvil.
- Breakpoints: `sm` 640, `md` 768, `lg` 1024 (navegación de escritorio, hero de 3 columnas; titular 48 px, hero 501 px), **`hd` 1400 (token `--breakpoint-hd`; titular 56 px, hero 554 px)**.

## 4. Forma y elevación

| Token | Valor | Uso |
|---|---|---|
| `rounded-card` | 10 px | Tarjetas, panel de acceso, imágenes de tarjeta (solo esquinas superiores) |
| `rounded-pill` | 999 px | Todos los botones |
| `shadow-card` | `0 1px 4px rgb(6 22 48 / .22)` | Tarjetas de oferta y editoriales (sin borde) |
| `shadow-panel` | `0 0 12px rgb(6 22 48 / .18)` | Panel de acceso del hero |
| `shadow-raised` / `shadow-menu` | — | Hover de tarjeta, menús desplegables, modales |

## 5. Componentes

| Componente | Archivo | Notas |
|---|---|---|
| `Button`, `ButtonLink`, `buttonClass` | `components/ui/index.tsx` | Variantes `primary`, `secondary`, `outline`, `ghost`, `danger`, `inverse`, `outlineInverse`; tamaños `sm` 32, `md` 40, `lg` 48, **`cta` 42 px / 17 px** |
| `Input`, `Select`, `Toggle`, `Badge`, `Alert`, `Modal`, `Tooltip`, `Money` | `components/ui/index.tsx` | Foco visible `claret-500`, errores con `aria-invalid` |
| `Logo`, `DemoBanner` | `components/ui/index.tsx` | Marca ficticia + aviso obligatorio |
| `PublicHeader` (+ `MegaMenu`, `SearchPanel`, `MobileDrawer`) | `components/public/PublicHeader.tsx` | Barra de marca 64–68 px, franja de acento 3 px, nivel 1 y nivel 2; cajón lateral derecho < 1024 px |
| `SignOnPanel` | `components/public/SignOnPanel.tsx` | Acceso **solo con botón de cuenta de prueba** (sin campos de credenciales) |
| `SceneHeader`, `DemoCard`, `PhoneMock` | `components/public/Illustrations.tsx` | Ilustraciones vectoriales propias (sin fotos externas) |
| `PublicFooter` | `components/public/PublicFooter.tsx` | Enlaces legales (2 columnas en móvil), redes genéricas, aviso regulatorio de ejemplo |

## 6. Estados de interacción

- **Hover**: tarjetas `shadow-card → shadow-raised`; botones oscurecen un paso; enlaces subrayan.
- **Focus**: `outline: 2px solid claret-500; offset 2px` global (`:focus-visible`).
- **Active**: pestaña de nivel 1 marcada con borde inferior; botones `active:` un paso más oscuro.
- **Transiciones**: 150–240 ms (`fade-in`, `slide-up`, `slide-in-right`); desactivadas con `prefers-reduced-motion`.

## 7. Comportamiento responsive (1440 / 768 / 390)

| Bloque | 1440 | 768 | 390 |
|---|---|---|---|
| Cabecera | Marca + utilidades + nivel 1 + nivel 2 | Marca + «Iniciar sesión» + «MENÚ» | Igual que 768 |
| Hero | Panel de acceso · titular · cifra | Cifra en banda cálida, titular centrado debajo | Igual, titular 34 px |
| Accesos a productos | En la navegación de nivel 2 | Rejilla 3 × 3 icono + texto | Rejilla 3 × 3 apilada |
| Ofertas | 4 tarjetas | 2 × 2 | Filas compactas icono a la izquierda |
| Banner promocional | Ancho completo, texto a la izquierda | Apilado | Apilado |
| Guía / Comunidad | 3 / 2 columnas | 1 columna | 1 columna |
| App | Banda oscura: teléfono + texto | Apilado | Apilado |
| Ayuda | 3 accesos en línea | 3 en línea | Apilados |
