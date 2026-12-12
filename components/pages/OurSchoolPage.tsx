import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { MediaTextSection } from "@/components/sections/MediaTextSection";
import {
  AnnualReport,
  SchoolAccreditations,
  SchoolCampusVideo,
  SchoolCtas,
  SchoolImageButtonGrid,
  SchoolLetter,
  type SchoolImageButton,
} from "@/components/sections/SchoolPageSections";
import { siteNavigation } from "@/lib/navigation";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const missionLinks: readonly SchoolImageButton[] = [
  {
    title: "Mission & Vision",
    href: "/explore/ics-way/",
    image: "/images/DSC01142.JPG",
    variant: "green",
  },
  {
    title: "Learning at MHIS",
    href: "/learn/",
    image: "/images/Done-180.jpg",
    variant: "yellow",
  },
];

const communityLinks: readonly SchoolImageButton[] = [
  {
    title: "Our Community",
    href: "/experience/parent-community/",
    image: "/images/Done-174.jpg",
    variant: "yellow",
  },
  {
    title: "Our History",
    href: "/explore/history/",
    image: "/images/Done-192.jpg",
    variant: "green",
  },
];

const letterParagraphs = [
  "Welcome to MHIS, a mission-driven, history-rich international school community focused on wellness, global citizenship, and innovative, impactful learning experiences.",
  "Our students learn in a caring environment where curiosity, purpose, and belonging shape every day. We invite families to join a community that values both academic excellence and the whole child.",
  "Alongside our academic program, MHIS offers extracurricular activities, athletics, arts, and events that help students discover their strengths and contribute to the wider world.",
  "Our focus on inclusion and social-emotional wellbeing supports the belief that all students can learn, succeed, and make a meaningful difference.",
  "I invite you to join the MHIS community and share in our goal of being our best with Africa and our world.",
];

const accreditationLogos = [
  { label: "International Baccalaureate", image: "/images/ib-world-school-logo-2-colour.png", href: "https://www.ibo.org/about-the-ib" },
  { label: "IB Primary Years Programme", image: "/images/pyp-programme-logo-en.png", href: "https://www.ibo.org/programmes/primary-years-programme/" },
  { label: "IB Middle Years Programme", image: "/images/myp-programme-logo-en.png", href: "https://www.ibo.org/programmes/middle-years-programme/" },
  { label: "IB Diploma Programme", image: "/images/dp-programme-logo-en.png", href: "https://www.ibo.org/programmes/diploma-programme/" },
];

const ctas = [
  { label: "Admissions", href: "/join/admissions/", variant: "yellow" as const },
  { label: "Careers", href: "/join/careers/", variant: "green" as const },
  { label: "Our Campus", href: "/experience/our-campus/", variant: "yellow" as const },
];

const defaultHeroSlides: readonly ImageHeroSlide[] = [
  { image: "/images/DSC01156.JPG", alt: "Students enjoying the MHIS campus" },
  { image: "/images/DSC01444.JPG", alt: "Students spending time on the MHIS campus" },
  { image: "/images/DSC01340.JPG", alt: "The MHIS campus garden" },
];

type OurSchoolPageProps = {
  readonly heroSlides?: readonly ImageHeroSlide[];
};

export function OurSchoolPage({ heroSlides = defaultHeroSlides }: OurSchoolPageProps) {
  return (
    <main id="main-content" className="our-school-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={heroSlides}
        ariaLabel="Our School image slideshow"
        showControls={false}
        fullViewport={false}
      />

      <SecondaryNavigation items={secondaryItems} />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "Our School" },
        ]}
      />

      <div className="school-page__body">
        <MediaTextSection
          title="Welcome to MHIS"
          paragraphs={[
            "MHIS is a leading international school serving families with children from Early Years 3 to Grade 12. As an International Baccalaureate World School, we bring together international faculty, personalized support, and a strong connection to our local community.",
          ]}
          media={{
            type: "video",
            src: "/videos/mhis-video.mp4",
            poster: "/images/Done-172.jpg",
            ariaLabel: "Welcome to MHIS",
          }}
          spacing="wide"
        />

        <SchoolLetter paragraphs={letterParagraphs} portrait="/images/photo.png" caption="MHIS Leadership, Head of School" />

        <SchoolCampusVideo poster="/images/DSC01444.JPG" source={{ src: "/videos/mhis-video.mp4", type: "video/mp4" }} />

        <SchoolImageButtonGrid title="Mission and learning" items={missionLinks} />
        <SchoolImageButtonGrid title="Community and history" items={communityLinks} />

        <ContentDivider className="school-page__divider" />

        <SchoolAccreditations logos={accreditationLogos}>
          <p>MHIS is accredited by recognized international organizations and offers the International Baccalaureate Primary Years, Middle Years, and Diploma Programmes. Our authorization reflects a commitment to rigorous, inclusive, and future-focused learning.</p>
          <p>We are proud to connect our students and families to a global network of schools and educators.</p>
        </SchoolAccreditations>

        <AnnualReport title="MHIS Annual Report 2025-2026" src="https://e.issuu.com/embed.html?d=annual_report_25_6&amp;u=mhis" />

        <SchoolCtas items={ctas} />
      </div>
    </main>
  );
}
