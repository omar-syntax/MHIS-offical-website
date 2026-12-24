import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/host-country/");

import { HostCountryPage } from "@/components/pages/HostCountryPage";

export default function HostCountryRoute() {
  return (
    <>
      <PageJsonLd path="/experience/host-country/" />
      <HostCountryPage />
    </>
  );
}
