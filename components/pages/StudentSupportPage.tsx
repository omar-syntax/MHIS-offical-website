import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  StudentSupportFinalLinks,
  StudentSupportIntro,
  StudentSupportTabs,
} from "@/components/sections/StudentSupportPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];

export function StudentSupportPage() {
  return (
    <main id="main-content" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/elementary-student-play-area-2.jpg"), alt: "Students learning together at MHIS" }]}
        ariaLabel="Student Support Services"
        showControls={false}
        showArrows={false}
        fullViewport={false}
        staticAspectRatio={2.446}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Student Support Services" }]} />
      <StudentSupportIntro />
      <StudentSupportTabs />
      <StudentSupportFinalLinks />
    </main>
  );
}
