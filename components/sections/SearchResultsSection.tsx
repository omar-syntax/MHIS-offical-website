import Link from "next/link";

import { siteContent } from "@/lib/constants/site";
import { searchPublicSite } from "@/lib/public-search";
import { SearchForm } from "@/components/layout/SearchForm";

type SearchResultsSectionProps = { readonly query?: string; };

export async function SearchResultsSection({ query = "" }: SearchResultsSectionProps) {
  const results = query ? await searchPublicSite(query) : [];

  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-16">
      <div className="max-w-4xl">
        <h1 className="page-title">{siteContent.searchHeading}</h1>
        <p className="mt-4 font-ui text-lg leading-8 text-ink-muted">Search public pages, news, and key website information.</p>
        <div className="mt-8 max-w-[672px]">
          <SearchForm id="search-results" defaultValue={query} className="flex gap-3" inputClassName="min-h-[52px] flex-1 rounded-full border border-line bg-white px-4 font-ui text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand" buttonClassName="rounded-full bg-ink px-6 font-ui text-sm font-bold uppercase tracking-[0.08em] text-white" />
        </div>

        {query ? (
          <>
            <p className="mt-8 font-ui text-base text-ink-muted">{results.length ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”.` : `No public results found for “${query}”.`}</p>
            {results.length > 0 ? (
              <div className="mt-8 grid gap-5">
                {results.map((result) => (
                  <article key={result.href} className="rounded-[24px] border border-line bg-white p-6 shadow-sm">
                    <p className="font-ui text-xs font-bold uppercase tracking-[0.1em] text-brand">{result.kind}</p>
                    <h2 className="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] font-normal leading-tight text-ink"><Link href={result.href} className="no-underline hover:underline">{result.title}</Link></h2>
                    <p className="mt-3 font-ui text-base leading-7 text-ink-muted">{result.summary}</p>
                    <Link href={result.href} className="mt-4 inline-flex font-ui text-sm font-bold uppercase tracking-[0.08em] text-brand">Open page</Link>
                  </article>
                ))}
              </div>
            ) : null}
          </>
        ) : null}

        {!query ? (
          <p className="mt-8 max-w-[672px] font-ui text-base leading-7 text-ink-muted">
            {siteContent.searchPrompt}
          </p>
        ) : null}
      </div>
    </section>
  );
}
