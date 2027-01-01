import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow, type ImageHeroSlide } from "@/components/sections/ImageHeroSlideshow";
import { OurCampusAccordion } from "@/components/sections/OurCampusPageSections";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const experienceNavigation = siteNavigation.find((item) => item.href === "/experience/");
const secondaryItems = experienceNavigation?.children ?? [];

const campusHeroSlides: readonly ImageHeroSlide[] = [
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus exterior and grounds" },
  { image: mediaUrl("/images/elementary-building-blocks.jpg"), alt: "Students learning on the MHIS campus" },
  { image: mediaUrl("/images/elementary-student-play-area.jpg"), alt: "Students enjoying a campus play space" },
];

const campusActions = [
  { href: "/join/admissions/", label: "Admissions", variant: "yellow" as const },
  { href: "/join/careers/", label: "Careers", variant: "green" as const },
  { href: "/explore/our-school/", label: "Our School", variant: "yellow" as const },
] as const;

export function OurCampusPage() {
  return (
    <PublishedPageMain path="/experience/our-campus/" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow
        slides={campusHeroSlides}
        ariaLabel="MHIS campus"
        autoplayMs={10000}
        showControls
        showArrows
        fullViewport={false}
        staticAspectRatio={2.057}
      />
      <SecondaryNavigation items={secondaryItems} label="Experience section navigation" />
      <BreadcrumbNavigation
        items={[{ label: "Experience", href: "/experience/" }, { label: "Our Campus" }]}
      />

      <section className="mx-auto w-[min(calc(100%-40px),1180px)] pt-[43px] min-[500px]:pt-[60px]" aria-labelledby="our-campus-title">
        <h1 id="our-campus-title" className="page-title">Our Campus</h1>
      </section>

      <OurCampusAccordion />
      <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" aria-label="Explore MHIS">
        <RelatedLinksGrid items={campusActions} ariaLabel="Explore MHIS" />
      </section>
    </PublishedPageMain>
  );
}
