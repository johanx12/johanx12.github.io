import { describe, it, expect } from 'vitest';
import { safeUrl, validateContent, type ContentInput } from '../../src/lib/validate.ts';
import { publicProjects, visibleTechnologies, getLinks, getServices, getProjects, getProcess, getCvUrl } from '../../src/lib/content.ts';
import { projects } from '../../src/data/projects.ts';
import { technologies } from '../../src/data/technologies.ts';
import { services } from '../../src/data/services.ts';
import { timeline } from '../../src/data/timeline.ts';
import { processSteps } from '../../src/data/process.ts';
import { links } from '../../src/config/profile.ts';
import type { Project } from '../../src/types/content.ts';

const real: ContentInput = { projects, technologies, links, services, timeline, processSteps };
const project = (o: Partial<Project>): Project => ({
  slug: 'demo', name: 'Demo', description: { es: 'a', en: 'b' }, problem: null, solution: null, technologies: [],
  status: 'experimental', image: null, gallery: [], repository: null, demo: null, caseStudy: null, date: null,
  visibility: 'public', featured: true, ...o,
});

describe('content validation', () => {
  it('real professional data is valid', () => expect(validateContent(real)).toEqual([]));
  it('rejects bad slugs, unknown tech, unsafe urls, bad dates, missing translations', () => {
    const errs = validateContent({ ...real, projects: [project({ slug: 'Bad Slug', technologies: ['cobol'], repository: 'javascript:alert(1)', date: '2026/1', description: { es: 'x', en: '' } })] });
    expect(errs.join('\n')).toMatch(/invalid slug/);
    expect(errs.join('\n')).toMatch(/unknown technology cobol/);
    expect(errs.join('\n')).toMatch(/unsafe url/);
    expect(errs.join('\n')).toMatch(/date/);
    expect(errs.join('\n')).toMatch(/missing translation/);
  });
  it('rejects duplicate slugs', () =>
    expect(validateContent({ ...real, projects: [project({}), project({})] })).toContain('duplicate project slug: demo'));
});

describe('safeUrl', () => {
  it.each([
    ['https://github.com/x', 'https://github.com/x'],
    ['mailto:a@b.co', 'mailto:a@b.co'],
    ['http://insecure.com', null], ['javascript:alert(1)', null], ['data:text/html,x', null],
    ['mailto:nope', null], ['https://localhost', null], [null, null], ['', null],
  ])('%s → %s', (input, out) => expect(safeUrl(input)).toBe(out));
});

describe('visibility rules', () => {
  it('only public projects pass the privacy gate', () => {
    const list = [project({ slug: 'a' }), project({ slug: 'b', visibility: 'private' }), project({ slug: 'c', visibility: 'pending-approval' })];
    expect(publicProjects(list).map((p) => p.slug)).toEqual(['a']);
  });
  it('getProjects never returns non-public projects', () =>
    expect(getProjects().every((p) => p.visibility === 'public')).toBe(true));
  it('pending technologies are hidden and no percentages exist', () => {
    expect(visibleTechnologies(technologies).some((t) => t.level === 'pending')).toBe(false);
    expect(JSON.stringify(technologies)).not.toMatch(/%|percent/);
  });
  it('Docker stays pending until confirmed', () =>
    expect(technologies.find((t) => t.id === 'docker')?.level).toBe('pending'));
  it('pending links are hidden; unconfirmed services hidden', () => {
    expect(getLinks().every((l) => l.href)).toBe(true);
    expect(getLinks()).toHaveLength(links.filter((l) => l.href).length);
    expect(getServices().every((s) => s.confirmed)).toBe(true);
  });
  it('process has the five ordered stages', () =>
    expect(getProcess().map((s) => s.id)).toEqual(['discover', 'design', 'develop', 'test', 'deploy']));
  it('CV urls point to both PDFs', () => {
    expect(getCvUrl('es')).toMatch(/Johan_Ortega_CV_ES\.pdf$/);
    expect(getCvUrl('en')).toMatch(/Johan_Ortega_CV_EN\.pdf$/);
  });
});

describe('no invented data', () => {
  it('timeline dates are not invented (null until confirmed)', () =>
    expect(timeline.every((e) => e.start === null && e.end === null)).toBe(true));
  it('no fake counters or placeholder contact data in config', () => {
    const blob = JSON.stringify({ projects, services, timeline, links });
    expect(blob).not.toMatch(/yourname|example\.com|lorem|\+123|happy clients|years experience/i);
  });
});
