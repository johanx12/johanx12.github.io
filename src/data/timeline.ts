import type { TimelineEntry } from '../types/content.ts';

/** Dates stay null until the owner confirms them. Never invent graduations or certificates. */
export const timeline: TimelineEntry[] = [
  { id: 'uts', kind: 'education', order: 1, organization: { es: 'Unidades Tecnológicas de Santander (UTS)', en: 'Unidades Tecnológicas de Santander (UTS)' }, start: null, end: null,
    title: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering' },
    description: { es: 'Formación en desarrollo de software, bases de datos, redes y sistemas.', en: 'Training in software development, databases, networking and systems.' } },
  { id: 'sena', kind: 'education', order: 2, organization: { es: 'SENA', en: 'SENA' }, start: null, end: null,
    title: { es: 'Formación complementaria', en: 'Complementary training' },
    description: { es: 'Formación técnica complementaria del Servicio Nacional de Aprendizaje.', en: 'Complementary technical training from Colombia’s National Learning Service.' } },
  { id: 'jsdevworks', kind: 'experience', order: 3, organization: { es: 'J&S DEVWORKS', en: 'J&S DEVWORKS' }, start: null, end: null,
    title: { es: 'Fundador y desarrollador', en: 'Founder & developer' },
    description: { es: 'Marca propia de desarrollo de software, IA y automatización.', en: 'Own brand for software, AI and automation development.' } },
  { id: 'independent', kind: 'experience', order: 4, organization: { es: 'Independiente', en: 'Independent' }, start: null, end: null,
    title: { es: 'Desarrollo independiente', en: 'Independent development' },
    description: { es: 'Proyectos propios full stack, móviles y de inteligencia artificial.', en: 'Own full stack, mobile and artificial intelligence projects.' } },
];
