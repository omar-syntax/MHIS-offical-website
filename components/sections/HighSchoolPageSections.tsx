import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { CascadingMediaCarousel, type CascadingMediaItem } from "@/components/sections/CascadingMediaCarousel";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { ImageContentTabs, type ImageContentTabItem } from "@/components/sections/ImageContentTabs";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { ImageButtonPostGrid, type ImageButtonPostGridItem } from "@/components/sections/ImageButtonPostGrid";
import { ImageNavigationGrid, type ImageNavigationItem } from "@/components/sections/ImageNavigationGrid";
import { ImageQuoteSection } from "@/components/sections/ImageQuoteSection";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { mediaUrl } from "@/lib/media";

const highSchoolWelcomeVideo = {
  poster: mediaUrl("/images/students-community-heart-activity.jpg"),
  source: "https://resources.finalsite.net/videos/t_video_mp4_1080/v1755162670/icsaddiseduet/qfwodzr6uzt04pgfczxj/TinaSantilli_Edits_13Aug.mp4",
} as const;

export function HighSchoolWelcome() {
  return (
    <section className="featured-video-introduction featured-video-introduction--full-bleed featured-video-introduction--transparent" aria-labelledby="high-school-welcome-title">
      <div className="featured-video-introduction__inner">
        <FeaturedTitle title="High School" subtitle="Discover MHIS" titleId="high-school-welcome-title" />
        <WideRibbonVideo
          title="Welcome!"
          description={
            <p>
              At MHIS High School, we empower students to take ownership of their education through a flexible, globally
              recognized curriculum that prepares them for life beyond graduation. Students can choose from four different
              graduation pathways, and they receive personalized support to reach their highest potential.
            </p>
          }
          video={highSchoolWelcomeVideo}
        />
      </div>
    </section>
  );
}

export function HighSchoolDocuments() {
  return (
    <nav className="mx-auto flex w-[min(calc(100%-40px),1180px)] flex-wrap justify-center gap-5 pb-16 pt-8 min-[650px]:gap-12" aria-label="High School resources">
      <ArrowLink href="/assets/docs/7e07ec4168537b.pdf" target="_blank" rel="noopener noreferrer">
        High School Profile
      </ArrowLink>
      <ArrowLink href="/assets/docs/9d5b0dd551085c.pdf">
        Course Catalog
      </ArrowLink>
    </nav>
  );
}

const learningItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "pathways",
    label: "Learning & Graduation Pathways",
    description: <p>After completing the MYP in Grades 9 and 10, MHIS High School students can choose from four internationally recognized pathways to graduation. These pathways are designed to support each student&apos;s strengths, interests, and aspirations.</p>,
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    href: "/assets/docs/e0e994d21c3d8b.pdf",
    actionLabel: <>Learning<br />Pathways</>,
    variant: "yellow",
  },
  {
    id: "futures",
    label: "Futures Guidance",
    description: <p>Our dedicated counseling team works closely with students throughout high school, offering personalized guidance for university applications, future planning, and scholarships. We help every graduate find a best-fit university or post-secondary program.</p>,
    image: mediaUrl("/images/elementary-friends-play-area.jpg"),
    variant: "yellow",
  },
  {
    id: "citizenship",
    label: "Global Citizenship and Service Learning",
    description: <p>Service learning is a core part of the MHIS experience. Students engage with local and global communities through service clubs, leadership opportunities, and sustainable partnerships that develop principled action and global citizenship.</p>,
    image: mediaUrl("/images/student-ice-cream-event.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
];

export function HighSchoolLearningAccordion() {
  return (
    <FeaturedImageAccordion
      title="High School Learning"
      items={learningItems}
      ariaLabel="high-school-learning"
    />
  );
}

const pathways: readonly ImageContentTabItem[] = [
  {
    id: "mhis",
    label: "MHIS Diploma",
    heading: "The MHIS Diploma",
    image: mediaUrl("/images/school-community-event.jpg"),
    content: (
      <p>
        All graduates at MHIS receive the MHIS Diploma, which is accredited by the Middle States Association. Students take a mix of MHIS courses and can also opt to take IB Diploma Programme (DP) courses for certificates. All students must also complete service learning requirements to graduate.
      </p>
    ),
  },
  {
    id: "btec",
    label: "MHIS Diploma with BTEC",
    heading: "The MHIS Diploma with BTEC",
    image: mediaUrl("/images/middle-school-students-group.jpg"),
    content: (
      <p>
        Students take MHIS courses and receive a certificate or diploma from the Business &amp; Technology Education Council (<a href="https://btecworks.com/about/" target="_blank" rel="noopener noreferrer">BTEC</a>) Business Course. They can also opt to take IB Diploma Programme (DP) courses for certificates as their schedule allows.
      </p>
    ),
  },
  {
    id: "ibcp",
    label: "MHIS Diploma with IB CP",
    heading: "The MHIS Diploma with IB Career-related Programme",
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    content: (
      <p>
        Students pursue a career-related study through BTEC Business certificate or diploma programs. They also take a minimum of 2 IB Diploma Programme courses, a language course, and more. MHIS is a Candidate School for the CP and is seeking our authorization. <Link href="/learn/ib/">Find out more</Link>.
      </p>
    ),
  },
  {
    id: "ibdp",
    label: "MHIS Diploma with the IB DP",
    heading: "The MHIS Diploma with the IB Diploma",
    image: mediaUrl("/images/elementary-friends-event.jpg"),
    content: (
      <p>
        MHIS has been authorized to offer the IB Diploma (IBDP) since 1982. Students receive 6 DP course certificates (3 at Higher Level and 3 at Standard Level) from each of the subject groups. Students also complete the DP Core (Theory of Knowledge; Extended Essay; Creativity, Activity, Service known as CAS). <Link href="/learn/ib/">Find out more</Link>.
      </p>
    ),
  },
  {
    id: "asu",
    label: "MHIS Diploma with ASU",
    heading: "MHIS Diploma with ASU",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    content: (
      <p>
        Students can choose a range of university-recognized courses that are dual-enrollment, meaning they get credit from both MHIS and from Arizona State University (ASU). Students who choose this option get a separate transcript from ASU that is transferable to colleges and universities world-wide. In addition, ASU also offers Career Mastery Certificates, which include these dual credits and an industry-level certificate in certain areas. MHIS students can choose this option as an add-on to their MHIS Diploma or as a CRS (Career-Related Study) in the IB Career-related Programme (IBCP).
      </p>
    ),
  },
];

export function GraduationPathways() {
  return (
    <ImageContentTabs
      title="Your Personalized Pathway to Graduation"
      items={pathways}
      ariaLabel="graduation-pathways"
    />
  );
}

export function HighSchoolPrincipalFeature() {
  return (
    <ImageQuoteSection
      image={mediaUrl("/images/elementary-student-inflatable-play.jpg")}
      quote="We get students from all over the world, so it&apos;s vital that they can have a personalized approach to learning in which they can pursue anything from highly academic to highly vocational."
      attribution="Tina Santilli"
      role="High School Principal"
      ariaLabel="High School principal quote"
    />
  );
}

const statistics: readonly DiamondCardCarouselItem[] = [
  { value: "270+", title: "Students", description: "From Grade 9 to Grade 12", tone: "bg-brand", image: mediaUrl("/images/school-community-event.jpg"), icon: "backpack" },
  { value: "60+", title: "After-School Activities", description: "To enhance the school experience", tone: "bg-brand", image: mediaUrl("/images/middle-school-students-group.jpg"), icon: "robot" },
  { value: "47", title: "Nationalities", description: "Represented among students", tone: "bg-brand", image: mediaUrl("/images/early-years-group-activity.jpg"), icon: "globe" },
  { value: "23", title: "Sports Teams", description: "For local and international competition", tone: "bg-brand", image: mediaUrl("/images/elementary-student-play-area.jpg"), icon: "jersey" },
  { value: "4", title: "Varsity Arts Programs", description: "For creative exchange", tone: "bg-brand", image: mediaUrl("/images/elementary-friends-event.jpg"), icon: "lantern" },
  { value: "14", title: "Service Clubs", description: "Led by students", tone: "bg-brand", image: mediaUrl("/images/elementary-friends-play-area.jpg"), icon: "heart" },
];

export function HighSchoolStatistics() {
  return (
    <section className="px-5 py-20 min-[800px]:px-10 min-[800px]:py-28" aria-label="High School by the numbers">
      <DiamondCardCarousel
        items={statistics}
        title="High School by the numbers"
        headingId="high-school-statistics-title"
        showHeading={false}
        ariaLabel="High School by the numbers"
        className="!mt-0"
      />
    </section>
  );
}

const testimonials: readonly CascadingMediaItem[] = [
  { id: "yanet", label: "Yanet", description: "Student testimonial", image: mediaUrl("/images/elementary-students-event.jpg") },
  { id: "rowan", label: "Rowan", description: "Student testimonial", image: mediaUrl("/images/elementary-student-inflatable-play.jpg") },
  { id: "wendy", label: "Wendy", description: "Student testimonial", image: mediaUrl("/images/elementary-student-play-area-3.jpg") },
];

export function HighSchoolTestimonials() {
  return (
    <CascadingMediaCarousel
      items={testimonials}
      title="Student testimonials"
      ariaLabel="High School student testimonials"
      className="!mt-0 px-5 py-20 min-[800px]:px-10 min-[800px]:py-28"
    />
  );
}

const newsItems: readonly ImageButtonPostGridItem[] = [
  { title: "Why Belonging Matters: High School Edition", description: "Oct 29, 2026", image: mediaUrl("/images/elementary-student-play-area-2.jpg"), href: "/connect/news-stories/" },
  { title: "Watch ISSEA Live! MHIS Learners Volleyball, Track and Arts in Action!", description: "Oct 29, 2026", image: mediaUrl("/images/elementary-students-play-area.jpg"), href: "/connect/news-stories/" },
  { title: "Celebrating Languages and Diversity at MHIS", description: "Sep 24, 2026", image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "/connect/news-stories/" },
];

export function HighSchoolNews() {
  return (
    <ImageButtonPostGrid
      title="High School News and Happenings"
      titleId="high-school-news-title"
      items={newsItems}
      moreHref="/connect/news-stories/"
    />
  );
}

export function UniversityRepresentative() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-10 min-[800px]:py-16" aria-labelledby="university-representative-title">
      <Link href="/learn/high-school/university-representative/" className="group relative block h-[21.5rem] overflow-hidden border-8 border-transparent text-on-brand no-underline outline-none ring-inset focus-visible:ring-2 focus-visible:ring-brand-soft">
        <Image src={mediaUrl("/images/early-years-group-activity.jpg")} alt="" fill sizes="(min-width: 800px) 1180px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110 group-focus-visible:scale-110" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <span className="absolute inset-2 border border-brand" aria-hidden="true" />
        <span className="absolute inset-0 bg-[url('/assets/intro-diamond-ornament.svg')] bg-[length:215%_auto] bg-center bg-no-repeat opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-105 group-hover:opacity-40 group-focus-visible:scale-105 group-focus-visible:opacity-40" aria-hidden="true" />
        <span className="absolute inset-x-8 bottom-8 z-10 flex flex-col items-start">
          <strong id="university-representative-title" className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-normal">University Representative</strong>
          <span className="mt-4 bg-brand px-6 py-3 font-ui text-xs font-bold uppercase tracking-[0.08em]">Contact</span>
        </span>
      </Link>
    </section>
  );
}

const promotions: readonly ImageNavigationItem[] = [
  { title: "Join us: Admissions", href: "/join/admissions/", image: mediaUrl("/images/early-years-group-activity.jpg"), alt: "MHIS admissions", variant: "yellow" },
  { title: "Activities Program", href: "/experience/activities/", image: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "MHIS students participating in activities", variant: "green" },
  { title: "The IB at MHIS", href: "/learn/ib/", image: mediaUrl("/images/student-ice-cream-event.jpg"), alt: "MHIS students learning together", variant: "yellow" },
];

export function HighSchoolPromotions() {
  return <ImageNavigationGrid items={promotions} ariaLabel="High School next steps" className="mb-[120px]" />;
}

export function IbCandidateDisclaimer() {
  return (
    <p className="mx-auto mb-20 mt-5 w-[min(calc(100%-40px),1180px)] font-ui text-xs leading-[1.6] text-muted min-[800px]:mb-28">
      <em>
        *MHIS is a Candidate School for the IB MYP and CP. Only schools authorized by the IB Organization can offer any
        of its four academic programmes: the Primary Years Programme, the Middle Years Programme, the Diploma Programme,
        or the Career-related Programme. Candidate status gives no guarantee that authorization will be granted. For
        further information, visit <a href="https://www.ibo.org/" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">www.ibo.org</a>.
      </em>
    </p>
  );
}
