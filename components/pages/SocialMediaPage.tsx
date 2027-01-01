import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { SocialMediaPageSections } from "@/components/sections/SocialMediaPageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const connectNavigation = siteNavigation.find((item) => item.href === "/connect/");
const secondaryItems = connectNavigation?.children ?? [];

const socialMediaHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS school community event" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS students collaborating" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus exterior" },
];

export function SocialMediaPage() {
  return (
    <PublishedPageMain path="/connect/social-media/" className="social-media-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={socialMediaHeroSlides}
        ariaLabel="MHIS social media"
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
          { label: "Social Media" },
        ]}
      />
      <SocialMediaPageSections />
    </PublishedPageMain>
  );
}
