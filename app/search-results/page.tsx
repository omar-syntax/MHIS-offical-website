import { PageJsonLd } from "@/components/seo/StructuredData";
import { SearchResultsSection } from "@/components/sections/SearchResultsSection";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/search-results/");

type SearchResultsPageProps = { readonly searchParams: Promise<{ q?: string | string[] }>; };

export default async function SearchResultsPage({ searchParams }: SearchResultsPageProps) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;

  return (
    <main id="main-content" className="min-h-screen bg-surface">
      <PageJsonLd path="/search-results/" />
      <SearchResultsSection query={query ?? ""} />
    </main>
  );
}
