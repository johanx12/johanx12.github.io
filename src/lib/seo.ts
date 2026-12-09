import type { Lang } from '../types/content.ts';
import { profile, links, seo } from '../config/profile.ts';
import { safeUrl } from './validate.ts';
import { langs, localePath } from '../i18n/index.ts';

/** Indexing is only allowed once a real public URL is configured. */
export const isIndexable = (site: URL | undefined) =>
  !!site && site.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(site.hostname);

export const absolute = (site: URL | undefined, path: string) =>
  new URL(path, site ?? 'http://localhost:4321').href;

/** hreflang alternates for a path without language prefix ('' or 'projects/x'). */
export const alternates = (site: URL | undefined, path: string) => [
  ...langs.map((l) => ({ hreflang: l, href: absolute(site, localePath(l, path)) })),
  { hreflang: 'x-default', href: absolute(site, localePath('es', path)) },
];

export function personJsonLd(site: URL | undefined, lang: Lang) {
  const sameAs = links.filter((l) => l.kind !== 'email').map((l) => safeUrl(l.href)).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title[lang],
    description: seo.description[lang],
    url: absolute(site, localePath(lang)),
    nationality: { '@type': 'Country', name: 'Colombia' },
    knowsLanguage: ['es', 'en'],
    worksFor: { '@type': 'Organization', name: profile.brand.name },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Safe JSON for <script type="application/ld+json"> (prevents </script> breakout). */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
