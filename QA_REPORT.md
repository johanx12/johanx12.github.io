# QA REPORT — 2026-12-08 (rama feat/portfolio-engineering)

Todos los resultados son de ejecuciones reales en esta máquina (Node 26, Chromium de Playwright).

| Verificación | Resultado |
|---|---|
| `astro check` (43 archivos) | 0 errores, 0 warnings |
| `tsc --noEmit` (strictest) | 0 errores |
| Unit (vitest) | 26/26 ✅ — validación de datos, safeUrl, visibilidad, i18n completo, sin datos inventados |
| Integración sobre `dist/` | 20/20 ✅ — rutas, hreflang/canonical/OG/JSON-LD/CSP, sin textos ES en EN, privacidad, secretos, robots, sitemap, enlaces |
| E2E Playwright (desktop + Pixel 7) | 40 ✅, 2 omitidas (filtro tecnológico oculto: hoy solo hay un nivel visible) |
| axe WCAG 2.0/2.1/2.2 AA en /es/, /en/, proyecto, 404 | 0 violaciones (tras corregir `label-content-name-mismatch` del selector de idioma) |
| Responsive 320/375/768/1024/1440/1920 | sin scroll horizontal (tras corregir título largo a 320 px) |
| Consola / CSP | 0 errores |
| `npm audit` | 0 vulnerabilidades |
| Build con `BASE_PATH=/jsdevworks-portfolio` | todos los enlaces internos con prefijo correcto |

## Lighthouse 12 (local, servidor tipo GitHub Pages)
| Página | Perf | A11y | Best Pr. | SEO |
|---|---|---|---|---|
| /es/ móvil, con `SITE_URL` público | 100 | 100 | 100 | 100 |
| /es/ y /en/ móvil y desktop, sin `SITE_URL` | 100 | 100 | 100 | 66* |

\* SEO 66 es intencional: `noindex` mientras el sitio no tenga URL pública (`is-crawlable`).

Capturas: `docs/screenshots/es-desktop.png`, `es-mobile.png`.

## No verificado
- Lectores de pantalla reales (NVDA/VoiceOver): solo axe + estructura semántica.
- Lighthouse en el dominio real de GitHub Pages (pendiente de publicación).
- La UI final de OpenCode (rama sin commits aún).
