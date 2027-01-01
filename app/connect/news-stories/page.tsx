import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/news-stories/");

import { NewsStoriesPage } from "@/components/pages/NewsStoriesPage";

export default function SchoolNewsRoute() {
  return (
    <>
      <PageJsonLd path="/connect/news-stories/" />
      <NewsStoriesPage path="/connect/news-stories/" />
    </>
  );
}
