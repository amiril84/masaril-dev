import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { postSchema } from '../../src/lib/posts';

/** One Markdown file per post. The schema is shared with masaril.dev (Writing section). */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: postSchema,
});

export const collections = { posts };
