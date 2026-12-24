import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/ib/");

import { InternationalBaccalaureatePage } from "@/components/pages/InternationalBaccalaureatePage";

export default function InternationalBaccalaureateRoute() {
  return (
    <>
      <PageJsonLd path="/learn/ib/" />
      <InternationalBaccalaureatePage />
    </>
  );
}
