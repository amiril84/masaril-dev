import { expect, test } from '@playwright/test';
import { mockFeed } from './helpers';

test.describe('/portfolio/ filter (FR-6)', () => {
  test.beforeEach(async ({ page }) => mockFeed(page));
  test('without JS every group is shown', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/portfolio/?c=faith');
    for (const g of ['ai-infra', 'agents', 'learning', 'faith', 'media', 'research']) {
      await expect(page.locator(`[data-group="${g}"]`)).toBeVisible();
    }
    await ctx.close();
  });

  test('?c= selects a category on load', async ({ page }) => {
    await page.goto('/portfolio/?c=faith');
    await expect(page.locator('[data-group="faith"]')).toBeVisible();
    await expect(page.locator('[data-group="ai-infra"]')).toBeHidden();
    await expect(page.locator('[data-filter="faith"]')).toHaveAttribute('aria-current', 'true');
  });

  test('professional projects are not part of the portfolio', async ({ page }) => {
    await page.goto('/portfolio/');
    await expect(page.locator('[data-filter="professional"]')).toHaveCount(0);
    await expect(page.locator('[data-group="professional"]')).toHaveCount(0);
  });

  test('clicking a filter updates the list and the URL', async ({ page }) => {
    await page.goto('/portfolio/');
    await page.locator('[data-filter="learning"]').click();
    await expect(page).toHaveURL(/\?c=learning$/);
    await expect(page.locator('[data-group="learning"] article')).toHaveCount(2);
    await expect(page.locator('[data-group="faith"]')).toBeHidden();
    await page.locator('[data-filter="faith"]').click();
    await expect(page.locator('[data-group="learning"]')).toBeHidden();
    await page.locator('[data-filter="all"]').click();
    await expect(page).toHaveURL(/\/portfolio\/$/);
    await expect(page.locator('[data-group="learning"]')).toBeVisible();
  });
});
