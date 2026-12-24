import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/high-school/university-representative/");

import { MainNavPage } from "@/components/pages/MainNavPage";

export default function UniversityRepresentativeRoute() {
  return (
    <>
      <PageJsonLd path="/learn/high-school/university-representative/" />
      <MainNavPage href="/learn/high-school/university-representative/" />
    </>
  );
}
