// Every project and role, for the list on the home page and in the full portfolio PDF
// (placeholders stay off both)
import { getCollection } from 'astro:content';

export type Row = { title: string; course: string; outcome?: string; date: string; href: string; cover?: ImageMetadata; fields: string[] };

export async function getRows(): Promise<Row[]> {
  const experienceRows: Row[] = (await getCollection('experience'))
    .filter((e) => e.data.categories.length > 0)
    .sort((a, b) => a.data.order - b.data.order)
    .map((e) => ({
      title: `${e.data.organization.replace(/ in the US$/, '')} internship`,
      course: e.data.title,
      date: e.data.dates.replace(/^\w+ (\d{4}) to \w+ (\d{4})$/, '$1 to $2'),
      href: `/experience/${e.id}/`,
      cover: e.data.cover,
      fields: e.data.categories.map((c) => c.category),
    }));
  const projectRows: Row[] = (await getCollection('projects'))
    .filter((p) => !p.data.placeholder)
    .sort((a, b) => a.data.order - b.data.order)
    .map((p) => ({
      title: p.data.title,
      course: p.data.course ?? p.data.role,
      outcome: p.data.outcome,
      date: p.data.date,
      href: `/projects/${p.id}/`,
      cover: p.data.cover ?? p.data.gallery?.[0]?.images?.[0]?.src,
      fields: p.data.categories.map((c) => c.category),
    }));
  return [...experienceRows, ...projectRows];
}
