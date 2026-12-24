import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/leadership/");

import { LeadershipPage } from "@/components/pages/LeadershipPage";

export default function LeadershipRoute() {
  return (
    <>
      <PageJsonLd path="/explore/leadership/" />
      <LeadershipPage />
    </>
  );
}
