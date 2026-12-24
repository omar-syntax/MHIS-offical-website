import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/newfamilyexperience/");

import { NewFamilyExperiencePage } from "@/components/pages/NewFamilyExperiencePage";

export default function NewFamilyExperienceRoute() {
  return (
    <>
      <PageJsonLd path="/newfamilyexperience/" />
      <NewFamilyExperiencePage />
    </>
  );
}
