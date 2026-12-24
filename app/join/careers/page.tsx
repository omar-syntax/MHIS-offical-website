import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/join/careers/");

import { CareersPage } from "@/components/pages/CareersPage";

export default function CareersRoute() {
  return (
    <>
      <PageJsonLd path="/join/careers/" />
      <CareersPage />
    </>
  );
}
