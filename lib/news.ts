export type NewsStory = {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  body: string;
  cover: string;
  gallery: string[];
  status: "draft" | "published" | "archived";
  updatedAt: string;
  deletedAt?: string;
};

/**
 * Public news feed source.
 * No recent MHIS news articles are currently published on mhischool.net/news/
 * (only legacy WordPress placeholder posts remain), so the feed starts empty
 * rather than displaying invented school stories.
 */
const publishedNews: readonly NewsStory[] = [];

export function getPublishedNewsStories(): readonly NewsStory[] {
  return publishedNews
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
