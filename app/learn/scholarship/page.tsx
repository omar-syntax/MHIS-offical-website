import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/scholarship/");

import { ScholarshipPage } from "@/components/pages/ScholarshipPage";

export default function ScholarshipRoute() {
  return (
    <>
      <PageJsonLd path="/learn/scholarship/" />
      <ScholarshipPage />
    </>
  );
}
