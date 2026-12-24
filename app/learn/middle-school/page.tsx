import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/middle-school/");

import { MiddleSchoolPage } from "@/components/pages/MiddleSchoolPage";

export default function MiddleSchoolRoute() {
  return (
    <>
      <PageJsonLd path="/learn/middle-school/" />
      <MiddleSchoolPage />
    </>
  );
}
