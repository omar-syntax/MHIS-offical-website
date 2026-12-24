import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/");

import { ConnectPage } from "@/components/pages/ConnectPage";

export default function ConnectRoute() {
  return (
    <>
      <PageJsonLd path="/connect/" />
      <ConnectPage />
    </>
  );
}
