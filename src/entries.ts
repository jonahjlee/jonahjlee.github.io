import { getCollection } from 'astro:content';

// Drafts show in `npm run dev` but are left out of the published site.
export async function getUpdates() {
  const updates = await getCollection('updates', ({ data }) => !(import.meta.env.PROD && data.draft));
  return updates.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
