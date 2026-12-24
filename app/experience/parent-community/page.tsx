import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/parent-community/");

import { ParentCommunityPage } from "@/components/pages/ParentCommunityPage";
export default function ParentCommunityRoute() {
  return (
    <>
      <PageJsonLd path="/experience/parent-community/" />
      <ParentCommunityPage />
    </>
  );
}
