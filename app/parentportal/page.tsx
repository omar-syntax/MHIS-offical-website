import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/parentportal/");

import { ParentPortalPage } from "@/components/pages/ParentPortalPage";

export default function ParentPortalRoute() {
  return (
    <>
      <PageJsonLd path="/parentportal/" />
      <ParentPortalPage />
    </>
  );
}
