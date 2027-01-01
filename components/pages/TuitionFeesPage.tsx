import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
﻿import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  TuitionFeesDivider,
  TuitionFeesFacts,
  TuitionIncludesSection,
  TuitionInformationSection,
  TuitionNotesSection,
  TuitionSchedulesSection,
} from "@/components/sections/TuitionFeesPageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const admissionsNavigation = joinNavigation?.children?.find((item) => item.href === "/join/admissions/");
const secondaryItems = admissionsNavigation?.children ?? joinNavigation?.children ?? [];

const tuitionHeroSlides = [
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus exterior" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Students learning together at MHIS" },
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS school community" },
] as const;

export function TuitionFeesPage() {
  return (
    <PublishedPageMain path="/join/admissions/tuition/" className="tuition-fees-page bg-surface text-ink">
      <ImageHeroSlideshow slides={tuitionHeroSlides} ariaLabel="Tuition and fees slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Admissions section navigation" />
      <BreadcrumbNavigation
        items={[
          { label: "Join", href: "/join/" },
          { label: "Admissions", href: "/join/admissions/" },
          { label: "Tuition and Fees" },
        ]}
      />

      <div className="tuition-fees-page__body">
        <TuitionInformationSection />
        <TuitionFeesDivider color="green" />
        <TuitionFeesFacts />
        <TuitionFeesDivider color="yellow" />
        <TuitionSchedulesSection />
        <TuitionFeesDivider color="red" />
        <TuitionIncludesSection />
        <TuitionNotesSection />
      </div>
    </PublishedPageMain>
  );
}
