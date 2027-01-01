import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import {
  IbFinalLinks,
  IbHero,
  IbIntroduction,
  IbProgrammes,
} from "@/components/sections/InternationalBaccalaureatePageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];

export function InternationalBaccalaureatePage() {
  return (
    <PublishedPageMain path="/learn/ib/" className="overflow-hidden bg-surface text-ink">
      <IbHero image={mediaUrl("/images/elementary-ball-pit-play.jpg")} />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "International Baccalaureate" }]} />

      <div className="pb-16">
        <IbIntroduction />
        <IbProgrammes />
        <IbFinalLinks />
      </div>
    </PublishedPageMain>
  );
}
