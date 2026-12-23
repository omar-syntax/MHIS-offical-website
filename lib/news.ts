import { seedData } from "@/lib/cms/seed";
import type { NewsPost } from "@/lib/cms/types";

export type NewsStory = NewsPost;

export function getPublishedNewsStories(): readonly NewsStory[] {
  return seedData.news
    .filter((story) => story.status === "published" && !story.deletedAt)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsStorySlug(story: NewsStory): string {
  return story.slug.split("/").filter(Boolean).at(-1) ?? story.slug;
}

export function getNewsStoryHref(story: NewsStory): string {
  return `/connect/news-stories/${getNewsStorySlug(story)}/`;
}

export function getNewsStoryBySlug(slug: string): NewsStory | undefined {
  const normalized = slug.trim().replace(/^\/+|\/+$/g, "");
  return getPublishedNewsStories().find((story) => getNewsStorySlug(story) === normalized);
}

export function getNewsStoryParams() {
  return getPublishedNewsStories().map((story) => ({ slug: getNewsStorySlug(story) }));
}
