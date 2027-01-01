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

export function getNewsStorySlug(story: NewsStory): string {
  return story.slug.split("/").filter(Boolean).at(-1) ?? story.slug;
}

export function getNewsStoryHref(story: NewsStory): string {
  return `/connect/news-stories/${getNewsStorySlug(story)}/`;
}
