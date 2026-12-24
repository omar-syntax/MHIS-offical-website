import type { Metadata } from "next";

import { SITE_URL, absoluteUrl, canonicalPath, siteSeo } from "@/lib/seo/config";

export type PageSeoInput = {
  /** Canonical route path, e.g. "/join/admissions/". */
  readonly path: string;
  /** Full unique page title (absolute, avoids double brand suffix). */
  readonly title: string;
  /** Unique, descriptive meta description. */
  readonly description: string;
  readonly ogImage?: string;
  readonly ogImageAlt?: string;
  readonly ogType?: "website" | "article";
  readonly article?: {
    readonly publishedTime?: string;
    readonly modifiedTime?: string;
    readonly authors?: readonly string[];
    readonly section?: string;
    readonly tags?: readonly string[];
  };
  readonly robots?: Metadata["robots"];
};

export function createPageMetadata(input: PageSeoInput): Metadata {
  const canonical = absoluteUrl(canonicalPath(input.path));
  const imageUrl = absoluteUrl(input.ogImage ?? siteSeo.defaultOgImage.path);
  const imageAlt = input.ogImageAlt ?? siteSeo.defaultOgImage.alt;

  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical },
    robots: input.robots ?? { index: true, follow: true },
    openGraph: {
      type: input.ogType ?? "website",
      siteName: siteSeo.name,
      title: input.title,
      description: input.description,
      url: canonical,
      locale: siteSeo.locale,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          type: siteSeo.defaultOgImage.type,
          width: siteSeo.defaultOgImage.width,
          height: siteSeo.defaultOgImage.height,
          alt: imageAlt,
        },
      ],
      ...(input.ogType === "article" && input.article
        ? {
            publishedTime: input.article.publishedTime,
            modifiedTime: input.article.modifiedTime,
            authors: input.article.authors ? [...input.article.authors] : undefined,
            section: input.article.section,
            tags: input.article.tags ? [...input.article.tags] : undefined,
          }
        : {}),
    },
    twitter: {
      card: siteSeo.twitterCard,
      title: input.title,
      description: input.description,
      site: siteSeo.twitterSite,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteSeo.name} | IB World School in Nasr City, Cairo`,
    template: `%s | ${siteSeo.titleSuffix}`,
  },
  description: siteSeo.description,
  applicationName: siteSeo.name,
  authors: [{ name: siteSeo.name, url: SITE_URL }],
  creator: siteSeo.name,
  publisher: siteSeo.name,
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: siteSeo.ogType,
    siteName: siteSeo.name,
    title: `${siteSeo.name} | IB World School in Nasr City, Cairo`,
    description: siteSeo.description,
    url: SITE_URL,
    locale: siteSeo.locale,
    images: [
      {
        url: absoluteUrl(siteSeo.defaultOgImage.path),
        secureUrl: absoluteUrl(siteSeo.defaultOgImage.path),
        type: siteSeo.defaultOgImage.type,
        width: siteSeo.defaultOgImage.width,
        height: siteSeo.defaultOgImage.height,
        alt: siteSeo.defaultOgImage.alt,
      },
    ],
  },
  twitter: {
    card: siteSeo.twitterCard,
    title: `${siteSeo.name} | IB World School in Nasr City, Cairo`,
    description: siteSeo.description,
    images: [
      {
        url: absoluteUrl(siteSeo.defaultOgImage.path),
        alt: siteSeo.defaultOgImage.alt,
      },
    ],
  },
};
