import Image from "next/image";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { ArticleCardCarousel, type ArticleCardCarouselItem } from "@/components/sections/ArticleCardCarousel";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { DiamondDivider } from "@/components/sections/DiamondDivider";
import { TextContentSection } from "@/components/sections/TextContentSection";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { mediaUrl } from "@/lib/media";

export const activitiesHero = {
  image: mediaUrl("/images/field-day-student.png"),
  alt: "MHIS students participating in activities",
} as const;

const activityStats: readonly DiamondCardCarouselItem[] = [
  { title: "After School Activities", titleLines: ["AFTER SCHOOL", "ACTIVITIES"], description: "across the school year", value: "200+", tone: "bg-brand-soft", start: "two" },
  { title: "Sports Teams", titleLines: ["SPORTS", "TEAMS"], description: "for learners to compete and grow", value: "37", tone: "bg-brand", start: "two" },
  { title: "Student-led Service Clubs", titleLines: ["STUDENT-LED", "SERVICE CLUBS"], description: "connecting learning with impact", value: "17", tone: "bg-brand-soft", start: "two" },
  { title: "Varsity Level Arts Programs", titleLines: ["VARSITY LEVEL", "ARTS PROGRAMS"], description: "across music, visual arts, and drama", value: "4", tone: "bg-brand", start: "two" },
  { title: "Conference Memberships", titleLines: ["CONFERENCE", "MEMBERSHIPS"], description: "supporting regional competition", value: "2", tone: "bg-brand-soft", start: "two" },
  { title: "Activities Seasons", titleLines: ["ACTIVITIES", "SEASONS"], description: "with opportunities throughout the year", value: "3", tone: "bg-brand", start: "two" },
];

const activityUpdates: readonly ArticleCardCarouselItem[] = [
  { title: "Watch ISSEA Live! MHIS Learners Volleyball, Track and Arts in Action!", date: "2026-09-10", image: mediaUrl("/images/field-day-student.png"), href: "/connect/news-stories/" },
  { title: "MHIS and Kalala Students Strike A Chord Together", date: "2026-05-21", image: mediaUrl("/images/students-collaborative-learning.jpg"), href: "/connect/news-stories/" },
  { title: "Student Voices: Inside ISSEA Season Three", date: "2026-04-20", image: mediaUrl("/images/elementary-students-event.jpg"), href: "https://pulse-echo-builder.lovable.app/weekly-feature/issea-season-three" },
];

const conferenceItems: readonly AccordionSectionItem[] = [
  {
    id: "issea",
    title: "ISSEA",
    content: (
      <div className="space-y-5">
        <Image src={mediaUrl("/images/field-day-student.png")} alt="MHIS learners participating in athletics" width={240} height={160} className="float-right mb-4 ml-6 h-auto w-[150px] object-cover max-[600px]:float-none max-[600px]:ml-0" />
        <p>The <a href="https://www.isseafrica.com/" target="_blank" rel="noreferrer">International Schools of Southern &amp; Eastern Africa (ISSEA)</a> is our main international conference, featuring eight of the top international schools in our region. ISSEA creates opportunities for academic and intellectual pursuits, sports competitions, fine and performing arts activities, and cultural exchange.</p>
        <p>The league includes the following schools:</p>
        <ul className="list-disc pl-6">
          <li>Manaret Heliopolis International School (MHIS), Nasr City, Cairo, Egypt</li>
          <li>International School of Kenya (ISK), Nairobi, Kenya</li>
          <li>American International School of Johannesburg (AISJ), South Africa</li>
          <li>International School of Tanganyika (IST), Dar es Salaam, Tanzania</li>
          <li>International School of Uganda (ISU), Kampala, Uganda</li>
          <li>American International School of Lusaka (AISL), Zambia</li>
          <li>Harare International School (HIS), Zimbabwe</li>
          <li>American International School of Mozambique (AISM), Maputo, Mozambique</li>
        </ul>
      </div>
    ),
  },
  {
    id: "issaaa",
    title: "ISSAAA",
    content: <p>The International School&apos;s Sports Association of Nasr City, Cairo (ISSAAA) is a local athletic and extra-curricular association. MHIS is a full member of this eight-school association and is eligible to participate in volleyball, basketball, soccer, cross-country, and track &amp; field events. MHIS student athletes from Grade 4 can participate in three sports seasons each year, with scheduled league and play-off games.</p>,
  },
];

export function ActivitiesProgramCard() {
  return (
    <WideRibbonVideo
      title="Our Program"
      description={<p>At MHIS, we believe that learning extends far beyond the classroom. Our robust extracurricular program offers students from Early Years 5 to Grade 12 a diverse range of opportunities to explore their interests, develop new skills, and engage in meaningful experiences. Whether through athletics, academics, the arts, or service, MHIS provides an unparalleled environment for students to thrive and connect with their community. Go MHIS Learners!</p>}
      video={{
        source: "https://resources.finalsite.net/videos/t_video_mp4_1080/v1729462911/icsaddiseduet/x4i1vanqy2e2nhrxbnox/AA_AfterSchool.mp4",
        poster: mediaUrl("/images/field-day-student.png"),
        ariaLabel: "MHIS after school activities program video",
      }}
    />
  );
}

export function ActivitiesStatistics() {
  return <DiamondCardCarousel items={activityStats} showHeading={false} ariaLabel="Activities at MHIS" className="activities-statistics" />;
}

const activityContent = [
  {
    id: "anchor_ASA",
    title: "After School Activities",
    tone: "brand" as const,
    content: <p>Beyond athletics, MHIS offers a wide array of after-school activities that cater to a broad spectrum of interests. Students can engage in academic clubs, artistic endeavors, and service projects that allow them to explore new passions or deepen existing ones. From robotics, coding, and debate to drama, music, and visual arts, our programs are designed to inspire creativity and critical thinking. Service clubs provide students with the chance to make a positive impact in the community, fostering a sense of responsibility and global citizenship. There are more than 200 activities available to students over the course of the school year.</p>,
  },
  {
    id: "Athletics",
    title: "Athletics",
    tone: "soft" as const,
    content: <p>Our athletics program is designed to encourage students to develop physical fitness, teamwork, and leadership skills. With access to <a href="/experience/our-campus/">state-of-the-art facilities</a>, including a FIFA-certified soccer field, an upcoming aquatics center, a sports pavilion, a fully equipped gymnasium, and a track, our students have the resources to excel in a variety of sports. From soccer, basketball, and volleyball to swimming, tennis, and track and field, there are opportunities for all skill levels to participate, compete, and grow. Students who compete at the varsity level have the opportunity to travel to our end of season ISSEA tournaments.</p>,
  },
  {
    id: "Arts",
    title: "Arts",
    tone: "brand" as const,
    content: <><p>We celebrate the arts as a crucial component of a well-rounded education. Our middle and high school students have the opportunity to immerse themselves in vibrant music, visual arts, and drama programs.</p><ul className="list-disc pl-6"><li>Music: Students can join bands, choirs, and orchestras, or explore individual pursuits through lessons and ensembles.</li><li>Visual Arts: From painting and sculpture to digital arts and photography, students explore different mediums.</li><li>Drama: Students perform in school productions, develop acting skills, and participate in theater workshops.</li></ul></>,
  },
  {
    id: "Academics",
    title: "Academics",
    tone: "brand" as const,
    content: <p>Students have access to a wide range of extracurricular academic opportunities through our Activities program. Our Model United Nations team hosts major conferences in Nasr City, Cairo and regularly exchanges with students from other schools. Our STEAM team competes within the ISSEA conference in robotics, engineering, mathematics, and science. Activities like coding and gardening allow students to carry on or push beyond the work they are doing in their classes.</p>,
  },
];

export function ActivitiesContentSections() {
  return (
    <div className="mx-auto w-[min(calc(100%-40px),1080px)]">
      {activityContent.map((section) => (
        <div key={section.id} className="activities-content-block">
          <DiamondDivider className={section.tone === "soft" ? "bg-[url('/assets/intro-diamond-ornament.svg')] before:bg-brand-soft after:bg-brand-soft" : ""} />
          <TextContentSection title={section.title} id={section.id} contentClassName="[&_p]:mb-6 [&_p:last-child]:mb-0 [&_li]:mb-3">
            {section.content}
          </TextContentSection>
        </div>
      ))}
    </div>
  );
}

export function ActivitiesShowcase() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-10" aria-label="Activity opportunities and updates">
      <div>
        <div className="mt-10 font-ui text-[18px] leading-[1.75] text-ink max-[500px]:text-[16px]">
          <h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">Expansive Opportunities in Nasr City, Cairo</h3>
          <p className="mb-6">The activities program at MHIS stands out as a beacon of opportunity in our city. The extensive range of programs ensures that every student can find their niche and pursue their interests beyond the classroom. Whether on the field, on stage, or in the community, MHIS students are empowered to take their learning to the next level, building confidence, resilience, and a lifelong love of learning.</p>
          <h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">Arts &amp; Athletics Beyond Addis</h3>
          <p className="mb-6">As a proud member of ISSEA, our varsity athletes and artists have the unique opportunity to travel to other schools within the conference, where they can compete, exchange, and connect with peers from across the region. Our partnerships also give Middle and Elementary School students opportunities to make memories by playing and performing in different environments.</p>
          <h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">Junior MHIS Learners</h3>
          <p>Our Junior MHIS Learners sports program invites our youngest athletes to play together on Saturday mornings in sports such as basketball and soccer.</p>
        </div>
      </div>
      <ArticleCardCarousel title="Activity Updates" id="activity-updates-heading" items={activityUpdates} desktopVisibleCount={3} className="!mt-12" />
    </section>
  );
}

export function ConferenceMemberships() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1080px)] py-10" aria-labelledby="conference-memberships-heading">
      <SectionHeading id="conference-memberships-heading" className="mb-8 text-[clamp(30px,4vw,44px)] leading-[1.15]">Conference Memberships</SectionHeading>
      <AccordionSection items={conferenceItems} ariaLabel="Conference memberships" idPrefix="conference" defaultOpenId="issea" />
    </section>
  );
}

const activityActions = [
  { href: "/join/admissions/", label: "Admissions", variant: "yellow" as const },
  { href: "/join/careers/", label: "Careers", variant: "green" as const },
  { href: "/explore/our-school/", label: "Our School", variant: "yellow" as const },
];

export function ActivitiesActions() {
  return <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" aria-label="Explore MHIS"><RelatedLinksGrid items={activityActions} ariaLabel="Explore MHIS" /></section>;
}
