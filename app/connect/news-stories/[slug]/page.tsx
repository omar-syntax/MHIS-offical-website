import { PageJsonLd } from "@/components/seo/StructuredData";

import { NewsStoryPage } from "@/components/pages/NewsStoryPage";
import { getNewsStoryBySlug, getNewsStoryParams, getNewsStoryHref } from "@/lib/news";
import { getNewsStoryMetadata } from "@/lib/seo/routes";

type NewsStoryRouteProps = {
  readonly params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsStoryParams();
}

export async function generateMetadata({ params }: NewsStoryRouteProps) {
  const { slug } = await params;
  const story = getNewsStoryBySlug(slug);

  if (!story) {
    return {};
  }

  return getNewsStoryMetadata(story);
}

export default async function NewsStoryRoute({ params }: NewsStoryRouteProps) {
  const { slug } = await params;

  const story = getNewsStoryBySlug(slug);

  if (!story) {
    return <NewsStoryPage slug={slug} />;
  }

  return (
    <>
      <PageJsonLd path={getNewsStoryHref(story)} />
      <NewsStoryPage slug={slug} />
    </>
  );
}
