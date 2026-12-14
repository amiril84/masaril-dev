import { getCollection, type CollectionEntry } from 'astro:content';
import { companies, companyIds } from '../data/companies';

export type Project = CollectionEntry<'projects'>;
export type ProjectData = Project['data'];
export type Category = ProjectData['category'];

/** Display labels per category (REQUIREMENTS §6.5, FR-6). */
export const categoryMeta: Record<Category, { group: string; filter: string; short: string; note?: string }> =
  {
    'ai-infra': {
      group: 'AI Infrastructure learning',
      filter: 'AI Infrastructure',
      short: 'AI infrastructure',
    },
    agents: { group: 'AI agents', filter: 'AI agents', short: 'AI agents' },
    learning: { group: 'Learning & family', filter: 'Learning & family', short: 'Learning & family' },
    faith: { group: 'Faith', filter: 'Faith', short: 'Faith' },
    media: { group: 'Video & media', filter: 'Video & media', short: 'Video & media' },
    research: {
      group: 'Research reports',
      filter: 'Research reports',
      short: 'Research',
      note: 'Human and AI collaboration: produced with AI, with the data validated for accuracy.',
    },
    professional: { group: 'Professional work', filter: 'Professional work', short: 'Professional' },
  };

export const categoryOrder: Category[] = [
  'ai-infra',
  'agents',
  'learning',
  'faith',
  'media',
  'research',
  'professional',
];

/** Portfolio categories (everything Amiril built himself), in display order. */
export const portfolioCategories: Category[] = categoryOrder.filter((c) => c !== 'professional');

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

export async function getAllProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort(byOrder);
}

/** Personal portfolio: everything except professional projects. */
export async function getPortfolio(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.category !== 'professional');
}

export async function getProfessionalWork(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.category === 'professional');
}

/** Professional projects grouped by employer, most recent employer first. */
export async function getProfessionalByCompany() {
  const work = await getProfessionalWork();
  return [...companyIds]
    .reverse()
    .map((id) => ({ company: companies[id], items: work.filter((p) => p.data.company === id) }))
    .filter((g) => g.items.length > 0);
}

/** Projects that get their own /portfolio/<slug>/ page, in display order. */
export async function getCaseStudies(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.caseStudy);
}

export function projectPath(p: { data: { slug: string } }): string {
  return `/portfolio/${p.data.slug}/`;
}

/** Group a list of projects by category, preserving category order. */
export function groupByCategory(list: Project[]) {
  return categoryOrder
    .map((c) => ({ category: c, meta: categoryMeta[c], items: list.filter((p) => p.data.category === c) }))
    .filter((g) => g.items.length > 0);
}
