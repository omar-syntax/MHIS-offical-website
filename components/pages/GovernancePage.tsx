import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { GovernanceAccordion, GovernanceOverview } from "@/components/sections/GovernancePageSections";
import { LeadershipProfileGrid, type LeadershipProfile } from "@/components/sections/LeadershipPageSections";
import { siteNavigation } from "@/lib/navigation";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const boardMembers: readonly LeadershipProfile[] = [
  { name: "Éric Huberdeau", role: "Board Chair", image: "/images/photo.png", slug: "board-of-governors/post/erichuberdeau" },
  { name: "Hanania Negede", role: "Board Vice Chair", image: "/images/Done-172.jpg", slug: "board-of-governors/post/hanania-negede" },
  { name: "Rudy Muller", role: "Board Treasurer", image: "/images/Done-174.jpg", slug: "board-of-governors/post/rudy-muller" },
  { name: "Nathan Woods", role: "Board Secretary", image: "/images/Done-188.jpg", slug: "board-of-governors/post/nathanwoods" },
  { name: "Vinny Nagaraj", role: "Governance Chair", image: "/images/Done-180.jpg", slug: "board-of-governors/post/vinny-nagaraj" },
  { name: "Katherine Abney", role: "US Embassy Representative", image: "/images/Done-194.jpg", slug: "board-of-governors/post/marjon-kamrani-1793698413965" },
  { name: "Yohannes Tsehai", role: "Member", image: "/images/Done-192.jpg", slug: "board-of-governors/post/yohannestsehai" },
  { name: "Dennia Gayle", role: "Member", image: "/images/Done-173.jpg", slug: "board-of-governors/post/dennia-gayle" },
  { name: "Daniel Roos", role: "Member", image: "/images/Done-185.jpg", slug: "board-of-governors/post/daniel-roos" },
];

export function GovernancePage() {
  return (
    <main id="main-content" className="governance-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: "/images/DSC01340.JPG", alt: "The MHIS campus" }]}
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
    </main>
  );
}
