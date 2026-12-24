import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/governance/");

import { GovernancePage } from "@/components/pages/GovernancePage";

export default function GovernanceRoute() {
  return (
    <>
      <PageJsonLd path="/explore/governance/" />
      <GovernancePage />
    </>
  );
}
