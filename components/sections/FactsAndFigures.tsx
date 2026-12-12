"use client";

import Image from "next/image";
import { DecorativeRibbon } from "@/components/ui/DecorativeRibbon";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { mediaUrl } from "@/lib/media";

const facts: readonly DiamondCardCarouselItem[] = [
  {
    title: "Pre-K to Grade 12",
    titleLines: ["PRE-K TO", "GRADE 12"],
    description: "a complete IB continuum on one campus",
    icon: "school",
    start: "two",
    tone: "bg-brand-soft",
  },
  {
    title: "IB World School",
    titleLines: ["IB", "WORLD", "SCHOOL"],
    description: "authorized for PYP, MYP, and DP since 2019",
    icon: "globe",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    href: "/",
    start: "two",
    tone: "bg-brand",
  },
  {
    title: "4 Languages",
    description: "",
    icon: "robot",
    iconOnly: true,
    image: mediaUrl("/images/elementary-building-blocks.jpg"),
    href: "/experience/activities/",
    tone: "bg-brand",
  },
  {
    title: "Founded 2016",
    titleLines: ["FOUNDED", "2016"],
    description: "serving families in Nasr City, Cairo",
    icon: "lantern",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    href: "/join/admissions/",
    start: "two",
    tone: "bg-brand",
  },
  {
    title: "2026/2027 Admissions",
    titleLines: ["2026/2027", "ADMISSIONS"],
    description: "student-to-teacher ratio",
    image: mediaUrl("/images/students-collaborative-learning.jpg"),
    tone: "bg-brand",
  },
  {
    title: "Student-Centred Learning",
    titleLines: ["STUDENT-", "CENTRED", "LEARNING"],
    description: "led by students",
    icon: "heart",
    start: "two",
    tone: "bg-brand",
  },
];
export function FactsAndFigures() {
  return (
    <section
      id="facts-section"
      className="relative z-[1] overflow-hidden bg-brand-wash pb-[clamp(74px,calc(54px_+_5.1vw),94px)] pt-[clamp(77px,calc(79px_-_.5vw),78px)] min-[800px]:pb-[clamp(94px,calc(44px_+_6.25vw),120px)] min-[800px]:pt-[clamp(77px,calc(46.5px_+_3.875vw),93px)] min-[1220px]:pb-[120px] min-[1220px]:pt-[93px]"
      aria-labelledby="facts-title"
    >
      <DecorativeRibbon position="top" backgroundClassName="bg-brand" className="z-[100]" />
      <DecorativeRibbon position="bottom" backgroundClassName="bg-brand" className="z-[100]" />

      <div className="absolute inset-0 z-[1] overflow-hidden bg-brand" aria-hidden="true">
        <Image
          src={mediaUrl("/images/mhis-campus-exterior.jpg")}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center grayscale opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,rgb(0_0_0_/_0%)_43.3679%,rgb(0_0_0_/_0%)_100%)] opacity-[0.74]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#000_0%,rgb(0_0_0_/_0%)_49.827%,rgb(0_0_0_/_0%)_100%)] opacity-[0.43]" />
      </div>

      <div className="relative z-[100]">
        <header className="mx-auto mb-[clamp(18px,calc(-96px_+_29vw),136px)] px-5 text-center min-[800px]:mb-[clamp(59px,calc(282px_-_18.3vw),136px)] min-[1220px]:mb-[59px]">
          <p className="m-0 mb-[7px] font-display text-[clamp(15px,1.7vw,19px)] font-normal uppercase leading-[1.2] tracking-[clamp(2.4px,0.27vw,3.04px)] !text-on-brand">
            Discover MHIS
          </p>
          <h2 id="facts-title" className="m-0 font-display text-[clamp(38px,5.7vw,70px)] font-normal leading-[1.06] !text-on-brand">
            MHIS Facts &amp; Figures
          </h2>
        </header>

        <DiamondCardCarousel
          items={facts}
          showHeading={false}
          ariaLabel="MHIS facts and figures carousel"
          className="!mt-0 [&>div]:!mt-0"
        />
      </div>
    </section>
  );
}
