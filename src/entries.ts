import { getCollection } from 'astro:content';

export type Section = 'updates' | 'granules';

// Drafts show in `npm run dev` but are left out of the published site.
export async function getEntries(section: Section) {
  const entries = await getCollection(section, ({ data }) => !(import.meta.env.PROD && data.draft));
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
