import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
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

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const middleSchoolHeroSlides = [{ image: "/images/Done-192.jpg", alt: "" }] as const;

export function MiddleSchoolPage() {
  return (
    <main id="main-content" className="elementary-page middle-school-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={middleSchoolHeroSlides}
        ariaLabel="Middle School introduction"
        showControls={false}
        showArrows={false}
        fullViewport={false}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Middle School" }]} />
      <div className="elementary-page__body">
        <MiddleSchoolIntroduction />
        <MiddleSchoolLearningApproaches />
        <MiddleSchoolPrincipalFeature />
        <MiddleSchoolStatistics />
        <MiddleSchoolTestimonials />
        <div className="middle-school-divider" aria-hidden="true" />
        <MiddleSchoolNews />
        <MiddleSchoolPromotions />
      </div>
    </main>
  );
}
