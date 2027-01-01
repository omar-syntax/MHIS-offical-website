"use client";

import Image from "next/image";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import type { MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

export type FactItem = {
  readonly title: string;
  readonly titleLines: string;
  readonly description: string;
  readonly icon?: DiamondCardCarouselItem["icon"];
  readonly image?: MediaRef;
  readonly href?: string;
  readonly tone?: string;
};

type FactsAndFiguresProps = {
  readonly cms?: CmsBinding;
  readonly eyebrow?: string;
  readonly title?: string;
  readonly items?: readonly FactItem[];
};

const defaultFacts: readonly FactItem[] = [
  { title: "Pre-K to Grade 12", titleLines: "PRE-K TO\nGRADE 12", description: "A continuous school journey", icon: "school", tone: "bg-brand-soft" },
  { title: "IB World School", titleLines: "IB\nWORLD\nSCHOOL", description: "Offering the PYP, MYP, and Diploma Programme", icon: "globe", image: { key: "images/early-years-group-activity.jpg" }, href: "/learn/ib/", tone: "bg-brand" },
  { title: "Nasr City, Cairo", titleLines: "NASR CITY\nCAIRO", description: "A school community rooted in Egypt", icon: "location", image: { key: "images/mhis-campus-exterior.jpg" }, href: "/experience/our-campus/", tone: "bg-brand" },
  { title: "Student-centred learning", titleLines: "STUDENT-\nCENTRED\nLEARNING", description: "Inquiry, integrity, and growth", icon: "inquiry", image: { key: "images/students-collaborative-learning.jpg" }, href: "/explore/our-values/", tone: "bg-brand" },
  { title: "Community partnerships", titleLines: "COMMUNITY\nPARTNERSHIPS", description: "Families and staff working together", icon: "partnership", image: { key: "images/family-sports-bench.jpg" }, href: "/experience/parent-community/", tone: "bg-brand" },
  { title: "Learning for life", titleLines: "LEARNING\nFOR LIFE", description: "Preparing learners for tomorrow", icon: "graduation", image: { key: "images/student-school-event-smile.jpg" }, href: "/join/admissions/", tone: "bg-brand" },
];

export function FactsAndFigures({
  cms,
  eyebrow = "Discover MHIS",
  title = "MHIS at a Glance",
  items = defaultFacts,
}: FactsAndFiguresProps) {
  const carouselItems: DiamondCardCarouselItem[] = items.map((item) => ({
    title: item.title,
    titleLines: item.titleLines.split("\n").filter(Boolean),
    description: item.description,
    icon: item.icon,
    image: item.image?.key ? mediaUrl(item.image.key) : undefined,
    href: item.href || undefined,
    tone: item.tone ?? "bg-brand",
    start: "two",
  }));

  return (
    <section
      {...cmsSectionAttrs(cms, "factsGrid", "Facts & Figures")}
      id="facts-section"
      className="relative z-[1] overflow-hidden bg-brand-wash pb-[clamp(74px,calc(54px_+_5.1vw),94px)] pt-[clamp(77px,calc(79px_-_.5vw),78px)] min-[800px]:pb-[clamp(94px,calc(44px_+_6.25vw),120px)] min-[800px]:pt-[clamp(77px,calc(46.5px_+_3.875vw),93px)] min-[1220px]:pb-[120px] min-[1220px]:pt-[93px]"
      aria-labelledby="facts-title"
    >
      <div className="absolute inset-0 z-[1] overflow-hidden bg-brand" aria-hidden="true">
        <Image src={mediaUrl("/images/mhis-campus-exterior.jpg")} alt="" fill sizes="100vw" className="object-cover object-center grayscale opacity-[0.16]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,rgb(0_0_0_/_0%)_43.3679%,rgb(0_0_0_/_0%)_100%)] opacity-[0.74]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#000_0%,rgb(0_0_0_/_0%)_49.827%,rgb(0_0_0_/_0%)_100%)] opacity-[0.43]" />
      </div>
      <div className="relative z-[100]">
        <header className="mx-auto mb-[clamp(18px,calc(-96px_+_29vw),136px)] px-5 text-center min-[800px]:mb-[clamp(59px,calc(282px_-_18.3vw),136px)] min-[1220px]:mb-[59px]">
          <p {...cmsFieldAttrs(cms, "eyebrow", "text")} className="m-0 mb-[7px] font-display text-[clamp(15px,1.7vw,19px)] font-normal uppercase leading-[1.2] tracking-[clamp(2.4px,0.27vw,3.04px)] !text-on-brand">{eyebrow}</p>
          <h2 id="facts-title" {...cmsFieldAttrs(cms, "title", "text")} className="m-0 font-display text-[clamp(38px,5.7vw,70px)] font-normal leading-[1.06] !text-on-brand">{title}</h2>
        </header>
        <DiamondCardCarousel
          items={carouselItems}
          showHeading={false}
          ariaLabel="MHIS facts and figures carousel"
          className="!mt-0 [&>div]:!mt-0"
          cms={cms ? { sectionId: cms.sectionId, fieldPrefix: "items" } : undefined}
        />
      </div>
    </section>
  );
}
