import { expect, test } from '@playwright/test';
import { mockFeed } from './helpers';

// Same order as the header nav and the sections on the home page.
const sections = [
  'about',
  'experience',
  'certifications',
  'projects',
  'portfolio',
  'writing',
  'services',
  'contact',
];

test.describe('navigation anchors (FR-1)', () => {
  test.beforeEach(async ({ page }) => mockFeed(page));

  test('all section ids exist on home', async ({ page }) => {
    await page.goto('/');
    for (const id of ['top', ...sections]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test('sections and the header nav follow the same order', async ({ page }) => {
    await page.goto('/');
    const ids = await page.locator('main section[id]').evaluateAll((els) => els.map((e) => e.id));
    expect(ids.filter((id) => sections.includes(id))).toEqual(sections);
    const hrefs = await page
      .locator('nav[aria-label="Primary"] a')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs.filter((h) => h?.startsWith('/#'))).toEqual(sections.map((id) => `/#${id}`));
  });

  for (const from of ['/', '/portfolio/', '/portfolio/hafalanku/']) {
    test(`header links reach every section from ${from}`, async ({ page, isMobile }) => {
      for (const id of sections) {
        await page.goto(from);
        const label = id[0]!.toUpperCase() + id.slice(1);
        if (isMobile) {
          await page.getByRole('button', { name: 'Open menu' }).click();
          await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: label }).click();
        } else {
          await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label }).click();
        }
        await expect(page).toHaveURL(new RegExp(`/#${id}$`));
        await expect(page.locator(`#${id}`)).toBeInViewport();
      }
    });
  }

  test('mobile menu traps focus and closes with Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Open menu' });
    await button.click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press('Tab');
      const inHeader = await page.evaluate(() => !!document.activeElement?.closest('[data-header]'));
      expect(inHeader).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('skip link moves focus to main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test on desktop');
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
});
