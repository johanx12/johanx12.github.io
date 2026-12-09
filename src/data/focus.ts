import type { FocusArea } from '../types/content.ts';

export const focusAreas: FocusArea[] = [
  { id: 'fullstack', icon: 'layers', title: { es: 'Desarrollo Full Stack', en: 'Full Stack Development' }, summary: { es: 'Aplicaciones web de extremo a extremo.', en: 'End-to-end web applications.' } },
  { id: 'ai', icon: 'brain-circuit', title: { es: 'Inteligencia artificial', en: 'Artificial intelligence' }, summary: { es: 'Integración de LLM y sistemas multiagente.', en: 'LLM integration and multi-agent systems.' } },
  { id: 'automation', icon: 'workflow', title: { es: 'Automatización', en: 'Automation' }, summary: { es: 'Procesos repetitivos convertidos en software.', en: 'Repetitive processes turned into software.' } },
  { id: 'mobile', icon: 'smartphone', title: { es: 'Aplicaciones móviles', en: 'Mobile apps' }, summary: { es: 'Aplicaciones para Android y multiplataforma.', en: 'Android and cross-platform apps.' } },
  { id: 'architecture', icon: 'boxes', title: { es: 'Arquitectura de software', en: 'Software architecture' }, summary: { es: 'Sistemas modulares y mantenibles.', en: 'Modular, maintainable systems.' } },
  { id: 'databases', icon: 'database', title: { es: 'Bases de datos', en: 'Databases' }, summary: { es: 'Modelado y consultas relacionales.', en: 'Relational modeling and queries.' } },
  { id: 'linux', icon: 'terminal', title: { es: 'Sistemas Linux', en: 'Linux systems' }, summary: { es: 'Entornos, scripts y servidores Linux.', en: 'Linux environments, scripts and servers.' } },
  { id: 'apis', icon: 'plug', title: { es: 'Integración de APIs', en: 'API integration' }, summary: { es: 'Servicios conectados mediante APIs REST.', en: 'Services connected through REST APIs.' } },
];
