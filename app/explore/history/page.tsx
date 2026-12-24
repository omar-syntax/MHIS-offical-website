import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/explore/history/");

import { HistoryPage } from "@/components/pages/HistoryPage";

export default function HistoryRoute() {
  return (
    <>
      <PageJsonLd path="/explore/history/" />
      <HistoryPage />
    </>
  );
}
