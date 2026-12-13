import { expect, test } from '@playwright/test';
import { mockFeed } from './helpers';

test.describe('/projects/ filter (FR-6)', () => {
  test.beforeEach(async ({ page }) => mockFeed(page));
  test('without JS every group is shown', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/projects/?c=faith');
    for (const g of ['ai-infra', 'learning', 'faith', 'professional']) {
      await expect(page.locator(`[data-group="${g}"]`)).toBeVisible();
    }
    await ctx.close();
  });

  test('?c= selects a category on load', async ({ page }) => {
    await page.goto('/projects/?c=faith');
    await expect(page.locator('[data-group="faith"]')).toBeVisible();
    await expect(page.locator('[data-group="ai-infra"]')).toBeHidden();
    await expect(page.locator('[data-filter="faith"]')).toHaveAttribute('aria-current', 'true');
  });

  test('clicking a filter updates the list and the URL', async ({ page }) => {
    await page.goto('/projects/');
    await page.locator('[data-filter="professional"]').click();
    await expect(page).toHaveURL(/\?c=professional$/);
    await expect(page.locator('[data-group="professional"] article')).toHaveCount(6);
    await expect(page.locator('[data-group="learning"]')).toBeHidden();
    await page.locator('[data-filter="all"]').click();
    await expect(page).toHaveURL(/\/projects\/$/);
    await expect(page.locator('[data-group="learning"]')).toBeVisible();
  });
});
