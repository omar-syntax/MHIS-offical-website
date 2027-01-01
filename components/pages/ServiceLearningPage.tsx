import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  ServiceClubs,
  ServiceFeatureImage,
  ServiceLearningDevelopment,
  ServiceLearningIntroduction,
  ServiceStories,
} from "@/components/sections/ServiceLearningPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];

export function ServiceLearningPage() {
  return (
    <PublishedPageMain path="/learn/service-learning/" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/students-community-heart-activity.jpg"), alt: "Students participating in service learning" }]}
        ariaLabel="Service Learning"
        showControls={false}
        showArrows={false}
        fullViewport={false}
        staticAspectRatio={2.446}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Service Learning" }]} />
      <ServiceLearningIntroduction />
      <ServiceStories />
      <ServiceLearningDevelopment />
      <ServiceFeatureImage />
      <ServiceClubs />
    </PublishedPageMain>
  );
}
