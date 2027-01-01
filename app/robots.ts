import type { MetadataRoute } from "next";
import { headers } from "next/headers";

import { SITE_URL } from "@/lib/seo/config";

function isPreviewHost(host: string): boolean {
  const normalized = host.toLowerCase().split(":")[0];
  return (
    normalized.endsWith(".workers.dev") ||
    normalized.endsWith(".vercel.app") ||
    normalized === "localhost" ||
    normalized === "127.0.0.1"
  );
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "";

  // Preview and local deployments must never compete with the production domain.
  if (isPreviewHost(host)) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/search-results/", "/calendar/events.ics"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
