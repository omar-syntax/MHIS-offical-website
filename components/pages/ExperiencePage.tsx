import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ExperienceActions, ExperienceFeatureRows, experienceHeroSlides } from "@/components/sections/ExperiencePageSections";
import { siteNavigation } from "@/lib/navigation";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

export function ExperiencePage() {
  return (
    <PublishedPageMain path="/experience/" className="overflow-hidden bg-surface text-ink">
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
      <section
        className="content-section mx-auto max-w-[1180px] px-5 pb-0 pt-[43px] min-[500px]:pt-[60px]"
        aria-labelledby="experience-page-title"
      >
        <h1 id="experience-page-title" className="page-title">
          Experience
        </h1>
      </section>
      <ExperienceFeatureRows />
      <ExperienceActions />
    </PublishedPageMain>
  );
}
