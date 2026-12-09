# DESIGN SYSTEM — OBSIDIAN PURPLE

Sistema visual del portafolio de **Johan Ortega — Full Stack & AI Developer** (J&S DEVWORKS).
Dirección: **60% editorial / 25% futurista-técnico / 15% corporativo**. Sin plantillas genéricas, sin glassmorphism decorativo, sin neón por defecto.

Propiedad: `src/styles/global.css`, `src/components/ui/`, `src/components/sections/`, `src/layouts/`.
Los datos llegan **solo** por `src/lib/content.ts`; ninguna sección importa `src/data/*`.

---

## 1. Paleta y contraste

| Token | Hex | Uso |
|---|---|---|
| `--color-obsidian` | `#09090B` | fondo base, texto sobre violeta |
| `--color-deep` | `#101014` | paneles, degradados |
| `--color-graphite` | `#18181B` | superficies elevadas |
| `--color-carbon` | `#202024` | bordes/hover de superficie |
| `--color-purple` | `#7928CA` | **solo** fondos, bordes y texto ≥ 24 px |
| `--color-violet` | `#B66AFF` | acento de texto pequeño, iconos, foco |
| `--color-soft` | `#D8B4FE` | chips y etiquetas destacadas |
| `--color-editorial` | `#F5F5F5` | texto principal |
| `--color-muted` | `#A1A1AA` | cuerpo secundario |
| `--color-dim` | `#8B8B95` | metadatos (subido desde `#71717A` por contraste AA) |
| `--color-line` | `rgb(255 255 255 / .1)` | reglas de 1 px |

Reglas:
- Violeta sobre obsidiana ≈ 7.6:1; púrpura sobre obsidiana ≈ 2.8:1 → el púrpura **nunca** se usa como color de texto normal.
- Texto secundario nunca baja de `--color-muted`/`--color-dim`.
- Los degradados radiales púrpura son decorativos (`aria-hidden`), no llevan texto encima.
- Verificado con axe (WCAG 2.2 AA) + auditoría propia de contraste compuesto en `/es/`, `/en/`, detalle y 404.

## 2. Tipografía

Autoalojada en `public/fonts/` (WOFF2, OFL, `font-display: swap`). **Cero requests a Google Fonts.**

| Rol | Fuente | Token | Notas |
|---|---|---|---|
| Display monumental | **Anton** 400 | `--font-display` | H1/H2 de sección, números fantasma, wordmark |
| Texto / UI | **Archivo** variable + itálica | `--font-sans` | cuerpo 380–600, titulares de tarjeta |
| Técnico | **JetBrains Mono** variable + itálica | `--font-mono` | eyebrows, índices, labels, estados, footer |
| Acento manuscrito | **Caveat** variable | `--font-hand` | **solo** una frase por sección (hero, footer) |

Escala editorial (definida en `global.css`):

- `.display-xl` — nombre del hero, `clamp(4.2rem, 15vw, 13.5rem)`, `line-height .8`.
- `.display-lg` / `.display-md` / `.display-sm` — titulares y wordmark.
- `.lede` — entradilla, `clamp(1.05rem, 1.6vw, 1.35rem)`.
- `.body-copy` — 0.95–1rem / 1.7.
- `.mono-label`, `.eyebrow` — 0.5–0.62 rem, tracking 0.16–0.22em, mayúsculas.
- `.hand` — Caveat, rotación leve, nunca para información esencial.

Los micro-labels no bajan de ~8 px efectivos; los que eran menores se subieron (nav, niveles, footer).

## 3. Layout

- `.shell`: ancho máximo `92rem` + padding lateral `clamp(1.15rem, 4vw, 4.5rem)`.
- `.section`: ritmo vertical `--section-y: clamp(5.5rem, 10vw, 10.5rem)`.
- Rejillas: 1 columna < 40–48 rem; 2–5 columnas con `minmax(0, 1fr)` (nunca `1fr` sin `minmax`).
- Breakpoints de facto: 320/375/390/430 (móvil), 768 (tablet), 1024 (nav completa), 1440/1920 (escritorio).
- Sin scroll horizontal en 320–1920 px; `overflow-x: clip` en `body` como red de seguridad.
- Nav fija de `4.75rem`; el hero reserva ese espacio.

## 4. Primitivas visuales

- **Reglas de 1 px** (`--color-line`) como estructura editorial: cabeceras de sección, listas, timeline, proceso.
- **Grid técnico** (`linear-gradient` 1 px) en hero, filosofía y cubiertas generadas.
- **Halo púrpura** (`.halo`) y **grano** (`.grain`) solo como atmósfera, siempre `aria-hidden` y `pointer-events:none`.
- **Ghost type**: números gigantes con `-webkit-text-stroke` (hero, pasos, “30”); decorativos.
- **Outline type**: segunda línea del nombre y “DEVWORKS”; siempre acompañados de texto real accesible.
- **Scanlines** en el panel de identidad del hero (no hay foto: `profile.photo === null`).
- **Chips**: borde 1 px, sin relleno saturado; violeta solo en el chip activo.

## 5. Componentes

| Archivo | Props | id / testid | Notas |
|---|---|---|---|
| `layouts/BaseLayout.astro` | `{lang, title?, description?, path, noindex?, image?}` | — | SEO, preloads, skip link, `html.js`, fallback `noscript` |
| `sections/Navigation.astro` | `{lang, path}` | `data-testid="nav"` | sticky, progreso, spy, menú full-screen con focus trap |
| `sections/Hero.astro` | `{lang}` | `#home`, `cv-download`, `hero-cta-projects`, `hero-cta-contact` | nombre, rol, CTAs, panel de identidad, marquee de disciplinas |
| `sections/Overview.astro` | `{lang}` | `#overview` | 8 áreas reales (`focusAreas`) |
| `sections/About.astro` | `{lang}` | `#about` | perfil + chips UTS/SENA + cita editorial |
| `sections/Services.astro` | `{lang}` | `#services` | solo `confirmed` (7); nunca servicios inventados |
| `sections/TechStack.astro` | `{lang}` | `#technologies`, `tech-item` | filtros por categoría, sin `pending`, sin barras |
| `sections/Projects.astro` | `{lang}` | `#projects`, `project-card` | solo `public`; estado vacío honesto |
| `ui/ProjectCard.astro` | `{project, lang, index?}` | `project-card` | portada generada cuando `image === null`; un solo enlace (título) |
| `sections/Experience.astro` | `{lang}` | `#experience` | `organization[lang]`; fechas `null` ocultas |
| `sections/Process.astro` | `{lang}` | `#process` | 5 pasos desde `getProcess()` |
| `sections/Philosophy.astro` | `{lang}` | `#philosophy` | manifiesto real + marquee “BUILD/TEST/FAIL…” |
| `sections/Contact.astro` | `{lang}` | `#contact`, `contact-link` | solo enlaces confirmados; estado pendiente diseñado |
| `sections/Footer.astro` | `{lang, path}` | `footer` | colofón, mapa, identidad, canales, reloj Bogotá |
| `ui/Icon.astro` | `{name, size?, class?}` | — | `lucide-static` inline, `aria-hidden` |
| `ui/TechIcon.astro` | `{tech, size?, class?}` | — | SVG local de Simple Icons (CC0) |
| `ui/LanguageSwitcher.astro` | `{lang, path, variant?, label?}` | `lang-switch` (solo variante nav) | persistencia en `localStorage['lang']` |
| `ui/SectionHeader.astro` | `{id, index, kicker, title, layout?}` | — | cabecera editorial reutilizable |

Marcado obligatorio: `<section id="…" aria-labelledby="…-title">` con su `<h2 id="…-title">`.
Ids requeridos: `home, overview, about, services, technologies, projects, experience, process, philosophy, contact`.

## 6. Movimiento

- **GSAP** solo en la entrada del hero (opacidad/desplazamiento), importado dinámicamente.
- **Reveals** con `IntersectionObserver`: `[data-reveal]` (+ `.is-in`), `[data-reveal-lines]` para líneas enmascaradas.
- **Stagger sin estilos inline** (CSP): contenedor `[data-stagger]` + reglas `:nth-child(1…9)` que fijan `--reveal-delay`. Nuevos grids deben usar `data-stagger` en el contenedor, no `style="--reveal-delay:…"`.
- **Marquees** CSS puro (hero, filosofía); se detienen con `prefers-reduced-motion`.
- **Hover**: desplazamiento de 2–3 px, cambios de borde/color; nunca animaciones que bloqueen lectura.
- `prefers-reduced-motion: reduce`: sin animaciones, reveals visibles inmediatamente, scroll instantáneo.
- Sin JS: `html.js` no existe → todo el contenido es visible (fallback `noscript`).

## 7. Iconografía e imágenes

- Iconos de interfaz: `lucide-static` (dependencia existente), inline, `stroke="currentColor"`, decorativos por defecto.
- Marcas de tecnología: SVG de **Simple Icons** (CC0) en `src/assets/tech/` (9 marcas verificadas). Sin CDN.
- Imágenes: `public/images/`; AVIF/WebP, `width`/`height`, `loading="lazy"` salvo hero. `og.png` la genera Claude.
- No se usan fotos de stock ni retratos ficticios: el panel “JO” es un recurso generado.

## 8. Accesibilidad

- Skip link primero en el DOM; foco visible global (`outline: 2px solid var(--color-violet)`, offset 3 px).
- Menú móvil: `role="dialog"`, `aria-modal`, foco atrapado, `Esc`, bloqueo de scroll, foco devuelto al botón.
- Selector de idioma: dos enlaces reales (`hreflang`, `lang`), `aria-current` en el activo, persistencia en `localStorage`.
- Nav con `aria-current="location"` actualizado por scroll-spy.
- Objetivos táctiles ≥ 40–44 px en nav, menú, filtros y CTAs; enlaces de footer con padding.
- Contraste AA verificado con axe en ES/EN/detalle/404, escritorio y móvil.
- El texto outline/ghost es decorativo o está duplicado en texto real; nunca es la única fuente de información.
- Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"` y aviso `sr-only`.

## 9. Restricciones de build

- `security.csp: true` (Astro) → **prohibido** `style="…"` en el marcado (los atributos inline se bloquean). Los estilos dinámicos se hacen con clases, `data-*` y variables CSS fijadas desde JS (CSSOM).
- Fuentes e iconos locales; sin scripts de terceros; presupuesto 0.
- Datos faltantes = `null` → se ocultan. No inventar fechas, cifras, clientes, niveles ni enlaces.
