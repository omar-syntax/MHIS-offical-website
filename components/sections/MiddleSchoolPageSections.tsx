
import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { CascadingMediaCarousel, type CascadingMediaItem } from "@/components/sections/CascadingMediaCarousel";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { ImageButtonPostGrid, type ImageButtonPostGridItem } from "@/components/sections/ImageButtonPostGrid";
import { ImageNavigationGrid, type ImageNavigationItem } from "@/components/sections/ImageNavigationGrid";
import { ImageQuoteSection } from "@/components/sections/ImageQuoteSection";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { mediaUrl } from "@/lib/media";

const middleWelcomeVideo = {
  poster: mediaUrl("/images/elementary-friends-play-area.jpg"),
  source: "https://resources.finalsite.net/videos/t_video_mp4_1080/v1730266951/icsaddiseduet/j6cxne9jilgzdhm025oq/KristineA_2ndTake_Final_WebOptimized_1.mp4",
} as const;

export function MiddleSchoolIntroduction() {
  return (
    <section className="featured-video-introduction featured-video-introduction--full-bleed" aria-labelledby="middle-intro-title">
      <div className="featured-video-introduction__inner">
        <FeaturedTitle title="Middle School" subtitle="Discover MHIS" titleId="middle-intro-title" />
        <WideRibbonVideo
          title="Welcome!"
          description={
            <p>
              Our Middle School is a vibrant learning community where students are encouraged to develop critical thinking,
              agency, and a global perspective. We are committed to helping students grow into principled global citizens
              through inquiry-based learning and community engagement.
            </p>
          }
          video={middleWelcomeVideo}
        />
      </div>
    </section>
  );
}

const learningItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "myp",
    label: "Learning in the Middle Years Programme",
    description: <p>As an IB Middle Years Programme school, MHIS delivers a rigorous, skills-based curriculum that fosters interdisciplinary understanding. The MYP equips students to navigate complex real-world issues and prepares them for success in high school and beyond.</p>,
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    href: "/learn/ib/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "agency",
    label: "Personalized Learning and Student Agency",
    description: <p>Our approach empowers students to co-create their learning experience. Supported by diverse and experienced faculty, students shape their educational journey around their interests, strengths, challenges, and individual learning needs.</p>,
    image: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    href: "/learn/middle-school/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "service",
    label: "Community Engagement and Service Learning",
    description: <p>Service learning and community engagement are central to our curriculum. Students participate in projects that encourage principled action and help them understand their role in local and global contexts, in line with our mission to “do our best with Africa and our world.”</p>,
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "sel",
    label: "Social-Emotional Learning",
    description: <p>Our Advisory Program supports students at a unique developmental stage. It emphasizes social-emotional learning, helps students transition from the Primary Years Programme, and aligns with ISCA and AISA standards.</p>,
    image: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    href: "/learn/student-support/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
];

export function MiddleSchoolLearningApproaches() {
  return (
    <FeaturedImageAccordion
      eyebrow="Learning Approaches"
      title="Learning at Middle School"
      items={learningItems}
      ariaLabel="middle-learning"
    />
  );
}

export function MiddleSchoolPrincipalFeature() {
  return (
    <ImageQuoteSection
      image={mediaUrl("/images/students-sports-bench.png")}
      imageAlt="Nicole Schmidt, Middle School Principal"
      quote="At MHIS, we aim to nurture, challenge and empower our Middle School students. We want our Middle School to be a place of growth and joy, where learning is meaningful, relationships are strong and everyone is proud to be part of the journey."
      attribution="Nicole Schmidt"
      role="Middle School Principal"
      ariaLabel="Middle School principal quote"
    />
  );
}

const middleStats: readonly DiamondCardCarouselItem[] = [
  { value: "220+", title: "Students", description: "From Grade 6 to 8", tone: "bg-brand", image: mediaUrl("/images/school-community-event.jpg"), icon: "backpack" },
  { value: "65", title: "After-School Activities", description: "To Enhance the School Experience", tone: "bg-brand", image: mediaUrl("/images/middle-school-students-group.jpg"), icon: "robot" },
  { value: "41", title: "Nationalities", description: "Represented Among Students", tone: "bg-brand", image: mediaUrl("/images/elementary-student-play-area.jpg"), icon: "globe" },
  { value: "7", title: "Sports Teams", description: "To Compete Against Other Schools", tone: "bg-brand", image: mediaUrl("/images/elementary-friends-event.jpg"), icon: "jersey" },
];

export function MiddleSchoolStatistics() {
  return (
    <DiamondCardCarousel
      items={middleStats}
      title="Middle School statistics"
      headingId="middle-school-statistics-title"
      showHeading={false}
      ariaLabel="Middle School statistics"
    />
  );
}

const middleTestimonials: readonly CascadingMediaItem[] = [
  { id: "liyou", label: "Liyou", description: "Student testimonial", image: mediaUrl("/images/elementary-student-inflatable-play.jpg") },
  { id: "rayyan", label: "Rayyan", description: "Student testimonial", image: mediaUrl("/images/elementary-students-event.jpg") },
  { id: "francesca", label: "Francesca", description: "Student testimonial", image: mediaUrl("/images/elementary-student-play-area-3.jpg") },
  { id: "robert", label: "Robert", description: "Student testimonial", image: mediaUrl("/images/students-community-heart-activity.jpg") },
  { id: "rania", label: "Rania", description: "Student testimonial", image: mediaUrl("/images/elementary-student-play-area-2.jpg") },
];

export function MiddleSchoolTestimonials() {
  return (
    <CascadingMediaCarousel
      items={middleTestimonials}
      title="Student Voices"
      ariaLabel="Middle School student voices"
    />
  );
}

const middleNews: readonly ImageButtonPostGridItem[] = [
  {
    title: "#EverydayMHIS: Making birdhouses with our Early Years and Middle School learners!",
    description: "Oct 9, 2026",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    href: "https://www.instagram.com/",
    external: true,
  },
  {
    title: "Celebrating Languages and Diversity at MHIS",
    description: "Sep 24, 2026",
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "MHIS Teacher Launches Seventh Travel Book",
    description: "Aug 20, 2026",
    image: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    href: "/connect/news-stories/",
  },
];

export function MiddleSchoolNews() {
  return (
    <ImageButtonPostGrid
      title="Middle School News and Happenings"
      titleId="middle-school-news-title"
      items={middleNews}
      moreHref="/connect/news-stories/"
    />
  );
}

const middlePromotions: readonly ImageNavigationItem[] = [
  { title: "Join us: Admissions", href: "/join/admissions/", image: mediaUrl("/images/early-years-group-activity.jpg"), alt: "MHIS admissions", variant: "yellow" },
  { title: "Activities Program", href: "/experience/activities/", image: mediaUrl("/images/field-day-student.png"), alt: "MHIS students participating in activities", variant: "green" },
  { title: "The IB at MHIS", href: "/learn/ib/", image: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "MHIS elementary students learning together", variant: "yellow" },
];

export function MiddleSchoolPromotions() {
  return <ImageNavigationGrid items={middlePromotions} ariaLabel="Middle School links" className="mb-[120px]" />;
}
