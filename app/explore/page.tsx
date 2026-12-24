import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/");

import { ExplorePage } from "@/components/pages/ExplorePage";

export default function ExploreRoute() {
  return (
    <>
      <PageJsonLd path="/explore/" />
      <ExplorePage />
    </>
  );
}
