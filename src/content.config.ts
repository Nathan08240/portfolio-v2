import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.union([z.number(), z.string()]),
      context: z.string().optional(),
      role: z.string(),
      stack: z.array(z.string()).default([]),
      mark: z.string().optional(), // texte de la vignette sans image
      order: z.number().default(99),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      links: z
        .object({ demo: z.url().optional(), repo: z.url().optional() })
        .default({}),
      draft: z.boolean().default(false),
    }),
});

const experiences = defineCollection({
  loader: file('./src/content/experiences.yaml'),
  schema: z.object({
    kind: z.enum(['work', 'education']),
    title: z.string(),
    org: z.string(),
    contract: z.string().optional(),
    place: z.string().optional(),
    start: z.string(), // AAAA-MM
    end: z.string().optional(), // vide = en cours
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, experiences };
