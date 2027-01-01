import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/");

import { ExplorePage } from "@/components/pages/ExplorePage";
import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";

export default function ExploreRoute() {
  return (
    <>
      <PageJsonLd path="/explore/" />
      <PublishedPageMain path="/explore/" className="bg-brand-wash text-ink">
        <ExplorePage />
      </PublishedPageMain>
    </>
  );
}
