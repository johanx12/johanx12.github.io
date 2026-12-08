# AGENTS.md

Proyecto: portafolio de **Johan Ortega — Full Stack & AI Developer** (J&S DEVWORKS).

Agentes: **Claude** (arquitectura, datos, i18n, SEO, seguridad, pruebas, CI, docs, CV) y **OpenCode** (UI/UX, componentes visuales, animaciones, estilos, imágenes). Reglas de ownership, props y rutas: `CONTRACT.md`.

## Reglas para todos los agentes
1. Leer `CONTRACT.md`, `PROGRESS.md` y `HANDOFF.md` antes de empezar.
2. Trabajar solo en tu rama/worktree. No tocar archivos del otro agente; pedir cambios en `HANDOFF.md`.
3. **No inventar** experiencia, fechas, certificados, clientes, cifras ni enlaces. Dato faltante = `null` (se oculta).
4. **No escanear ni importar** otros repositorios del propietario: contienen proyectos confidenciales.
5. Sin servicios de pago, sin backend, sin scripts de terceros. Presupuesto: 0.
6. No publicar ni hacer push sin autorización del propietario.
7. Antes de entregar: `npm run verify` en verde.

## Comandos
```bash
npm ci
npm run dev            # http://localhost:4321/es/
npm run typecheck      # astro check + tsc
npm test               # unit (vitest)
npm run build && npm run test:integration
npm run test:e2e       # playwright (construye y sirve dist/)
npm run cv             # regenera public/documents/Johan_Ortega_CV_{ES,EN}.pdf
```
