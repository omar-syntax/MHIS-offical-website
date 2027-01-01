import type { NewsStory } from "./news-helpers";

export type { NewsStory } from "./news-helpers";
export { getNewsStoryHref, getNewsStorySlug } from "./news-helpers";

import { listPublishedNewsRecords } from "./cms/news-store";
import { getNewsStorySlug } from "./news-helpers";

export async function getPublishedNewsStories(): Promise<readonly NewsStory[]> {
  const records = await listPublishedNewsRecords();
  return records.map((record) => ({
    id: record.id,
    title: record.title,
    slug: record.slug,
    category: record.category,
    date: record.date,
    author: record.author,
    excerpt: record.excerpt,
    body: record.body,
    cover: record.cover,
    gallery: record.gallery,
    status: record.status,
    updatedAt: record.updatedAt,
  }));
}

export async function getNewsStoryBySlug(slug: string): Promise<NewsStory | undefined> {
  const normalized = slug.trim().replace(/^\/+|\/+$/g, "");
  return (await getPublishedNewsStories()).find((story) => getNewsStorySlug(story) === normalized);
}

export async function getNewsStoryParams() {
  return (await getPublishedNewsStories()).map((story) => ({ slug: getNewsStorySlug(story) }));
}
