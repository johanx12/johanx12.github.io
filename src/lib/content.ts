/** The only data API UI components should use. Filters pending/private content. */
import type { Lang, Project, TechCategory, Technology } from '../types/content.ts';
import { profile, links, cvFiles, seo } from '../config/profile.ts';
import { focusAreas } from '../data/focus.ts';
import { services } from '../data/services.ts';
import { technologies } from '../data/technologies.ts';
import { projects } from '../data/projects.ts';
import { timeline } from '../data/timeline.ts';
import { processSteps } from '../data/process.ts';
import { safeUrl, validateContent } from './validate.ts';
import { assetPath } from '../i18n/index.ts';

const errors = validateContent({ projects, technologies, links, services, timeline, processSteps });
if (errors.length) throw new Error(`Invalid portfolio content:\n- ${errors.join('\n- ')}`);

export const getProfile = () => profile;
export const getSeo = () => seo;
export const getFocusAreas = () => focusAreas;
export const getServices = () => services.filter((s) => s.confirmed);

export const visibleTechnologies = (list: Technology[]) => list.filter((t) => t.level !== 'pending');
export const getTechnologies = () => visibleTechnologies(technologies);
export const techCategories: TechCategory[] = ['language', 'framework', 'database', 'tooling', 'ai'];
export const getTechByCategory = () =>
  techCategories
    .map((category) => ({ category, items: getTechnologies().filter((t) => t.category === category) }))
    .filter((g) => g.items.length > 0);
export const getTechName = (id: string) => technologies.find((t) => t.id === id)?.name ?? id;

/** Privacy gate: everything not explicitly public is dropped. */
export const publicProjects = (list: Project[]) => list.filter((p) => p.visibility === 'public');
export const getProjects = () =>
  publicProjects(projects).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
export const getFeaturedProjects = () => getProjects().filter((p) => p.featured);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export const getTimeline = () => [...timeline].sort((a, b) => a.order - b.order);
export const getProcess = () => [...processSteps].sort((a, b) => a.order - b.order);

/** Confirmed, safe links only. Email given as plain address becomes mailto:. */
export const getLinks = () =>
  links.flatMap((l) => {
    const raw = l.kind === 'email' && l.href && !l.href.startsWith('mailto:') ? `mailto:${l.href}` : l.href;
    const href = safeUrl(raw);
    return href ? [{ ...l, href }] : [];
  });

export const getCvUrl = (lang: Lang) => assetPath(cvFiles[lang]);

/** Attributes for any external link. */
export const externalLinkAttrs = (href: string) =>
  href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
