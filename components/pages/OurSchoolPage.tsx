import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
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
import { mediaUrl } from "@/lib/media";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const missionLinks: readonly SchoolImageButton[] = [
  {
    title: "Mission & Vision",
    href: "/explore/our-values/",
    image: mediaUrl("/images/elementary-block-building.jpg"),
    variant: "green",
  },
  {
    title: "Learning at MHIS",
    href: "/learn/",
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    variant: "yellow",
  },
];

const communityLinks: readonly SchoolImageButton[] = [
  {
    title: "Our Community",
    href: "/experience/parent-community/",
    image: mediaUrl("/images/middle-school-students-group.jpg"),
    variant: "yellow",
  },
  {
    title: "Our History",
    href: "/explore/history/",
    image: mediaUrl("/images/elementary-friends-play-area.jpg"),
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
  { label: "International Baccalaureate", image: mediaUrl("/images/ib-world-school-logo.png"), href: "https://www.ibo.org/about-the-ib" },
  { label: "IB Primary Years Programme", image: mediaUrl("/images/ib-pyp-programme-logo.png"), href: "https://www.ibo.org/programmes/primary-years-programme/" },
  { label: "IB Middle Years Programme", image: mediaUrl("/images/ib-myp-programme-logo.png"), href: "https://www.ibo.org/programmes/middle-years-programme/" },
  { label: "IB Diploma Programme", image: mediaUrl("/images/ib-dp-programme-logo.png"), href: "https://www.ibo.org/programmes/diploma-programme/" },
];

const ctas = [
  { label: "Admissions", href: "/join/admissions/", variant: "yellow" as const },
  { label: "Careers", href: "/join/careers/", variant: "green" as const },
  { label: "Our Campus", href: "/experience/our-campus/", variant: "yellow" as const },
];

const defaultHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/elementary-ball-pit-play.jpg"), alt: "Students enjoying the MHIS campus" },
  { image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "Students spending time on the MHIS campus" },
  { image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "The MHIS campus garden" },
];

type OurSchoolPageProps = {
  readonly heroSlides?: readonly ImageHeroSlide[];
};

export function OurSchoolPage({ heroSlides = defaultHeroSlides }: OurSchoolPageProps) {
  return (
    <PublishedPageMain path="/explore/our-school/" className="our-school-page bg-surface text-ink">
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
            src: mediaUrl("/videos/mhis-video.mp4"),
            poster: mediaUrl("/images/school-community-event.jpg"),
            ariaLabel: "Welcome to MHIS",
          }}
          spacing="wide"
        />

        <SchoolLetter paragraphs={letterParagraphs} portrait={mediaUrl("/images/students-sports-bench.png")} caption="MHIS Leadership, Head of School" />

        <SchoolCampusVideo poster={mediaUrl("/images/student-school-event-smile.jpg")} source={{ src: mediaUrl("/videos/mhis-video.mp4"), type: "video/mp4" }} />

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
    </PublishedPageMain>
  );
}
