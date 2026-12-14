import type { Page } from '@playwright/test';

/** Newest first, as the index lists them. */
export const POSTS = [
  'earned-value-for-software',
  'deploying-gb300-nvl72-at-scale',
  'ai-pod-power-cooling-explorer',
  'gb300-superpod-explorer',
];
export const PAGES = [
  '/',
  '/category/technology/',
  '/category/project-management/',
  '/category/islam/',
  '/category/daily-life/',
  ...POSTS.map((s) => `/${s}/`),
];

/** Collect JS errors and console errors. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  return errors;
}
