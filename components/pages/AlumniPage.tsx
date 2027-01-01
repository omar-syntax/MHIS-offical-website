import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { AlumniPageSections } from "@/components/sections/AlumniPageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const connectNavigation = siteNavigation.find((item) => item.href === "/connect/");
const secondaryItems = connectNavigation?.children ?? [];

const alumniHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/family-sports-bench.jpg"), alt: "MHIS alumni and community members" },
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS community gathering" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS students and alumni learning together" },
];

export function AlumniPage() {
  return (
    <PublishedPageMain path="/connect/alumni/" className="alumni-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={alumniHeroSlides}
        ariaLabel="MHIS alumni"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Connect section navigation" />
      <BreadcrumbNavigation
        items={[
          { label: "Connect", href: "/connect/" },
          { label: "Alumni" },
        ]}
      />
      <AlumniPageSections />
    </PublishedPageMain>
  );
}
