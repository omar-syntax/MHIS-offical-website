/**
 * Centralized SEO configuration for Manaret Heliopolis International School.
 *
 * PRODUCTION DOMAIN: https://mhischool.net
 * Verified from the live official website's canonical URL and the CMS SEO preview.
 * Override via NEXT_PUBLIC_SITE_URL only if the school migrates to a different
 * canonical domain. Never set this to a *.workers.dev or *.vercel.app preview host.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_URL = configuredSiteUrl && /^https?:\/\//.test(configuredSiteUrl)
  ? configuredSiteUrl
  : "https://mhischool.net";

export const MEDIA_BASE_URL = (
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim().replace(/\/+$/, "") ||
  "https://cdn.rabta-eg.app"
);

export const siteSeo = {
  url: SITE_URL,
  name: "Manaret Heliopolis International School",
  shortName: "MHIS",
  /** Short brand suffix used in page titles via the root layout template. */
  titleSuffix: "MHIS",
  description:
    "Manaret Heliopolis International School (MHIS) is an IB World School in Nasr City, Cairo, offering the IB Primary Years, Middle Years and Diploma Programmes for students from age 3 to Grade 12.",
  locale: "en_EG",
  ogType: "website" as const,
  twitterCard: "summary_large_image" as const,
  /** No verified official X/Twitter account handle; omit twitter:site until confirmed. */
  twitterSite: undefined as string | undefined,
  defaultOgImage: {
    path: "/og/mhis-social-preview.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Manaret Heliopolis International School — IB World School in Nasr City, Cairo",
  },
  organization: {
    name: "Manaret Heliopolis International School",
    alternateName: "MHIS",
    url: SITE_URL,
    logo: `${SITE_URL}/og/mhis-logo-square.png`,
    image: `${SITE_URL}/og/mhis-social-preview.jpg`,
    description:
      "An IB World School in Nasr City, Cairo, serving students from age 3 to Grade 12 across the IB Primary Years, Middle Years and Diploma Programmes.",
    email: "info@mhischool.net",
    telephone: "+20 2 2471 3332",
    address: {
      streetAddress: "Hazem Salah Street, Extension of Mostafa El Nahas Street",
      addressLocality: "Nasr City",
      addressRegion: "Cairo",
      postalCode: "11351",
      addressCountry: "EG",
    },
    /**
     * Only profiles and contact details verified on the live official website
     * (mhischool.net) and the IB school directory. Geo coordinates are omitted.
     */
    sameAs: [
      "https://www.facebook.com/MHISCHOOL/",
      "https://www.instagram.com/mhis.school/",
      "https://www.linkedin.com/company/manaret-heliopolis-international-school",
    ],
  },
} as const;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function canonicalPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? "/" : `${normalized.replace(/\/+$/, "")}/`;
}
