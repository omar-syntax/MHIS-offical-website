import { ArticleCardCarousel, type ArticleCardCarouselItem } from "@/components/sections/ArticleCardCarousel";
import { CalloutText } from "@/components/sections/CalloutText";
import { ContentQuote } from "@/components/sections/ContentBlocks";
import { ColorCardGrid, type ColorCardItem } from "@/components/sections/ColorCardGrid";
import { FullBleedImageBanner } from "@/components/sections/FullBleedImageBanner";
import { TwoColumnContentSection } from "@/components/sections/TwoColumnContentSection";
import { mediaUrl } from "@/lib/media";

const storyItems: readonly ArticleCardCarouselItem[] = [
  { title: "Impact Beyond the Classroom: Exploring TUTs at MHIS", date: "2026-09-10", image: mediaUrl("/images/school-community-event.jpg"), href: "/connect/news-stories/" },
  { title: "How a Sheep on Campus is Enhancing the MHIS Scholarship Program", date: "2026-09-03", image: mediaUrl("/images/middle-school-students-group.jpg"), href: "/connect/news-stories/" },
  { title: "Breaking the Stigma: Students Take Action to Raise Awareness on Menstrual Health", date: "2026-05-21", image: mediaUrl("/images/elementary-student-play-area.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Community Donates 400,000 ETB to Support Children with Cancer", date: "2026-03-24", image: mediaUrl("/images/early-years-group-activity.jpg"), href: "/connect/news-stories/" },
  { title: "Reflection to Responsibility: Students Dig Deep at Global Service Summit", date: "2026-02-24", image: mediaUrl("/images/elementary-friends-event.jpg"), href: "/connect/news-stories/" },
  { title: "Student Leadership Creates Local Impact and Regional Inspiration", date: "2026-02-16", image: mediaUrl("/images/elementary-friends-play-area.jpg"), href: "/connect/news-stories/" },
  { title: "Egyptian Studies Class Makes Donation to Support Orphanages", date: "2025-05-29", image: mediaUrl("/images/student-ice-cream-event.jpg"), href: "/connect/news-stories/" },
  { title: "Empowering Innovation: MHIS Student Brings 3D-Printed Hope", date: "2025-05-22", image: mediaUrl("/images/elementary-students-play-area.jpg"), href: "/connect/news-stories/" },
  { title: "Muralist Brings Inspiration, Celebration, Legacy to MHIS Walls", date: "2025-04-23", image: mediaUrl("/images/elementary-student-inflatable-play.jpg"), href: "/connect/news-stories/" },
  { title: "Community Cultivates Change Through Urban Farming at Brook Hills", date: "2025-04-08", image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "/connect/news-stories/" },
];

export function ServiceLearningIntroduction() {
  return (
    <TwoColumnContentSection
      title="Service Learning"
      id="service-introduction-title"
      showTitle={false}
      className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:gap-16 min-[800px]:py-24"
      leftClassName="font-ui text-lg leading-[1.75] [&>p]:mb-7 [&>p:last-child]:mb-0"
      rightClassName="min-[800px]:justify-self-end"
      left={
        <>
          <p>At MHIS, our commitment to service learning is deeply rooted in our mission to empower students to make a positive impact on our world and guided by our strategic plan to foster the development of global citizens. Service and community engagement are integral to the MHIS experience, woven into all subject areas from elementary through high school. Our goal is to nurture compassionate, proactive individuals who are equipped to contribute meaningfully to society.</p>
          <p><CalloutText>Service learning at MHIS connects classroom knowledge with real-world action.</CalloutText>Whether it&apos;s through a science project that addresses environmental challenges, a social studies initiative that explores community needs, or a creative arts project that raises awareness, students are encouraged to apply their learning to make a difference.</p>
        </>
      }
      right={
        <ContentQuote attribution="Marc Francis" role=" Middle School Service Learning Coordinator">
          &quot;Our community engagement curriculum focuses on creating authentic, sustainable learning experiences. We hope to have a positive impact in our community and on our students for years to come.&quot;
        </ContentQuote>
      }
    />
  );
}

export function ServiceStories() {
  return (
    <ArticleCardCarousel
      title="Our Stories"
      id="service-stories-title"
      items={storyItems}
      desktopVisibleCount={4}
      className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20"
    />
  );
}

export function ServiceLearningDevelopment() {
  return (
    <TwoColumnContentSection
      title="Service Learning from Early Years to Grade 12"
      id="service-development-title"
      titlePlacement="above"
      className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:py-24"
      leftClassName="font-ui text-lg leading-[1.75] [&>p]:mb-7 [&>p:last-child]:mb-0"
      rightClassName="font-ui text-lg leading-[1.75] text-ink [&>p]:mb-7 [&>p:last-child]:mb-0"
      left={
        <>
          <p>From an early age, students engage in service activities that instill the importance of giving back. As they progress through the school, students can take the lead in creating their own student-led service projects, allowing them to explore their passions, develop leadership skills, and drive change in areas they care about.</p>
          <p>Our approach is enhanced by partnerships with local and international organizations, NGOs, and non-profits, which provide valuable insights and broaden the impact of our students&apos; efforts. These collaborations connect our school community with a larger network of people working towards common goals, both locally and globally.</p>
        </>
      }
      right={
        <>
          <p><CalloutText tone="inverse">At MHIS, service is not just an activity; it&apos;s a reflection of our values and a vital component of our educational approach.</CalloutText></p>
          <p>By integrating community engagement into every aspect of their learning, we aim to inspire students to become active, thoughtful global citizens who are ready to make a lasting, positive impact on the world.</p>
        </>
      }
    />
  );
}

const serviceClubs: readonly ColorCardItem[] = [
  {
    title: "Project Burayu",
    variant: "red",
    description: "This club addresses critical issues like water scarcity, sustainability, and community well-being. It directly engages students in innovative and impactful service, mirroring MHIS’s focus on making meaningful contributions to local communities and global challenges.",
  },
  {
    title: "Enat Energy",
    variant: "green",
    description: "Providing affordable renewable energy solutions to underserved communities is a powerful initiative that connects global challenges like climate change with local action. The focus on gender equality and economic development also aligns with MHIS’s values of inclusivity and leadership.",
  },
  {
    title: "Dot Connections",
    variant: "yellow",
    description: "By fostering collaboration between NGOs and raising awareness for important causes, this club aligns with MHIS’s mission to develop globally engaged and responsible citizens. Its emphasis on building connections and supporting communities resonates with the school’s commitment to community and global service.",
  },
  {
    title: "Students for Sustainability (SFS)",
    variant: "green",
    description: "As a club committed to environmental stewardship and sustainability, SFS supports MHIS’s goal of becoming a greener institution. The club’s focus on education and hands-on projects ties into MHIS’s educational philosophy and mission to prepare students for a sustainable future.",
  },
  {
    title: "Project Mekedonia",
    variant: "yellow",
    description: "The focus on supporting vulnerable populations through direct service and community engagement aligns with MHIS’s vision of inclusivity, empathy, and making a lasting impact on the lives of others, particularly within the Egyptian context.",
  },
  {
    title: "Read to the Future",
    variant: "red",
    description: "This club not only builds connections with local schools but also promotes education and leadership skills in the community. It reflects MHIS’s emphasis on learning, local engagement, and fostering relationships that empower both students and the wider community.",
  },
];

export function ServiceClubs() {
  return (
    <ColorCardGrid
      title="Examples of Student-led Service Clubs"
      id="service-clubs-title"
      items={serviceClubs}
    />
  );
}

export function ServiceFeatureImage() {
  return (
    <FullBleedImageBanner
      image={mediaUrl("/images/students-community-heart-activity.jpg")}
      alt="MHIS students participating in community service"
      ariaLabel="MHIS students participating in community service"
      showBottomRibbon
      fullWidth
    />
  );
}
