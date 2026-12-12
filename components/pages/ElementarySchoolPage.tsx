
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { VideoHero } from "@/components/sections/VideoHero";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { CascadingMediaCarousel, type CascadingMediaItem } from "@/components/sections/CascadingMediaCarousel";
import { ImageQuoteSection } from "@/components/sections/ImageQuoteSection";
import {
  ElementaryIntroduction,
  ElementaryLearningApproaches,
  ElementaryNews,
  ElementaryPromotions,
} from "@/components/sections/ElementaryPageSections";
import { siteNavigation } from "@/lib/navigation";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const elementaryHeroVideo = "https://resources.finalsite.net/videos/t_video_mp4_1080/v1729671489/icsaddiseduet/dwcamapfil12stt5yblo/EShero2024.mp4";
const elementaryStats: readonly DiamondCardCarouselItem[] = [
  { value: "456", title: "students", description: "from Early Years to Grade 5", tone: "bg-brand", image: "/images/Done-172.jpg", icon: "backpack" },
  { value: "125", title: "After-School Activities", description: "That Enhance Learning", tone: "bg-brand", image: "/images/Done-174.jpg", icon: "robot" },
  { value: "56", title: "Nationalities", description: "Represented", tone: "bg-brand", image: "/images/Done-180.jpg", icon: "globe" },
  { value: "6", title: "Sports Teams", description: "To Encourage Physical Development", tone: "bg-brand", image: "/images/Done-194.jpg", icon: "jersey" },
];

const elementaryStudentStories: readonly CascadingMediaItem[] = [
  { id: "moses", label: "Moses", description: "Grade 3", image: "/images/Done-179.jpg" },
  { id: "helina", label: "Helina", description: "Grade 2", image: "/images/Done-191.jpg" },
  { id: "sofia", label: "Sofia", description: "Grade 3", image: "/images/Done-195.jpg" },
  { id: "saina", label: "Saina", description: "Grade 3", image: "/images/Done-214.jpg" },
  { id: "kidus", label: "Kidus", description: "Grade 5", image: "/images/Done-184.jpg" },
];

export function ElementarySchoolPage() {
  return (
    <main id="main-content" className="elementary-page bg-surface text-ink">
      <VideoHero
        src={elementaryHeroVideo}
        poster="/images/Done-188.jpg"
        ariaLabel="Elementary School introduction"
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Elementary School" }]} />
      <ElementaryIntroduction />
      <ElementaryLearningApproaches />
      <div className="elementary-page__body">
        <ImageQuoteSection
          image="/images/Done-180.jpg"
          quote="We are proud that our students have the opportunity to make a contribution through their learning not only in the MHIS community but in the greater Addis community."
          attribution="Colin Powell,"
          role="Elementary School Principal"
          ariaLabel="Elementary School principal quote"
        />
        <DiamondCardCarousel items={elementaryStats} title="Elementary School statistics" headingId="elementary-statistics-title" showHeading={false} ariaLabel="Elementary School statistics" className="elementary-statistics-carousel" />
        <CascadingMediaCarousel items={elementaryStudentStories} title="Student Stories" ariaLabel="Elementary School student stories" />
        <ElementaryNews />
        <ElementaryPromotions />
      </div>
    </main>
  );
}
