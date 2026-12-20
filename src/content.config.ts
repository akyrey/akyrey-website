import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_ORDER } from './lib/projects';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(140),
    category: z.enum(CATEGORY_ORDER),
    stack: z.array(z.string()).min(1),
    year: z.string(),
    repo: z.url().optional(),
    url: z.url().optional(),
    install: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
  }),
});

export const collections = { projects };
