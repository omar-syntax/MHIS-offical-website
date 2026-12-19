import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ExperienceActions, ExperienceFeatureRows, experienceHeroSlides } from "@/components/sections/ExperiencePageSections";
import { siteNavigation } from "@/lib/navigation";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

export function ExperiencePage() {
  return (
    <main id="main-content" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={experienceHeroSlides}
        ariaLabel="MHIS experience"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation items={[{ label: "Experience" }]} />
      <ExperienceFeatureRows />
      <ExperienceActions />
    </main>
  );
}
