# DECISIONS
| # | Decisión | Motivo |
|---|---|---|
| 1 | Datos en módulos TS tipados (no Content Collections/zod) + `validateContent()` que rompe el build | Cero dependencias extra; errores en compilación y en tests |
| 2 | `null` = pendiente → oculto | Requisito: nunca rellenar con datos ficticios |
| 3 | Tecnologías `practical` solo si verificables en este proyecto/entorno (JS, TS, HTML, CSS, Bash, Astro, Tailwind, Git, Linux); resto `pending` | No atribuir conocimientos no confirmados |
| 4 | Servicio "UI/UX Implementation" `confirmed:false` | No figura en las áreas profesionales declaradas |
| 5 | Rutas `/es/` y `/en/` con prefijo; `/` redirige por `localStorage` → idioma del navegador | GitHub Pages no tiene redirecciones de servidor |
| 6 | `noindex` + `robots Disallow` mientras `SITE_URL` no sea https público | Evitar indexar antes de publicar |
| 7 | CSP por `<meta>` con hashes (`security.csp` de Astro) | GitHub Pages no permite cabeceras |
| 8 | CV generado con Playwright desde los mismos datos (HTML → PDF etiquetado) | Una sola fuente; texto seleccionable, ATS |
| 9 | `scripts/serve.ts` en lugar de `astro preview` para e2e | `astro preview` 7 se desacopla en no-TTY y responde 200 a rutas inexistentes; el servidor propio imita GitHub Pages (404 real, base path) |
| 10 | "Lint" = `astro check` (diagnósticos Astro+TS); sin ESLint | Evitar dependencias; TS strictest cubre la mayoría |
| 11 | TypeScript 5.9 (no 7.x) | `@astrojs/check` aún depende del API de TS 5 |
| 12 | Iconos de marca (GitHub/LinkedIn) no existen en lucide → `code-xml`/`briefcase` | Lucide eliminó logos de marcas |
| 13 | Proyecto público inicial: este portafolio | Único proyecto con autorización implícita y sin información confidencial |
