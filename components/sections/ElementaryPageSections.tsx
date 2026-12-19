

import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { ImageButtonPostGrid, type ImageButtonPostGridItem } from "@/components/sections/ImageButtonPostGrid";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { ImageNavigationGrid } from "@/components/sections/ImageNavigationGrid";
import { mediaUrl } from "@/lib/media";

const learningItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "pyp",
    label: "Learning in the Primary Years Programme",
    description: (
      <p>
        Our Elementary School follows the International Baccalaureate (IB) Primary Years Programme (PYP), emphasizing
        inquiry-based learning. This approach encourages students to ask questions, explore topics of interest, and
        take action on issues that matter to them. With a focus on global citizenship, students learn about themselves,
        their local community, and their connection to the world, preparing them for success beyond the classroom.
      </p>
    ),
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    href: "/learn/ib/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "hub",
    label: "The Hub Model",
    description: (
      <p>
        We employ a unique &quot;hub&quot; model, allowing for flexible learning groups tailored to students&apos; academic
        needs and interests. This model ensures that students experience personalized instruction while benefiting from
        the expertise of our diverse faculty. With choice and ownership over their learning, students are empowered to
        explore and excel in areas that matter most to them.
      </p>
    ),
    image: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    video: "https://resources.finalsite.net/videos/t_video_mp4_720/v1676547726/icsaddiseduet/razrefrtskjpvpbdpbjx/HubLearninginES_MHIS.mp4",
    href: "/learn/elementary/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "service",
    label: "Community Engagement and Service Learning",
    description: (
      <p>
        At MHIS, community engagement and service learning are integral parts of the Elementary School experience,
        especially as part of the PYP Exhibition. Students are encouraged to take meaningful action through the
        learning process, whether by supporting peers, contributing to school-wide initiatives, or engaging with local
        and global communities. The PYP framework emphasizes action, inspiring students to use their knowledge to make
        a positive impact. Through age-appropriate research and projects connected to the UN Sustainable Development
        Goals, students learn the importance of service and develop a strong sense of global citizenship. The
        Elementary School plays a large role in our annual NGO Fair, where students connect with, are inspired by, and
        plan projects around making an impact in our local and global communities.
      </p>
    ),
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "sel",
    label: "Social-Emotional Learning",
    description: (
      <p>
        At MHIS, we believe social-emotional development is foundational to academic success. Our learning spaces are
        designed to be safe, joyful, and engaging, fostering growth and achievement. We use data to inform
        instructional strategies, ensuring all students are on the path to success.
      </p>
    ),
    image: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    href: "/learn/student-support/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "outdoor",
    label: "Outdoor and Movement-Rich Learning",
    description: (
      <p>
        We value outdoor education, encouraging students to learn and play in green spaces. With movement-rich
        environments, including our playgrounds and physical education spaces, students are active learners. Play-based
        learning in Early Years 3 and 4, inspired by the Reggio Emilia approach, helps our youngest students engage in
        natural exploration and inquiry. Our older students have the opportunity to travel around Addis and experience
        Egyptian culture as part of our Week Without Walls program.
      </p>
    ),
    image: mediaUrl("/images/field-day-student.png"),
    href: "/experience/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
];

const elementaryWelcomeVideo = {
  poster: mediaUrl("/images/early-years-group-activity.jpg"),
  source: "https://resources.finalsite.net/videos/t_video_mp4_720/v1755162358/icsaddiseduet/dc6agmhl2euoyszsk8jl/ColinPowell_Edits.mp4",
} as const;

export function ElementaryIntroduction() {
  return (
    <section className="featured-video-introduction featured-video-introduction--full-bleed" aria-labelledby="elementary-intro-title">
      <div className="featured-video-introduction__inner">
        <FeaturedTitle title="Elementary School" subtitle="Discover MHIS" titleId="elementary-intro-title" />

        <WideRibbonVideo
          title="Welcome!"
          description={
            <p>
              At MHIS, our Elementary School offers a dynamic and inclusive learning environment where students thrive
              academically, socially, and emotionally. Our goal is to foster curiosity and confidence as students grow
              from Early Years 3 through to Grade 5, supported by a rich inquiry-based learning experience.
            </p>
          }
          video={elementaryWelcomeVideo}
        />
      </div>
    </section>
  );
}
export function ElementaryLearningApproaches() {
  return (
    <FeaturedImageAccordion
      items={learningItems}
      ariaLabel="elementary-learning"
      showHeading={false}
      className="elementary-learning-section"
    />
  );
}



const elementaryNews: readonly ImageButtonPostGridItem[] = [

  {
    title: "Why Belonging Matters: Elementary School Edition",
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "Watch Here: Learning Outside the Classroom with our Early Years Learners!",
    image: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    href: "https://www.instagram.com/p/DfHtsxhRqBz/",
    external: true,
  },
  {
    title: "#EverydayMHIS: Making birdhouses with our Early Years and Middle School learners!",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    href: "https://www.instagram.com/p/DeRILadx7YU/",
    external: true,
  },
];


export function ElementaryNews() {
  return (
    <ImageButtonPostGrid
      title="Elementary School News and Happenings"
      titleId="elementary-news-title"
      items={elementaryNews}
      moreHref="/connect/news-stories/"
    />
  );
}

const promotions = [
  { title: "Join us: Admissions", href: "/join/admissions/", image: mediaUrl("/images/early-years-group-activity.jpg"), alt: "MHIS admissions" },
  { title: "Activities Program", href: "/experience/activities/", image: mediaUrl("/images/field-day-student.png"), alt: "MHIS students participating in activities" },
  { title: "The IB at MHIS", href: "/learn/ib/", image: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "MHIS elementary students learning together" },
];

export function ElementaryPromotions() {
  return <ImageNavigationGrid items={promotions} ariaLabel="Elementary School links" className="elementary-promotions mb-[120px]" />;
}
