# CONTRACT — J&S DEVWORKS Portfolio (Claude ⇄ OpenCode)

Fuente de verdad para trabajar en paralelo. Si algo aquí cambia, se anota en `DECISIONS.md`.

## 1. Ramas y worktrees

| Rama | Agente | Worktree |
|---|---|---|
| `main` | integración (solo código validado) | `~/proyectos/jsdevworks-portfolio` |
| `feat/portfolio-engineering` | Claude | `~/proyectos/jsdevworks-portfolio-engineering` |
| `feat/portfolio-frontend` | OpenCode | `~/proyectos/jsdevworks-portfolio-frontend` |
| `integration/*` | Claude (temporal) | — |

Nadie hace commit directo en `main`. Integración: `integration/<fecha>` → pruebas → fast-forward a `main`.

## 2. Propiedad de archivos

| Ruta | Dueño | El otro agente |
|---|---|---|
| `src/config/`, `src/data/`, `src/i18n/`, `src/lib/`, `src/types/` | Claude | solo lectura; pedir cambios en HANDOFF.md |
| `src/components/seo/` | Claude | no tocar |
| `src/pages/` (rutas, `getStaticPaths`, endpoints) | Claude | OpenCode puede cambiar el marcado visual de `404.astro` |
| `tests/`, `docs/`, `.github/`, `scripts/`, `astro.config.ts`, `package.json` | Claude | pedir dependencias en HANDOFF.md |
| `src/components/sections/`, `src/components/ui/`, `src/layouts/`, `src/styles/` | OpenCode | Claude entrega versiones de referencia funcionales; OpenCode puede reemplazarlas libremente respetando las props de §5 |
| `public/images/`, `public/fonts/` | OpenCode | — |
| `public/documents/` (CV) | Claude | — |

## 3. Stack

Astro 7 (static) · TypeScript strictest · Tailwind CSS 4 (`@tailwindcss/vite`, tokens en `src/styles/global.css`) · GSAP 3 · `lucide-static` (SVG de iconos) · Vitest · Playwright + axe.

## 4. Datos (interfaces en `src/types/content.ts`)

- `Localized<T> = { es: T; en: T }` — todo texto visible es bilingüe.
- `Maybe<T> = T | null` — **`null` = pendiente → no se renderiza**. Nunca usar texto de relleno.
- Componentes **no importan `src/data/*` directamente**: usan `src/lib/content.ts`, que ya filtra:
  - `getProfile()`, `getFocusAreas()`, `getServices()` (solo `confirmed`),
  - `getTechnologies()` / `getTechByCategory()` (sin `pending`), `getProjects()` (solo `visibility: 'public'`),
    `getFeaturedProjects()`, `getProject(slug)`, `getTimeline()`, `getProcess()`,
  - `getLinks()` (solo enlaces confirmados y seguros), `getCvUrl(lang)`, `externalLinkAttrs(href)`.
- Niveles tecnológicos: `daily | practical | learning` (+ `pending`, nunca visible). **Prohibido** usar porcentajes o barras de dominio.
- Proyectos: `status` = `in-development | experimental | released | archived`; `visibility` = `public | private | pending-approval`. Solo `public` existe en `dist/`.

## 5. Componentes (props)

Todos los componentes de sección reciben **`{ lang: Lang }`** y obtienen datos desde `@/lib/content`.
Cada sección raíz es `<section id="<SectionId>" aria-labelledby="<id>-title">` con su `<h2 id="<id>-title">`.

| Componente | Props | `id` |
|---|---|---|
| `layouts/BaseLayout.astro` | `{ lang; title?; description?; path; noindex?; image? }` — incluye `<SeoHead>` | — |
| `sections/Navigation.astro` | `{ lang; path }` (path = ruta sin idioma, para el selector) | — |
| `sections/Hero.astro` | `{ lang }` | `home` |
| `sections/Overview.astro` | `{ lang }` | `overview` |
| `sections/About.astro` | `{ lang }` | `about` |
| `sections/Services.astro` | `{ lang }` | `services` |
| `sections/TechStack.astro` | `{ lang }` | `technologies` |
| `sections/Projects.astro` | `{ lang }` | `projects` |
| `ui/ProjectCard.astro` | `{ project: Project; lang }` | — |
| `sections/Experience.astro` | `{ lang }` | `experience` |
| `sections/Process.astro` | `{ lang }` | `process` |
| `sections/Philosophy.astro` | `{ lang }` | `philosophy` |
| `sections/Contact.astro` | `{ lang }` | `contact` |
| `sections/Footer.astro` | `{ lang; path }` | — |
| `ui/Icon.astro` | `{ name: string; size?: number; class?: string }` (lucide, `aria-hidden`) | — |

Atributos `data-testid` usados por los e2e (conservarlos): `nav`, `lang-switch`, `cv-download`, `hero-cta-projects`, `hero-cta-contact`, `project-card`, `tech-item`, `contact-link`, `footer`.

## 6. Traducciones

- `src/i18n/ui.ts`: diccionario `es` (fuente de claves) y `en: Record<UiKey,string>` → si falta una clave, **TypeScript falla**.
- Uso: `const t = useT(lang); t('nav.home')`. Datos: `tr(localized, lang)`.
- URLs: `localePath(lang, 'projects/slug')`, `assetPath('documents/x.pdf')`, `switchLangPath(pathname, to)`, `sectionHref(lang, 'contact')`. **Nunca** escribir `/es/...` a mano (rompe `BASE_PATH` de GitHub Pages).

## 7. Rutas

| Ruta | Descripción |
|---|---|
| `/` | detecta idioma guardado (`localStorage['lang']`) o del navegador → `/es/` o `/en/` (fallback `<a>` sin JS) |
| `/{lang}/` | página única con todas las secciones |
| `/{lang}/projects/{slug}/` | caso de estudio (solo proyectos públicos) |
| `/404.html` | 404 bilingüe |
| `/robots.txt`, `/sitemap-index.xml` | SEO (noindex total mientras `SITE_URL` no esté configurado) |

## 8. Convenciones visuales y de calidad

- Paleta (tokens Tailwind `--color-*` en `global.css`): obsidian `#09090B`, graphite `#18181B`, purple `#7928CA`, violet `#B66AFF`, white `#F5F5F5`, muted `#A1A1AA`.
  - Contraste: `#7928CA` sobre negro **no** alcanza 4.5:1 para texto normal → usar `violet`/`white` para texto, `purple` para fondos/bordes/texto ≥ 24px.
- Animaciones GSAP: importar dinámicamente dentro de `<script>`; respetar `prefers-reduced-motion` (sin animación).
- Imágenes: AVIF/WebP, `width`/`height` siempre, `loading="lazy"` excepto la foto del hero.
- Sin scripts ni fuentes de terceros (CSP `script-src 'self'`). Fuentes autoalojadas en `public/fonts/` con `font-display: swap`.
- Foco visible en todo elemento interactivo; navegable con teclado; responsive 320–1920 px sin scroll horizontal.
- No copiar textos ni estadísticas de las referencias. Nada de contadores ficticios.
