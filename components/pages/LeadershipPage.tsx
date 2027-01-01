import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  LeadershipProfileGrid,
  type LeadershipProfile,
} from "@/components/sections/LeadershipPageSections";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const profiles: readonly LeadershipProfile[] = [
  { name: "MHIS Leadership", role: "Head of School", image: mediaUrl("/images/students-sports-bench.png"), slug: "bios/post/earl-chamberlin" },
  { name: "Heather Vlach", role: "Deputy Head of School", image: mediaUrl("/images/school-community-event.jpg"), slug: "bios/post/heather-vlach" },
  { name: "Yonas Berhe", role: "Deputy Head of School for Operations", image: mediaUrl("/images/middle-school-students-group.jpg"), slug: "bios/post/yonas-berhe" },
  { name: "Dr. Christopher Cowherd", role: "Executive Director of Learning and Innovation", image: mediaUrl("/images/early-years-group-activity.jpg"), slug: "bios/post/1694432673923" },
  { name: "Colin Powell", role: "Elementary School Principal", image: mediaUrl("/images/elementary-student-play-area.jpg"), slug: "bios/post/colin-powell" },
  { name: "Yodit Hizekiel", role: "Upper Elementary School Deputy Principal", image: mediaUrl("/images/elementary-friends-event.jpg"), slug: "bios/post/yodit-hizekiel" },
  { name: "Mei-Lyn Freeman", role: "Lower Elementary School Deputy Principal", image: mediaUrl("/images/elementary-friends-play-area.jpg"), slug: "bios/post/meilynfreeman-1755087968966" },
  { name: "Nicole Schmidt", role: "Middle School Principal", image: mediaUrl("/images/student-ice-cream-event.jpg"), slug: "bios/post/kristine-adelsboell" },
  { name: "Ken Forde", role: "Middle School Deputy Principal", image: mediaUrl("/images/elementary-students-play-area.jpg"), slug: "bios/post/ken-forde" },
  { name: "Tina Santilli", role: "High School Principal", image: mediaUrl("/images/elementary-student-inflatable-play.jpg"), slug: "bios/post/tina-santilli-1754988790057" },
  { name: "Stephen Melville", role: "High School Deputy Principal", image: mediaUrl("/images/students-community-heart-activity.jpg"), slug: "bios/post/steve-melville-1755510442559" },
  { name: "Jessica Fortin", role: "Director of Admissions", image: mediaUrl("/images/elementary-student-play-area-2.jpg"), slug: "bios/post/jessica-fortin" },
  { name: "Robert Wilson", role: "Student Support Services Director", image: mediaUrl("/images/elementary-students-event.jpg"), slug: "bios/post/renee-foster-1786610318904" },
  { name: "Chris Clark", role: "Director of Communications & Marketing", image: mediaUrl("/images/elementary-student-play-area-3.jpg"), slug: "bios/post/chris-clark" },
  { name: "Dave Williams", role: "Athletics & Activities Director", image: mediaUrl("/images/field-day-student.png"), slug: "bios/post/dave-williams" },
];

export function LeadershipPage() {
  return (
    <PublishedPageMain path="/explore/leadership/" className="leadership-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "The MHIS campus" }]}
        ariaLabel="Leadership"
        showControls={false}
        fullViewport={false}
      />

      <SecondaryNavigation items={secondaryItems} />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "Leadership" },
        ]}
      />

      <div className="leadership-page__body">
        <section className="leadership-notice" aria-label="Leadership contact information">
          <p>
            MHIS leadership information will be published here once confirmed by the school. For current leadership contacts, please contact{" "}
            <a href="mailto:info@mhischool.net">info@mhischool.net</a>.
          </p>
        </section>

        <LeadershipProfileGrid profiles={profiles} />
      </div>
    </PublishedPageMain>
  );
}
