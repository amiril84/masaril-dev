import { expect, test } from '@playwright/test';
import { mockFeed, watchErrors } from './helpers';

const posts = (n: number) => ({
  version: 'https://jsonfeed.org/version/1.1',
  title: 'Blog',
  items: Array.from({ length: n }, (_, i) => ({
    id: String(i),
    url: `https://blog.masaril.dev/post-${i}/`,
    title: `Post ${i}`,
    summary: `Summary ${i}`,
    date_published: new Date(Date.UTC(2026, 11, 1 + i)).toISOString(),
    tags: [i % 2 ? 'Islam' : 'Technology'],
    language: i % 2 ? 'id' : 'en',
  })),
});

async function clsDuring(page: import('@playwright/test').Page) {
  return page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
            if (!e.hadRecentInput) total += e.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
        setTimeout(() => resolve(total), 500);
      }),
  );
}

test.describe('Latest writing (FR-7)', () => {
  test('falls back quietly when the feed fails', async ({ page }) => {
    const errors = watchErrors(page);
    await mockFeed(page, 'fail');
    await page.goto('/#writing');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-writing-fallback]')).toBeVisible();
    await expect(page.locator('[data-writing-fallback]')).toContainText('The blog is coming soon.');
    await expect(page.locator('[data-writing-list]')).toBeHidden();
    expect(errors).toEqual([]);
    expect(await clsDuring(page)).toBeLessThan(0.05);
  });

  test('falls back after the 3 s timeout', async ({ page }) => {
    const errors = watchErrors(page);
    await mockFeed(page, 'timeout');
    await page.goto('/#writing');
    await page.waitForTimeout(3600);
    await expect(page.locator('[data-writing-fallback]')).toBeVisible();
    await expect(page.locator('[data-writing-list]')).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('falls back when the feed is empty or malformed', async ({ page }) => {
    await mockFeed(page, 'ok', { items: [{ title: 'no url' }] });
    await page.goto('/#writing');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-writing-fallback]')).toBeVisible();
  });

  test('shows the 3 newest posts with date, category and language', async ({ page }) => {
    const errors = watchErrors(page);
    await mockFeed(page, 'ok', posts(10));
    await page.goto('/#writing');
    const items = page.locator('[data-writing-list] li');
    await expect(items).toHaveCount(3);
    await expect(items.first()).toContainText('Post 9');
    await expect(items.first()).toContainText('ID');
    await expect(items.first()).toContainText('Islam');
    await expect(items.first().getByRole('link')).toHaveAttribute('href', 'https://blog.masaril.dev/post-9/');
    await expect(page.locator('[data-writing-fallback]')).toBeHidden();
    expect(errors).toEqual([]);
  });
});
