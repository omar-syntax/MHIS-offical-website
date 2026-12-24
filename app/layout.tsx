import type { ReactNode } from "react";

import { SiteFrame } from "@/components/layout/SiteFrame";
import { OrganizationJsonLd } from "@/components/seo/StructuredData";
import { rootMetadata } from "@/lib/seo/metadata";

import "./globals.css";

export const metadata = rootMetadata;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdn.rabta-eg.app" />
        <link rel="dns-prefetch" href="https://cdn.rabta-eg.app" />
        <OrganizationJsonLd />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
