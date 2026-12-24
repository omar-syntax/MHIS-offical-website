import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/elementary/");

import { ElementarySchoolPage } from "@/components/pages/ElementarySchoolPage";

export default function ElementarySchoolRoute() {
  return (
    <>
      <PageJsonLd path="/learn/elementary/" />
      <ElementarySchoolPage />
    </>
  );
}
