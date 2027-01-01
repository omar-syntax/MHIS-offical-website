import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import {
  ParentCommunityEngagement,
  ParentCommunityIntro,
  ParentCommunityPtoWelcome,
  ParentCommunityQuote,
  ParentCommunityRule,
  ParentCommunityStories,
} from "@/components/sections/ParentCommunityPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

const parentCommunityHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS families and students together" },
  { image: mediaUrl("/images/students-community-heart-activity.jpg"), alt: "MHIS students building community" },
  { image: mediaUrl("/images/family-sports-bench.jpg"), alt: "MHIS families participating in school life" },
];

export function ParentCommunityPage() {
  return (
    <PublishedPageMain path="/experience/parent-community/" className="parent-community-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={parentCommunityHeroSlides}
        ariaLabel="MHIS parent community"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation
        items={[{ label: "Experience", href: "/experience/" }, { label: "Parent Community" }]}
      />

      <section className="mx-auto w-[min(calc(100%-40px),1180px)] pt-[43px] min-[500px]:pt-[60px]" aria-labelledby="parent-community-title">
        <h1 id="parent-community-title" className="page-title">Parent Community</h1>
      </section>

      <ParentCommunityIntro />
      <ParentCommunityRule />
      <ParentCommunityPtoWelcome />
      <ParentCommunityQuote />
      <ParentCommunityEngagement />
      <ParentCommunityRule />
      <ParentCommunityStories />
    </PublishedPageMain>
  );
}
