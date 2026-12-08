import type { Project } from '../types/content.ts';

/**
 * Add projects here. Only visibility:'public' reaches the build.
 * Confidential projects must NEVER be written in this file (git history is public):
 * keep drafts in src/data/private/ (git-ignored). Template: docs/CONTENT.md.
 */
export const projects: Project[] = [
  {
    slug: 'jsdevworks-portfolio',
    name: 'J&S DEVWORKS Portfolio',
    description: {
      es: 'Este portafolio: sitio estático bilingüe con datos tipados, SEO y pruebas automatizadas.',
      en: 'This portfolio: a bilingual static site with typed data, SEO and automated tests.',
    },
    problem: {
      es: 'Presentar el trabajo profesional sin depender de servidores de pago ni exponer proyectos confidenciales.',
      en: 'Presenting professional work without paid servers and without exposing confidential projects.',
    },
    solution: {
      es: 'Astro estático en GitHub Pages, una única fuente de datos y un filtro de visibilidad verificado por pruebas.',
      en: 'Static Astro on GitHub Pages, a single data source and a visibility filter verified by tests.',
    },
    technologies: ['astro', 'typescript', 'tailwind', 'git'],
    status: 'in-development',
    image: null,
    gallery: [],
    repository: 'https://github.com/johanx12/johanx12.github.io',
    demo: 'https://johanx12.github.io/',

    caseStudy: null,
    date: '2026-12',
    visibility: 'public',
    featured: true,
  },
];
