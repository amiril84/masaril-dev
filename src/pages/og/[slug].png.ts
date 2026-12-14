import type { APIRoute, GetStaticPaths } from 'astro';
import { getCaseStudies, categoryMeta } from '../../lib/projects';
import { renderOg, type OgInput } from '../../lib/og';
import { profile } from '../../data/profile';
import { articles } from '../../data/writing';

export const getStaticPaths = (async () => {
  const pages: { params: { slug: string }; props: OgInput }[] = [
    {
      params: { slug: 'home' },
      props: { eyebrow: 'Jakarta · APAC', title: profile.name, subtitle: profile.headline },
    },
    {
      params: { slug: 'portfolio' },
      props: {
        eyebrow: 'Portfolio',
        title: "Things I've built with AI",
        subtitle: 'AI infrastructure · Learning & family · Faith · Video',
      },
    },
  ];
  for (const p of await getCaseStudies()) {
    pages.push({
      params: { slug: p.data.slug },
      props: { eyebrow: `Case study · ${categoryMeta[p.data.category].group}`, title: p.data.title },
    });
  }
  for (const a of articles) {
    pages.push({
      params: { slug: a.slug },
      props: {
        eyebrow: ['Writing', a.category, a.subcategory].filter(Boolean).join(' · '),
        title: a.title,
      },
    });
  }
  return pages;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgInput);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
