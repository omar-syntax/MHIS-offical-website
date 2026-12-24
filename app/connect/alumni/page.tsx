import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/alumni/");

import { AlumniPage } from "@/components/pages/AlumniPage";

export default function AlumniRoute() {
  return (
    <>
      <PageJsonLd path="/connect/alumni/" />
      <AlumniPage />
    </>
  );
}
