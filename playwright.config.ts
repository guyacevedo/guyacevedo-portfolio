import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests against the prerendered build (run `pnpm build` first).
 * Set E2E_BASE_URL to test a deployed site instead (e.g. a Firebase preview channel).
 */
const remote = process.env['E2E_BASE_URL'];
const baseURL = remote ?? 'http://localhost:4400';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: remote
    ? undefined
    : { command: 'node e2e/serve.mjs', url: baseURL, reuseExistingServer: !process.env['CI'] },
});
