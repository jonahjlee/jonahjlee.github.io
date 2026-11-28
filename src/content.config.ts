import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Projects and blog posts are both "updates".
const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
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

export const collections = { updates };
