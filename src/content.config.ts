import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { companyIds } from './data/companies';
import { postSchema } from './lib/posts';

/** One step in an architecture diagram (rendered as HTML/CSS, FR-4 §6). */
const archNode = z.object({
  label: z.string(),
  detail: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        // ── Core schema (REQUIREMENTS §7.1) ──────────────────────────────
        title: z.string(),
        slug: z.string().regex(/^[a-z0-9-]+$/),
        oneLiner: z.string(),
        category: z.enum(['ai-infra', 'agents', 'learning', 'faith', 'media', 'research', 'professional']),
        visibility: z.enum(['public', 'private']).default('public'),
        status: z.enum(['live', 'in-progress', 'archived']).default('live'),
        liveUrl: z.url().optional(),
        showLiveLink: z.boolean().default(false),
        demoUrl: z.url().optional(),
        repoUrl: z.url().optional(),
        video: z
          .object({
            provider: z.literal('youtube'),
            id: z.string().regex(/^[\w-]{11}$/),
            title: z.string(),
            /** Optional self-hosted poster (no third-party request before click). */
            poster: image().optional(),
          })
          .optional(),
        /** Screenshot in src/assets/projects/ (optimised to AVIF/WebP at build). */
        thumbnail: image().optional(),
        thumbnailAlt: z.string().optional(),
        stack: z.array(z.string()).default([]),
        /** Optional until provided; hidden when empty. */
        year: z.number().int().min(2000).max(2100).optional(),
        order: z.number(),
        featured: z.boolean().default(false),

        // ── Case study content (FR-4). Empty fields hide their section. ─
        caseStudy: z.boolean().default(true),
        seoDescription: z.string().max(170).optional(),
        disclaimer: z.string().optional(),
        problem: z.string().optional(),
        audience: z.string().optional(),
        features: z.array(z.string()).default([]),
        architecture: z
          .object({
            caption: z.string().optional(),
            nodes: z.array(archNode).min(2),
            branches: z
              .array(
                z.object({
                  from: z.string(),
                  title: z.string(),
                  nodes: z.array(archNode).min(1),
                }),
              )
              .default([]),
          })
          .optional(),
        highlights: z.array(z.string()).default([]),
        learned: z.array(z.string()).default([]),
        statusNote: z.string().optional(),
        next: z.string().optional(),
        sources: z
          .object({
            statement: z.string(),
            documents: z.array(z.string()).default([]),
          })
          .optional(),

        /** Downloadable sample (a PDF in public/reports/), shown as a link on the card. */
        download: z
          .object({
            href: z.string().regex(/^\/reports\/[a-z0-9-]+\.pdf$/),
            /** What the PDF is: a slide deck or a written report. */
            kind: z.enum(['slides', 'pages']),
            pages: z.number().int().positive(),
          })
          .optional(),

        /** Portfolio placeholder: card only, no links, labelled "Coming soon". */
        comingSoon: z.boolean().default(false),

        // ── Professional project cards ───────────────────────────────────
        tags: z.array(z.string()).default([]),
        /** Employer the project was delivered at (required for professional projects). */
        company: z.enum(companyIds).optional(),
      })
      .superRefine((p, ctx) => {
        if (p.category !== 'professional' && p.oneLiner.length > 140) {
          ctx.addIssue({
            code: 'custom',
            message: `oneLiner must be ≤ 140 characters (has ${p.oneLiner.length})`,
            path: ['oneLiner'],
          });
        }
        if (p.category === 'professional' && !p.company) {
          ctx.addIssue({
            code: 'custom',
            message: 'professional projects need a company',
            path: ['company'],
          });
        }
        if (p.comingSoon && p.caseStudy) {
          ctx.addIssue({
            code: 'custom',
            message: 'comingSoon entries must set caseStudy: false',
            path: ['caseStudy'],
          });
        }
        if (p.visibility === 'private' && p.showLiveLink && !p.liveUrl && !p.demoUrl) {
          ctx.addIssue({
            code: 'custom',
            message: 'showLiveLink requires liveUrl or demoUrl',
            path: ['showLiveLink'],
          });
        }
        if (p.architecture) {
          const labels = new Set(p.architecture.nodes.map((n) => n.label));
          for (const b of p.architecture.branches) {
            if (!labels.has(b.from)) {
              ctx.addIssue({
                code: 'custom',
                message: `architecture branch "from" must match a node label (got "${b.from}")`,
                path: ['architecture', 'branches'],
              });
            }
          }
        }
      }),
});

/** Blog posts, read here only to list the latest ones in the Writing section. */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './blog/src/content/posts' }),
  schema: postSchema,
});

export const collections = { projects, posts };
