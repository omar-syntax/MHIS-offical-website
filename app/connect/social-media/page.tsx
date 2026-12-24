import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/social-media/");

import { SocialMediaPage } from "@/components/pages/SocialMediaPage";

export default function SocialMediaRoute() {
  return (
    <>
      <PageJsonLd path="/connect/social-media/" />
      <SocialMediaPage />
    </>
  );
}
