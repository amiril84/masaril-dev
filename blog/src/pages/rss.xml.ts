import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BLOG_URL, postUrl, sortPosts } from '../../../src/lib/posts';
import { profile } from '../../../src/data/profile';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS 2.0 (REQUIREMENTS Appendix A.2). */
export const GET: APIRoute = async () => {
  const posts = sortPosts(await getCollection('posts'));
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${postUrl(p.id)}</link>
      <guid isPermaLink="true">${postUrl(p.id)}</guid>
      <description>${esc(p.data.summary)}</description>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <category>${esc(p.data.category)}</category>${p.data.subcategory ? `\n      <category>${esc(p.data.subcategory)}</category>` : ''}
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(profile.name)} · Blog</title>
    <link>${BLOG_URL}/</link>
    <atom:link href="${BLOG_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(profile.writing.subtitle)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
