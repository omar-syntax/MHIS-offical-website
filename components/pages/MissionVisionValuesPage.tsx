import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { MediaTextSection } from "@/components/sections/MediaTextSection";
import {
  MissionVisionGallery,
  MissionVisionStatements,
  StrategicPlanAccordion,
} from "@/components/sections/MissionVisionValuesSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

export function MissionVisionValuesPage() {
  return (
    <PublishedPageMain path="/explore/our-values/" className="mission-values-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/family-sports-bench.jpg"), alt: "Students learning at MHIS" }]}
        ariaLabel="Mission, Vision and Values"
        showControls={false}
        fullViewport={false}
      />

      <SecondaryNavigation items={secondaryItems} />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "Mission, Vision & Values" },
        ]}
      />

      <div className="mission-values-page__body">
        <MissionVisionStatements />

        <MediaTextSection
          title="The MHIS Way"
          paragraphs={[
            "With students, parents, and employees from 80+ nations, it is important for us to find common ground and work together to build a common MHIS school culture.",
            "This simple guideline helps us all work and play together more productively and fairly. The MHIS Way is based on respect and responsibility:",
          ]}
          list={["Take care of myself.", "Take care of others.", "Take care of this place."]}
          media={{
            type: "image",
            src: mediaUrl("/images/early-years-group-activity.jpg"),
            alt: "Students taking part in the MHIS community",
          }}
          reverse
          mobileMediaFirst
        />

        <MissionVisionGallery />
        <StrategicPlanAccordion />
      </div>
    </PublishedPageMain>
  );
}
