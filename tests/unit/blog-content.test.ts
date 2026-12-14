import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContent, checkCsp } from '../../scripts/lib/blog-rules.mjs';

/**
 * Every post's source files follow the content rules (scripts/lib/blog-rules.mjs), whether the
 * post was ported by scripts/blog-port.mjs or written by hand: no employer name, no "TBD", no
 * private-app links, no e-mail or phone number, and fragments the CSP accepts.
 */
const BLOG = 'blog/src';
const slugs = readdirSync(join(BLOG, 'content/posts'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''));

const sources = (slug: string) =>
  [
    `content/posts/${slug}.md`,
    `pages/${slug}.astro`,
    `fragments/${slug}.html`,
    `scripts/${slug}.js`,
    `styles/${slug}.css`,
  ]
    .map((p) => join(BLOG, p))
    .filter((p) => existsSync(p));

describe('blog post content', () => {
  for (const slug of slugs) {
    it(`${slug} follows the content rules`, () => {
      for (const file of sources(slug)) {
        const { errors } = checkContent(readFileSync(file, 'utf8'), file);
        expect(errors, file).toEqual([]);
      }
    });

    const fragment = join(BLOG, 'fragments', `${slug}.html`);
    if (existsSync(fragment)) {
      it(`${slug}: the fragment passes the CSP, with one <h1> and one <main id="main"> (here or in its page)`, () => {
        const html = readFileSync(fragment, 'utf8');
        expect(checkCsp(html, fragment)).toEqual([]);
        const page = readFileSync(join(BLOG, 'pages', `${slug}.astro`), 'utf8');
        expect(`${html}${page}`.match(/<main\b[^>]*\sid="main"/g)?.length).toBe(1);
        expect(html.match(/<h1\b/g)?.length).toBe(1);
      });
    }
  }

  it('the rules catch what they should', () => {
    expect(checkContent('Built by Dell.').errors).toHaveLength(1);
    expect(checkContent('Owner: TBD').errors).toHaveLength(1);
    expect(checkContent('see https://spellingbee.masaril.dev/').errors).toHaveLength(1);
    expect(checkContent('mail me@example.com').errors).toHaveLength(1);
    expect(checkContent('call +62 812 3456 7890').errors).toHaveLength(1);
    expect(checkContent('500 racks, 1,250,000 W, HW Vendor').errors).toEqual([]);
    expect(checkContent('NVIDIA GB300').asks).toHaveLength(1);
    expect(checkCsp('<p style="color:red" onclick="x()">')).toHaveLength(2);
    expect(checkCsp('<p class="a">ok</p>')).toEqual([]);
  });
});
