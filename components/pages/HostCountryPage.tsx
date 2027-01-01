import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import {
  CairoGuide,
  HelpfulWebsites,
  HostCountryAccordion,
  HostCountryRule,
  HostCountryTitle,
} from "@/components/sections/HostCountryPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

const hostCountryHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus in Egypt" },
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS community celebrating together" },
  { image: mediaUrl("/images/elementary-students-event.jpg"), alt: "MHIS students learning through community experiences" },
];

export function HostCountryPage() {
  return (
    <PublishedPageMain path="/experience/host-country/" className="host-country-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={hostCountryHeroSlides}
        ariaLabel="MHIS host country"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation
        items={[{ label: "Experience", href: "/experience/" }, { label: "Host Country" }]}
      />

      <HostCountryTitle />
      <HostCountryAccordion />
      <HostCountryRule />
      <CairoGuide />
      <HelpfulWebsites />
    </PublishedPageMain>
  );
}
