/**
 * Blog posts (blog.masaril.dev). The posts live in blog/src/content/posts/*.md and are read at
 * build time by both sites: the blog renders them, and the Writing section on masaril.dev lists
 * the latest ones (REQUIREMENTS §6.9, decision 11 in §14). This module holds what both share.
 */
import { z } from 'astro/zod';

export const BLOG_URL = 'https://blog.masaril.dev';

export const postCategories = ['Technology', 'Project Management', 'Islam', 'Daily Life'] as const;
export type PostCategory = (typeof postCategories)[number];

export const postSchema = z.object({
  /** Short title, shown in lists and as the page heading. */
  title: z.string().min(1),
  /** One-sentence description, shown under the title in lists (JSON Feed `summary`, ≤ 160). */
  summary: z.string().min(1).max(160),
  date: z.coerce.date(),
  category: z.enum(postCategories),
  /** Optional sub-category, e.g. "AI Infrastructure". */
  subcategory: z.string().optional(),
  language: z.enum(['en', 'id']).default('en'),
  /**
   * An uploaded interactive HTML article. Its page is blog/src/pages/<slug>.astro rather than the
   * Markdown template, and the .md file only carries the metadata.
   */
  interactive: z.boolean().default(false),
  /** Drafts are left out of every list, the feeds and the build. */
  draft: z.boolean().default(false),
});
export type PostData = z.infer<typeof postSchema>;

type PostLike = { id: string; data: PostData };

/** Published posts, newest first. */
export function sortPosts<T extends PostLike>(posts: T[]): T[] {
  return posts.filter((p) => !p.data.draft).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postPath = (slug: string) => `/${slug}/`;
export const postUrl = (slug: string) => `${BLOG_URL}${postPath(slug)}`;

export const categorySlug = (c: PostCategory) => c.toLowerCase().replace(/\s+/g, '-');

export function formatPostDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(typeof date === 'string' ? new Date(date) : date);
}

export const languageLabel = (l: PostData['language']) => l.toUpperCase();
