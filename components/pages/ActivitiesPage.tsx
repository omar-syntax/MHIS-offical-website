import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ActivitiesActions, ActivitiesContentSections, ActivitiesProgramCard, ActivitiesShowcase, ActivitiesStatistics, ConferenceMemberships, activitiesHero } from "@/components/sections/ActivitiesPageSections";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { siteNavigation } from "@/lib/navigation";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

export function ActivitiesPage() {
  return (
    <PublishedPageMain path="/experience/activities/" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow slides={[activitiesHero]} ariaLabel="Activities" showControls={false} showArrows={false} fullViewport={false} />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation items={[{ label: "Experience", href: "/experience/" }, { label: "Activities" }]} />

      <div className="mx-auto w-[min(calc(100%-40px),1180px)] pb-16">
        <FeaturedTitle title="Athletics & Activities" subtitle="Discover MHIS" titleId="activities-title" className="mt-16 max-[500px]:mt-10" />
        <ActivitiesProgramCard />
        <ActivitiesStatistics />
        <ActivitiesContentSections />
        <ActivitiesShowcase />
        <ConferenceMemberships />
        <ActivitiesActions />
      </div>
    </PublishedPageMain>
  );
}
