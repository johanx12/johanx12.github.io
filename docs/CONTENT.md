# Gestión de contenido

Todo el contenido vive en **una sola fuente**; el sitio, el CV y las pruebas la leen.

| Qué | Archivo |
|---|---|
| Nombre, título, descripción, sobre mí, foto, idiomas, disponibilidad, manifiesto, enlaces, SEO | `src/config/profile.ts` |
| Áreas de especialización | `src/data/focus.ts` |
| Servicios (`confirmed`) | `src/data/services.ts` |
| Tecnologías (`level`) | `src/data/technologies.ts` |
| Proyectos | `src/data/projects.ts` |
| Formación y experiencia | `src/data/timeline.ts` |
| Proceso | `src/data/process.ts` |
| Textos de interfaz | `src/i18n/ui.ts` |

Reglas: `null` = pendiente = oculto. Nunca escribir relleno. `npm test` valida todo (slugs, URLs https/mailto, traducciones, fechas `yyyy-mm`).

## Tareas frecuentes
- **Publicar enlaces**: en `links` cambiar `href: null` por la URL (`https://...`) o el correo (`nombre@dominio.com`).
- **Clasificar tecnologías**: cambiar `'pending'` por `'daily' | 'practical' | 'learning'`. Docker sigue `pending` hasta confirmar.
- **Foto**: guardar `public/images/johan-hero.avif` y poner `photo: { src: 'images/johan-hero.avif', alt: {es,en}, width, height }`.
- **Fechas**: `start: '2022-02'`, `end: null` (= Actualidad). Solo fechas verificables.
- **CV**: tras cualquier cambio, `npm run cv` (regenera ambos PDF y la imagen OG).

## Añadir un proyecto
```ts
{
  slug: 'mi-proyecto', name: 'Mi Proyecto',
  description: { es: '…', en: '…' },
  problem: null, solution: null, caseStudy: null,
  technologies: ['python'],          // ids de technologies.ts
  status: 'experimental',            // in-development | experimental | released | archived
  image: null, gallery: [], repository: null, demo: null, date: '2026-12',
  visibility: 'pending-approval',    // pasa a 'public' solo con aprobación del propietario
  featured: false,
}
```
**Proyectos confidenciales: no escribirlos aquí** (el historial de git es público). Borradores en `src/data/private/` (ignorado por git). La prueba de integración verifica que ningún slug/nombre no público llegue a `dist/`.
