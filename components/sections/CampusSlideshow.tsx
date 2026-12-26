"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowIcon";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import type { MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

type CampusSlide = {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly accentClassName: string;
};

export type CampusSlideshowItem = {
  readonly title: string;
  readonly description: string;
  readonly image: MediaRef;
  readonly alt: string;
  readonly accentClassName: string;
};

type CampusSlideshowProps = {
  readonly cms?: CmsBinding;
  readonly ariaLabel?: string;
  readonly items?: readonly CampusSlideshowItem[];
};

const defaultCampusSlides: readonly CampusSlide[] = [
  { title: "Welcome to MHIS", description: "A school community in Nasr City, Cairo where students learn, grow, and belong.", image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "The Manaret Heliopolis International School campus", accentClassName: "bg-brand" },
  { title: "Learning Spaces", description: "Flexible classrooms support inquiry, collaboration, and student-centred learning.", image: mediaUrl("/images/elementary-block-building.jpg"), alt: "Learning spaces at MHIS", accentClassName: "bg-brand" },
  { title: "Student Life", description: "Students participate in activities, arts, and service across the year.", image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "Student life at MHIS", accentClassName: "bg-brand-soft" },
  { title: "Community Moments", description: "Families and staff come together for celebrations and everyday learning.", image: mediaUrl("/images/family-sports-bench.jpg"), alt: "Community moments at MHIS", accentClassName: "bg-brand-wash" },
  { title: "Outdoor Learning", description: "Outdoor play and movement are part of a balanced school day.", image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "Outdoor learning at MHIS", accentClassName: "bg-brand" },
  { title: "Supportive Environment", description: "MHIS provides a supportive environment for students from Pre-K to Grade 12.", image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Supportive environment at MHIS", accentClassName: "bg-brand" },
  { title: "Growing Together", description: "Our school life is shaped by learning, care, and shared purpose.", image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "Growing together at MHIS", accentClassName: "bg-brand-wash" },
];

function CampusArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";
  return <ArrowButton direction={direction} ariaLabel={`${previous ? "Previous" : "Next"} campus slide`} onClick={onClick} className="focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-soft" />;
}

export function CampusSlideshow({ cms, ariaLabel = "Our Campus", items: cmsItems }: CampusSlideshowProps) {
  const campusSlides: readonly CampusSlide[] = cmsItems
    ? cmsItems.map((item) => ({
        title: item.title,
        description: item.description,
        image: mediaUrl(item.image.key || "/images/mhis-campus-exterior.jpg"),
        alt: item.alt,
        accentClassName: item.accentClassName,
      }))
    : defaultCampusSlides;
  const rootRef = useRef<HTMLElement>(null);
  const movingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.15 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const updateSlide = (nextIndex: number) => {
    if (movingRef.current) return;
    movingRef.current = true;
    setActiveIndex((nextIndex + campusSlides.length) % campusSlides.length);
    window.setTimeout(() => { movingRef.current = false; }, 500);
  };

  return (
    <section ref={rootRef} {...cmsSectionAttrs(cms, "campusSlideshow", "Campus Slideshow")} className="relative z-[110] overflow-hidden bg-brand-wash" aria-label={ariaLabel} data-campus-slideshow>
      <div className={`relative overflow-hidden py-[14px] opacity-0 transition-[clip-path,opacity] duration-[1200ms] ease-out ${visible ? "visible opacity-100" : "invisible"}`} style={{ clipPath: visible ? "inset(0)" : "inset(0 100% 0 0)" }}>
        <div className={`pointer-events-none absolute inset-0 z-0 bg-brand-soft transition-transform duration-[1200ms] ease-out min-[800px]:left-8 min-[800px]:right-8 ${visible ? "scale-100" : "scale-[0.8]"}`} />
        <div className="relative z-[1] flex w-full transition-transform duration-[500ms] ease-out will-change-transform" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {campusSlides.map((slide, index) => <article key={`${slide.title}-${index}`} data-cms-item-index={cms ? index : undefined} className="relative w-full flex-[0_0_100%] shrink-0" aria-hidden={index !== activeIndex}><figure className="relative m-0"><div className="relative aspect-[1.301] overflow-hidden bg-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:top-[66.445%] after:z-[1] after:bg-gradient-to-b after:from-transparent after:to-black/80 min-[800px]:aspect-auto min-[800px]:h-[clamp(625px,calc(12.34vw_+_526.3px),704px)] min-[800px]:after:hidden"><Image src={slide.image} alt={slide.alt} fill sizes="100vw" priority={index === 0} className="object-cover object-center" {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "image", "media")} /></div><DiamondButton href="/experience/our-campus/" variant="green" ariaLabel="Open Virtual Tour" withLines className="!absolute bottom-[calc(100%-76.844vw-37px)] left-[13px] z-[10] min-[800px]:bottom-[40px] min-[800px]:left-[clamp(23px,calc(4.05vw_-_9.4px),40px)]">Virtual Tour</DiamondButton><figcaption className="relative z-[2] bg-brand-wash px-[33px] pb-[44px] pt-[51px] min-[800px]:absolute min-[800px]:inset-0 min-[800px]:overflow-hidden min-[800px]:bg-transparent min-[800px]:p-0"><div className="relative min-[800px]:absolute min-[800px]:bottom-[clamp(47px,calc(-4.06vw_+_96px),64px)] min-[800px]:left-[clamp(203px,calc(5.31vw_+_160.5px),237px)] min-[800px]:right-[100px] min-[800px]:pb-[28px]"><div className="pointer-events-none absolute inset-x-[-40vw] bottom-[-90px] top-[-303px] z-[1] hidden bg-[linear-gradient(to_bottom,transparent_0%,#000_530px,#000_100%)] opacity-[0.9] min-[800px]:block" /><h2 className={`relative z-[10] m-0 mb-2 max-w-[800px] font-serif text-[clamp(38px,calc(6.63vw_+_12px),65px)] font-normal leading-[1.06] text-ink transition-[opacity,transform] duration-[1000ms] ease-out min-[800px]:!text-white ${visible && index === activeIndex ? "translate-y-0 opacity-100 delay-[400ms]" : "translate-y-10 opacity-0"}`} {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "title", "text")}>{slide.title}</h2><p className={`relative z-[10] m-0 max-w-[700px] font-ui text-[14px] font-medium leading-[26px] text-ink transition-[opacity,transform] duration-[1000ms] ease-out min-[800px]:text-[15px] min-[800px]:leading-7 min-[800px]:text-white ${visible && index === activeIndex ? "translate-y-0 opacity-100 delay-[600ms]" : "translate-y-10 opacity-0"}`} {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "description", "text")}>{slide.description}</p><span aria-hidden="true" className={`relative z-[10] mt-6 block h-[5px] w-[133px] transition-[opacity,transform] duration-[1000ms] ease-out ${slide.accentClassName} ${visible && index === activeIndex ? "translate-y-0 opacity-100 delay-[800ms]" : "translate-y-10 opacity-0"}`} /></div></figcaption></figure></article>)}
        </div>
        <div className="pointer-events-none absolute right-5 top-[calc(76.844vw_-_37.2px)] z-[20] flex w-[clamp(65.8px,calc(17.96vw_-_4.3px),94px)] justify-between min-[800px]:bottom-[clamp(38px,calc(5.24vw_-_3.9px),60px)] min-[800px]:right-[clamp(22px,calc(7.14vw_-_35.1px),52px)] min-[800px]:top-auto"><div className="pointer-events-auto flex w-full justify-between"><CampusArrow direction="previous" onClick={() => updateSlide(activeIndex - 1)} /><CampusArrow direction="next" onClick={() => updateSlide(activeIndex + 1)} /></div></div>
      </div>
    </section>
  );
}
