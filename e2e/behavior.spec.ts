import { decideCookies, expect, test } from './fixtures';

test.describe('cookie notice', () => {
  test('appears on first visit, remembers the choice and can be reopened', async ({ page }) => {
    await page.goto('/');
    const banner = page.locator('.cookie-banner');
    await expect(banner).toBeVisible();

    await banner.getByRole('button', { name: 'Rechazar' }).click();
    await expect(banner).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('ga-consent'))).toBe('denied');

    await page.reload();
    await expect(banner).toBeHidden();

    await page.getByRole('button', { name: 'Configurar cookies' }).click();
    await expect(banner).toBeVisible();
  });

  test('cookie policy page shows and changes the current choice', async ({ page }) => {
    await decideCookies(page, 'denied');
    await page.goto('/legal/cookies');
    const prefs = page.locator('app-cookie-preferences');
    await expect(prefs.getByRole('status')).toContainText('Rechazadas');
    await prefs.getByRole('button', { name: 'Aceptar' }).click();
    await expect(prefs.getByRole('status')).toContainText('Aceptadas');
  });
});

test('saved dark mode is applied before the app loads (no white flash)', async ({ page }) => {
  await decideCookies(page);
  await page.addInitScript(() =>
    localStorage.setItem('ga-preferences', JSON.stringify({ dark: true, fontScale: 1 })),
  );
  // Block the app scripts: only the inline script in index.html can apply the theme.
  await page.route(/\/(main|chunk)-.*\.js$/, (route) => route.abort());
  page.removeAllListeners('console');
  page.removeAllListeners('pageerror');
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(23, 32, 54)');
  // The stylesheet must block rendering: an async (media="print") stylesheet paints the
  // page with light colors first, because critical-CSS extraction drops the .dark rules.
  await expect(page.locator('link[rel="stylesheet"][media="print"]')).toHaveCount(0);
});

test.describe('navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('menu links land each section title below the sticky header', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop menu');
    await decideCookies(page);
    await page.goto('/');
    const header = await page.locator('app-header').boundingBox();
    for (const id of ['proyectos', 'sobre-mi', 'experiencia', 'tecnologias', 'contacto']) {
      await page.locator(`app-header nav a[href$="#${id}"]`).click();
      await page.waitForTimeout(1200);
      const title = await page.locator(`#${id} h2`).first().boundingBox();
      expect(title!.y, id).toBeGreaterThan(header!.height);
      expect(title!.y, id).toBeLessThan(400);
    }
  });

  test('language switch keeps the page', async ({ page }) => {
    await decideCookies(page);
    await page.goto('/legal/cookies');
    await page.locator('.lang-switch').click();
    await expect(page).toHaveURL(/\/en\/legal\/cookies$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test('mobile menu opens, covers the page and navigates', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await decideCookies(page);
  await page.goto('/');
  await page.getByRole('button', { name: /abrir menú/i }).click();
  const menu = page.locator('#mobile-menu');
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'Experiencia' }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#experiencia$/);
});

test('large text switches the header to the compact menu', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop header');
  await decideCookies(page);
  await page.addInitScript(() =>
    localStorage.setItem('ga-preferences', JSON.stringify({ fontScale: 1.25 })),
  );
  await page.goto('/');
  await expect(page.locator('.nav-desktop')).toBeHidden();
  await expect(page.locator('.nav-toggle')).toBeVisible();
});

test('FAQ chat answers a question', async ({ page }) => {
  await decideCookies(page);
  await page.goto('/');
  // On small screens the button appears once the hero is scrolled past.
  await page.mouse.wheel(0, 900);
  await page.getByRole('button', { name: /hablamos/i }).click();
  const chat = page.locator('#faq-chat');
  await expect(chat).toBeVisible();
  await chat.getByRole('button', { name: '¿Quién eres?' }).click();
  await expect(chat).toContainText('CECAR', { timeout: 5000 });
});

test.describe('small screens', () => {
  test('floating buttons never cover the hero buttons', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await decideCookies(page);
    await page.goto('/');
    const fabs = page.locator('.fab');
    await expect(fabs.first()).toHaveClass(/fab-away/);
    await expect(page.getByRole('link', { name: /ver mis proyectos/i })).toBeVisible();

    await page.mouse.wheel(0, 900);
    await expect(fabs.first()).not.toHaveClass(/fab-away/);
  });

  test('accessibility options open from the mobile menu', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await decideCookies(page);
    await page.goto('/');
    await page.getByRole('button', { name: /abrir menú/i }).click();
    await page.locator('#mobile-menu').getByRole('button', { name: 'Accesibilidad' }).click();
    await expect(page.locator('dialog[open]')).toBeVisible();
  });
});

test('coming back to the home page shows the hero at once', async ({ page }) => {
  await decideCookies(page);
  await page.goto('/');
  await page.locator('app-footer').getByRole('link', { name: 'Política de cookies' }).click();
  await expect(page).toHaveURL(/\/legal\/cookies$/);
  await page.locator('app-header a[href="/#top"]').first().click();
  await expect(page.locator('app-hero')).toHaveClass(/no-intro/);
});
