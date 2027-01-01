import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { ArticleCardCarousel, type ArticleCardCarouselItem } from "@/components/sections/ArticleCardCarousel";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { DiamondDivider } from "@/components/sections/DiamondDivider";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextContentSection } from "@/components/sections/TextContentSection";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { mediaUrl } from "@/lib/media";

export const activitiesHero = { image: mediaUrl("/images/field-day-student.png"), alt: "MHIS students participating in activities" } as const;

const activityStats: readonly DiamondCardCarouselItem[] = [
  { title: "After School Activities", titleLines: ["AFTER SCHOOL", "ACTIVITIES"], description: "clubs, sports, arts, and service", value: "200+", tone: "bg-brand-soft", icon: "activities", start: "two" },
  { title: "Student-led Service", titleLines: ["STUDENT-LED", "SERVICE"], description: "action with purpose", value: "All year", tone: "bg-brand", icon: "service", start: "two" },
  { title: "Arts & Athletics", titleLines: ["ARTS &", "ATHLETICS"], description: "a balanced school life", value: "Wide", tone: "bg-brand-soft", icon: "balance", start: "two" },
  { title: "Community Events", titleLines: ["COMMUNITY", "EVENTS"], description: "shared experiences for families", value: "Regular", tone: "bg-brand", icon: "events", start: "two" },
];

export function ActivitiesProgramCard() {
  return <WideRibbonVideo title="Our Program" description={<p>MHIS offers a broad activities program that helps students explore interests, build confidence, and contribute to the school community.</p>} video={{ source: mediaUrl("/videos/mhis-video.mp4"), poster: mediaUrl("/images/field-day-student.png"), ariaLabel: "MHIS activities program video" }} />;
}

export function ActivitiesStatistics() { return <DiamondCardCarousel items={activityStats} showHeading={false} ariaLabel="Activities at MHIS" className="activities-statistics" />; }

const activityContent = [
  { id: "clubs", title: "After School Activities", tone: "brand" as const, content: <p>Students can take part in clubs, sports, music, drama, coding, and service projects that extend learning beyond the classroom.</p> },
  { id: "athletics", title: "Athletics", tone: "soft" as const, content: <p>Our athletics program supports teamwork, wellbeing, and school spirit through age-appropriate participation and training.</p> },
  { id: "arts", title: "Arts", tone: "brand" as const, content: <p>Music, visual arts, and drama give students opportunities to create, perform, and express themselves.</p> },
  { id: "academics", title: "Academic Enrichment", tone: "brand" as const, content: <p>Academic clubs, competitions, and enrichment opportunities help students build skills and curiosity.</p> },
];

export function ActivitiesContentSections() {
  return <div className="mx-auto w-[min(calc(100%-40px),1080px)]">{activityContent.map((section) => <div key={section.id} className="activities-content-block"><DiamondDivider className={section.tone === "soft" ? "bg-[url('/assets/intro-diamond-ornament.svg')] before:bg-brand-soft after:bg-brand-soft" : ""} /><TextContentSection title={section.title} id={section.id} contentClassName="[&_p]:mb-6 [&_p:last-child]:mb-0 [&_li]:mb-3">{section.content}</TextContentSection></div>)}</div>;
}

const conferenceItems: readonly AccordionSectionItem[] = [
  { id: "community", title: "Community-first activities", content: <p>MHIS activities are designed for inclusion, student voice, and community participation. The focus is on learning, wellbeing, and connection.</p> },
  { id: "participation", title: "Participation", content: <p>Students can join clubs and teams that match their interests and age group. Families receive information through the school community and section offices.</p> },
];

export function ConferenceMemberships() { return <section className="mx-auto w-[min(calc(100%-40px),1080px)] py-10" aria-labelledby="conference-memberships-heading"><SectionHeading id="conference-memberships-heading" className="mb-8 text-[clamp(30px,4vw,44px)] leading-[1.15]">Activities & Community</SectionHeading><AccordionSection items={conferenceItems} ariaLabel="Activities information" idPrefix="conference" defaultOpenId="community" /></section>; }

const activityUpdates: readonly ArticleCardCarouselItem[] = [
  { title: "Student life at MHIS", date: "2026-09-10", image: mediaUrl("/images/field-day-student.png"), href: "/connect/news-stories/" },
  { title: "Arts and athletics", date: "2026-05-21", image: mediaUrl("/images/students-collaborative-learning.jpg"), href: "/connect/news-stories/" },
  { title: "Community moments", date: "2026-04-20", image: mediaUrl("/images/elementary-students-event.jpg"), href: "/connect/news-stories/" },
];

export function ActivitiesShowcase() { return <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-10" aria-label="Activity opportunities and updates"><div className="mt-10 font-ui text-[18px] leading-[1.75] text-ink max-[500px]:text-[16px]"><h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">Opportunities for every learner</h3><p className="mb-6">From clubs to performances, MHIS gives students opportunities to grow in confidence and try new things.</p><h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">A balanced school life</h3><p className="mb-6">Students learn, play, create, and serve together throughout the school year.</p><h3 className="mb-5 font-display text-[clamp(26px,3vw,34px)] font-normal leading-tight">Junior learners</h3><p>Our younger students enjoy age-appropriate activities that support movement, friendships, and curiosity.</p></div><ArticleCardCarousel title="Activity Updates" id="activity-updates-heading" items={activityUpdates} desktopVisibleCount={3} className="!mt-12" /></section>;
}

export function ActivitiesActions() { return <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" aria-label="Explore MHIS"><RelatedLinksGrid items={[{ href: "/join/admissions/", label: "Admissions", variant: "yellow" as const }, { href: "/join/careers/", label: "Careers", variant: "green" as const }, { href: "/explore/our-school/", label: "Our School", variant: "yellow" as const }]} ariaLabel="Explore MHIS" /></section>; }
