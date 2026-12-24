import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/our-campus/");

import { OurCampusPage } from "@/components/pages/OurCampusPage";
export default function OurCampusRoute() {
  return (
    <>
      <PageJsonLd path="/experience/our-campus/" />
      <OurCampusPage />
    </>
  );
}
