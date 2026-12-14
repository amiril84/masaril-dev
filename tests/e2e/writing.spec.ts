import { expect, test } from '@playwright/test';
import { publishedPosts } from '../posts';

test.describe('Writing (§6.9, decision 11)', () => {
  test('lists the latest blog posts: a title linking to blog.masaril.dev and a summary', async ({ page }) => {
    await page.goto('/#writing');
    const items = page.locator('#writing [data-writing-list] li');
    expect(await items.count()).toBeGreaterThan(0);
    expect(await items.count()).toBeLessThanOrEqual(5);
    const first = items.first();
    await expect(first.getByRole('link')).toHaveAttribute(
      'href',
      `https://blog.masaril.dev/${publishedPosts[0].slug}/`,
    );
    await expect(first.locator('p')).not.toBeEmpty();
    // Title and summary only: no images, no "coming soon" card.
    await expect(page.locator('#writing img')).toHaveCount(0);
    await expect(page.locator('#writing')).not.toContainText('coming soon');
    await expect(page.getByRole('link', { name: 'Visit the blog' })).toHaveAttribute(
      'href',
      'https://blog.masaril.dev',
    );
  });

  test('old article URLs redirect to the blog', async ({ request }) => {
    const res = await request.get('/writing/gb300-superpod-explorer/', { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    expect(res.headers()['location']).toBe('https://blog.masaril.dev/gb300-superpod-explorer/');
  });
});
