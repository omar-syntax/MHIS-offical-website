"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { ArrowButton } from "@/components/ui/ArrowIcon";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/media";

type Testimonial = {
  readonly name: string;
  readonly grade: string;
  readonly poster: string;
  readonly resourceId: string;
};

const testimonials: readonly Testimonial[] = [
  { name: "Rania", grade: "Grade 6", poster: mediaUrl("/images/school-community-event.jpg"), resourceId: "3c8af432-8504-4c80-a6d2-e8e9b5cdd08b" },
  { name: "Robert", grade: "Grade 8", poster: mediaUrl("/images/middle-school-students-group.jpg"), resourceId: "9c0dff44-9cd4-41a8-9691-3ac9ded1c944" },
  { name: "Sofia", grade: "Grade 3", poster: mediaUrl("/images/early-years-group-activity.jpg"), resourceId: "4a170dea-0932-423b-a7ae-dea06929d1b1" },
  { name: "Saina", grade: "Grade 3", poster: mediaUrl("/images/elementary-student-play-area.jpg"), resourceId: "f1f8f91e-586a-4898-b6a2-27d459385f43" },
  { name: "Liyou", grade: "Grade 6", poster: mediaUrl("/images/elementary-friends-event.jpg"), resourceId: "7f7bce7c-8886-4338-a9c1-984686dd046d" },
  { name: "Moses", grade: "Grade 3", poster: mediaUrl("/images/elementary-friends-play-area.jpg"), resourceId: "d036cca4-f98b-4a0b-afd9-9f1627064ecc" },
  { name: "Rayyan", grade: "Grade 7", poster: mediaUrl("/images/student-ice-cream-event.jpg"), resourceId: "27ad5b4f-0576-495d-b0cc-29cbc20be353" },
  { name: "Helina", grade: "Grade 2", poster: mediaUrl("/images/elementary-students-play-area.jpg"), resourceId: "e572fd77-8204-4aec-9c5f-2ed9c67ac69d" },
  { name: "Rowan", grade: "Grade 10", poster: mediaUrl("/images/elementary-student-inflatable-play.jpg"), resourceId: "3a85ca70-2223-466c-b187-b00c74f0082d" },
  { name: "Francesca", grade: "Grade 6", poster: mediaUrl("/images/students-community-heart-activity.jpg"), resourceId: "a808bc91-02f4-4087-996b-45c6517982a5" },
  { name: "Kidus", grade: "Grade 5", poster: mediaUrl("/images/elementary-student-play-area-2.jpg"), resourceId: "04142f92-8c8d-4dc3-a26a-fc096d56ef2b" },
  { name: "Yanet", grade: "Grade 12", poster: mediaUrl("/images/elementary-students-event.jpg"), resourceId: "619d7660-a051-4af3-83b3-32ba24870c96" },
  { name: "Wendy", grade: "Grade 10", poster: mediaUrl("/images/elementary-student-play-area-3.jpg"), resourceId: "a6c4e959-df17-4ed0-ad70-019bc1a3fb2c" },
];

function relativePosition(index: number, activeIndex: number) {
  let position = index - activeIndex;

  if (position > testimonials.length / 2) {
    position -= testimonials.length;
  }

  if (position < -testimonials.length / 2) {
    position += testimonials.length;
  }

  return position;
}

const CARD_SPACING = 280;

function cardAnimation(position: number) {
  if (position === 0) {
    return { x: 0, scale: 1, opacity: 1, autoAlpha: 1 };
  }

  if (position === -1 || position === 1) {
    return { x: position * CARD_SPACING, scale: 0.8, opacity: 1, autoAlpha: 1 };
  }

  if (position === -2 || position === 2) {
    return { x: position * CARD_SPACING, scale: 0.68, opacity: 0.65, autoAlpha: 1 };
  }

  return { x: 0, scale: 0.6, opacity: 0, autoAlpha: 0 };
}

function cardPositionClass(position: number) {
  if (position === 0) {
    return "is-current z-[5] pointer-events-auto";
  }

  if (position === -1) {
    return "is-left-1 z-[4] pointer-events-none max-[699px]:invisible";
  }

  if (position === 1) {
    return "is-right-1 z-[4] pointer-events-none max-[699px]:invisible";
  }

  if (position === -2) {
    return "is-left-2 z-[3] pointer-events-none max-[699px]:invisible";
  }

  if (position === 2) {
    return "is-right-2 z-[3] pointer-events-none max-[699px]:invisible";
  }

  return "is-hidden z-0 pointer-events-none";
}

function TestimonialsArrow({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const previous = direction === "previous";

  return (
    <ArrowButton
      direction={direction}
      ariaLabel={`${previous ? "Previous" : "Next"} testimonial`}
      onClick={onClick}
      className="focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
    />
  );
}

export function Testimonials() {
  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const movingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusableIndex, setFocusableIndex] = useState<number | null>(0);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const cards = cardRefs.current.filter(
      (card): card is HTMLElement => card !== null,
    );

    if (cards.length === 0) {
      return undefined;
    }

    if (!visible) {
      gsap.set(cards, {
        autoAlpha: 0,
        opacity: 0,
        x: 0,
        xPercent: -50,
        y: 0,
        z: 0,
        scale: 0.6,
      });
      return undefined;
    }

    const timeline = gsap.timeline({
      defaults: {
        duration: 0.5,
        ease: "power2.out",
      },
      onComplete: () => {
        setFocusableIndex(activeIndex);
        movingRef.current = false;
      },
    });

    cards.forEach((card, index) => {
      timeline.to(
        card,
        {
          ...cardAnimation(relativePosition(index, activeIndex)),
          xPercent: -50,
          y: 0,
          z: 0,
        },
        0,
      );
    });

    return () => {
      timeline.kill();
    };
  }, [activeIndex, visible]);

  const move = (direction: number) => {
    if (movingRef.current) {
      return;
    }

    const nextIndex = (activeIndex + direction + testimonials.length) % testimonials.length;

    movingRef.current = true;
    setFocusableIndex(null);
    setActiveIndex(nextIndex);
    setStatus(`Showing ${testimonials[nextIndex].name}'s testimonial.`);
  };

  const requestTestimonial = (testimonial: Testimonial) => {
    setStatus(`Opening ${testimonial.name}'s testimonial.`);
    window.dispatchEvent(
      new CustomEvent("mhis:testimonial-request", {
        detail: { resourceId: testimonial.resourceId },
      }),
    );
  };

  return (
    <section
      ref={rootRef}
      data-testimonials
      aria-labelledby="testimonials-title"
      className="relative z-[50] overflow-hidden bg-brand pb-[108px] pt-[79px] min-[800px]:pb-[102px] min-[800px]:pt-[88px] min-[1220px]:pb-[135px] min-[1220px]:pt-[106px]"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-brand">
        <div className="absolute inset-0 bg-[url('https://cdn.rabta-eg.app/images/mhis-campus-exterior.jpg')] bg-cover bg-center bg-no-repeat opacity-[0.16] saturate-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,transparent_43.3679%,transparent_100%)] opacity-[0.74]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#000_0%,transparent_49.827%,transparent_100%)] opacity-[0.43]" />
      </div>

      <div className="pointer-events-none absolute left-0 right-0 top-0 z-[100] h-[14px] bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-[length:auto_29px] bg-[center_-14px] bg-repeat-x" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-[14px] bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-[length:auto_29px] bg-[center_0] bg-repeat-x" />

      <div className="relative z-[50] mx-auto w-full max-w-[1240px] px-5 min-[800px]:px-10">
        <header className="relative z-[100] mb-[39px] text-center min-[800px]:mb-[17px] min-[1220px]:mb-[59px]">
          <h2 id="testimonials-title" className="m-0 font-serif text-[clamp(40px,5.7vw,70px)] font-normal leading-[1.06] !text-white">
            Testimonials
          </h2>
          <p className="m-[8px_0_0] font-ui text-[16px] font-medium leading-[1.4] !text-white">
            Hear our voices
          </p>
        </header>

        <div className="relative z-[100]">
          <div className="relative h-[512px] w-full overflow-visible [perspective:10px]">
            {testimonials.map((testimonial, index) => {
              const position = relativePosition(index, activeIndex);
              const current = position === 0;
              const focusable = focusableIndex === index;
              const positionClass = cardPositionClass(position);

              return (
                <article
                  key={testimonial.resourceId}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  aria-hidden={!current}
                  className={`group absolute left-1/2 top-0 h-[512px] w-[min(355px,calc(100vw-40px))] overflow-hidden border-0 drop-shadow-[0_9px_17.3px_rgba(0,0,0,0.37)] transition-[padding] duration-[500ms] ease-[ease] ${positionClass} ${current ? "hover:pb-[14px] focus-within:pb-[14px]" : ""}`}
                >
                  <div
                    className={`absolute inset-0 overflow-hidden transition-[transform,filter] ${current ? "grayscale-0 group-hover:scale-[1.2288888889] group-focus-within:scale-[1.2288888889]" : "grayscale"}`}
                    style={{ transition: "transform 500ms ease, filter 300ms ease" }}
                  >
                    <Image
                      src={testimonial.poster}
                      alt={`${testimonial.name}, ${testimonial.grade}`}
                      fill
                      sizes="(min-width: 700px) 355px, min(355px, calc(100vw - 40px))"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-[20] px-5 pb-[26px]">
                    <div className="pointer-events-none absolute -top-[240px] left-0 right-0 z-0 h-[2000px] bg-[linear-gradient(to_bottom,transparent_0%,#000_321px,#000_100%)] opacity-80" />
                    <h3 className="relative z-[10] m-0 font-serif text-[34px] font-normal leading-none tracking-[0.68px] !text-white">
                      {testimonial.name}
                    </h3>
                    <p className="relative z-[10] m-0 mb-[3px] font-ui text-[12px] font-extrabold uppercase leading-none text-brand-soft">
                      {testimonial.grade}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 z-[40] h-[48px] w-[48px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-soft transition-[opacity,transform] duration-[300ms] ease-out ${current ? "opacity-100 group-hover:scale-[1.0961538462] group-focus-within:scale-[1.0961538462]" : "opacity-0"}`}
                  />
                  <button
                    type="button"
                    className="absolute inset-0 z-[50] cursor-pointer border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset disabled:pointer-events-none"
                    aria-label={`Play ${testimonial.name}'s testimonial`}
                    tabIndex={focusable ? 0 : -1}
                    disabled={!current}
                    onClick={() => requestTestimonial(testimonial)}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 top-1/2 z-[60] h-0 w-0 -translate-x-[35%] -translate-y-1/2 border-b-[8px] border-l-[12px] border-r-0 border-t-[8px] border-b-transparent border-l-brand border-t-transparent transition-opacity duration-[300ms] ease-out ${current ? "opacity-100" : "opacity-0"}`}
                    />
                  </button>

                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 right-0 z-[70] h-[14px] translate-y-[14px] bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-[length:auto_29px] bg-center bg-repeat-x transition-transform duration-[500ms] ease-out ${current ? "group-hover:translate-y-0 group-focus-within:translate-y-0" : ""}`}
                  />
                </article>
              );
            })}
          </div>

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-[110] flex h-[46px] w-[min(843px,calc(100%+24px))] -translate-x-1/2 -translate-y-1/2 justify-between opacity-0 transition-opacity duration-1000 ease-out delay-[1200ms] [--tw-duration:1000ms] data-[visible=true]:opacity-100 max-[699px]:bottom-[-82px] max-[699px]:left-[14px] max-[699px]:top-auto max-[699px]:w-[94px] max-[699px]:translate-x-0 max-[699px]:translate-y-0"
            data-visible={visible}
          >
            <div className="pointer-events-auto flex w-full justify-between">
              <TestimonialsArrow direction="previous" onClick={() => move(-1)} />
              <TestimonialsArrow direction="next" onClick={() => move(1)} />
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
