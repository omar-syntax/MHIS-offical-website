import { notFound } from "next/navigation";

import { NewsStoryArticle } from "@/components/sections/NewsStoryArticle";
import { getNewsStoryBySlug } from "@/lib/news";

type NewsStoryPageProps = {
  readonly slug: string;
};

export function NewsStoryPage({ slug }: NewsStoryPageProps) {
  const story = getNewsStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return (
    <main id="main-content" className="news-story-page overflow-hidden bg-surface text-ink">
      <section className="news-story-page__shell">
        <NewsStoryArticle post={story} />
      </section>
    </main>
  );
}
