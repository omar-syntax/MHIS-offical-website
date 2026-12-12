import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFrame } from "@/components/layout/SiteFrame";
import { siteContent } from "@/lib/constants/site";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteContent.shortName,
    template: `%s | ${siteContent.shortName}`,
  },
  description: siteContent.description,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdn.rabta-eg.app" />
        <link rel="dns-prefetch" href="https://cdn.rabta-eg.app" />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
