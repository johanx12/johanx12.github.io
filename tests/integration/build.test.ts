/** Runs against dist/ (npm run build first). */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '../../src/data/projects.ts';
import { ui } from '../../src/i18n/ui.ts';

const DIST = 'dist';
const read = (p: string) => readFileSync(join(DIST, p), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = existsSync(DIST) ? walk(DIST) : [];
const textFiles = files.filter((f) => /\.(html|xml|txt|js|css|json)$/.test(f));

describe('production build', () => {
  it('exists', () => expect(files.length).toBeGreaterThan(0));
  it.each(['index.html', 'es/index.html', 'en/index.html', '404.html', 'robots.txt', 'sitemap-index.xml',
    'documents/Johan_Ortega_CV_ES.pdf', 'documents/Johan_Ortega_CV_EN.pdf', 'favicon.svg', 'images/og.png'])('has %s', (f) =>
    expect(existsSync(join(DIST, f))).toBe(true));

  it.each(['es', 'en'])('%s page has lang, canonical, hreflang, OG, JSON-LD, CSP', (lang) => {
    const html = read(`${lang}/index.html`);
    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toMatch(/rel="canonical" href="[^"]+\/(es|en)\/"/);
    for (const h of ['es', 'en', 'x-default']) expect(html).toContain(`hreflang="${h}"`);
    expect(html).toContain('property="og:title"');
    expect(html).toContain('"@type":"Person"');
    expect(html).toMatch(/http-equiv="content-security-policy"/i);
    for (const id of ['home', 'about', 'services', 'technologies', 'projects', 'experience', 'contact'])
      expect(html, id).toContain(`id="${id}"`);
  });

  it('english page contains no untranslated Spanish UI strings', () => {
    const en = read('en/index.html');
    for (const [k, v] of Object.entries(ui.es))
      if (v !== ui.en[k as keyof typeof ui.en] && v.length > 6) expect(en, k).not.toContain(`>${v}<`);
  });

  it('only public projects are built; non-public names/slugs never appear anywhere', () => {
    const built = readdirSync(join(DIST, 'en/projects'));
    expect(built.sort()).toEqual(projects.filter((p) => p.visibility === 'public').map((p) => p.slug).sort());
    const hidden = projects.filter((p) => p.visibility !== 'public').flatMap((p) => [p.slug, p.name]);
    for (const f of textFiles) for (const s of hidden) expect(readFileSync(f, 'utf8'), f).not.toContain(s);
  });

  it('git-ignored private drafts never leak into dist', () => {
    const dir = 'src/data/private';
    if (!existsSync(dir)) return;
    const secrets = walk(dir).flatMap((f) => readFileSync(f, 'utf8').match(/slug:\s*'([^']+)'/g) ?? []).map((m) => m.split("'")[1]!);
    for (const f of textFiles) for (const s of secrets) expect(readFileSync(f, 'utf8')).not.toContain(s);
  });

  it('no secrets, env files or source maps shipped', () => {
    expect(files.some((f) => /\.env|\.map$|\.ts$/.test(f))).toBe(false);
    for (const f of textFiles) expect(readFileSync(f, 'utf8')).not.toMatch(/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/);
  });

  it('production build is indexable at https://johanx12.github.io/', () => {
    if (process.env.SITE_URL && process.env.SITE_URL !== 'https://johanx12.github.io') return;
    expect(read('robots.txt')).toContain('Allow: /');
    expect(read('robots.txt')).toContain('Sitemap: https://johanx12.github.io/sitemap-index.xml');
    expect(read('es/index.html')).toContain('content="index, follow"');
    expect(read('es/index.html')).toContain('<link rel="canonical" href="https://johanx12.github.io/es/">');
    expect(read('en/index.html')).toContain('hreflang="es" href="https://johanx12.github.io/es/"');
  });
  it('confirmed GitHub link is rendered; pending ones are not', () => {
    const html = read('es/index.html');
    expect(html).toContain('href="https://github.com/johanx12"');
    expect(html).not.toMatch(/linkedin\.com|mailto:/);
  });

  it('every external link is https/mailto and opens safely', () => {
    for (const f of files.filter((x) => x.endsWith('.html'))) {
      const html = readFileSync(f, 'utf8');
      for (const [tag] of html.matchAll(/<a [^>]*href="(?:https?:|mailto:|javascript:)[^"]*"[^>]*>/g)) {
        expect(tag, f).not.toMatch(/href="(http:|javascript:)/);
        if (tag.includes('target="_blank"')) expect(tag, f).toContain('noopener');
      }
    }
  });

  it('sitemap excludes 404 and lists both languages', () => {
    const sm = files.filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('');
    expect(sm).not.toContain('404');
    expect(sm).toContain('/es/');
    expect(sm).toContain('/en/');
  });
});
