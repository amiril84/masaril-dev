import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg, type OgInput } from '../../../../src/lib/og';
import { profile } from '../../../../src/data/profile';
import { sortPosts } from '../../../../src/lib/posts';

export const getStaticPaths = (async () => {
  const pages: { params: { slug: string }; props: OgInput }[] = [
    {
      params: { slug: 'home' },
      props: {
        eyebrow: 'blog.masaril.dev',
        title: profile.writing.title,
        subtitle: 'Technology · Project Management · Islam · Daily Life',
      },
    },
  ];
  for (const p of sortPosts(await getCollection('posts'))) {
    pages.push({
      params: { slug: p.id },
      props: {
        eyebrow: [p.data.category, p.data.subcategory].filter(Boolean).join(' · '),
        title: p.data.title,
      },
    });
  }
  return pages;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgInput);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
