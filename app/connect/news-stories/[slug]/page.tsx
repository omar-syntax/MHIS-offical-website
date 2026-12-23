import type { Metadata } from "next";

import { NewsStoryPage } from "@/components/pages/NewsStoryPage";
import { getNewsStoryBySlug, getNewsStoryParams } from "@/lib/news";

type NewsStoryRouteProps = {
  readonly params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNewsStoryParams();
}

export async function generateMetadata({ params }: NewsStoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getNewsStoryBySlug(slug);

  if (!story) {
    return {};
  }

  return {
    title: story.title,
    description: story.excerpt,
  };
}

export default async function NewsStoryRoute({ params }: NewsStoryRouteProps) {
  const { slug } = await params;

  return <NewsStoryPage slug={slug} />;
}
