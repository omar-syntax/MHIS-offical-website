import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { GovernanceAccordion, GovernanceOverview } from "@/components/sections/GovernancePageSections";
import { LeadershipProfileGrid, type LeadershipProfile } from "@/components/sections/LeadershipPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const boardMembers: readonly LeadershipProfile[] = [
  { name: "Éric Huberdeau", role: "Board Chair", image: mediaUrl("/images/students-sports-bench.png"), slug: "board-of-governors/post/erichuberdeau" },
  { name: "Hanania Negede", role: "Board Vice Chair", image: mediaUrl("/images/school-community-event.jpg"), slug: "board-of-governors/post/hanania-negede" },
  { name: "Rudy Muller", role: "Board Treasurer", image: mediaUrl("/images/middle-school-students-group.jpg"), slug: "board-of-governors/post/rudy-muller" },
  { name: "Nathan Woods", role: "Board Secretary", image: mediaUrl("/images/early-years-group-activity.jpg"), slug: "board-of-governors/post/nathanwoods" },
  { name: "Vinny Nagaraj", role: "Governance Chair", image: mediaUrl("/images/elementary-student-play-area.jpg"), slug: "board-of-governors/post/vinny-nagaraj" },
  { name: "Katherine Abney", role: "US Embassy Representative", image: mediaUrl("/images/elementary-friends-event.jpg"), slug: "board-of-governors/post/marjon-kamrani-1793698413965" },
  { name: "Yohannes Tsehai", role: "Member", image: mediaUrl("/images/elementary-friends-play-area.jpg"), slug: "board-of-governors/post/yohannestsehai" },
  { name: "Dennia Gayle", role: "Member", image: mediaUrl("/images/student-ice-cream-event.jpg"), slug: "board-of-governors/post/dennia-gayle" },
  { name: "Daniel Roos", role: "Member", image: mediaUrl("/images/elementary-students-play-area.jpg"), slug: "board-of-governors/post/daniel-roos" },
];

export function GovernancePage() {
  return (
    <PublishedPageMain path="/explore/governance/" className="governance-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "The MHIS campus" }]}
        ariaLabel="Governance"
        showControls={false}
        fullViewport={false}
      />

      <SecondaryNavigation items={secondaryItems} />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "Governance" },
        ]}
      />

      <div className="governance-page__body">
        <GovernanceOverview />
        <GovernanceAccordion />
        <section className="board-members" aria-labelledby="board-members-title">
          <h2 id="board-members-title">Board Members</h2>
          <LeadershipProfileGrid profiles={boardMembers} />
        </section>
      </div>
    </PublishedPageMain>
  );
}
