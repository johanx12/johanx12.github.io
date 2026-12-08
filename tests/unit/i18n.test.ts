import { describe, it, expect } from 'vitest';
import { ui } from '../../src/i18n/ui.ts';
import { localePath, switchLangPath, isLang, assetPath } from '../../src/i18n/index.ts';
import * as profile from '../../src/config/profile.ts';
import { focusAreas } from '../../src/data/focus.ts';
import { services } from '../../src/data/services.ts';
import { projects } from '../../src/data/projects.ts';
import { timeline } from '../../src/data/timeline.ts';
import { processSteps } from '../../src/data/process.ts';

/** Walk any object and collect every {es,en} pair. */
function localized(v: unknown, path = '', out: [string, unknown, unknown][] = []) {
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if ('es' in o && 'en' in o && Object.keys(o).length === 2) out.push([path, o.es, o.en]);
    else for (const [k, x] of Object.entries(o)) localized(x, `${path}.${k}`, out);
  }
  return out;
}

describe('i18n', () => {
  it('es and en dictionaries have identical, non-empty keys', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.es).sort());
    for (const lang of ['es', 'en'] as const) for (const [k, v] of Object.entries(ui[lang])) expect(v.trim(), `${lang}.${k}`).not.toBe('');
  });
  it('every localized data field has both languages filled', () => {
    const pairs = localized({ profile, focusAreas, services, projects, timeline, processSteps });
    expect(pairs.length).toBeGreaterThan(50);
    for (const [p, es, en] of pairs) {
      expect(typeof es === typeof en, p).toBe(true);
      if (typeof es === 'string') expect(es && en, p).toBeTruthy();
      if (Array.isArray(es)) expect((es as unknown[]).length, p).toBe((en as unknown[]).length);
    }
  });
  it('builds base-aware locale paths', () => {
    expect(localePath('es')).toBe('/es/');
    expect(localePath('en', '/projects/x/')).toBe('/en/projects/x/');
    expect(assetPath('/documents/cv.pdf')).toBe('/documents/cv.pdf');
  });
  it('switches language keeping the page', () => {
    expect(switchLangPath('/es/', 'en')).toBe('/en/');
    expect(switchLangPath('/en/projects/foo/', 'es')).toBe('/es/projects/foo/');
  });
  it('validates languages', () => {
    expect(isLang('es')).toBe(true);
    expect(isLang('fr')).toBe(false);
  });
});
