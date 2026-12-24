import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/ics-way/");

import { MissionVisionValuesPage } from "@/components/pages/MissionVisionValuesPage";

export default function MissionVisionValuesRoute() {
  return (
    <>
      <PageJsonLd path="/explore/ics-way/" />
      <MissionVisionValuesPage />
    </>
  );
}
