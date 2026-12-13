import { expect, test } from '@playwright/test';
import { PAGES, mockFeed } from './helpers';

test.describe('privacy and media (FR-5, FR-13, §10)', () => {
  test('no third-party requests on load', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => {
      const host = new URL(r.url()).host;
      if (!['127.0.0.1:8788', 'blog.masaril.dev'].includes(host)) external.push(r.url());
    });
    await mockFeed(page);
    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    }
    expect(external).toEqual([]);
  });

  test('YouTube loads only after clicking play, from youtube-nocookie.com', async ({ page }) => {
    const yt: string[] = [];
    await page.route(/youtube|ytimg|googlevideo/, (route) => {
      yt.push(route.request().url());
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' });
    });
    await mockFeed(page);
    await page.goto('/portfolio/spelling-bee-coach/');
    await page.waitForLoadState('networkidle');
    expect(yt).toEqual([]);
    const play = page.getByRole('button', { name: 'Play video: Spelling Bee Coach — how it works' });
    const box = await play.boundingBox();
    expect(box && Math.abs(box.width / box.height - 16 / 9)).toBeLessThan(0.02);
    await play.click();
    const iframe = page.locator('iframe[title="Spelling Bee Coach — how it works"]');
    await expect(iframe).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/XtYYNPbqU2k/);
    await expect.poll(() => yt.some((u) => u.includes('youtube-nocookie.com/embed/XtYYNPbqU2k'))).toBe(true);
  });

  test('projects without video show a neutral placeholder', async ({ page }) => {
    await mockFeed(page);
    await page.goto('/portfolio/hafalanku/');
    await expect(page.getByText('Walkthrough video coming soon')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What I learned' })).toHaveCount(0);
  });
});
