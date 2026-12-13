import { expect, test } from '@playwright/test';
import { PAGES, mockFeed, watchErrors } from './helpers';

test.describe('pages (FR-1, FR-12, §10 SEO)', () => {
  for (const path of PAGES) {
    test(`${path} returns 200 with unique SEO tags and no errors`, async ({ page }) => {
      const errors = watchErrors(page);
      await mockFeed(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('main#main')).toBeVisible();
      await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://masaril.dev${path}`,
      );
      await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute(
        'content',
        /\/og\/.+\.png$/,
      );
      expect(await page.locator('h1').count()).toBe(1);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }

  test('titles and descriptions are unique', async ({ page }) => {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const path of PAGES) {
      await mockFeed(page);
      await page.goto(path);
      titles.add(await page.title());
      descs.add((await page.locator('meta[name="description"]').getAttribute('content')) ?? '');
    }
    expect(titles.size).toBe(PAGES.length);
    expect(descs.size).toBe(PAGES.length);
  });

  test('home has the required title, description and Person JSON-LD', async ({ page }) => {
    await mockFeed(page);
    await page.goto('/');
    await expect(page).toHaveTitle('Amiril Muslimin · AI Infrastructure');
    const ld = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').first().textContent()) ?? '{}',
    );
    expect(ld['@type']).toBe('Person');
    expect(ld.sameAs).toEqual(['https://www.linkedin.com/in/amirilm/', 'https://github.com/amiril84']);
  });

  test('unknown URLs get the styled 404 page with links home and to the portfolio', async ({ page }) => {
    const res = await page.goto('/this-does-not-exist/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText("This page doesn't exist.");
    await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
    await expect(page.getByRole('link', { name: 'Browse the portfolio' })).toHaveAttribute(
      'href',
      '/portfolio/',
    );
  });

  test('old /projects/ URLs redirect permanently to /portfolio/', async ({ request }) => {
    for (const [from, to] of [
      ['/projects', '/portfolio/'],
      ['/projects/', '/portfolio/'],
      ['/projects/hafalanku/', '/portfolio/hafalanku/'],
    ]) {
      const res = await request.get(from!, { maxRedirects: 0 });
      expect(res.status(), from).toBe(301);
      expect(new URL(res.headers()['location']!, 'http://x').pathname, from).toBe(to);
    }
  });

  test('sitemap, robots and security headers are served', async ({ request }) => {
    expect((await request.get('/robots.txt')).status()).toBe(200);
    const sm = await (await request.get('/sitemap-0.xml')).text();
    for (const path of PAGES) expect(sm).toContain(`https://masaril.dev${path}`);
    expect(sm).not.toContain('/404');
    const res = await request.get('/');
    const h = res.headers();
    expect(h['content-security-policy']).toContain('frame-src https://www.youtube-nocookie.com');
    expect(h['content-security-policy']).toContain('connect-src');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['permissions-policy']).toBeTruthy();
  });
});
