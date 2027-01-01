import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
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
    <PublishedPageMain path="/connect/" className="connect-page overflow-hidden bg-surface text-ink">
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
      <section
        className="content-section mx-auto max-w-[1180px] px-5 pb-0 pt-[43px] min-[500px]:pt-[60px]"
        aria-labelledby="connect-page-title"
      >
        <h1 id="connect-page-title" className="page-title">
          Connect
        </h1>
      </section>
      <ConnectPageSections />
    </PublishedPageMain>
  );
}
