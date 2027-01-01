import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import {
  GraduationPathways,
  HighSchoolDocuments,
  HighSchoolLearningAccordion,
  HighSchoolNews,
  HighSchoolPrincipalFeature,
  HighSchoolPromotions,
  HighSchoolStatistics,
  HighSchoolTestimonials,
  HighSchoolWelcome,
  IbCandidateDisclaimer,
  UniversityRepresentative,
} from "@/components/sections/HighSchoolPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const highSchoolHeroSlides = [{ image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "" }] as const;

export function HighSchoolPage() {
  return (
    <PublishedPageMain path="/learn/high-school/" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={highSchoolHeroSlides}
        ariaLabel="High School"
        showControls={false}
        showArrows={false}
        fullViewport={false}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "High School" }]} />

      <HighSchoolWelcome />
      <HighSchoolDocuments />
      <HighSchoolLearningAccordion />
      <GraduationPathways />
      <div className="elementary-page__body pb-16">
        <ContentDivider />
        <HighSchoolPrincipalFeature />
        <HighSchoolStatistics />
        <HighSchoolTestimonials />
        <HighSchoolNews />
        <UniversityRepresentative />
        <PartnersMarquee ariaLabel="University and learning partners" backgroundClassName="bg-transparent" />
        <HighSchoolPromotions />
        <IbCandidateDisclaimer />
      </div>
    </PublishedPageMain>
  );
}
