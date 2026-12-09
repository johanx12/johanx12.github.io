import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Works for USER.github.io (BASE_PATH=/) and project pages (BASE_PATH=/repo).
const site = process.env.SITE_URL || 'https://johanx12.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  markdown: { syntaxHighlight: false },
  security: { csp: true }, // hashes every script/style into a <meta> CSP (GitHub Pages has no headers)
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-CO', en: 'en' } },
      filter: (page) => /\/(es|en)\//.test(page), // skip / (redirect) and 404
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
