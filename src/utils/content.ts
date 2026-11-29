import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type ArticleEntry = CollectionEntry<'articles'>;

export async function getPillarEntry(sectionSlug: string) {
  return getEntry('pillars', sectionSlug);
}

export function getArticleSlug(entry: ArticleEntry): string {
  const parts = entry.id.split('/');
  const last = parts[parts.length - 1] || entry.id;
  return last.replace(/\.md$/, '');
}

export async function getSectionArticles(sectionSlug: string) {
  const all = await getCollection('articles', (e) => e.data.section === sectionSlug);
  return all.map((entry) => {
    const slug = getArticleSlug(entry);
    return {
      entry,
      slug,
      href: `/${sectionSlug}/${slug}/`,
      title: entry.data.title,
      description: entry.data.description,
      primaryKeyword: entry.data.primaryKeyword,
      dataStatus: entry.data.dataStatus,
      updatedAt: entry.data.updatedAt,
      subcategory: entry.data.subcategory,
    };
  });
}
