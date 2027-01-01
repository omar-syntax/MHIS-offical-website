import { SITE_URL, canonicalPath, absoluteUrl, siteSeo } from "@/lib/seo/config";
import { createBreadcrumbList, getRouteSeo } from "@/lib/seo/routes";
import { mediaUrl } from "@/lib/media";
import type { NewsStory } from "@/lib/news-helpers";
import { calendarEvents } from "@/lib/calendar/events";

/**
 * Escapes characters that could break out of a <script> element.
 * JSON-LD is always emitted from server-rendered trusted configuration only.
 */
function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function JsonLdScript({ data }: { readonly data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

/**
 * Site-wide institutional identity graph. Rendered once in the root layout so
 * the school entity and its @id remain consistent across every page.
 */
export function OrganizationJsonLd() {
  const { organization } = siteSeo;
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["School", "EducationalOrganization", "Organization"],
            "@id": orgId,
            name: organization.name,
            alternateName: organization.alternateName,
            url: organization.url,
            logo: {
              "@type": "ImageObject",
              "@id": `${orgId}/logo`,
              url: organization.logo,
              contentUrl: organization.logo,
              width: 512,
              height: 512,
              caption: organization.name,
            },
            image: organization.image,
            description: organization.description,
            email: organization.email,
            telephone: organization.telephone,
            address: {
              "@type": "PostalAddress",
              ...organization.address,
            },
            sameAs: [...organization.sameAs],
            inLanguage: "en",
          },
          {
            "@type": "WebSite",
            "@id": websiteId,
            url: `${SITE_URL}/`,
            name: organization.name,
            alternateName: organization.alternateName,
            description: organization.description,
            publisher: { "@id": orgId },
            inLanguage: "en",
          },
        ],
      }}
    />
  );
}

/**
 * Per-route WebPage and BreadcrumbList structured data, plus a visually hidden
 * H1 on templates whose visible heading is not marked up as an H1.
 */
export function ArticleJsonLd({ story }: { readonly story: NewsStory }) {
  const canonical = absoluteUrl(`/connect/news-stories/${story.slug.split("/").filter(Boolean).at(-1) ?? story.slug}/`);
  const coverUrl = story.cover ? mediaUrl(story.cover) : "";
  const image = coverUrl.startsWith("http") ? coverUrl : coverUrl ? absoluteUrl(coverUrl) : undefined;
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${canonical}#article`,
        url: canonical,
        headline: story.title,
        description: story.excerpt,
        datePublished: story.date,
        dateModified: story.updatedAt,
        author: { "@type": "Organization", name: story.author, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
        ...(image ? { image: [image] } : {}),
        isPartOf: { "@id": `${canonical}#webpage` },
        inLanguage: "en",
      }}
    />
  );
}

export function PageJsonLd({ path }: { readonly path: string }) {
  const canonical = absoluteUrl(canonicalPath(path));
  const seo = getRouteSeo(path);
  const breadcrumb = createBreadcrumbList(path);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: seo?.title ?? siteSeo.name,
      description: seo?.description ?? siteSeo.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ];

  if (breadcrumb) graph.push(breadcrumb);

  return (
    <>
      {seo?.srOnlyH1 ? <h1 className="sr-only">{seo.srOnlyH1}</h1> : null}
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": graph,
        }}
      />
    </>
  );
}

/** Server-rendered ItemList of the real published MHIS calendar occurrences. */
export function CalendarEventsJsonLd() {
  const canonical = absoluteUrl("/calendar/");
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${canonical}#events`,
        name: "MHIS Community Calendar Events (October 26 – December 6, 2026)",
        numberOfItems: calendarEvents.length,
        mainEntityOfPage: { "@id": `${canonical}#webpage` },
        itemListElement: calendarEvents.map((event, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Event",
            "@id": `${canonical}#event-${event.id}`,
            name: event.title,
            startDate: event.start,
            endDate: event.end,
            url: `${canonical}#event-${event.id}`,
            inLanguage: "en",
          },
        })),
      }}
    />
  );
}
