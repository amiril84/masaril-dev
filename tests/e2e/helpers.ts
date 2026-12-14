import type { Page } from '@playwright/test';

export const FEED_URL = 'https://blog.masaril.dev/feed.json';
export const PRIVATE_HOSTS = ['english.masaril.dev', 'spellingbee.masaril.dev', 'hafalanku.masaril.dev'];
export const CASE_STUDIES = [
  'gb300-nvl72-learning-series',
  'nca-aiio-study-site',
  'english-olympiad-practice',
  'spelling-bee-coach',
  'hafalanku',
];
export const ARTICLES = ['gb300-superpod-explorer'];
export const PAGES = [
  '/',
  '/portfolio/',
  ...CASE_STUDIES.map((s) => `/portfolio/${s}/`),
  ...ARTICLES.map((s) => `/writing/${s}/`),
];

/**
 * Collect JS errors and console errors. Browser network messages for the (mocked) blog feed are
 * ignored: those are emitted by Chrome itself, not by site code.
 */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const loc = m.location()?.url ?? '';
    if (
      loc.startsWith(FEED_URL) ||
      (/Failed to load resource/.test(m.text()) && loc.includes('blog.masaril.dev'))
    )
      return;
    errors.push(`console: ${m.text()} (${loc})`);
  });
  return errors;
}

/** Fail the blog feed by default so tests never touch the network. */
export async function mockFeed(page: Page, mode: 'fail' | 'timeout' | 'ok' = 'fail', body?: unknown) {
  await page.route(FEED_URL, async (route) => {
    if (mode === 'fail') return route.fulfill({ status: 500, body: 'error' });
    if (mode === 'timeout') {
      await new Promise((r) => setTimeout(r, 4500));
      return route.abort().catch(() => {});
    }
    return route.fulfill({
      status: 200,
      contentType: 'application/feed+json',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(body),
    });
  });
}
