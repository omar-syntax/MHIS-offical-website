import { NewsStoryArticle } from "@/components/sections/NewsStoryArticle";
import { getNewsStoryBySlug } from "@/lib/news";

type NewsStoryPageProps = { readonly slug: string; };

export async function NewsStoryPage({ slug }: NewsStoryPageProps) {
  const story = await getNewsStoryBySlug(slug);
  return <main id="main-content" className="news-story-page overflow-hidden bg-surface text-ink"><section className="news-story-page__shell">{story ? <NewsStoryArticle post={story} /> : <div className="rounded-[24px] border border-line bg-white/70 p-8 text-center"><h1 className="m-0 font-display text-[clamp(34px,4vw,52px)] font-normal">School News</h1><p className="mt-4 font-ui text-base leading-7 text-ink-muted">No story is available for this page. Please return to the news overview.</p></div>}</section></main>; }
