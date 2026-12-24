import { test as base, expect } from '@playwright/test';

/** Fails the test on any console error or uncaught exception (CSP, hydration, runtime). */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        // Failed requests are reported below with their URL.
        if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
          errors.push(message.text());
        }
      });
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
      });
      page.on('pageerror', (error) => errors.push(error.message));
      await use(errors);
      expect(errors, 'console errors').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const PAGES = [
  '/',
  '/en',
  '/legal/tratamiento-datos',
  '/legal/terminos',
  '/legal/accesibilidad',
  '/legal/cookies',
  '/en/legal/cookies',
] as const;

/** Saves a cookie choice before the page loads, so the notice does not cover the page. */
export async function decideCookies(
  page: import('@playwright/test').Page,
  value: 'granted' | 'denied' = 'denied',
) {
  await page.addInitScript((v) => localStorage.setItem('ga-consent', v), value);
}
