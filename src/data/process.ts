import type { ProcessStep } from '../types/content.ts';

export const processSteps: ProcessStep[] = [
  { id: 'discover', order: 1, icon: 'search', title: { es: 'Descubrir', en: 'Discover' }, description: { es: 'Entender el problema, los usuarios y los requisitos.', en: 'Understand the problem, users and requirements.' } },
  { id: 'design', order: 2, icon: 'pen-tool', title: { es: 'Diseñar', en: 'Design' }, description: { es: 'Definir arquitectura, datos e interfaz antes de programar.', en: 'Define architecture, data and interface before coding.' } },
  { id: 'develop', order: 3, icon: 'code-xml', title: { es: 'Desarrollar', en: 'Develop' }, description: { es: 'Construir en iteraciones cortas con código limpio y tipado.', en: 'Build in short iterations with clean, typed code.' } },
  { id: 'test', order: 4, icon: 'flask-conical', title: { es: 'Probar', en: 'Test' }, description: { es: 'Validar con pruebas automatizadas, accesibilidad y rendimiento.', en: 'Validate with automated tests, accessibility and performance.' } },
  { id: 'deploy', order: 5, icon: 'rocket', title: { es: 'Desplegar', en: 'Deploy' }, description: { es: 'Publicar de forma reproducible y seguir mejorando.', en: 'Ship reproducibly and keep improving.' } },
];
