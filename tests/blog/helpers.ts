import type { Page } from '@playwright/test';
import { publishedPosts } from '../posts';

/** Newest first, as the index lists them (read from blog/src/content/posts). */
export const POSTS = publishedPosts.map((p) => p.slug);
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
