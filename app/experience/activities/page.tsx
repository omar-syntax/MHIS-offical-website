import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/activities/");

import { ActivitiesPage } from "@/components/pages/ActivitiesPage";

export default function ActivitiesRoute() {
  return (
    <>
      <PageJsonLd path="/experience/activities/" />
      <ActivitiesPage />
    </>
  );
}
