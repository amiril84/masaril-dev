import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { categorySlug, formatPostDate, postUrl, sortPosts, type PostData } from '../../src/lib/posts';

const POSTS_DIR = 'blog/src/content/posts';
const PAGES_DIR = 'blog/src/pages';

const files = readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
const frontmatter = (src: string) => src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';

describe('blog posts', () => {
  it('every interactive post has its own page, and every other post has a body', () => {
    for (const f of files) {
      const slug = f.replace(/\.md$/, '');
      const src = readFileSync(join(POSTS_DIR, f), 'utf8');
      const fm = frontmatter(src);
      if (/^interactive:\s*true\s*$/m.test(fm)) {
        expect(existsSync(join(PAGES_DIR, `${slug}.astro`)), `${slug}.astro`).toBe(true);
      } else {
        expect(src.slice(src.indexOf('---', 3) + 3).trim().length, `${f} body`).toBeGreaterThan(0);
      }
    }
  });

  it('sorts newest first and leaves drafts out', () => {
    const base: Omit<PostData, 'date' | 'draft'> = {
      title: 't',
      summary: 's',
      category: 'Technology',
      language: 'en',
      interactive: false,
    };
    const posts = [
      { id: 'old', data: { ...base, date: new Date('2026-01-01'), draft: false } },
      { id: 'draft', data: { ...base, date: new Date('2026-12-31'), draft: true } },
      { id: 'new', data: { ...base, date: new Date('2026-06-01'), draft: false } },
    ];
    expect(sortPosts(posts).map((p) => p.id)).toEqual(['new', 'old']);
  });

  it('builds blog URLs and category slugs', () => {
    expect(postUrl('my-post')).toBe('https://blog.masaril.dev/my-post/');
    expect(categorySlug('Daily Life')).toBe('daily-life');
    expect(categorySlug('Project Management')).toBe('project-management');
    expect(formatPostDate(new Date('2026-12-14T00:00:00Z'))).toBe('14 Dec 2026');
  });
});
