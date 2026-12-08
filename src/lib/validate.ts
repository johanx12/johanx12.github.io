import type { Localized, Project, Technology, SocialLink, Service, TimelineEntry, ProcessStep } from '../types/content.ts';

/** Only https:// and mailto: are allowed out of the site. Returns null if unsafe/pending. */
export function safeUrl(href: string | null | undefined): string | null {
  if (!href) return null;
  try {
    const url = new URL(href);
    if (url.protocol === 'https:' && url.hostname.includes('.')) return url.href;
    if (url.protocol === 'mailto:' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(url.pathname)) return url.href;
  } catch { /* invalid → null */ }
  return null;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/;
const filled = (l: Localized | null) => l === null || (l.es.trim() !== '' && l.en.trim() !== '');

export interface ContentInput {
  projects: Project[];
  technologies: Technology[];
  links: SocialLink[];
  services: Service[];
  timeline: TimelineEntry[];
  processSteps: ProcessStep[];
}

/** Returns human-readable errors; empty array = valid. Run at build time and in tests. */
export function validateContent(c: ContentInput): string[] {
  const errors: string[] = [];
  const techIds = new Set(c.technologies.map((t) => t.id));
  const dup = (arr: string[], what: string) =>
    arr.filter((v, i) => arr.indexOf(v) !== i).forEach((v) => errors.push(`duplicate ${what}: ${v}`));

  dup(c.technologies.map((t) => t.id), 'technology id');
  dup(c.projects.map((p) => p.slug), 'project slug');
  dup(c.services.map((s) => s.id), 'service id');
  dup(c.processSteps.map((s) => String(s.order)), 'process order');

  for (const p of c.projects) {
    const at = `project ${p.slug}`;
    if (!SLUG.test(p.slug)) errors.push(`${at}: invalid slug`);
    if (!p.name.trim()) errors.push(`${at}: empty name`);
    if (![p.description, p.problem, p.solution].every(filled)) errors.push(`${at}: missing translation`);
    if (p.caseStudy && p.caseStudy.es.length !== p.caseStudy.en.length) errors.push(`${at}: caseStudy es/en length differs`);
    if (p.date && !DATE.test(p.date)) errors.push(`${at}: date must be yyyy-mm[-dd]`);
    for (const id of p.technologies) if (!techIds.has(id)) errors.push(`${at}: unknown technology ${id}`);
    for (const u of [p.repository, p.demo]) if (u && !safeUrl(u)) errors.push(`${at}: unsafe url ${u}`);
  }
  for (const l of c.links) if (l.href && !safeUrl(l.href)) errors.push(`link ${l.kind}: unsafe url ${l.href}`);
  for (const e of c.timeline) {
    for (const d of [e.start, e.end]) if (d && !DATE.test(d)) errors.push(`timeline ${e.id}: bad date ${d}`);
    if (!filled(e.title) || !filled(e.description)) errors.push(`timeline ${e.id}: missing translation`);
  }
  for (const s of [...c.services, ...c.processSteps]) {
    if (!filled(s.title) || !filled(s.description)) errors.push(`${s.id}: missing translation`);
  }
  return errors;
}
