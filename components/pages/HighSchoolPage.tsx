import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  GraduationPathways,
  HighSchoolDivider,
  HighSchoolDocuments,
  HighSchoolLearningAccordion,
  HighSchoolNews,
  HighSchoolPrincipalFeature,
  HighSchoolPromotions,
  HighSchoolStatistics,
  HighSchoolTestimonials,
  HighSchoolWelcome,
  IbCandidateDisclaimer,
  UniversityLogoMarquee,
  UniversityRepresentative,
} from "@/components/sections/HighSchoolPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const highSchoolHeroSlides = [{ image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "" }] as const;

export function HighSchoolPage() {
  return (
    <main id="main-content" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={highSchoolHeroSlides}
        ariaLabel="High School"
        showControls={false}
        showArrows={false}
        fullViewport={false}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "High School" }]} />

      <div className="pb-16">
        <HighSchoolWelcome />
        <HighSchoolDocuments />
        <HighSchoolLearningAccordion />
        <GraduationPathways />
        <HighSchoolDivider />
        <HighSchoolPrincipalFeature />
        <HighSchoolStatistics />
        <HighSchoolTestimonials />
        <HighSchoolNews />
        <UniversityRepresentative />
        <UniversityLogoMarquee />
        <HighSchoolPromotions />
        <IbCandidateDisclaimer />
      </div>
    </main>
  );
}
