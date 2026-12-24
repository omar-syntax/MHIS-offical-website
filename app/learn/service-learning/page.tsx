import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/service-learning/");

import { ServiceLearningPage } from "@/components/pages/ServiceLearningPage";

export default function ServiceLearningRoute() {
  return (
    <>
      <PageJsonLd path="/learn/service-learning/" />
      <ServiceLearningPage />
    </>
  );
}
