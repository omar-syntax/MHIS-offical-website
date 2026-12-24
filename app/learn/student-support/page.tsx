import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/learn/student-support/");

import { StudentSupportPage } from "@/components/pages/StudentSupportPage";

export default function StudentSupportRoute() {
  return (
    <>
      <PageJsonLd path="/learn/student-support/" />
      <StudentSupportPage />
    </>
  );
}
