"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { DecorativeRibbon } from "@/components/ui/DecorativeRibbon";
import { mediaUrl } from "@/lib/media";

export type SchoolExperienceItem = {
  readonly id: string;
  readonly label: string;
  readonly description: ReactNode;
  readonly image: string;
  readonly href: string;
  readonly variant: "red" | "yellow" | "green";
  readonly actionLabel?: ReactNode;
};

type SchoolExperienceProps = {
  readonly id?: string;
  readonly eyebrow?: string;
  readonly title?: string;
  readonly titleId?: string;
  readonly ariaLabel?: string;
  readonly items?: readonly SchoolExperienceItem[];
  readonly plain?: boolean;
  readonly showBottomRibbon?: boolean;
  readonly className?: string;
};

const experienceItems: readonly SchoolExperienceItem[] = [
  {
    id: "learning",
    label: "Learning",
    description:
      "MHIS is a global leader in international education and innovation, creating impactful, personalized, real-world learning experiences for our students. We offer the full suite of International Baccalaureate programs, including the Primary Years Programme, Middle Years Programme (MYP), Diploma Programme (DP), and Career-related Programme (CP) in Grades 11 and 12. Find out more about academics at MHIS.",
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    href: "/learn/",
    variant: "yellow",
  },
  {
    id: "activities",
    label: "Activities",
    description:
      "At MHIS, we believe that learning extends far beyond the classroom. Our robust extracurricular program offers students from Early Years 5 to Grade 12 a diverse range of opportunities to explore their interests, develop new skills, and engage in meaningful experiences. Whether it’s through athletics, academics, the arts, or service, MHIS provides an unparalleled environment for students to thrive and connect with their community.",
    image: mediaUrl("/images/field-day-student.png"),
    href: "/experience/activities/",
    variant: "red",
  },
  {
    id: "community",
    label: "Community",
    description:
      "MHIS is proud to be a community school. There are several ways to get involved with the school, by volunteering with our school Parent Teacher Organization (PTO), partnering in student learning, using school facilities, and attending events. Find out more about the MHIS community.",
    image: mediaUrl("/images/elementary-block-building.jpg"),
    href: "/experience/parent-community/",
    variant: "yellow",
  },
  {
    id: "campus",
    label: "Campus",
    description:
      "Our 15-acre campus is an oasis in the heart of Egypt’s capital. Our school buildings feature state-of-the-art classrooms, purposefully designed to be flexible to adapt to different styles of learning. Our spaces are well-equipped with the latest technology and resources. We have internationally certified athletics facilities, as well as indoor and outdoor performance spaces, studios, and play areas. Plant and animal life are abundant at MHIS, with a student-run garden, water collection equipment, stunning flowers and the infamous tortoises who freely roam around the grounds.",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    href: "/experience/our-campus/",
    variant: "red",
  },
  {
    id: "alumni",
    label: "Alumni",
    description:
      "With more than 60 years of history, the MHIS Alumni Network spans around the globe. We value the sustained connections we have with our former students, parents, and staff. There are several ways to remain involved with the school after your departure, including mentorship and internship programs, networking events, and use of the campus facilities.",
    image: mediaUrl("/images/elementary-ball-pit-play.jpg"),
    href: "/connect/alumni/",
    variant: "yellow",
  },
];


function MobileDescription({ description }: { readonly description: ReactNode }) {
  return typeof description === "string" ? <p className="m-0">{description}</p> : description;
}

export function SchoolExperience({
  id = "school-experience",
  eyebrow = "The MHIS",
  title = "School Experience",
  titleId = "school-experience-title",
  ariaLabel = "School experience categories",
  items = experienceItems,
  plain = false,
  showBottomRibbon = true,
  className = "",
}: SchoolExperienceProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const sectionClassName = [
    "relative z-[1] overflow-visible",
    plain ? "bg-white pt-[40px] pb-[110px]" : "bg-brand-wash py-[58px] min-[1000px]:py-[169px]",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const headingClassName = plain
    ? "relative z-[100] mx-auto mb-[58px] w-[90%] max-w-[1204px] px-0 text-center min-[1000px]:mb-[42px]"
    : "relative z-[100] mx-auto mb-[58px] w-[90%] max-w-[1204px] px-0 text-center max-[999px]:w-[calc(100%-20px)] max-[999px]:max-w-none min-[1000px]:mb-[42px]";
  const containerClassName = plain
    ? "relative z-[10] mx-auto flex w-[90%] max-w-[1204px] min-h-0 max-[999px]:mx-[10px] max-[999px]:block max-[999px]:w-[calc(100%-20px)] max-[999px]:max-w-none max-[999px]:border-0 max-[999px]:bg-brand-wash max-[999px]:px-0 max-[999px]:pb-0 max-[999px]:pt-0 min-[1000px]:min-h-[695px]"
    : "relative z-[10] mx-auto flex w-[90%] max-w-[1204px] min-h-0 max-[999px]:mx-[10px] max-[999px]:block max-[999px]:w-[calc(100%-20px)] max-[999px]:max-w-none max-[999px]:border max-[999px]:border-[#e5e0e0] max-[999px]:bg-brand-wash max-[999px]:px-0 max-[999px]:pb-[41px] max-[999px]:pt-[21px] min-[1000px]:min-h-[695px]";

  return (
    <section id={id} className={sectionClassName} aria-labelledby={titleId}>
      <div className={headingClassName}>
        <p className="mb-[7px] font-ui text-[15px] font-bold uppercase tracking-[2.4px] text-muted min-[1000px]:text-[19px] min-[1000px]:tracking-[3.04px]">
          {eyebrow}
        </p>
        <h2
          id={titleId}
          className="m-0 font-serif text-[44px] font-normal leading-[50px] text-ink min-[1000px]:text-[clamp(50px,5.7vw,70px)] min-[1000px]:leading-[1.06]"
        >
          {title}
        </h2>
      </div>

      {!plain ? (
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-[1] hidden h-full w-[90%] max-w-[1204px] -translate-x-1/2 min-[1000px]:block"
          aria-hidden="true"
        >
          <div
            className="absolute right-[-227px] top-[-60px] h-[653px] w-[732px] bg-[url('https://cdn.rabta-eg.app/images/mhis-campus-exterior.jpg')] bg-cover bg-center bg-no-repeat opacity-[0.15] saturate-0 brightness-200"
          />
        </div>
      ) : null}

      <div className={containerClassName}>
        <nav
          className="relative hidden w-[46.7797%] min-h-[695px] flex-col border border-[#e5e0e0] bg-brand-wash px-[85px] pb-5 pl-[39px] pt-[50px] min-[1000px]:flex"
          role="tablist"
          aria-label={ariaLabel}
        >
          {items.map((item) => {
            const active = item.id === activeId;
            const last = item.id === items[items.length - 1]?.id;

            return (
              <div key={item.id} className="contents">
                <button
                  id={`${id}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${id}-panel-${item.id}`}
                  className={`relative block w-full border-0 border-b border-[#cfcfcf] bg-transparent py-[17px] text-left font-serif text-[24px] font-normal leading-normal tracking-[0.48px] text-muted outline-none transition-[border-color,color,font-size,padding] duration-[300ms] ease-out hover:text-brand focus-visible:z-[1] focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 ${
                    active
                      ? "border-b-brand py-[12px] pb-[13px] text-[34px] tracking-[0.8px] text-brand"
                      : ""
                  } ${last ? "border-b-0" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-[-64px] top-1/2 h-[48px] w-[48px] bg-[url('/assets/intro-diamond-ornament.svg')] bg-contain bg-center bg-no-repeat transition-[opacity,transform] duration-[800ms] ease-out ${
                      active
                        ? "opacity-100 [transform:translateY(-50%)_scale(1)_rotate(270deg)]"
                        : "opacity-0 [transform:translateY(-50%)_scale(0)_rotate(0deg)]"
                    }`}
                  />
                  {item.label}
                </button>

                {active ? (
                  <div className="hidden border-b border-brand px-0 pb-[22px] pt-[14px] font-ui text-[14px] font-semibold leading-6 text-ink min-[1000px]:block">
                    {item.description}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="relative w-full min-[1000px]:ml-[-3.59%] min-[1000px]:h-[615px] min-[1000px]:w-[56.8106%] min-[1000px]:self-center">
          {items.map((item) => {
            const active = item.id === activeId;

            return (
              <article
                key={item.id}
                id={`${id}-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`${id}-tab-${item.id}`}
                aria-hidden={!active}
                className={`relative min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:filter-[drop-shadow(5px_16px_35.7px_rgba(0,0,0,0.25))] min-[1000px]:transition-[opacity,visibility] min-[1000px]:duration-[800ms] min-[1000px]:ease-out ${
                  active
                    ? "min-[1000px]:visible min-[1000px]:opacity-100"
                    : "min-[1000px]:invisible min-[1000px]:opacity-0"
                }`}
              >
                <button
                  id={`${id}-mobile-tab-${item.id}`}
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${id}-panel-body-${item.id}`}
                  className={`mx-[33px] block w-[calc(100%-66px)] border-0 border-b border-[#cfcfcf] bg-transparent py-[17px] text-left font-serif text-[24px] font-normal text-muted outline-none transition-[border-color,color,font-size,padding] duration-[300ms] ease-out focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 min-[1000px]:hidden ${
                    active ? "border-b-brand py-[9px] text-[30px] text-brand" : ""
                  }`}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.label}
                </button>

                <div
                  id={`${id}-panel-body-${item.id}`}
                  className={`relative bg-brand-wash h-auto max-h-0 overflow-hidden opacity-0 transition-[max-height,opacity,margin-bottom] duration-[600ms] ease-out min-[1000px]:h-[615px] min-[1000px]:max-h-none min-[1000px]:overflow-visible min-[1000px]:opacity-100 ${
                    active ? "mb-[10px] max-h-[1400px] opacity-100" : "mb-0"
                  }`}
                >

                  <div className="block px-[33px] pb-[38px] pt-[18px] text-[14px] font-semibold leading-[26px] text-black min-[1000px]:hidden">
                    <MobileDescription description={item.description} />
                  </div>

                  <div className="relative h-[420px] w-[calc(100%+20px)] -ml-[10px] overflow-hidden min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:m-0 min-[1000px]:h-full min-[1000px]:w-full">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1000px) 57vw, 100vw"
                      className="object-cover object-center"
                    />
                  </div>

                </div>

                <DiamondButton
                  href={item.href}
                  variant={item.variant}
                  ariaLabel={`Discover more about ${item.label}`}
                  className={`!absolute bottom-[-41px] right-0 z-[20] min-[500px]:bottom-[-9px] min-[500px]:right-[-19px] min-[1000px]:bottom-[-67px] min-[1000px]:right-[-36px] ${active ? "" : "max-[999px]:hidden"}`}
                >
                  {item.actionLabel ?? (
                    <>
                      Discover
                      <br />
                      More
                    </>
                  )}
                </DiamondButton>
              </article>
            );
          })}
        </div>
      </div>

      {showBottomRibbon ? <DecorativeRibbon position="bottom" className="min-[1000px]:hidden" /> : null}
    </section>
  );
}
