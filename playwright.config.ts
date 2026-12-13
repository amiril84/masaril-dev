import { defineConfig, devices } from '@playwright/test';

const PORT = 8788;

/**
 * Smoke tests run against the production build served by `wrangler dev`, so _headers (CSP) and
 * asset routing behave like Cloudflare. The build enables the blog feed (PUBLIC_BLOG_ENABLED) so
 * FR-7 can be tested with a mocked feed; production keeps it off until the blog is live.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'off',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /(anchors|layout|theme)\.spec\.ts/ },
  ],
  webServer: {
    command: `npm run build:e2e && npx wrangler dev --port ${PORT} --ip 127.0.0.1`,
    url: `http://127.0.0.1:${PORT}/`,
    timeout: 240_000,
    reuseExistingServer: false,
    env: { WRANGLER_SEND_METRICS: 'false' },
  },
});
