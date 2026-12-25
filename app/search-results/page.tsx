import Link from "next/link";

import { PageJsonLd } from "@/components/seo/StructuredData";
import { SearchForm } from "@/components/layout/SearchForm";
import { siteContent } from "@/lib/constants/site";
import { getSearchDocuments, getSearchSnippet, searchSite } from "@/lib/search";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/search-results/");

type SearchResultsPageProps = {
  readonly searchParams: Promise<{ q?: string | string[] }>;
};

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function SearchSnippet({ query, text }: { readonly query: string; readonly text: string }) {
  const snippet = getSearchSnippet(query, text);
  const tokens = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (!tokens.length) return <>{snippet}</>;

  const matcher = new RegExp(`(${tokens.map(escapeRegex).join("|")})`, "ig");
  const tokenSet = new Set(tokens);
  const parts = snippet.split(matcher);

  return (
    <>
      {parts.map((part, index) =>
        tokenSet.has(part.toLowerCase()) ? (
          <mark key={`${index}-${part}`} className="rounded-sm bg-brand-wash px-0.5 text-ink">
            {part}
          </mark>
        ) : (
          <span key={`${index}-${part}`}>{part}</span>
        ),
      )}
    </>
  );
}

function SearchResultCard({
  query,
  result,
}: {
  readonly query: string;
  readonly result: ReturnType<typeof getSearchDocuments>[number];
}) {
  return (
    <article className="group rounded-[28px] border border-line bg-surface p-6 shadow-[0_6px_24px_rgba(37,59,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(37,59,59,0.09)]">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-strong">
        <span>{result.kind === "news" ? "News" : "Page"}</span>
        <span aria-hidden="true">•</span>
        <span>{result.section}</span>
      </div>
      <h2 className="mt-3 text-[clamp(1.4rem,2vw,1.9rem)] font-normal leading-tight text-ink">
        <Link href={result.href} className="outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-4">
          {result.title}
        </Link>
      </h2>
      <p className="mt-3 text-base leading-7 text-ink-muted">
        <SearchSnippet query={query} text={result.kind === "news" ? result.body : result.description} />
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
        <Link href={result.href} className="font-semibold text-brand-strong underline-offset-4 hover:underline">
          Open result
        </Link>
        {result.date ? <span>{result.date}</span> : null}
        {result.author ? <span>By {result.author}</span> : null}
      </div>
    </article>
  );
}

export default async function SearchResultsPage({ searchParams }: SearchResultsPageProps) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;
  const trimmedQuery = query?.trim() ?? "";
  const results = trimmedQuery ? searchSite(trimmedQuery) : [];
  const featuredResults = trimmedQuery ? [] : getSearchDocuments().slice(0, 6);

  return (
    <main id="main-content" className="bg-surface text-ink">
      <PageJsonLd path="/search-results/" />

      <section className="content-container py-12">
        <div className="max-w-[56rem]">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.2em] text-brand-strong">{siteContent.searchHeading}</p>
          <h1 className="mt-4 max-w-[42rem] text-ink">{siteContent.searchHeading}</h1>
          <p className="mt-5 max-w-[48rem] text-lg leading-8 text-ink-muted">
            {trimmedQuery
              ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${trimmedQuery}”.`
              : siteContent.searchPrompt}
          </p>

          <SearchForm
            id="site-search-results"
            defaultValue={trimmedQuery}
            className="mt-8 flex max-w-[42rem] flex-wrap gap-3"
            inputClassName="min-w-[min(100%,28rem)] flex-1 rounded-full border border-line bg-surface px-5 py-3 font-ui text-base text-ink outline-none placeholder:text-ink-muted focus:border-brand-soft focus:ring-2 focus:ring-brand-soft/30"
            buttonClassName="rounded-full bg-brand-strong px-6 py-3 font-ui text-sm font-semibold text-on-brand transition-colors hover:bg-brand"
          />
        </div>

        <div className="mt-12">
          {trimmedQuery ? (
            results.length ? (
              <div className="grid gap-5">
                {results.map((result) => (
                  <SearchResultCard key={`${result.kind}-${result.href}`} query={trimmedQuery} result={result} />
                ))}
              </div>
            ) : (
              <div className="max-w-[56rem] rounded-[28px] border border-line bg-brand-wash p-8">
                <h2 className="text-2xl font-normal text-ink">No results found</h2>
                <p className="mt-3 max-w-[44rem] text-base leading-7 text-ink-muted">
                  Try a broader term, a school section name, or a news keyword.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["experience", "admissions", "IB", "news", "contact"].map((term) => (
                    <Link
                      key={term}
                      href={`/search-results/?q=${encodeURIComponent(term)}`}
                      className="rounded-full border border-brand-strong px-4 py-2 text-sm font-semibold text-brand-strong no-underline hover:bg-surface"
                    >
                      {term}
                    </Link>
                  ))}
                </div>
              </div>
            )
          ) : (
            <div>
              <h2 className="text-2xl font-normal text-ink">Popular pages</h2>
              <div className="mt-5 grid gap-5">
                {featuredResults.map((result) => (
                  <SearchResultCard key={`${result.kind}-${result.href}`} query="" result={result} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
