import { expect, test } from '@playwright/test';
import { mockFeed } from './helpers';

/** Records data-theme at the moment <body> is first inserted, i.e. before first paint. */
async function themeAtFirstBody(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __themeAtBody?: string | null };
    const obs = new MutationObserver(() => {
      if (document.body && w.__themeAtBody === undefined) {
        w.__themeAtBody = document.documentElement.getAttribute('data-theme');
        obs.disconnect();
      }
    });
    obs.observe(document, { childList: true, subtree: true });
  });
}

test.describe('dark mode (FR-10)', () => {
  test.beforeEach(async ({ page }) => mockFeed(page));

  test('follows prefers-color-scheme with no flash', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await themeAtFirstBody(page);
    await page.goto('/');
    expect(await page.evaluate(() => (window as unknown as { __themeAtBody?: string }).__themeAtBody)).toBe(
      'dark',
    );
    const bg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
    expect(bg).toBe('rgb(18, 18, 18)');
    await ctx.close();
  });

  test('a stored choice wins over the OS setting, before first paint', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'light' });
    const page = await ctx.newPage();
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
    await themeAtFirstBody(page);
    await page.goto('/portfolio/');
    expect(await page.evaluate(() => (window as unknown as { __themeAtBody?: string }).__themeAtBody)).toBe(
      'dark',
    );
    await ctx.close();
  });

  test('the bootstrap script runs before any stylesheet', async ({ request }) => {
    const html = await (await request.get('/')).text();
    const head = html.slice(0, html.indexOf('</head>'));
    const scriptAt = head.indexOf("localStorage.getItem('theme')");
    const cssAt = head.indexOf('rel="stylesheet"');
    expect(scriptAt).toBeGreaterThan(0);
    expect(cssAt === -1 || scriptAt < cssAt).toBe(true);
  });

  test('toggle has aria-label/aria-pressed and persists', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Dark theme' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('still works when localStorage throws', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new Error('blocked');
        },
      });
    });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await page.getByRole('button', { name: 'Dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light/);
    expect(errors).toEqual([]);
  });
});
