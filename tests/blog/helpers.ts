import type { Page } from '@playwright/test';

export const POSTS = ['gb300-superpod-explorer'];
export const PAGES = [
  '/',
  '/category/technology/',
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
