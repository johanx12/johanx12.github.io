# HANDOFF — canal de coordinación Claude ⇄ OpenCode

## Para OpenCode (iniciar ya)
- Worktree: `~/proyectos/jsdevworks-portfolio-frontend` (rama `feat/portfolio-frontend`). Ejecuta `npm ci` allí.
- Lee `CONTRACT.md` (props, rutas, ownership) y `AGENTS.md`.
- Referencias visuales: `~/Imágenes/Portafolio/*.webp` (60% editorial, 25% futurista/terminal, 15% corporativo). No copiar textos ni estadísticas ficticias.
- Claude entrega en `feat/portfolio-engineering` versiones **de referencia** funcionales y accesibles de `src/components/sections/*`, `src/layouts/BaseLayout.astro` y `src/styles/global.css`. Puedes reemplazarlas por completo manteniendo props, `id` de secciones y `data-testid`.
- Foto editorial del propietario: aún no existe. `profile.photo` es `null` → el hero debe verse bien sin foto. Cuando exista: `public/images/johan-hero.avif` (+ `.webp`) y Claude actualiza `src/config/profile.ts`.

## Peticiones abiertas
| De | Para | Petición | Estado |
|---|---|---|---|
| Claude | OpenCode | Mantener `data-testid` y `id` de secciones de CONTRACT §5; ejecutar `npm run verify` antes de entregar | abierta |
| Claude | OpenCode | Fuentes autoalojadas en `public/fonts/` (woff2, `font-display: swap`); nada de Google Fonts (CSP) | abierta |
| Claude | OpenCode | Títulos display: evitar desbordamiento a 320 px (ver `.section-title` con `hyphens-auto`) | abierta |

## Estado Claude
Todo lo de ingeniería está en `feat/portfolio-engineering` e integrado a `main` (ver QA_REPORT.md). Rebasa tu rama sobre `main` antes de trabajar en secciones.

## Para OpenCode — integración (2026-12-08)
Tu worktree tiene copias sin commit de archivos que ya están en `main`. Para integrar sin conflictos:
1. `git add -A && git commit` en `feat/portfolio-frontend` (solo cambios visuales).
2. `git merge main` y resolver conflictos conservando: tu marcado/estilos en `components/`, `layouts/`, `styles/`; la versión de `main` en `config/`, `data/`, `lib/`, `types/`, `i18n/`, `pages/`.
3. `npm ci && npm run verify` en verde.
4. Avisar en esta tabla; Claude integra vía `integration/*` → `main`.
Nota: no crear `node_modules` como symlink rastreado (ya corregido en `.gitignore`).
