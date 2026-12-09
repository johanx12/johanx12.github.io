# QA REPORT — versión integrada (Claude + OpenCode) — 2026-12-08

Producción: https://johanx12.github.io/ · Repo: johanx12/johanx12.github.io · Deploy final run 48194104117 ✅ (commit 71fe5ae) · CI run 48193454480 ✅

| Verificación | Local (integrada) | Producción |
|---|---|---|
| `astro check` + `tsc` | 0 errores | — |
| Unit (vitest) | 26/26 | — |
| Integración sobre `dist/` | 21/21 | — |
| Playwright desktop + Pixel 7 (nav, ES/EN, CV, 404, axe WCAG 2.2 AA, 320–1920 px, consola/CSP) | 40 ✅ · 2 omitidas* | 40 ✅ · 2 omitidas* |
| `npm audit` | 0 vulnerabilidades | — |
| Escaneo de secretos (dist, src, docs, public) | limpio | — |
| HTTP: /, /es/, /en/, proyecto, CV ES/EN, og.png, favicon, robots, sitemaps | — | 200; ruta inexistente → 404 |
| robots / canonical / indexación | — | `Allow`, sitemap absoluto, `index, follow`, canonical `https://johanx12.github.io/es/` |

\* Filtro tecnológico oculto por diseño mientras haya un solo nivel visible.

## Lighthouse 12 en producción
| | Perf | A11y | BP | SEO | LCP |
|---|---|---|---|---|---|
| móvil ES / EN | 97 / 100 | 100 | 100 | 100 | — |
| escritorio ES / EN | 100 / 100 | 100 | 100 | 100 | — |

## Errores encontrados tras integrar y corregidos
1. CSP bloqueaba 7 atributos `style=""` de OpenCode (retrasos de animación) → `data-vars` aplicadas por CSSOM en `site.ts`.
2. axe `label-content-name-mismatch` en logo de navegación y enlace "SCROLL" del hero.
3. Prueba e2e del selector de idioma adaptada al nuevo componente `LanguageSwitcher` (grupo ES/EN).
4. Las e2e reutilizaban el servidor dev de OpenCode en :4321 → puerto propio 4391.

Capturas de producción: `docs/screenshots/prod-{es,en}-{desktop,mobile}.png`.
No verificado: lectores de pantalla reales.

## Segunda integración
OpenCode publicó 792efc8 (stagger CSP-safe propio, tap targets, reveal) tras la primera integración; integrado vía `integration/final-2`, verify completo en verde, redesplegado. Producción: 0 recursos fallidos, 0 errores de consola.
