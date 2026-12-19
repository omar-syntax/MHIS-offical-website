import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { ConnectPageSections } from "@/components/sections/ConnectPageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const connectNavigation = siteNavigation.find((item) => item.href === "/connect/");
const secondaryItems = connectNavigation?.children ?? [];

const connectHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS students and families connecting" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS students learning together" },
  { image: mediaUrl("/images/family-sports-bench.jpg"), alt: "MHIS community life" },
];

export function ConnectPage() {
  return (
    <main id="main-content" className="connect-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={connectHeroSlides}
        ariaLabel="Connect with MHIS"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Connect section navigation" />
      <BreadcrumbNavigation items={[{ label: "Home", href: "/" }, { label: "Connect" }]} />
      <ConnectPageSections />
    </main>
  );
}
