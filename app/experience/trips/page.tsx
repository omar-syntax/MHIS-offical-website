import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/trips/");

import { TripsPage } from "@/components/pages/TripsPage";

export default function TripsRoute() {
  return (
    <>
      <PageJsonLd path="/experience/trips/" />
      <TripsPage />
    </>
  );
}
