import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/safeguarding/");

import { SafeguardingPage } from "@/components/pages/SafeguardingPage";

export default function SafeguardingRoute() {
  return (
    <>
      <PageJsonLd path="/explore/safeguarding/" />
      <SafeguardingPage />
    </>
  );
}
