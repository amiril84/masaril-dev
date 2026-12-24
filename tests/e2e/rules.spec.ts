import { expect, test } from '@playwright/test';
import { PAGES, PRIVATE_HOSTS } from './helpers';

test.describe('content rules (FR-3, FR-8, FR-9, privacy)', () => {
  for (const path of ['/', '/portfolio/']) {
    test(`${path} never links directly to a private app (FR-3)`, async ({ page, request }) => {
      await page.goto(path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const host of PRIVATE_HOSTS) {
        expect(hrefs.filter((h) => h.includes(host))).toEqual([]);
      }
      const html = await (await request.get(path)).text();
      for (const host of PRIVATE_HOSTS) expect(html).not.toContain(host);
    });
  }

  test('private case studies show no live link while showLiveLink is false', async ({ page }) => {
    for (const slug of ['english-olympiad-practice', 'spelling-bee-coach', 'hafalanku']) {
      await page.goto(`/portfolio/${slug}/`);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const host of PRIVATE_HOSTS) expect(hrefs.filter((h) => h.includes(host))).toEqual([]);
    }
  });

  test('no placeholder text, private repo, phone number or CV file on any page', async ({ request }) => {
    for (const path of PAGES) {
      const html = await (await request.get(path)).text();
      const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
      expect(text, path).not.toMatch(/\bTBD\b|lorem ipsum/i);
      expect(html, path).not.toContain('english-quiz');
      expect(text, path).not.toMatch(/(\+62|\b08)\d[\d\s-]{7,}/);
      // No CV download (FR-9). Sample research reports under /reports/ are the only allowed documents.
      const docs = [...html.matchAll(/href="([^"]*\.(?:pdf|docx?))"/gi)].map((m) => m[1]);
      expect(
        docs.filter((h) => !/^\/reports\/[a-z0-9-]+\.pdf$/.test(h) || /cv|resume/i.test(h)),
        path,
      ).toEqual([]);
      expect(html, path).not.toContain('hi.amiril@gmail.com');
    }
  });

  test('GB300 shows the disclaimer on its card and case study, plus a Sources section', async ({ page }) => {
    const disclaimer = 'Not affiliated with or endorsed by Dell, NVIDIA or Vertiv';
    await page.goto('/');
    await expect(
      page.locator('article', { hasText: 'GB300 NVL72 Learning Series' }).getByText(disclaimer),
    ).toBeVisible();
    await page.goto('/portfolio/gb300-nvl72-learning-series/');
    await expect(page.getByText(disclaimer).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
    await expect(page.getByText('No internal, confidential or customer information was used.')).toBeVisible();
    await page.goto('/portfolio/nca-aiio-study-site/');
    await expect(
      page.getByText('Unofficial study material. Not affiliated with NVIDIA or Coursera.'),
    ).toBeVisible();
    await page.goto('/portfolio/nca-aiio-quiz/');
    await expect(
      page.getByText('Unofficial study material. Not affiliated with, sponsored by or endorsed by NVIDIA.'),
    ).toBeVisible();
  });

  test('AI Data Center in 3D has a disclaimer and Sources, and never names the employer', async ({
    page,
  }) => {
    const disclaimer = 'Not made, checked or sponsored by NVIDIA or any other company named in the course.';
    await page.goto('/');
    const card = page.locator('article', { hasText: 'AI Data Center in 3D' });
    await expect(card.getByText(disclaimer)).toBeVisible();
    await expect(card.locator('a[href^="https://aidc.masaril.dev"]')).toBeVisible();
    await expect(card).not.toContainText(/Dell/i);
    await page.goto('/portfolio/ai-data-center-in-3d/');
    await expect(page.getByText(disclaimer).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/Dell/i);
  });

  test('email is assembled by JS with a default subject (FR-8)', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('link', { name: 'Email me' });
    await expect(btn).toHaveAttribute(
      'href',
      'mailto:hi.amiril@gmail.com?subject=Hello%20from%20masaril.dev',
    );
    await expect(page.locator('#contact-email a')).toHaveText('hi.amiril@gmail.com');
  });

  test('without JS the email shows the readable fallback', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('#contact-email')).toContainText('hi.amiril [at] gmail [dot] com');
    await ctx.close();
  });

  test('contact lists the channels only, with no CV offer (FR-9)', async ({ page }) => {
    await page.goto('/');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('link', { name: /Email me/ })).toBeVisible();
    await expect(contact).not.toContainText(/CV|Let's talk/);
  });

  test('the current role is shown without naming the employer', async ({ page }) => {
    await page.goto('/');
    const experience = page.locator('#experience');
    await expect(experience.getByText('Principal Program Manager')).toBeVisible();
    await expect(experience.getByRole('heading', { name: 'Current role' })).toBeVisible();
    await expect(experience).not.toContainText(/Dell/i);
    await expect(page.locator('#projects')).not.toContainText(/Dell/i);
  });

  test('only active certifications are listed, each linking to Credly', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#certifications');
    await expect(section.locator('li')).toHaveCount(4);
    for (const name of [
      'Project Management Professional',
      'Professional Scrum Master I',
      'Professional Scrum Product Owner I',
      'Scaled Professional Scrum',
    ]) {
      const link = section.getByRole('link', { name: new RegExp(`^${name} \\(`) });
      await expect(link).toHaveAttribute('href', /^https:\/\/www\.credly\.com\/badges\/[0-9a-f-]{36}$/);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(section).not.toContainText(/NCA-AIIO|Fortinet|Qualys|CyberArk|demonstrated/);
  });
});
