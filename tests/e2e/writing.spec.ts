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

test.describe('Articles on masaril.dev', () => {
  test('the Writing section links to the article with its category', async ({ page }) => {
    await mockFeed(page);
    await page.goto('/#writing');
    const card = page.locator('[data-articles] li').first();
    await expect(card).toContainText('Technology');
    await expect(card).toContainText('AI Infrastructure');
    await expect(card.getByRole('link')).toHaveAttribute('href', '/writing/gb300-superpod-explorer/');
    // The fallback card still shows while the blog is not live.
    await expect(page.locator('[data-writing-fallback]')).toBeVisible();
  });

  test('the GB300 SuperPOD explorer is interactive, with the disclaimer and sources', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/writing/gb300-superpod-explorer/');
    await expect(page.getByText('Not affiliated with or endorsed by NVIDIA').first()).toBeVisible();
    await expect(page.locator('footer')).toContainText('Sources:');
    await page.locator('#net .node[data-k="spine"]').first().click();
    await expect(page.locator('#pw h2')).toHaveText('Spine switches');
    for (const tab of ['failures', 'traffic', 'rack', 'tray', 'fabric']) {
      await page.locator(`.tabs button[data-tab="${tab}"]`).click();
      await expect(page.locator(`.tabs button[data-tab="${tab}"]`)).toHaveAttribute('aria-selected', 'true');
    }
    // style="" attributes are blocked by the CSP; the port applies them through the CSSOM instead.
    expect(await page.locator('[data-style]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
});
