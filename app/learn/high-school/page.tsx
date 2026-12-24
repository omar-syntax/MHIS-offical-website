import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/high-school/");

import { HighSchoolPage } from "@/components/pages/HighSchoolPage";

export default function HighSchoolRoute() {
  return (
    <>
      <PageJsonLd path="/learn/high-school/" />
      <HighSchoolPage />
    </>
  );
}
