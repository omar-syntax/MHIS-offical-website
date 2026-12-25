import { ArticleCardCarousel, type ArticleCardCarouselItem } from "@/components/sections/ArticleCardCarousel";
import { CalloutText } from "@/components/sections/CalloutText";
import { ContentQuote } from "@/components/sections/ContentBlocks";
import { ColorCardGrid, type ColorCardItem } from "@/components/sections/ColorCardGrid";
import { FullBleedImageBanner } from "@/components/sections/FullBleedImageBanner";
import { TwoColumnContentSection } from "@/components/sections/TwoColumnContentSection";
import { mediaUrl } from "@/lib/media";

const storyItems: readonly ArticleCardCarouselItem[] = [
  { title: "Service learning at MHIS", date: "2026-09-10", image: mediaUrl("/images/school-community-event.jpg"), href: "/connect/news-stories/" },
  { title: "Students taking action", date: "2026-05-21", image: mediaUrl("/images/middle-school-students-group.jpg"), href: "/connect/news-stories/" },
  { title: "Community partnerships", date: "2026-03-24", image: mediaUrl("/images/early-years-group-activity.jpg"), href: "/connect/news-stories/" },
  { title: "Learning with purpose", date: "2025-04-08", image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "/connect/news-stories/" },
];

export function ServiceLearningIntroduction() { return <TwoColumnContentSection title="Service Learning" id="service-introduction-title" showTitle={false} className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:gap-16 min-[800px]:py-24" leftClassName="font-ui text-lg leading-[1.75] [&>p]:mb-7 [&>p:last-child]:mb-0" rightClassName="min-[800px]:justify-self-end" left={<><p>At MHIS, service learning connects classroom learning with meaningful action in the school community and beyond.</p><p><CalloutText>Service learning at MHIS connects classroom knowledge with real-world action.</CalloutText>Students are encouraged to notice needs, reflect, and contribute in age-appropriate ways.</p></>} right={<ContentQuote attribution="MHIS" role="School community">&quot;Learning and service go hand in hand at MHIS.&quot;</ContentQuote>} />; }
export function ServiceStories() { return <ArticleCardCarousel title="Our Stories" id="service-stories-title" items={storyItems} desktopVisibleCount={4} className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" />; }
export function ServiceLearningDevelopment() { return <TwoColumnContentSection title="Service Learning from Early Years to Grade 12" id="service-development-title" titlePlacement="above" className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:py-24" leftClassName="font-ui text-lg leading-[1.75] [&>p]:mb-7 [&>p:last-child]:mb-0" rightClassName="font-ui text-lg leading-[1.75] text-ink [&>p]:mb-7 [&>p:last-child]:mb-0" left={<><p>Students engage in service activities that build empathy, responsibility, and awareness of the world around them.</p><p>Projects grow with students over time so they can take on increasing responsibility as they move through the school.</p></>} right={<><p><CalloutText tone="inverse">At MHIS, service is a core part of learning and community life.</CalloutText></p><p>By integrating community engagement into learning, we help students become thoughtful and active citizens.</p></>} />; }
const serviceClubs: readonly ColorCardItem[] = [
  { title: "Community Care", variant: "red", description: "Supporting school and local initiatives through student action." },
  { title: "Sustainability", variant: "green", description: "Learning how to care for the environment through practical projects." },
  { title: "Student Voice", variant: "yellow", description: "Helping students lead, reflect, and contribute ideas." },
  { title: "Reading Buddies", variant: "green", description: "Students supporting younger learners through reading and mentorship." },
  { title: "Wellbeing", variant: "yellow", description: "Promoting kindness, inclusion, and healthy habits." },
  { title: "Local Impact", variant: "red", description: "Action projects that make a difference in the MHIS community." },
];
export function ServiceClubs() { return <ColorCardGrid title="Examples of Student-led Service Clubs" id="service-clubs-title" items={serviceClubs} />; }
export function ServiceFeatureImage() { return <FullBleedImageBanner image={mediaUrl("/images/students-community-heart-activity.jpg")} alt="MHIS students participating in community service" ariaLabel="MHIS students participating in community service" showBottomRibbon fullWidth />; }
