import { expect, test } from '@playwright/test';
import { mockFeed } from './helpers';

test.describe('research reports (portfolio)', () => {
  test('each report card has a thumbnail and a working PDF download', async ({ page, request }) => {
    await mockFeed(page);
    await page.goto('/portfolio/?c=research');
    const group = page.locator('[data-group="research"]');
    await expect(
      group.getByText('Human and AI collaboration: produced with AI, with the data validated for accuracy.'),
    ).toBeVisible();
    const cards = group.locator('article');
    await expect(cards).toHaveCount(4);
    for (const card of await cards.all()) {
      await expect(card.locator('img')).toBeVisible();
      const link = card.getByRole('link', { name: /^Download sample report:/ });
      await expect(link).toHaveAttribute('download', '');
      const href = await link.getAttribute('href');
      expect(href).toMatch(/^\/reports\/[a-z0-9-]+\.pdf$/);
      const res = await request.get(href!);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('application/pdf');
      expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
    }
  });

  test('the home page shows the research group', async ({ page }) => {
    await mockFeed(page);
    await page.goto('/');
    await expect(page.locator('#portfolio').getByRole('heading', { name: 'Research reports' })).toBeVisible();
    await expect(
      page.locator('#portfolio').getByRole('link', { name: /^Download sample report:/ }),
    ).toHaveCount(4);
  });
});
