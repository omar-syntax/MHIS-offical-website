import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/contact/");

import { MainNavPage } from "@/components/pages/MainNavPage";

export default function ContactRoute() {
  return (
    <>
      <PageJsonLd path="/connect/contact/" />
      <MainNavPage href="/connect/contact/" />
    </>
  );
}
