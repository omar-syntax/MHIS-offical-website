import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/our-school/");

import { OurSchoolPage } from "@/components/pages/OurSchoolPage";

export default function OurSchoolRoute() {
  return (
    <>
      <PageJsonLd path="/explore/our-school/" />
      <OurSchoolPage />
    </>
  );
}
