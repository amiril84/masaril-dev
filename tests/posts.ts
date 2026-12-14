import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The published blog posts, read from blog/src/content/posts/*.md (newest first, drafts left out),
 * so the tests of both sites follow the content: a new post needs no edits to the shared checks,
 * only its own interaction test.
 */
export interface PostInfo {
  slug: string;
  title: string;
  category: string;
  subcategory?: string;
  date: Date;
  interactive: boolean;
}

const POSTS_DIR = 'blog/src/content/posts';

const field = (fm: string, name: string) => {
  const v = fm.match(new RegExp(`^${name}:\\s*(.+?)\\s*$`, 'm'))?.[1];
  return v?.startsWith('"') ? (JSON.parse(v) as string) : v?.replace(/^'(.*)'$/, '$1');
};

const frontmatter = (file: string) =>
  readFileSync(join(POSTS_DIR, file), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';

export const publishedPosts: PostInfo[] = readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ f, fm: frontmatter(f) }))
  .filter(({ fm }) => field(fm, 'draft') !== 'true')
  .map(({ f, fm }) => ({
    slug: f.replace(/\.md$/, ''),
    title: field(fm, 'title') ?? '',
    category: field(fm, 'category') ?? '',
    subcategory: field(fm, 'subcategory'),
    date: new Date(field(fm, 'date') ?? ''),
    interactive: field(fm, 'interactive') === 'true',
  }))
  .sort((a, b) => b.date.getTime() - a.date.getTime());
