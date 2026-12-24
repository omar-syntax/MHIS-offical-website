import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/search-results/");

import { siteContent } from "@/lib/constants/site";

type SearchResultsPageProps = {
  readonly searchParams: Promise<{ q?: string | string[] }>;
};

export default async function SearchResultsPage({ searchParams }: SearchResultsPageProps) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;

  return (
    <main id="main-content" className="min-h-screen bg-surface">
      <PageJsonLd path="/search-results/" />
      <section className="content-container flex min-h-[60vh] flex-col justify-center py-12">
        <h1 className="max-w-[42rem] text-ink">{siteContent.searchHeading}</h1>
        <p className="mt-6 max-w-[42rem] text-lg leading-8 text-ink-muted">
          {query ? `${siteContent.searchResultsFor} “${query}”.` : siteContent.searchPrompt}
        </p>
      </section>
    </main>
  );
}
