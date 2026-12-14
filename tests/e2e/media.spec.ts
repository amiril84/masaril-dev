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
    // The app screenshot is the poster (self-hosted), not the empty typographic panel.
    await expect(play.locator('img')).toHaveAttribute('src', /^\/_astro\//);
    await expect(play.getByText('Walkthrough')).toHaveCount(0);
    const box = await play.boundingBox();
    expect(box && Math.abs(box.width / box.height - 16 / 9)).toBeLessThan(0.02);
    await play.click();
    const iframe = page.locator('iframe[title="Spelling Bee Coach — how it works"]');
    await expect(iframe).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/XtYYNPbqU2k/);
    await expect.poll(() => yt.some((u) => u.includes('youtube-nocookie.com/embed/XtYYNPbqU2k'))).toBe(true);
  });

  test('projects without video show their screenshot, and empty sections stay hidden', async ({ page }) => {
    await mockFeed(page);
    await page.goto('/portfolio/hafalanku/');
    await expect(page.getByRole('img', { name: /Hafalanku's sign-in page/ })).toBeVisible();
    await expect(page.getByText('Walkthrough video coming soon')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'What I learned' })).toHaveCount(0);
  });

  test('video cards play in a pop-up on the same page', async ({ page }) => {
    await mockFeed(page);
    const yt: string[] = [];
    page.on('request', (r) => /youtube|ytimg/.test(r.url()) && yt.push(r.url()));
    await page.goto('/portfolio/');
    const card = page.getByRole('article', { name: 'Earned Value Management' });
    await expect(card.getByRole('list', { name: 'Tech stack' })).toContainText('ElevenLabs');
    await expect(card.locator('img[alt*="Earned Value Management compares"]')).toBeVisible();
    expect(yt).toEqual([]);

    // The thumbnail with its play mark is the only "watch" control on the card.
    await expect(card.getByText('Watch video')).toHaveCount(0);
    const watch = card.getByRole('link', { name: 'Watch video: Earned Value Management' });
    await expect(watch).toHaveAttribute('href', 'https://www.youtube.com/watch?v=6nsMlsqCqfM');
    await watch.click();
    const dialog = page.getByRole('dialog', { name: 'Earned Value Management' });
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/\/portfolio\/$/);
    await expect(dialog.locator('iframe')).toHaveAttribute(
      'src',
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/6nsMlsqCqfM/,
    );
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.locator('dialog iframe')).toHaveCount(0);

    // The other card works the same; the close button closes it.
    await page
      .getByRole('article', { name: 'Incident vs Problem Management' })
      .getByRole('link', { name: 'Watch video: Incident vs Problem Management' })
      .click();
    const dialog2 = page.getByRole('dialog', { name: 'Incident vs Problem Management' });
    await expect(dialog2.locator('iframe')).toHaveAttribute('src', /embed\/XoXvcd3ajok/);
    await dialog2.getByRole('button', { name: 'Close video' }).click();
    await expect(dialog2).toBeHidden();
  });
});
