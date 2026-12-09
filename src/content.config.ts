import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Updates (projects and blog posts) and granules share one format.
const entries = (base: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        date: z.coerce.date(),
        summary: z.string().optional(),
        // Thumbnail for lists. An icon is shown when this is left out.
        photo: image().optional(),
        draft: z.boolean().default(false),
      }),
  });

export const collections = {
  updates: entries('./src/content/updates'),
  granules: entries('./src/content/granules'),
};
