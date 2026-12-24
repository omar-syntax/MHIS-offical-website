import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/experience/");

import { ExperiencePage } from "@/components/pages/ExperiencePage";

export default function ExperienceRoute() {
  return (
    <>
      <PageJsonLd path="/experience/" />
      <ExperiencePage />
    </>
  );
}
