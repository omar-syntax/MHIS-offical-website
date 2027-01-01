import { ArticleJsonLd, PageJsonLd } from "@/components/seo/StructuredData";
import { NewsStoryPage } from "@/components/pages/NewsStoryPage";
import { getNewsStoryBySlug, getNewsStoryParams, getNewsStoryHref } from "@/lib/news";
import { getNewsStoryMetadata } from "@/lib/seo/routes";

type NewsStoryRouteProps = {
  readonly params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return await getNewsStoryParams();
}

export async function generateMetadata({ params }: NewsStoryRouteProps) {
  const { slug } = await params;
  const story = await getNewsStoryBySlug(slug);
  return story ? getNewsStoryMetadata(story) : {};
}

export default async function NewsStoryRoute({ params }: NewsStoryRouteProps) {
  const { slug } = await params;
  const story = await getNewsStoryBySlug(slug);

  if (!story) {
    return <NewsStoryPage slug={slug} />;
  }

  return (
    <>
      <PageJsonLd path={getNewsStoryHref(story)} />
      <ArticleJsonLd story={story} />
      <NewsStoryPage slug={slug} />
    </>
  );
}
