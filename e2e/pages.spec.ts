import AxeBuilder from '@axe-core/playwright';

import { SITE } from '../src/app/core/config/site.config';
import { PAGES, decideCookies, expect, test } from './fixtures';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} loads, has SEO tags and no accessibility violations`, async ({ page }) => {
      await decideCookies(page);
      // No motion: the rotating hero word and fades would be measured mid-transition.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        path.startsWith('/en') ? /^en/ : /^es/,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        /\/og\/og-(es|en)\.jpg$/,
      );

      // Let entrance animations and fades finish so axe checks the final colors
      // (the tech strip fades in for ~2.4 s; a fixed wait made this test flaky on slow runs).
      await page.evaluate(async () => {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        await new Promise((resolve) => setTimeout(resolve, 50));
        const finite = document
          .getAnimations()
          .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
        await Promise.race([
          Promise.all(finite.map((a) => a.finished.catch(() => undefined))),
          new Promise((resolve) => setTimeout(resolve, 5000)),
        ]);
      });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
      ).toEqual([]);
    });

    test(`${path} never scrolls sideways`, async ({ page }) => {
      await decideCookies(page);
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('home has structured data for search and AI engines', async ({ page }) => {
    await page.goto('/');
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const types = (JSON.parse(json ?? '{}')['@graph'] as { '@type': string }[]).map(
      (n) => n['@type'],
    );
    expect(types).toEqual(['Person', 'WebSite', 'ProfilePage', 'FAQPage']);
  });

  test('only production can be indexed', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      process.env['SITE_ENV'] === 'staging' ? /^noindex/ : /^index/,
    );
  });

  test('unknown URLs show the not-found page with noindex', async ({ page, consoleErrors }) => {
    const response = await page.goto('/esta-pagina-no-existe');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    // The 404 status of the page itself is expected.
    consoleErrors.splice(
      0,
      consoleErrors.length,
      ...consoleErrors.filter((e) => !e.startsWith('404 ')),
    );
  });
});

test.describe('public files', () => {
  for (const [path, text] of [
    ['/robots.txt', 'Sitemap:'],
    ['/sitemap.xml', '<urlset'],
    ['/llms.txt', '# Guy Acevedo'],
    ['/llms-full.txt', '## Proyectos'],
    ['/manifest.webmanifest', '"short_name"'],
  ] as const) {
    test(`${path} is served`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(await response.text()).toContain(text);
    });
  }

  test('llms files never print the WhatsApp number', async ({ request }) => {
    for (const path of ['/llms.txt', '/llms-full.txt']) {
      expect(await (await request.get(path)).text()).not.toContain(SITE.whatsappNumber.slice(2));
    }
  });
});
