import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/join/admissions/tuition/");

import { TuitionFeesPage } from "@/components/pages/TuitionFeesPage";

export default function TuitionRoute() {
  return (
    <>
      <PageJsonLd path="/join/admissions/tuition/" />
      <TuitionFeesPage />
    </>
  );
}
