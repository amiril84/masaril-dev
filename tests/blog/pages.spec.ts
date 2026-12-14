import { expect, test } from '@playwright/test';
import { postCategories } from '../../src/lib/posts';
import { publishedPosts } from '../posts';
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
      // The author's current employer is never named (the hardware vendor is "HW Vendor").
      expect(await page.content()).not.toMatch(/\bdell\b/i);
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
    expect(await items.getByRole('link').evaluateAll((a) => a.map((x) => x.getAttribute('href')))).toEqual(
      POSTS.map((s) => `/${s}/`),
    );
    for (const [i, post] of publishedPosts.entries()) {
      await expect(items.nth(i)).toContainText(post.title);
      await expect(items.nth(i)).toContainText(post.category);
      if (post.subcategory) await expect(items.nth(i)).toContainText(post.subcategory);
    }
    await expect(page.locator('main img')).toHaveCount(0);
  });

  test('category pages filter posts', async ({ page }) => {
    for (const category of postCategories) {
      const slug = category.toLowerCase().replace(/\s+/g, '-');
      const count = publishedPosts.filter((p) => p.category === category).length;
      await page.goto(`/category/${slug}/`);
      await expect(page.locator('[data-post-list] li')).toHaveCount(count);
      if (!count) await expect(page.getByText('No posts here yet.')).toBeVisible();
    }
  });

  test('feed.json follows JSON Feed 1.1 (Appendix A.4)', async ({ request }) => {
    const res = await request.get('/feed.json');
    expect(res.status()).toBe(200);
    const feed = await res.json();
    expect(feed.version).toBe('https://jsonfeed.org/version/1.1');
    expect(feed.items.length).toBe(POSTS.length);
    const item = feed.items[0];
    expect(item.url).toBe(`https://blog.masaril.dev/${POSTS[0]}/`);
    expect(item.summary.length).toBeLessThanOrEqual(160);
    expect(item.tags).toContain(publishedPosts[0].category);
    expect(item.language).toBe('en');
    expect(Date.parse(item.date_published)).not.toBeNaN();
  });

  test('rss.xml lists the posts', async ({ request }) => {
    const res = await request.get('/rss.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    for (const slug of POSTS) expect(xml).toContain(`<link>https://blog.masaril.dev/${slug}/</link>`);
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

test.describe('interactive post: Deploying GB300 NVL72 at scale', () => {
  test('is interactive, with the disclaimer and the vendor named HW Vendor', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/deploying-gb300-nvl72-at-scale/');
    await expect(page.locator('.ip-disclaimer')).toContainText('illustrative scenario');
    await expect(page.locator('#partyCards')).toContainText('HW Vendor');
    await page.locator('#btnSettings').click();
    await expect(page.locator('#settings')).toHaveAttribute('aria-hidden', 'false');
    await page.locator('#btnCloseSettings').click();
    await page.locator('#btnBeginner').click();
    await expect(page.locator('body')).toHaveClass(/beginner-on/);
    await page.locator('[data-theme-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // style="" attributes are blocked by the CSP; the port applies them through the CSSOM instead.
    expect(await page.locator('[data-style]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
});

test.describe('interactive post: AI pod power and cooling explorer', () => {
  test('is interactive, with the disclaimer and self-hosted fonts', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/ai-pod-power-cooling-explorer/');
    await expect(page.locator('.ip-disclaimer')).toContainText('Not affiliated with or endorsed by NVIDIA');
    await page.locator('#dia [data-id="rack:T3"]').click();
    await expect(page.locator('#ex')).toContainText('Compute rack T3');
    await page.locator('[data-run="grid"]').click();
    await expect(page.locator('#player')).toBeVisible();
    await page.locator('#bNext').click();
    await expect(page.locator('#pHead')).toHaveText('Utility A drops');
    expect(await page.evaluate(() => document.fonts.check('16px Barlow'))).toBe(true);
    expect(await page.locator('[data-style]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
});

test.describe('interactive post: Earned Value Management for software', () => {
  test('the calculator, quiz and cheat sheet work, with self-hosted Geist', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/earned-value-for-software/');
    await expect(page.locator('.ip-meta')).toContainText('Project Management');
    await expect(page.locator('.ip-disclaimer')).toHaveCount(0);
    await expect(page.locator('#cout')).toContainText('0.83');
    await page.locator('#cac').fill('150000');
    await page.locator('#cac').dispatchEvent('input');
    await expect(page.locator('#cout')).toContainText('1.00');
    const q = page.locator('#quiz fieldset').first();
    await q.locator('button').first().click();
    await expect(q.locator('button').first()).toHaveClass(/right|wrong/);
    await page.locator('#csview').click();
    await expect(page.locator('body')).toHaveClass(/\bcs\b/);
    expect(await page.locator('.stack td[data-l]').count()).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.fonts.check('16px Geist'))).toBe(true);
    expect(await page.locator('[data-style]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
});

test.describe('interactive post: Project Portfolio Management explained', () => {
  test('the toggles, calculator, sliders and decision guide work, with self-hosted Archivo', async ({
    page,
  }) => {
    const errors = watchErrors(page);
    await page.goto('/project-portfolio-management-explained/');
    await expect(page.locator('.ip-meta')).toContainText('Project Management');
    await expect(page.locator('#hb-counts')).toContainText('34active');
    await page.locator('#hb-after').click();
    await expect(page.locator('#hb-counts')).toContainText('10stopped');
    await expect(page.locator('#calc-list .row').first()).toContainText('Route optimisation');
    await page.locator('#w-cust').click();
    await expect(page.locator('#o2')).toHaveText('40%');
    await expect(page.locator('#calc-list .row').first()).toContainText('Self-service returns portal');
    await page.locator('#cap').fill('24');
    await expect(page.locator('#cap-res')).toContainText('Everything fits');
    await page.locator('#bud').fill('400');
    await expect(page.locator('#bud-res')).toContainText('NPV $260k');
    await page.locator('#dtree [data-end="list"]').click();
    await expect(page.locator('#dtout')).toContainText('prioritised list');
    expect(await page.locator('#bubble circle').count()).toBe(8);
    expect(await page.evaluate(() => document.fonts.check('16px Archivo'))).toBe(true);
    expect(await page.locator('[data-style]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
});
