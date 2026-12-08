import type { Lang, Localized } from '../types/content.ts';
import { ui, defaultLang, languages, type UiKey } from './ui.ts';

export { languages, defaultLang, type UiKey };
export const langs = Object.keys(languages) as Lang[];

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && v in languages;

/** Translator for UI strings: const t = useT(lang); t('nav.home') */
export const useT = (lang: Lang) => (key: UiKey): string => ui[lang][key];

/** Pick the right language from a Localized value. */
export const tr = <T>(value: Localized<T>, lang: Lang): T => value[lang];

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Base-aware URL: localePath('en', 'projects/foo') -> /base/en/projects/foo/ */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${BASE}/${lang}/${clean ? `${clean}/` : ''}`;
}

/** Base-aware URL for static files in public/ (images, documents). */
export const assetPath = (path: string): string => `${BASE}/${path.replace(/^\/+/, '')}`;

/** Same page in another language (strips base and current lang prefix). */
export function switchLangPath(pathname: string, to: Lang): string {
  const rest = pathname.slice(BASE.length).replace(/^\/(es|en)(\/|$)/, '/');
  return localePath(to, rest);
}

/** Section anchors used by navigation; ids must exist in the home page. */
export const navSections = [
  'home', 'about', 'services', 'technologies', 'projects', 'experience', 'contact',
] as const;
export const sectionHref = (lang: Lang, id: (typeof navSections)[number]) =>
  `${localePath(lang)}#${id}`;
