import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/join/");

import { JoinPage } from "@/components/pages/JoinPage";

export default function JoinRoute() {
  return (
    <>
      <PageJsonLd path="/join/" />
      <JoinPage />
    </>
  );
}
