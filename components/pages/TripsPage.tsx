import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import {
  RecentTrips,
  TripsActions,
  TripsIntro,
  TripsProgramContent,
} from "@/components/sections/TripsPageSections";
import { mediaUrl } from "@/lib/media";
import { siteNavigation } from "@/lib/navigation";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

const tripsHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/field-day-student.png"), alt: "MHIS students learning through experience" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS students collaborating" },
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS community learning together" },
];

export function TripsPage() {
  return (
    <PublishedPageMain path="/experience/trips/" className="trips-page overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={tripsHeroSlides}
        ariaLabel="MHIS trips and travel"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation
        items={[{ label: "Experience", href: "/experience/" }, { label: "Trips & Travel" }]}
      />

      <div className="trips-page__content">
        <h1 className="trips-page__title">Trips &amp; Travel</h1>
        <TripsIntro />
        <section className="trips-program-layout" aria-label="Trips and travel opportunities">
          <TripsProgramContent />
          <RecentTrips />
        </section>
        <TripsActions />
      </div>
    </PublishedPageMain>
  );
}
