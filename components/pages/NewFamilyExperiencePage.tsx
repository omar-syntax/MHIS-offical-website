import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
﻿import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  NewFamilyAcademicsSection,
  NewFamilyChecklistSection,
  NewFamilyCommunicationsSection,
  NewFamilyCommunitySection,
  NewFamilyContactSection,
  NewFamilyIntroSection,
  NewFamilyResourcesSection,
  NewFamilyTransitionSection,
} from "@/components/sections/NewFamilyExperiencePageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const admissionsNavigation = joinNavigation?.children?.find((item) => item.href === "/join/admissions/");
const secondaryItems = admissionsNavigation?.children ?? joinNavigation?.children ?? [];

const heroSlides = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS community welcome" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus exterior" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Students learning together at MHIS" },
] as const;

export function NewFamilyExperiencePage() {
  return (
    <PublishedPageMain path="/newfamilyexperience/" className="new-family-page bg-surface text-ink">
      <ImageHeroSlideshow slides={heroSlides} ariaLabel="New family experience slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Admissions section navigation" />
      <BreadcrumbNavigation
        items={[
          { label: "Join", href: "/join/" },
          { label: "Admissions", href: "/join/admissions/" },
          { label: "New Family Experience" },
        ]}
      />

      <div className="new-family-page__body">
        <NewFamilyIntroSection />
        <NewFamilyResourcesSection />
        <NewFamilyContactSection />
        <NewFamilyTransitionSection />
        <NewFamilyChecklistSection />
        <NewFamilyAcademicsSection />
        <NewFamilyCommunitySection />
        <NewFamilyCommunicationsSection />
      </div>
    </PublishedPageMain>
  );
}
