import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import { formatDate } from "@/lib/format";

export type NewsStoriesGridItem = {
  readonly title: string;
  readonly date: string;
  readonly image: string;
  readonly href: string;
  readonly excerpt?: ReactNode;
  readonly external?: boolean;
  readonly slug?: string;
  readonly openIn?: "page" | "linked_url";
  readonly pageId?: string;
};

type NewsStoriesGridProps = {
  readonly title: string;
  readonly titleId: string;
  readonly items: readonly NewsStoriesGridItem[];
  readonly moreLabel?: string;
  readonly moreHref?: string;
  readonly className?: string;
  readonly cms?: CmsBinding;
};

function NewsStoryCard({ item }: { readonly item: NewsStoriesGridItem }) {
  const titleId = `${item.slug ?? item.title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const isExternal = Boolean(item.external);
  const dataSlug = item.slug ?? undefined;
  const dataOpensIn = item.openIn ?? (isExternal ? "linked_url" : "page");
  const commonLinkProps = {
    "data-slug": dataSlug,
    "data-opens-in": dataOpensIn,
    "data-page-id": item.pageId ?? undefined,
    "aria-label": item.title,
  } as const;

  return (
    <article className="news-stories-grid__card" aria-labelledby={titleId}>
      {isExternal ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className="news-stories-grid__thumbnail-link" {...commonLinkProps}>
          <span className="news-stories-grid__thumbnail-clip">
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 33vw" className="news-stories-grid__thumbnail-image" />
          </span>
        </a>
      ) : (
        <Link href={item.href} className="news-stories-grid__thumbnail-link" {...commonLinkProps}>
          <span className="news-stories-grid__thumbnail-clip">
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 33vw" className="news-stories-grid__thumbnail-image" />
          </span>
        </Link>
      )}

      <h3 className="news-stories-grid__title" id={titleId}>
        {isExternal ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" {...commonLinkProps}>
            <span>
              {item.title}
              <span className="sr-only"> (opens in new window/tab)</span>
            </span>
          </a>
        ) : (
          <Link href={item.href} {...commonLinkProps}>
            <span>{item.title}</span>
          </Link>
        )}
      </h3>

      <time className="news-stories-grid__date" dateTime={item.date}>
        {formatDate(item.date)}
      </time>

      {item.excerpt ? <div className="news-stories-grid__summary">{item.excerpt}</div> : null}
    </article>
  );
}

export function NewsStoriesGridSection({
  title,
  titleId,
  items,
  moreLabel,
  moreHref,
  className = '',
  cms,
}: NewsStoriesGridProps) {
  return (
    <section {...cmsSectionAttrs(cms, "newsStoriesGrid", "News Stories Grid")} className={`news-stories-grid ${className}`.trim()} aria-labelledby={titleId}>
      <SectionHeading id={titleId} className="news-stories-grid__heading mb-[38px] text-[clamp(34px,4vw,52px)] leading-[1.08]" cmsAttrs={cmsFieldAttrs(cms, "title", "text")}>
        {title}
      </SectionHeading>
      {items.length > 0 ? (
        <>
          <div className="news-stories-grid__grid">
            {items.map((item) => <NewsStoryCard key={item.slug ?? item.title} item={item} />)}
          </div>
          {moreHref ? <div className="news-stories-grid__more"><ArrowLink href={moreHref}>{moreLabel ?? 'View all news'}</ArrowLink></div> : null}
        </>
      ) : (
        <div className="news-stories-grid__empty rounded-[24px] border border-line bg-white/70 p-8 text-center">
          <p className="m-0 font-ui text-base leading-7 text-ink-muted">No school news is currently published. Please check back later or follow MHIS on Facebook and LinkedIn for updates.</p>
          {moreHref ? <div className="mt-6"><ArrowLink href={moreHref}>{moreLabel ?? 'View all news'}</ArrowLink></div> : null}
        </div>
      )}
    </section>
  );
}
