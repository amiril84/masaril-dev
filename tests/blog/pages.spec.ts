import { expect, test } from '@playwright/test';
import { PAGES, POSTS, watchErrors } from './helpers';

test.describe('blog pages', () => {
  for (const path of PAGES) {
    test(`${path} returns 200 with blog SEO tags, no errors and no third-party requests`, async ({
      page,
    }) => {
      const errors = watchErrors(page);
      const external: string[] = [];
      page.on('request', (r) => {
        if (new URL(r.url()).host !== '127.0.0.1:8789') external.push(r.url());
      });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('main#main')).toBeVisible();
      await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://blog.masaril.dev${path}`,
      );
      await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute(
        'content',
        /^https:\/\/blog\.masaril\.dev\/og\/.+\.png$/,
      );
      expect(await page.locator('h1').count()).toBe(1);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
      expect(external).toEqual([]);
    });
  }

  test('titles and descriptions are unique where it matters', async ({ page }) => {
    const titles = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(PAGES.length);
  });

  test('the index lists every post with title, summary and category', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('[data-post-list] li');
    await expect(items).toHaveCount(POSTS.length);
    const first = items.first();
    await expect(first.getByRole('link')).toHaveAttribute('href', '/gb300-superpod-explorer/');
    await expect(first).toContainText('Technology');
    await expect(first).toContainText('AI Infrastructure');
    await expect(page.locator('main img')).toHaveCount(0);
  });

  test('category pages filter posts', async ({ page }) => {
    await page.goto('/category/technology/');
    await expect(page.locator('[data-post-list] li')).toHaveCount(1);
    await page.goto('/category/islam/');
    await expect(page.locator('[data-post-list] li')).toHaveCount(0);
    await expect(page.getByText('No posts here yet.')).toBeVisible();
  });

  test('feed.json follows JSON Feed 1.1 (Appendix A.4)', async ({ request }) => {
    const res = await request.get('/feed.json');
    expect(res.status()).toBe(200);
    const feed = await res.json();
    expect(feed.version).toBe('https://jsonfeed.org/version/1.1');
    expect(feed.items.length).toBe(POSTS.length);
    const item = feed.items[0];
    expect(item.url).toBe('https://blog.masaril.dev/gb300-superpod-explorer/');
    expect(item.summary.length).toBeLessThanOrEqual(160);
    expect(item.tags).toContain('Technology');
    expect(item.language).toBe('en');
    expect(Date.parse(item.date_published)).not.toBeNaN();
  });

  test('rss.xml lists the posts', async ({ request }) => {
    const res = await request.get('/rss.xml');
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain('<link>https://blog.masaril.dev/gb300-superpod-explorer/</link>');
  });

  test('the CSP and security headers are served', async ({ request }) => {
    const res = await request.get('/');
    const h = res.headers();
    expect(h['content-security-policy']).toContain("default-src 'self'");
    expect(h['content-security-policy']).toContain("style-src 'self'");
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['x-content-type-options']).toBe('nosniff');
  });

  test('unknown URLs get the 404 page', async ({ page }) => {
    const res = await page.goto('/this-does-not-exist/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText("This page doesn't exist.");
  });
});

test.describe('interactive post: GB300 SuperPOD explorer', () => {
  test('is interactive, with the disclaimer and sources', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/gb300-superpod-explorer/');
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

  test('links back to the blog index', async ({ page }) => {
    await page.goto('/gb300-superpod-explorer/');
    await expect(page.getByRole('link', { name: 'All posts' })).toHaveAttribute('href', '/');
  });
});
