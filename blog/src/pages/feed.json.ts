import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BLOG_URL, postUrl, sortPosts } from '../../../src/lib/posts';
import { profile } from '../../../src/data/profile';

/** JSON Feed 1.1 (REQUIREMENTS Appendix A.4). */
export const GET: APIRoute = async () => {
  const posts = sortPosts(await getCollection('posts'));
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${profile.name} · Blog`,
    home_page_url: `${BLOG_URL}/`,
    feed_url: `${BLOG_URL}/feed.json`,
    description: profile.writing.subtitle,
    authors: [{ name: profile.name, url: 'https://masaril.dev' }],
    items: posts.map((p) => ({
      id: postUrl(p.id),
      url: postUrl(p.id),
      title: p.data.title,
      summary: p.data.summary,
      date_published: p.data.date.toISOString(),
      tags: [p.data.category, p.data.subcategory].filter(Boolean),
      language: p.data.language,
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
  });
};
