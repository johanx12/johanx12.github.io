import type { Service } from '../types/content.ts';

/** confirmed:false → not rendered until the owner confirms the capability. */
export const services: Service[] = [
  { id: 'fullstack', icon: 'code-xml', confirmed: true, title: { es: 'Desarrollo Full Stack', en: 'Full Stack Development' }, description: { es: 'Frontend, backend y base de datos en un mismo producto coherente.', en: 'Frontend, backend and database in one coherent product.' } },
  { id: 'ai', icon: 'sparkles', confirmed: true, title: { es: 'Integración de inteligencia artificial', en: 'Artificial Intelligence Integration' }, description: { es: 'Modelos de lenguaje integrados mediante APIs en flujos reales.', en: 'Language models integrated through APIs into real workflows.' } },
  { id: 'mobile', icon: 'smartphone', confirmed: true, title: { es: 'Desarrollo móvil', en: 'Mobile Development' }, description: { es: 'Aplicaciones móviles para Android y multiplataforma.', en: 'Mobile applications for Android and cross-platform.' } },
  { id: 'database', icon: 'database', confirmed: true, title: { es: 'Ingeniería de bases de datos', en: 'Database Engineering' }, description: { es: 'Modelado relacional, consultas y mantenimiento de datos.', en: 'Relational modeling, queries and data maintenance.' } },
  { id: 'automation', icon: 'workflow', confirmed: true, title: { es: 'Automatización de software', en: 'Software Automation' }, description: { es: 'Scripts y servicios que eliminan tareas manuales.', en: 'Scripts and services that remove manual work.' } },
  { id: 'api', icon: 'plug', confirmed: true, title: { es: 'Integración de APIs', en: 'API Integration' }, description: { es: 'Conexión de sistemas mediante APIs REST.', en: 'Connecting systems through REST APIs.' } },
  { id: 'uiux', icon: 'pen-tool', confirmed: false, title: { es: 'Implementación UI/UX', en: 'UI/UX Implementation' }, description: { es: 'Interfaces accesibles y responsive a partir de un diseño.', en: 'Accessible, responsive interfaces built from a design.' } },
  { id: 'infra', icon: 'server', confirmed: true, title: { es: 'Infraestructura y Linux', en: 'Infrastructure & Linux' }, description: { es: 'Configuración de entornos y servidores Linux.', en: 'Linux environment and server setup.' } },
];
