import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import {
  MiddleSchoolIntroduction,
  MiddleSchoolLearningApproaches,
  MiddleSchoolNews,
  MiddleSchoolPrincipalFeature,
  MiddleSchoolPromotions,
  MiddleSchoolStatistics,
  MiddleSchoolTestimonials,
} from "@/components/sections/MiddleSchoolPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const middleSchoolHeroSlides = [{ image: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "" }] as const;

export function MiddleSchoolPage() {
  return (
    <PublishedPageMain path="/learn/middle-school/" className="elementary-page middle-school-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={middleSchoolHeroSlides}
        ariaLabel="Middle School introduction"
        showControls={false}
        showArrows={false}
        fullViewport={false}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Middle School" }]} />
      <MiddleSchoolIntroduction />
      <MiddleSchoolLearningApproaches />
      <div className="elementary-page__body">
        <MiddleSchoolPrincipalFeature />
        <MiddleSchoolStatistics />
        <MiddleSchoolTestimonials />
        <ContentDivider />
        <MiddleSchoolNews />
        <MiddleSchoolPromotions />
      </div>
    </PublishedPageMain>
  );
}
