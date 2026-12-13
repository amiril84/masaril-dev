import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type ProjectData = Project['data'];
export type Category = ProjectData['category'];

/** Display labels per category (REQUIREMENTS §6.5, FR-6). */
export const categoryMeta: Record<Category, { group: string; filter: string; short: string }> = {
  'ai-infra': {
    group: 'AI Infrastructure learning',
    filter: 'AI Infrastructure',
    short: 'AI infrastructure',
  },
  learning: { group: 'Learning & family', filter: 'Learning & family', short: 'Learning & family' },
  faith: { group: 'Faith', filter: 'Faith', short: 'Faith' },
  professional: { group: 'Professional work', filter: 'Professional work', short: 'Professional' },
};

export const categoryOrder: Category[] = ['ai-infra', 'learning', 'faith', 'professional'];

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

export async function getAllProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort(byOrder);
}

/** Self-built apps (everything except professional work). */
export async function getApps(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.category !== 'professional');
}

export async function getProfessionalWork(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.category === 'professional');
}

/** Projects that get their own /projects/<slug>/ page, in display order. */
export async function getCaseStudies(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.data.caseStudy);
}

export function projectPath(p: { data: { slug: string } }): string {
  return `/projects/${p.data.slug}/`;
}

/** Group a list of projects by category, preserving category order. */
export function groupByCategory(list: Project[]) {
  return categoryOrder
    .map((c) => ({ category: c, meta: categoryMeta[c], items: list.filter((p) => p.data.category === c) }))
    .filter((g) => g.items.length > 0);
}
