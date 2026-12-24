import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/");

import { LearnPage } from "@/components/pages/LearnPage";

export default function LearnRoute() {
  return (
    <>
      <PageJsonLd path="/learn/" />
      <LearnPage />
    </>
  );
}
