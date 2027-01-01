import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
﻿import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { ParentPortalPageSections } from "@/components/sections/ParentPortalPageSections";

export function ParentPortalPage() {
  return (
    <PublishedPageMain path="/parentportal/" className="parent-portal-page overflow-hidden bg-surface text-ink">
      <FeaturedTitle
        title="Parent Portal"
        subtitle="MHIS Families"
        titleId="parent-portal-title"
        className="mt-[43px] min-[500px]:mt-[60px]"
      />
      <BreadcrumbNavigation
        items={[
          { label: "Parent Portal" },
        ]}
      />
      <ParentPortalPageSections />
    </PublishedPageMain>
  );
}
