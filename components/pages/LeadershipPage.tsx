import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import {
  LeadershipProfileGrid,
  type LeadershipProfile,
} from "@/components/sections/LeadershipPageSections";
import { siteNavigation } from "@/lib/navigation";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const profiles: readonly LeadershipProfile[] = [
  { name: "MHIS Leadership", role: "Head of School", image: "/images/photo.png", slug: "bios/post/earl-chamberlin" },
  { name: "Heather Vlach", role: "Deputy Head of School", image: "/images/Done-172.jpg", slug: "bios/post/heather-vlach" },
  { name: "Yonas Berhe", role: "Deputy Head of School for Operations", image: "/images/Done-174.jpg", slug: "bios/post/yonas-berhe" },
  { name: "Dr. Christopher Cowherd", role: "Executive Director of Learning and Innovation", image: "/images/Done-188.jpg", slug: "bios/post/1694432673923" },
  { name: "Colin Powell", role: "Elementary School Principal", image: "/images/Done-180.jpg", slug: "bios/post/colin-powell" },
  { name: "Yodit Hizekiel", role: "Upper Elementary School Deputy Principal", image: "/images/Done-194.jpg", slug: "bios/post/yodit-hizekiel" },
  { name: "Mei-Lyn Freeman", role: "Lower Elementary School Deputy Principal", image: "/images/Done-192.jpg", slug: "bios/post/meilynfreeman-1755087968966" },
  { name: "Nicole Schmidt", role: "Middle School Principal", image: "/images/Done-173.jpg", slug: "bios/post/kristine-adelsboell" },
  { name: "Ken Forde", role: "Middle School Deputy Principal", image: "/images/Done-185.jpg", slug: "bios/post/ken-forde" },
  { name: "Tina Santilli", role: "High School Principal", image: "/images/Done-179.jpg", slug: "bios/post/tina-santilli-1754988790057" },
  { name: "Stephen Melville", role: "High School Deputy Principal", image: "/images/Done-214.jpg", slug: "bios/post/steve-melville-1755510442559" },
  { name: "Jessica Fortin", role: "Director of Admissions", image: "/images/Done-184.jpg", slug: "bios/post/jessica-fortin" },
  { name: "Robert Wilson", role: "Student Support Services Director", image: "/images/Done-191.jpg", slug: "bios/post/renee-foster-1786610318904" },
  { name: "Chris Clark", role: "Director of Communications & Marketing", image: "/images/Done-195.jpg", slug: "bios/post/chris-clark" },
  { name: "Dave Williams", role: "Athletics & Activities Director", image: "/images/Playful Peace Signs at Field Day.png", slug: "bios/post/dave-williams" },
];

export function LeadershipPage() {
  return (
    <main id="main-content" className="leadership-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: "/images/DSC01444.JPG", alt: "The MHIS campus" }]}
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
    </main>
  );
}
