"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowIcon";
import { cmsFieldAttrs, cmsSectionAttrs, type CmsBinding } from "@/lib/cms/markers";
import type { MediaRef } from "@/lib/cms/types";
import { mediaUrl } from "@/lib/media";

type Testimonial = {
  readonly name: string;
  readonly grade: string;
  readonly quote: string;
  readonly image: string;
};

export type TestimonialItem = {
  readonly name: string;
  readonly grade: string;
  readonly quote: string;
  readonly image: MediaRef;
};

type TestimonialsProps = {
  readonly cms?: CmsBinding;
  readonly title?: string;
  readonly subtitle?: string;
  readonly items?: readonly TestimonialItem[];
};

const defaultTestimonials: readonly Testimonial[] = [
  { name: "Mina", grade: "Grade 6", quote: "I like how my teachers make learning feel like an adventure.", image: mediaUrl("/images/elementary-student-play-area.jpg") },
  { name: "Sara", grade: "Grade 8", quote: "There&apos;s always something new to try, inside and outside the classroom.", image: mediaUrl("/images/elementary-students-event.jpg") },
  { name: "Youssef", grade: "Grade 4", quote: "I feel happy when I work with my friends on projects.", image: mediaUrl("/images/students-collaborative-learning.jpg") },
  { name: "Lina", grade: "Grade 10", quote: "The school helps me grow with confidence and curiosity.", image: mediaUrl("/images/family-sports-bench.jpg") },
  { name: "Adam", grade: "Grade 3", quote: "My favorite days are the ones with activities and games.", image: mediaUrl("/images/elementary-student-inflatable-play.jpg") },
  { name: "Nour", grade: "Grade 12", quote: "MHIS gives me space to learn, lead, and dream bigger.", image: mediaUrl("/images/student-school-event-smile.jpg") },
  { name: "Omar", grade: "Grade 5", quote: "I like sharing ideas and learning in a friendly community.", image: mediaUrl("/images/elementary-friends-play-area.jpg") },
  { name: "Maya", grade: "Grade 7", quote: "There are so many ways to be involved and make a difference.", image: mediaUrl("/images/students-community-heart-activity.jpg") },
];

function TestimonialsArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";
  return <ArrowButton direction={direction} ariaLabel={`${previous ? "Previous" : "Next"} testimonial`} onClick={onClick} className="focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand" />;
}

export function Testimonials({ cms, title = "Testimonials", subtitle = "Hear from our community", items: cmsItems }: TestimonialsProps) {
  const testimonials: readonly Testimonial[] = cmsItems
    ? cmsItems.map((item) => ({
        name: item.name,
        grade: item.grade,
        quote: item.quote,
        image: mediaUrl(item.image.key || "/images/elementary-student-play-area.jpg"),
      }))
    : defaultTestimonials;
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
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const move = (direction: number) => {
    if (movingRef.current) return;
    movingRef.current = true;
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length);
    window.setTimeout(() => { movingRef.current = false; }, 350);
  };

  return (
    <section ref={rootRef} {...cmsSectionAttrs(cms, "testimonials", "Testimonials")} aria-labelledby="testimonials-title" className="relative z-[50] overflow-hidden bg-brand pb-[108px] pt-[79px] min-[800px]:pb-[102px] min-[800px]:pt-[88px] min-[1220px]:pb-[135px] min-[1220px]:pt-[106px]">
      <div className="pointer-events-none absolute inset-0 z-0 bg-brand">
        <div className="absolute inset-0 bg-[url('https://cdn.rabta-eg.app/images/mhis-campus-exterior.jpg')] bg-cover bg-center bg-no-repeat opacity-[0.16] saturate-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,transparent_43.3679%,transparent_100%)] opacity-[0.74]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#000_0%,transparent_49.827%,transparent_100%)] opacity-[0.43]" />
      </div>

      <div className="relative z-[50] mx-auto w-full max-w-[1240px] px-5 min-[800px]:px-10">
        <header className="relative z-[100] mb-[39px] text-center min-[800px]:mb-[17px] min-[1220px]:mb-[59px]">
          <h2 id="testimonials-title" {...cmsFieldAttrs(cms, "title", "text")} className="m-0 font-serif text-[clamp(40px,5.7vw,70px)] font-normal leading-[1.06] !text-white">{title}</h2>
          <p {...cmsFieldAttrs(cms, "subtitle", "text")} className="m-[8px_0_0] font-ui text-[16px] font-medium leading-[1.4] !text-white">{subtitle}</p>
        </header>

        <div className="relative z-[100]">
          <div className="relative h-[512px] w-full overflow-visible [perspective:10px] max-[699px]:h-[460px]">
            {testimonials.map((testimonial, index) => {
              const position = index - activeIndex;
              const wrappedPosition = position > testimonials.length / 2 ? position - testimonials.length : position < -testimonials.length / 2 ? position + testimonials.length : position;
              const current = wrappedPosition === 0;
              const className = wrappedPosition === 0 ? "is-current z-[5] pointer-events-auto" : wrappedPosition === -1 ? "is-left-1 z-[4] pointer-events-none max-[699px]:invisible" : wrappedPosition === 1 ? "is-right-1 z-[4] pointer-events-none max-[699px]:invisible" : wrappedPosition === -2 ? "is-left-2 z-[3] pointer-events-none max-[699px]:invisible" : wrappedPosition === 2 ? "is-right-2 z-[3] pointer-events-none max-[699px]:invisible" : "is-hidden z-0 pointer-events-none";
              const style = wrappedPosition === 0 ? { transform: "translateX(-50%) scale(1)", opacity: 1 } : wrappedPosition === -1 || wrappedPosition === 1 ? { transform: `translateX(calc(-50% + ${wrappedPosition * 280}px)) scale(0.8)`, opacity: 1 } : wrappedPosition === -2 || wrappedPosition === 2 ? { transform: `translateX(calc(-50% + ${wrappedPosition * 280}px)) scale(0.68)`, opacity: 0.65 } : { transform: "translateX(-50%) scale(0.6)", opacity: 0 };

              return (
                <article
                  key={testimonial.name}
                  aria-hidden={!current}
                  className={`group absolute left-1/2 top-0 h-[512px] w-[min(355px,calc(100vw-40px))] overflow-hidden border-0 drop-shadow-[0_9px_17.3px_rgba(0,0,0,0.37)] transition-[padding,transform,opacity] duration-[350ms] ease-out ${className} ${current ? "hover:pb-[14px] focus-within:pb-[14px]" : ""}`}
                  style={style}
                >
                  <div className={`absolute inset-0 overflow-hidden transition-[transform,filter] ${current ? "grayscale-0 group-hover:scale-[1.12] group-focus-within:scale-[1.12]" : "grayscale"}`}>
                    <Image src={testimonial.image} alt={`${testimonial.name}, ${testimonial.grade}`} fill sizes="(min-width: 700px) 355px, min(355px, calc(100vw - 40px))" className="object-cover object-center" {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "image", "media")} />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-[20] px-5 pb-[26px]">
                    <div className="pointer-events-none absolute -top-[240px] left-0 right-0 z-0 h-[2000px] bg-[linear-gradient(to_bottom,transparent_0%,#000_321px,#000_100%)] opacity-80" />
                    <h3 {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "name", "text")} className="relative z-[10] m-0 font-serif text-[34px] font-normal leading-none tracking-[0.68px] !text-white">{testimonial.name}</h3>
                    <p {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "grade", "text")} className="relative z-[10] m-0 mb-[3px] font-ui text-[12px] font-extrabold uppercase leading-none text-brand-soft">{testimonial.grade}</p>
                    <p className="relative z-[10] mt-3 font-ui text-[15px] leading-7 text-white">“<span {...cmsFieldAttrs(cms ? { sectionId: cms.sectionId, fieldPrefix: `items.${index}` } : undefined, "quote", "text")}>{testimonial.quote}</span>”</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={`pointer-events-none absolute left-1/2 top-1/2 z-[110] flex h-[46px] w-[min(843px,calc(100%+24px))] -translate-x-1/2 -translate-y-1/2 justify-between opacity-0 transition-opacity duration-700 ease-out ${visible ? 'opacity-100' : ''} max-[699px]:bottom-[-82px] max-[699px]:left-[14px] max-[699px]:top-auto max-[699px]:w-[94px] max-[699px]:translate-x-0 max-[699px]:translate-y-0`}>
            <div className="pointer-events-auto flex w-full justify-between">
              <TestimonialsArrow direction="previous" onClick={() => move(-1)} />
              <TestimonialsArrow direction="next" onClick={() => move(1)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
