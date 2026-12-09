import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('navigation & i18n', () => {
  test('root redirects to a language home', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/(es|en)\/$/);
  });

  test('language switch keeps the page and persists choice', async ({ page }) => {
    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await page.getByTestId('lang-switch').locator('a[data-lang="en"]').click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('section anchors resolve', async ({ page }) => {
    await page.goto('/en/');
    for (const id of ['home', 'about', 'services', 'technologies', 'projects', 'experience', 'contact'])
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    await page.getByTestId('hero-cta-contact').click();
    await expect(page).toHaveURL(/#contact$/);
  });

  test('project card opens its case study', async ({ page }) => {
    await page.goto('/es/');
    await page.getByTestId('project-card').first().getByRole('link').click();
    await expect(page).toHaveURL(/\/es\/projects\/[a-z0-9-]+\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('unknown routes return the custom 404', async ({ page }) => {
    const res = await page.goto('/es/no-existe/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/no encontrada/i);
  });
});

test.describe('content', () => {
  for (const lang of ['es', 'en'] as const) {
    test(`CV download works (${lang})`, async ({ page, request }) => {
      await page.goto(`/${lang}/`);
      const href = await page.getByTestId('cv-download').getAttribute('href');
      expect(href).toMatch(new RegExp(`CV_${lang.toUpperCase()}\\.pdf$`));
      const res = await request.get(href!);
      expect(res.status()).toBe(200);
      expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF');
    });
  }

  test('pending contact links are hidden', async ({ page }) => {
    await page.goto('/es/');
    for (const a of await page.getByTestId('contact-link').all()) await expect(a).toHaveAttribute('href', /^(https:|mailto:)/);
  });

  test('tech filter toggles items accessibly', async ({ page }) => {
    await page.goto('/en/');
    const filter = page.locator('[data-tech-filter] button[data-level="practical"]');
    if (!(await filter.count())) test.skip(true, 'single level: filter hidden by design');
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('accessibility & responsive', () => {
  for (const path of ['/es/', '/en/', '/en/projects/jsdevworks-portfolio/', '/404.html']) {
    test(`axe WCAG 2.2 AA: ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }

  test('skip link is first focusable and moves focus to main', async ({ page }) => {
    await page.goto('/es/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Saltar al contenido' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/es/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('no console errors (incl. CSP violations)', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/es/');
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
});
