import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/join/admissions/");

import { AdmissionsPage } from "@/components/pages/AdmissionsPage";

export default function AdmissionsRoute() {
  return (
    <>
      <PageJsonLd path="/join/admissions/" />
      <AdmissionsPage />
    </>
  );
}
