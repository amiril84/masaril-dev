/**
 * Articles published on masaril.dev itself (Writing section, REQUIREMENTS §6.9).
 * Newest first. They show above the blog feed (or its "coming soon" card) on the Home page.
 */
import type { ImageMetadata } from 'astro';
import gb300SuperpodExplorer from '../assets/writing/gb300-superpod-explorer.png';

export interface Article {
  slug: string;
  title: string;
  /** One or two sentences, shown under the title. */
  summary: string;
  /** ISO date the article was published on the site. */
  date: string;
  category: 'Technology' | 'Islam' | 'Daily Life';
  subcategory?: string;
  language: 'EN' | 'ID';
  /** Short format label, e.g. "Interactive". */
  format?: string;
  thumbnail?: ImageMetadata;
  thumbnailAlt?: string;
}

export const articles: Article[] = [
  {
    slug: 'gb300-superpod-explorer',
    title: 'NVIDIA DGX SuperPOD with GB300, explained by clicking',
    summary:
      'NVIDIA’s reference network drawing, redrawn so you can explore it: click any switch, rack or cable, break things in a failure simulator and watch how AI workloads move data.',
    date: '2026-12-14',
    category: 'Technology',
    subcategory: 'AI Infrastructure',
    language: 'EN',
    format: 'Interactive',
    thumbnail: gb300SuperpodExplorer,
    thumbnailAlt:
      'The DGX SuperPOD network drawing: two spine switches highlighted in yellow above compute, storage and management leaves, eight GB300 racks, storage and management nodes.',
  },
];

export const articlePath = (slug: string) => `/writing/${slug}/`;
