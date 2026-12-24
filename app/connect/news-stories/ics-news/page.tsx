import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/news-stories/ics-news/");

import { MainNavPage } from "@/components/pages/MainNavPage";

export default function MhisNewsRoute() {
  return (
    <>
      <PageJsonLd path="/connect/news-stories/ics-news/" />
      <MainNavPage href="/connect/news-stories/ics-news/" />
    </>
  );
}
