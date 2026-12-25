import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/our-values/");

import { MissionVisionValuesPage } from "@/components/pages/MissionVisionValuesPage";

export default function MissionVisionValuesRoute() {
  return (
    <>
      <PageJsonLd path="/explore/our-values/" />
      <MissionVisionValuesPage />
    </>
  );
}
