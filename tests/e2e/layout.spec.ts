import { expect, test } from '@playwright/test';
import { PAGES, mockFeed } from './helpers';

const WIDTHS = [360, 390, 768, 1024, 1280, 1440];

test.describe('responsive layout (§10)', () => {
  test.beforeEach(async ({ page }) => mockFeed(page));

  test('no horizontal scroll at any tested width', async ({ page, isMobile }) => {
    test.skip(isMobile, 'widths are set explicitly');
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of PAGES) {
        await page.goto(path);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(sw, `${path} @ ${width}px`).toBeLessThanOrEqual(width);
      }
    }
  });

  test('hero and impact strip are visible without scrolling', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Amiril Muslimin' })).toBeInViewport();
    await expect(
      page.getByText('Senior Technical Program Manager · AI Infrastructure').first(),
    ).toBeInViewport();
    await expect(page.getByText('USD 90M', { exact: true })).toBeInViewport();
    await expect(page.getByText('in Year 1 for a platform launched across 4 countries')).toBeInViewport();
  });
});
