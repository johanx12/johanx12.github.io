import type { Profile, SocialLink, SeoConfig } from '../types/content.ts';

/** Single source of professional data. null = pending → hidden everywhere (site, CV, README). */
export const profile: Profile = {
  name: 'Johan Ortega',
  title: { es: 'Full Stack & AI Developer', en: 'Full Stack & AI Developer' },
  headline: 'I BUILD WHAT I IMAGINE.',
  description: {
    es: 'Construyo software donde la ingeniería se encuentra con la creatividad.',
    en: 'I build software where engineering meets creativity.',
  },
  about: {
    es: [
      'Soy Johan Ortega, desarrollador Full Stack con enfoque en inteligencia artificial, de Colombia. Me formo en Ingeniería de Sistemas en las Unidades Tecnológicas de Santander (UTS) y complemento esa base con formación del SENA.',
      'Me interesa construir software completo: desde la base de datos y las APIs hasta la interfaz, la automatización y la integración de modelos de lenguaje. Disfruto convertir ideas en sistemas que funcionan, cuidando tanto la ingeniería como la experiencia.',
      'Bajo la marca J&S DEVWORKS desarrollo proyectos propios con una regla sencilla: aprender rápido, probar pronto y mejorar en cada iteración.',
    ],
    en: [
      "I'm Johan Ortega, a Full Stack developer from Colombia with a focus on artificial intelligence. I study Systems Engineering at Unidades Tecnológicas de Santander (UTS) and complement that foundation with SENA training.",
      'I like building complete software: from databases and APIs to interfaces, automation and language-model integration. I enjoy turning ideas into working systems, caring about both the engineering and the experience.',
      'Under the J&S DEVWORKS brand I build my own projects with a simple rule: learn fast, test early and improve with every iteration.',
    ],
  },
  photo: null,
  country: { es: 'Colombia', en: 'Colombia' },
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'B1', en: 'B1' } },
  ],
  availability: null,
  brand: { name: 'J&S DEVWORKS', tagline: 'ENGINEERING × ART × TECHNOLOGY' },
  manifesto: {
    lines: ['30 DAYS TO FAIL.', 'THE COUNTDOWN NEVER ENDS.'],
    explanation: {
      es: 'Un manifiesto creativo: cada idea tiene una cuenta regresiva. Construir, probar y fallar rápido para mejorar sin detenerse.',
      en: 'A creative manifesto: every idea has a countdown. Build, test and fail fast to keep improving without stopping.',
    },
  },
};

/** Pending links stay null and are hidden automatically. */
export const links: SocialLink[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/johanx12' },
  { kind: 'linkedin', label: 'LinkedIn', href: null },
  { kind: 'email', label: 'Email', href: null },
  { kind: 'brand', label: 'J&S DEVWORKS', href: null },
];

export const seo: SeoConfig = {
  siteName: 'Johan Ortega — J&S DEVWORKS',
  title: {
    es: 'Johan Ortega — Full Stack & AI Developer',
    en: 'Johan Ortega — Full Stack & AI Developer',
  },
  description: {
    es: 'Portafolio de Johan Ortega, desarrollador Full Stack e IA en Colombia. Construyo software donde la ingeniería se encuentra con la creatividad.',
    en: 'Portfolio of Johan Ortega, Full Stack & AI developer from Colombia. I build software where engineering meets creativity.',
  },
  ogImage: 'images/og.png',
  locale: { es: 'es_CO', en: 'en_US' },
};

export const cvFiles = { es: 'documents/Johan_Ortega_CV_ES.pdf', en: 'documents/Johan_Ortega_CV_EN.pdf' } as const;
