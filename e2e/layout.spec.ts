import { decideCookies, expect, test } from './fixtures';

/**
 * `overflow-x: clip` hides content that does not fit instead of creating a scrollbar, so the
 * "never scrolls sideways" test cannot see it. These tests measure the elements themselves.
 */
test.describe('nothing is cut off', () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, 'sets its own viewport sizes');
    await decideCookies(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  for (const width of [320, 360, 375, 412, 768, 1024, 1280]) {
    for (const path of ['/', '/en']) {
      test(`header and contact links fit at ${width}px on ${path}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        await page.locator('#contacto').scrollIntoViewIfNeeded();
        await expect(page.locator('#contacto .contact-box')).toHaveClass(/is-visible/);
        await page.waitForTimeout(200);
        const cut = await page.evaluate(() => {
          const box = document.querySelector('#contacto .contact-box')!.getBoundingClientRect();
          const outside = (selector: string, limit: number) =>
            [...document.querySelectorAll<HTMLElement>(selector)]
              .filter((el) => el.offsetWidth > 1 && el.getBoundingClientRect().right > limit)
              .map((el) => (el.getAttribute('aria-label') ?? el.innerText).trim());
          return [
            ...outside('app-header a, app-header button', window.innerWidth),
            ...outside('#contacto a, #contacto a *, #contacto p', box.right),
          ];
        });
        expect(cut).toEqual([]);
      });
    }
  }

  for (const width of [360, 640, 768, 1024, 1100, 1280, 1440]) {
    test(`loan simulator fits its frame at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      const cut = await page.locator('app-bank-mock').evaluate((mock) => {
        const limit = mock.getBoundingClientRect().right;
        return [...mock.querySelectorAll('*')].filter(
          (el) => el.getBoundingClientRect().right > limit + 0.5,
        ).length;
      });
      expect(cut).toBe(0);
    });
  }
});

test('the résumé matches the page language', async ({ page, request }) => {
  await decideCookies(page);
  for (const [path, cv] of [
    ['/', '/cv/guy-acevedo-cv.pdf'],
    ['/en', '/cv/guy-acevedo-cv-en.pdf'],
  ] as const) {
    await page.goto(path);
    await expect(page.locator(`#contacto a[href="${cv}"]`)).toHaveCount(1);
    expect((await request.get(cv)).status()).toBe(200);
  }
});
